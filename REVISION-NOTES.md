# Packaging changes and limitations

- Flattened nested source directories into backend and frontend; excluded duplicate outer lockfile, environment files, compiled Python caches and original binary deployment guide (not audited for secrets).
- Removed hardcoded database password fallback, JWT signing secret, demonstration passwords and personal account identifiers; removed login quick-fill buttons. Added environment templates and ignore rules.
- Restricted published Docker ports to loopback; added curl for health check; adjusted API import path in Docker command; made two hardcoded filesystem paths portable.
- Treatment algorithm, data collection logic and SQL schema were retained unchanged. Original project READMEs retained for reference; root setup supersedes them for this package.
- Static inspection and Python syntax checks only. Docker, npm build, database, external APIs and end-to-end operation have not been tested. Authentication remains a local demo mechanism, not production-grade. Public frontend API variables must never hold private secrets.
- No original validation data, server credentials, handover note or thesis draft included. No claim that this snapshot matches the deployed version. Disclose AI-assisted packaging and verify all changes yourself.
