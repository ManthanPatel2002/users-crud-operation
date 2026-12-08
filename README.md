# Users CRUD – Express + MongoDB API with Next.js frontend

## Backend (`backend/`)
- `GET /api/users` – list users, with pagination and search:
  `?page=1&limit=5&name=leanne&email=biz`
- `GET /api/users/:id` – one user by numeric id (404 if not found)
- Query/param validation with Joi (400 with error details)
- Global error handler and 404 for unknown routes
- Seeds 7 sample users (from jsonplaceholder) when the collection is empty

```
cd backend
cp .env.example .env   # set your MongoDB URI
npm install
npm run dev            # http://localhost:8000
```

## Frontend (`frontend/`)
Next.js page with search, pagination and a user detail page.

```
cd frontend
npm install
npm run dev            # http://localhost:3000
```
