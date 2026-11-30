# Projet Capgemini (projet collectif: .. - .. - ..)

CRUD application to manage **jeux** (games), their **coordonnées** (GPS position), **utilisateurs** and **réservations**.

- **Backend:** Spring Boot + MariaDB
- **Frontend:** Angular 21

## Structure

```
projet-capgemini/
├── backend/    Spring Boot API (entity, DTO, mapper, repository, services, controller)
└── frontend/   Angular app
```

## Run the project

### Backend

Requirements: Java 25`or what is configured` and MariaDB running on `localhost:3306` with a database named `aire`.
The connection settings are in `backend/src/main/resources/application.yaml`.

```bash
cd backend
```

- Windows: `.\mvnw.cmd spring-boot:run`
- Linux / Mac: `mvn spring-boot:run`

The API runs on `http://localhost:8080` or if u have are running it on a VPS `http://VPS_IP:8080`.

### Frontend

```bash
cd frontend
npm install
ng serv
```

The app runs on `http://localhost:4200`. Calls to `/api/...` are forwarded to the backend by `frontend/proxy.conf.json`.

## API

The same API exist for `jeux`, `coordonnees`, `reservations` and `utilisateurs`:

## Next steps

- Test if it works on Windows.
- Continue working on the frontend and backend simultaneously.

**NB:** it might take some time to verify that the API works correctly. Always check that the proxy file in Angular (`frontend/proxy.conf.json`) is configured correctly, and the same for `application.yaml` in the backend.

└└
