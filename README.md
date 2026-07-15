# FlyRank Authentication API

A simple Node.js authentication API built with Express.js, PostgreSQL, JWT, and bcrypt.

## Features

- User Registration
- User Login
- Password Hashing (bcrypt)
- JWT Authentication
- Protected Route
- PostgreSQL Database

## Tech Stack

- Node.js
- Express.js
- PostgreSQL
- bcrypt
- jsonwebtoken
- dotenv
- pg

## Installation

```bash
git clone <repository-url>
cd flyrank-auth-api
npm install
```

## Configure Environment

Create a `.env` file.

```env
PORT=3000

DB_USER=your_username
DB_PASSWORD=your_password
DB_HOST=localhost
DB_PORT=5432
DB_NAME=flyrank_auth

JWT_SECRET=your_secret
```

## Start Server

```bash
npm run dev
```

## API Endpoints

### Register

POST

```
/api/auth/register
```

### Login

POST

```
/api/auth/login
```

### Profile

GET

```
/api/auth/profile
```

Requires JWT token.

## Author

Ram Uttang Naidu