# Functional validation results

Start (Finnish local time): 2026-11-30 22:22:06.728071+02:00
End (Finnish local time): 2026-11-30 23:02:13.716451+02:00
Duration: 0 days 00:40:06.988380
Records: 135
Stations: 15
Unique linked reading IDs: 135
Missing linked IDs: 0
Repeated station/measurement timestamps: 12

## Weather statistics

| Parameter | Minimum | Maximum | Mean | Available |
|---|---:|---:|---:|---:|
| Air temperature (°C) | 1.200 | 2.800 | 1.898 | 135 |
| Evaluated road temperature (°C) | 0.000 | 1.500 | 0.626 | 135 |
| Dew point (°C) | -0.200 | 2.300 | 1.016 | 135 |
| Friction coefficient | 0.740 | 0.820 | 0.794 | 63 |
| Residual salt (g/m²) | 0.000 | 0.700 | 0.129 | 135 |

Lowest individual road sensor reading: -0.1 °C
Secondary road sensor available: 108

## Recommendations

| Category | Count | Percentage |
|---|---:|---:|
| NONE | 0 | 0.00% |
| MONITOR | 0 | 0.00% |
| PREVENTIVE | 31 | 22.96% |
| STANDARD | 0 | 0.00% |
| URGENT | 104 | 77.04% |
| CRITICAL | 0 | 0.00% |

URGENT above zero: 103
URGENT at zero: 1
URGENT below zero: 0
URGENT with nonpositive dew margin: 104
URGENT with condensation/frost reasoning: 104

## Method and limitations

Road temperature is the mean of available road sensors. Missing sensor values are excluded from parameter statistics. Records represent collection events, not necessarily distinct sensor measurements. The dew-point rule indicates potential condensation risk, not confirmed ice. This short functional test does not establish operational accuracy, safety, or actual salt savings.
