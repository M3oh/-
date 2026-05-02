# Thaqib Bookstore API

Node.js, Express, PostgreSQL, and Prisma backend for the Thaqib bookstore.

## Setup

```bash
cd backend
npm install
copy .env.example .env
npm run prisma:generate
npm run prisma:migrate
npm run dev
```

API base URL: `http://localhost:4000/api`

## Routes

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me` requires `Authorization: Bearer <token>`

### Books

- `GET /api/books`
- `GET /api/books/:id`
- `POST /api/books` admin only
- `PUT /api/books/:id` admin only
- `PATCH /api/books/:id` admin only
- `DELETE /api/books/:id` admin only

### Orders

- `POST /api/orders` authenticated users
- `GET /api/orders` authenticated users see their orders, admins see all
- `GET /api/orders/:id` owner or admin
- `PATCH /api/orders/:id/status` admin only

## Request Shapes

Create book:

```json
{
  "title": "Book title",
  "description": "Book description",
  "price": 29.99,
  "image": "https://example.com/book.jpg",
  "condition": "new"
}
```

Create order:

```json
{
  "items": [
    {
      "bookId": "uuid",
      "quantity": 2
    }
  ]
}
```
