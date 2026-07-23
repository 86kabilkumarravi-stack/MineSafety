# MineSafe Backend

Spring Boot REST API for mine safety operations: authentication, users, equipment, assignments, hazards, safety checklists, SOS alerts, safety videos, and role-based dashboards.

## Stack

- Java 17 bytecode target. Install a full Fedora JDK devel package so Maven has `javac`.
- Spring Boot 4.1
- Spring Security with JWT
- Spring Data JPA
- MariaDB for local/runtime data
- H2 only for automated tests
- Maven wrapper

## Fedora Setup

Install the JDK, MariaDB, and useful client tools:

```bash
sudo dnf install -y java-25-openjdk-devel mariadb-server mariadb
sudo systemctl enable --now mariadb
```

Create the database and app user:

```bash
sudo mysql < database/mariadb-setup.sql
```

Or run the equivalent SQL manually:

```sql
CREATE DATABASE IF NOT EXISTS minesafe CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER IF NOT EXISTS 'minesafe_user'@'localhost' IDENTIFIED BY 'minesafe_password';
GRANT ALL PRIVILEGES ON minesafe.* TO 'minesafe_user'@'localhost';
FLUSH PRIVILEGES;
```

## Configuration

Copy the example env file if you want a local checklist of values:

```bash
cp .env.example .env
```

The app reads these environment variables:

```bash
export MINESAFE_DB_URL=jdbc:mariadb://localhost:3306/minesafe
export MINESAFE_DB_USERNAME=root
export MINESAFE_DB_PASSWORD=Root@123
export MINESAFE_JWT_SECRET=404E635266556A586E3272357538782F413F4428472B4B6250645367566B5970
export MINESAFE_TRANSLATION_GOOGLE_API_KEY=<your-google-cloud-translate-key>
```

For production, replace the database password and JWT secret. Keep `MINESAFE_DDL_AUTO=validate` or use a migration tool after the schema is stable.

The translation endpoint uses Google Cloud Translation and supports the language list exposed by the frontend. If you need a different endpoint, set `MINESAFE_TRANSLATION_ENDPOINT`, but the default is the standard Google API URL.

## Run

```bash
./mvnw spring-boot:run
```

The API starts on:

```text
http://localhost:8080
```

Uploaded safety videos are stored under `uploads/videos` by default and served from `/uploads/**`.

## Test

```bash
./mvnw clean test
```

Tests use H2 from `src/test/resources/application.properties`, so they do not require MariaDB.

## Seeded Users

On startup, the app creates roles and three development users if they do not already exist:

| Username | Password | Role |
| --- | --- | --- |
| `admin` | `admin123` | `ROLE_ADMIN` |
| `staff` | `staff123` | `ROLE_STAFF` |
| `worker` | `worker123` | `ROLE_WORKER` |

Change or remove these credentials before production deployment.

## Main Endpoints

Public:

- `POST /api/auth/login`
- `POST /api/auth/register`

Authenticated:

- `GET /api/users`
- `GET /api/users/{id}`
- `GET /api/users/profile`
- `POST /api/users`
- `PUT /api/users/{id}`
- `DELETE /api/users/{id}`
- `GET /api/equipment`
- `GET /api/equipment/{id}`
- `POST /api/equipment`
- `PUT /api/equipment/{id}`
- `DELETE /api/equipment/{id}`
- `GET /api/assignments`
- `GET /api/assignments/my`
- `POST /api/assignments`
- `PUT /api/assignments/return/{id}`
- `GET /api/hazards`
- `POST /api/hazards`
- `PUT /api/hazards/{id}`
- `GET /api/checklists`
- `POST /api/checklists`
- `GET /api/checklists/{workerId}`
- `GET /api/sos`
- `GET /api/sos/active`
- `POST /api/sos`
- `PUT /api/sos/{id}/status`
- `GET /api/videos`
- `POST /api/videos`
- `DELETE /api/videos/{id}`
- `GET /api/dashboard/admin`
- `GET /api/dashboard/staff`
- `GET /api/dashboard/worker`

Use JWT auth for protected routes:

```text
Authorization: Bearer <token>
```

## Login Example

```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

## Notes

- MariaDB is the runtime database.
- H2 is kept only for tests.
- CORS defaults to `http://localhost:5173,http://localhost:3000`.
- The project will not compile on Fedora until a JDK devel package is installed, because the plain runtime package does not provide `javac`.
