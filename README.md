# test3 - Full Stack Web App

A full stack web application with user authentication built with FastAPI (Python) backend, React (TypeScript) frontend, and SQLite database.

## Features

- User registration and login with JWT authentication
- SQLite database with SQLAlchemy ORM
- Responsive UI with Tailwind CSS
- Docker support for easy deployment

## Project Structure


.
├── backend/
│   ├── main.py
│   ├── models.py
│   ├── schemas.py
│   ├── database.py
│   ├── auth.py
│   └── requirements.txt
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── types.ts
│   ├── tsconfig.json
│   └── vite.config.ts
├── docker-compose.yml
└── README.md


## Getting Started

### Prerequisites

- Docker and Docker Compose

### Running the Application

1. Clone the repository
2. Run `docker-compose up`
3. Access the application at `http://localhost:3000`

## Backend API Endpoints

- `POST /register` - Register a new user
- `POST /login` - Login and get JWT token
- `GET /profile` - Get user profile (requires authentication)

## Technologies Used

- **Backend**: FastAPI, Python, SQLAlchemy, JWT
- **Frontend**: React, TypeScript, Tailwind CSS
- **Database**: SQLite
- **Containerization**: Docker, Docker Compose