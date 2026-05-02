# Thaqib Bookstore Frontend

Professional bookstore frontend built with Next.js, Tailwind CSS, and Framer Motion.

## Run

```bash
npm install
npm run dev
```

The local app runs at `http://localhost:3000`.

Backend API:

```bash
cd backend
npm install
copy .env.example .env
npm run prisma:generate
npm run prisma:migrate
npm run dev
```

The API runs at `http://localhost:4000/api`.

## Folder Structure

```text
src/
  app/
    page.tsx
    shop/page.tsx
    books/[slug]/page.tsx
    cart/page.tsx
    login/page.tsx
    register/page.tsx
    profile/page.tsx
    admin/page.tsx
    layout.tsx
    globals.css
  components/
    admin/
    auth/
    cart/
    home/
    layout/
    shop/
    ui/
  lib/
    books.ts
    utils.ts
backend/
  prisma/
    schema.prisma
  src/
    config/
    controllers/
    middlewares/
    routes/
    services/
    utils/
    validations/
```

## Pages

- Home with animated book carousel
- Shop with search, filters, and sorting
- Book details
- Cart
- Login and register
- User profile
- Admin dashboard with add, edit, delete, and order status management
