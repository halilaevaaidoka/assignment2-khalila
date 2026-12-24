# Assignment 2 — Web Application Architecture with Express

**Student:** Khalila Aida Narzullakyzy  
**Group:** SE-2531  
**Variant:** 6  
**Student ID last digit:** 6  
**Resource:** Courses

## Project Description

This project is a REST API for managing courses using Node.js and Express 5. It supports CRUD operations, filtering, validation, request logging and centralized error handling. Data is stored in a JSON file.

## Installation

```bash
npm install
npm start
```

Development mode:

```bash
npm run dev
```

Server: http://localhost:3000

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | API information |
| GET | /api/courses | Get all courses |
| GET | /api/courses/:id | Get one course |
| POST | /api/courses | Create a course |
| PUT | /api/courses/:id | Replace a course |
| PATCH | /api/courses/:id | Update a course |
| DELETE | /api/courses/:id | Delete a course |
| GET | /api/courses?level=beginner | Filter courses |

## Architecture

Routes define API endpoints. Controllers handle requests and responses. Models manage data stored in the JSON file. Middleware handles validation, request IDs, logging and errors. This separation makes the application easier to maintain.

## Improvements Over Assignment 1

- Express replaces manual HTTP routing.
- express.json() replaces manual JSON body