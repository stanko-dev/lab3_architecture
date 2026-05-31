# Booking Premium

Booking Premium is a room booking app built as a React SPA with a TypeScript/Express backend split into small services behind an API Gateway.

## Architecture

```text
frontend :5173
  -> api-gateway :3001
      -> auth-service    :4001
      -> room-service    :4002
      -> booking-service :4003
```

The services currently share one PostgreSQL database through Prisma. That is an intentional development setup for this project. In a production microservice system, each service would usually own its own database.

## Requirements

- Node.js 20+
- npm
- PostgreSQL running locally on port `5432`

## 1. Create a local database

Create a PostgreSQL database named `booking_system`.

If your Linux/PostgreSQL user can create databases without a password, run:

```bash
createdb booking_system
```

If your PostgreSQL setup uses another user, create the database with your usual PostgreSQL admin tool and use that user/password in `DATABASE_URL`.

## 2. Create `.env`

Copy the example file:

```bash
cp .env.example .env
```

Edit `.env` and set your local database connection.

Common local example without a password:

```env
DATABASE_URL="postgresql://ksa@localhost:5432/booking_system"
JWT_SECRET="dev_secret_change_me_to_any_long_random_string"

PORT=3001
AUTH_SERVICE_PORT=4001
ROOM_SERVICE_PORT=4002
BOOKING_SERVICE_PORT=4003

AUTH_SERVICE_URL="http://localhost:4001"
ROOM_SERVICE_URL="http://localhost:4002"
BOOKING_SERVICE_URL="http://localhost:4003"
```

Example with username and password:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/booking_system"
JWT_SECRET="dev_secret_change_me_to_any_long_random_string"
```

`JWT_SECRET` is not a login password. It is the server-side secret used to sign JWT tokens. The app will fail to start if this value is missing.

## 3. Install dependencies

Install backend dependencies:

```bash
npm install
```

Install frontend dependencies:

```bash
npm install --prefix frontend
```

## 4. Prepare the database

Generate Prisma client, apply migrations, and seed demo data:

```bash
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
```

The seed command creates demo rooms, bookings, and users.

Demo admin:

```text
email: denderys32@gmail.com
password: password123
```

Demo users:

```text
email: user1@example.com
password: password123

email: user2@example.com
password: password123
```

## 5. Run the app in development

Start all backend services:

```bash
npm run dev
```

In a second terminal, start the frontend:

```bash
npm run dev:frontend
```

Open:

```text
http://localhost:5173
```

The frontend calls `/api`, and Vite proxies those requests to the API Gateway.

## Useful commands

Run a single backend service:

```bash
npm run start:gateway
npm run start:auth
npm run start:rooms
npm run start:bookings
```

Build frontend:

```bash
npm run build:frontend
```

Health check:

```text
http://localhost:3001/api/health
```

## Troubleshooting

If you see a database connection error, check:

- PostgreSQL is running.
- The database `booking_system` exists.
- `DATABASE_URL` in `.env` uses your local PostgreSQL user/password.

If services fail with `JWT_SECRET environment variable is required`, add `JWT_SECRET` to `.env`.

If frontend opens but API requests fail, make sure backend is running with `npm run dev`.
