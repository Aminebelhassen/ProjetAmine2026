# ProjetAmine2026

Professional full-stack application scaffold with independent Angular frontend and Spring Boot backend services.

## Structure

```text
ProjetAmine2026/
├── frontend/
├── backend/
├── database/
├── docker-compose.yml
├── .gitlab-ci.yml
├── README.md
└── .gitignore
```

## Services

- `frontend`: Angular application using TypeScript and routing.
- `backend`: Spring Boot Maven application using Web, JPA, Security, MySQL, and Lombok.
- `database`: MySQL initialization scripts.

## Run With Docker

```bash
docker compose up --build
```

- Frontend: `http://localhost:4200`
- Backend health check: `http://localhost:8080/api/health`
- MySQL: `localhost:3306`

## Local Development

Frontend:

```bash
cd frontend
npm install
npm start
```

Backend:

```bash
cd backend
mvn spring-boot:run
```
