PostgreSQL setup for this project

Options:

1) Using Docker (recommended)
- Install Docker Desktop and make sure it's running.
- Copy `.env.example` to `.env` and adjust values if needed.
- Run:

```powershell
docker-compose up -d
```

- Then install Python deps and run migrations:

```powershell
venv\Scripts\python.exe -m pip install -r requirements.txt
venv\Scripts\python.exe manage.py migrate
venv\Scripts\python.exe manage.py seed_manga
```

2) Without Docker (local Postgres or hosted)
- Install PostgreSQL locally or use a hosted DB.
- Create a database and user, note host, port, user, password, db name.
- Create `.env` in project root with these variables (use `.env.example` as template).
- Install Python deps and run migrations (same commands as above).

Notes:
- `manga_reader/settings.py` reads `.env` and will use Postgres when `POSTGRES_DB` is present, otherwise falls back to sqlite.
- If you run into connection errors, ensure Postgres accepts connections from your host and that credentials are correct.
