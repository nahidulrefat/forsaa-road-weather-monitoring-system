from pathlib import Path
import pandas as pd
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt

root = Path(__file__).resolve().parent
d = pd.read_csv(root / 'validation_data.csv')
d['time'] = pd.to_datetime(d.created_at, utc=True, format='mixed').dt.tz_convert('Europe/Helsinki')
d['road'] = d[['road_temp_1','road_temp_2']].mean(axis=1)
d['margin'] = d.road - d.dew_point
u = d[d.urgency_name == 'URGENT']
counts = d.urgency_name.value_counts().reindex(['NONE','MONITOR','PREVENTIVE','STANDARD','URGENT','CRITICAL'], fill_value=0)
lines = ['# Functional validation results', '', f'Start (Finnish local time): {d.time.min()}', f'End (Finnish local time): {d.time.max()}', f'Duration: {d.time.max()-d.time.min()}', f'Records: {len(d)}', f'Stations: {d.station_id.nunique()}', f'Unique linked reading IDs: {d.weather_reading_id.nunique()}', f'Missing linked IDs: {d.weather_reading_id.isna().sum()}', f'Repeated station/measurement timestamps: {d.duplicated(["station_id","measured_at"]).sum()}', '', '## Weather statistics', '', '| Parameter | Minimum | Maximum | Mean | Available |', '|---|---:|---:|---:|---:|']
for col,label in [('air_temp','Air temperature (°C)'),('road','Evaluated road temperature (°C)'),('dew_point','Dew point (°C)'),('friction','Friction coefficient'),('salt_amount','Residual salt (g/m²)')]:
    s=d[col]; lines.append(f'| {label} | {s.min():.3f} | {s.max():.3f} | {s.mean():.3f} | {s.count()} |')
lines += ['', f'Lowest individual road sensor reading: {d[["road_temp_1","road_temp_2"]].min().min()} °C', f'Secondary road sensor available: {d.road_temp_2.count()}', '', '## Recommendations', '', '| Category | Count | Percentage |','|---|---:|---:|']
for name,n in counts.items(): lines.append(f'| {name} | {n} | {100*n/len(d):.2f}% |')
lines += ['', f'URGENT above zero: {(u.road>0).sum()}', f'URGENT at zero: {(u.road==0).sum()}', f'URGENT below zero: {(u.road<0).sum()}', f'URGENT with nonpositive dew margin: {(u.margin<=0).sum()}', f'URGENT with condensation/frost reasoning: {u.reasoning.str.contains("Condensation/frost active", regex=False, na=False).sum()}', '', '## Method and limitations', '', 'Road temperature is the mean of available road sensors. Missing sensor values are excluded from parameter statistics. Records represent collection events, not necessarily distinct sensor measurements. The dew-point rule indicates potential condensation risk, not confirmed ice. This short functional test does not establish operational accuracy, safety, or actual salt savings.']
(root/'validation_summary.md').write_text('\n'.join(lines)+'\n', encoding='utf-8')
# Group by collection minute; observed cycles fall in distinct minutes.
g=d.groupby(d.time.dt.floor('min'))[['air_temp','road','dew_point']].mean()
fig,ax=plt.subplots(figsize=(8,4)); ax.plot(g.index.strftime('%H:%M'),g.air_temp,marker='o',label='Air'); ax.plot(g.index.strftime('%H:%M'),g.road,marker='o',label='Road'); ax.plot(g.index.strftime('%H:%M'),g.dew_point,marker='o',label='Dew point'); ax.set(xlabel='Finnish local time (EET), 30 Nov 2026',ylabel='Mean temperature (°C)'); ax.legend(); ax.grid(alpha=.2); fig.tight_layout(); fig.savefig(root/'temperature_trends.png',dpi=300); plt.close(fig)
fig,ax=plt.subplots(figsize=(8,4)); bars=ax.bar(counts.index,counts.values); ax.bar_label(bars); ax.set(ylabel='Recommendations',ylim=(0,max(counts)*1.15)); ax.tick_params(axis='x',labelrotation=25); fig.tight_layout(); fig.savefig(root/'recommendation_distribution.png',dpi=300); plt.close(fig)
fig,ax=plt.subplots(figsize=(6,5));
for name,group in d.groupby('urgency_name'): ax.scatter(group.road,group.dew_point,label=name,alpha=.55)
lo=min(d.road.min(),d.dew_point.min()); hi=max(d.road.max(),d.dew_point.max()); ax.plot([lo,hi],[lo,hi],'--',label='Road = dew point'); ax.set(xlabel='Evaluated road temperature (°C)',ylabel='Dew point (°C)'); ax.legend(); ax.grid(alpha=.2); fig.tight_layout(); fig.savefig(root/'dew_point_analysis.png',dpi=300); plt.close(fig)
print('\n'.join(lines))
