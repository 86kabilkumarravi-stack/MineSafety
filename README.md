# MineSafety Full Stack

MineSafety contains:

- `minesafe-backend`: Spring Boot REST API using MariaDB on Fedora.
- `minesafe-frontend`: dependency-free browser frontend for the MineSafe API.

## Fedora Requirements

Install Java devel tools and MariaDB:

```bash
sudo dnf install -y java-25-openjdk-devel mariadb-server mariadb
sudo systemctl enable --now mariadb
```

The backend needs the JDK devel package, not only the Java runtime, because Maven requires `javac`.

If you want the multilingual translation flow to work, set `MINESAFE_TRANSLATION_GOOGLE_API_KEY` before running the backend. The frontend and generator both call through that translation service.

## Database Setup

```bash
cd minesafe-backend
sudo mysql < database/mariadb-setup.sql
```

Default database settings:

```text
Database: minesafe
User: minesafe_user
Password: minesafe_password
URL: jdbc:mariadb://localhost:3306/minesafe
```

Change these values in environment variables for real deployment.

## Run Backend

```bash
cd minesafe-backend
./mvnw spring-boot:run
```

Backend URL:

```text
http://localhost:8080
```

## Run Frontend

Open another terminal:

```bash
cd minesafe-frontend
python3 -m http.server 5173
```

Frontend URL:

```text
http://localhost:5173
```

## Login

The backend seeds these development users:

| Username |Role |
| --- | --- |
| `admin` | Admin |
| `staff` | Staff |
| `worker` | Worker |

## Verify

Backend:

```bash
cd minesafe-backend
./mvnw clean test
```

Frontend:

```bash
cd minesafe-frontend
npm run check
```

The frontend is plain HTML/CSS/JavaScript and has no package dependencies.
