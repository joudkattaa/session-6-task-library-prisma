
# Library Book Management API — Session 6

## Project Overview

An upgraded Library Book Management REST API from
Session 4, using Prisma ORM and PostgreSQL instead
of in-memory storage.

## Technologies

- Node.js
- TypeScript
- Express 5
- PostgreSQL
- Prisma ORM 7
- Zod
- Postman

## Features

- Persistent database storage
- Type-safe CRUD operations
- Request validation using Zod
- Centralized error handling
- Layered architecture
- Asynchronous database operations
- Preserved API contract from Session 4

## Project Setup

1. Install dependencies:

   npm install

2. Create a PostgreSQL database named library_db.

3. Create a .env file and configure DATABASE_URL.

4. Apply database migrations:

   npx prisma migrate dev --config prisma7.config.ts

5. Generate Prisma Client:

   npx prisma generate --config prisma7.config.ts

6. Start the server:

   npm run dev

Server URL: http://localhost:3000

## API Endpoints

| Method | Endpoint | Description | Status |
|--------|----------|-------------|--------|
| GET | /api/books | Get all books | 200 |
| GET | /api/books/:id | Get a book | 200 |
| POST | /api/books | Create a book | 201 |
| PATCH | /api/books/:id | Update a book | 200 |
| DELETE | /api/books/:id | Delete a book | 204 |

## Database Model

The Book model contains:

- id: String (UUID)
- title: String
- author: String
- genre: String
- available: Boolean

## Testing and Verification

All CRUD endpoints were tested using Postman.

- GET all books: Passed
- GET book by ID: Passed
- POST create book: Passed
- PATCH update book: Passed
- DELETE book: Passed
- Invalid request validation (400): Passed
- Book not found (404): Passed
- Data persistence after server restart: Passed
- TypeScript typecheck: Passed
- Project build: Passed

## AI Usage and Verification

ChatGPT was used to assist with:

- Prisma installation and configuration.
- Database schema and migration setup.
- Troubleshooting PostgreSQL authentication.
- Refactoring in-memory CRUD operations.
- Updating controllers with async/await.
- Preparing API testing scenarios.
- Reviewing and documenting the implementation.

The AI-generated suggestions were verified manually
using TypeScript typecheck, project build, Prisma
migrations, and Postman endpoint testing.

Data persistence was verified by restarting the server
and retrieving existing books from PostgreSQL.

## Author

Joud Kattaa

Session 6 — Backend Development Assignment
