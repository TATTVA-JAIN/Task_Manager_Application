# Task Manager

A simple task manager with a React + Vite frontend, Spring Boot REST API, and a MySQL database.

## Requirements

- Java 21
- Docker Desktop with Docker Compose
- Node.js and npm

## Run the application on Windows

Open PowerShell in the `TaskManager` project folder. Start each command in its own terminal and leave the backend and frontend terminals running.

### Before the first run

Create a local environment file and replace the example value with a password for your local MySQL database:

```powershell
Copy-Item .env.example .env
```

Edit `.env` and set `MYSQL_ROOT_PASSWORD`. This file is ignored by Git; do not commit it. If you already have a MySQL data volume, its existing root password will not change automatically, so set the value to that existing password.

### 1. Start the database

```powershell
docker compose up -d
```

This starts MySQL 8.4 in Docker. It listens on `localhost:3308`; Docker keeps its data in the `task_manager_data` volume. Check that it is running with:

```powershell
docker compose ps
```

### 2. Run the backend

In a second PowerShell terminal, from the `TaskManager` project folder, run the included Maven Wrapper:

```powershell
.\mvnw.cmd spring-boot:run
```

The first run may take a few minutes while Maven downloads dependencies. The REST API runs at `http://localhost:8080/api/tasks`.

### 3. Run the frontend

In a third PowerShell terminal, switch to the frontend folder:

```powershell
cd frontend
npm install
npm run dev
```

Open the frontend URL printed by Vite (usually `http://localhost:5173`) in your browser.

## Stop the application

Stop the backend and frontend by pressing `Ctrl+C` in their terminals. Stop the MySQL container from the project folder with:

```powershell
docker compose down
```

This preserves the database data. To also remove the saved database volume and its data, run `docker compose down -v`.

## Useful commands

Run the backend tests from the project folder:

```powershell
.\mvnw.cmd test
```

Build the frontend from the `frontend` folder:

```powershell
npm run build
```

## API operations

| Method | URL | Operation |
| --- | --- | --- |
| `POST` | `/api/tasks` | Create a task |
| `GET` | `/api/tasks` | List all tasks |
| `GET` | `/api/tasks?urgent=true` | List urgent tasks |
| `GET` | `/api/tasks?urgent=false` | List non-urgent tasks |
| `GET` | `/api/tasks/{id}` | Get one task |
| `PUT` | `/api/tasks/{id}` | Update a task |
| `DELETE` | `/api/tasks/{id}` | Delete a task |

Use the frontend form to create a task, filter the list, edit and save a task, or delete it. The task list refreshes from the API after each change. The backend returns a `404` for task IDs that do not exist.
