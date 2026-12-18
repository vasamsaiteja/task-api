# Task API

A REST API built with Node.js, TypeScript and Fastify — Day 1 of my
backend upskilling journey as a frontend developer moving full-stack.

## Endpoints

| Method | Path       | Description                          |
| ------ | ---------- | ------------------------------------ |
| GET    | /health    | Health check                         |
| GET    | /tasks     | List all tasks                       |
| POST   | /tasks     | Create a task (201, validates title) |
| GET    | /tasks/:id | Get one task (404 if missing)        |
| PATCH  | /tasks/:id | Update title/done                    |
| DELETE | /tasks/:id | Delete a task (204)                  |

## Run locally

bash
npm install
npm run dev

Server runs at http://localhost:3000

## What I learned

- Request/response cycle, `request` vs `reply` in Fastify
- Status codes: 200, 201, 204, 400, 404 and when to use each
- Route params are strings; validation is the server's job
- POST returns the created resource, not a message
