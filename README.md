# TaskFlow — Three-Tier Task Management Application

TaskFlow is a small full-stack application designed for learning and demonstrating a three-tier deployment with Docker Compose.

## Architecture

```text
User's Browser
     |
     v
React + Vite frontend (NGINX) :80
     |  /api/* and /admin/*
     v
Django REST API :8000
     |
     v
MySQL 8.4 :3306 (persistent Docker volume)
```

- **Presentation tier:** React dashboard, served by NGINX.
- **Application tier:** Django REST Framework API.
- **Data tier:** MySQL database. Task records persist in the `mysql_data` Docker volume.

Only port 80 is published to the host. Django and MySQL are reachable only on the internal Docker network.

## Features

- Create, list, edit, complete and delete tasks.
- Search tasks and filter by status.
- Priority and due-date fields.
- REST API with Django admin.
- Docker Compose orchestration for all three tiers.
- MySQL persistent storage.

## Run locally with Docker Compose

Requirements: Docker Engine and Docker Compose plugin.

1. Copy the environment template:

   ```bash
   cp .env.example .env
   ```

2. Edit `.env`. Replace both database passwords and the Django secret key with strong unique values. Keep `.env` private and never commit it to Git.

3. Build and start all services:

   ```bash
   docker compose up -d --build
   ```

4. Check service status and logs:

   ```bash
   docker compose ps
   docker compose logs -f django_app
   ```

5. Open the application:

   - Frontend: `http://localhost`
   - API list: `http://localhost/api/tasks/`
   - API health/database check: `http://localhost/api/health/`
   - Django admin: `http://localhost/admin/`

The backend automatically applies database migrations at container startup.

## Create a Django admin user

```bash
docker compose exec django_app python manage.py createsuperuser
```

Then sign in at `/admin/`.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/tasks/` | List tasks |
| POST | `/api/tasks/` | Create a task |
| GET | `/api/tasks/{id}/` | Retrieve one task |
| PUT/PATCH | `/api/tasks/{id}/` | Update a task |
| DELETE | `/api/tasks/{id}/` | Delete a task |
| GET | `/api/health/` | Check API and database connectivity |

Example create request:

```bash
curl -X POST http://localhost/api/tasks/ \
  -H 'Content-Type: application/json' \
  -d '{"title":"Deploy TaskFlow","description":"Deploy all three tiers","status":"pending","priority":"high","due_date":"2026-12-01"}'
```

## Useful operations

```bash
# View all containers
docker compose ps

# Follow logs
docker compose logs -f

# Restart the application
docker compose restart

# Stop containers (database data remains in the volume)
docker compose down

# Stop containers AND delete the database volume (permanent data loss)
docker compose down -v
```

## Deploy on an Ubuntu EC2 instance

1. Install Docker Engine and the Docker Compose plugin.
2. Clone this repository and enter the project directory.
3. Create `.env` from `.env.example` and set strong secrets.
4. Allow inbound TCP port 80 in the EC2 security group. Do not expose ports 8000 or 3306 publicly.
5. Run `docker compose up -d --build`.
6. Visit `http://EC2_PUBLIC_IP` and test task creation, editing and deletion. Refresh the page to verify records are stored in MySQL.

For a real production deployment, add HTTPS, authentication/authorization, backups, secret management and restricted admin access before exposing the service publicly.

## Project structure

```text
taskflow-frontend/
├── backend/
│   ├── taskflow/             # Django project settings and URLs
│   ├── tasks/                # Task model, serializer, API and migration
│   ├── Dockerfile
│   └── requirements.txt
├── nginx/default.conf
├── src/                      # React frontend
├── .env.example
├── Dockerfile                # Frontend image
└── docker-compose.yml        # Frontend + Django + MySQL
```
