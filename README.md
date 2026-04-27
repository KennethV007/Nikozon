# Nikozon

This is a React storefront project with a small Node/Express backend for auth and orders.

## What It Does

- Login and register users
- Save users to `server/data/users.json`
- Let logged-in users add items to a cart
- Save checkout orders to `server/data/orders.json`
- Show the logged-in user name in the UI

## Project Structure

- `src/` - React frontend
- `server/` - Express backend and JSON data files
- `server/data/users.json` - saved user accounts
- `server/data/orders.json` - saved orders

## Setup

Install dependencies:

```powershell
npm install
```

Install backend packages if needed:

```powershell
npm install express cors
```

## Run The App

Start the backend:

```powershell
npm run server
```

Start the frontend:

```powershell
npm start
```

## Backend Routes

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/orders`
- `GET /api/health`

## Notes

- This project stores data in JSON files for learning.
- Passwords are currently stored in plain text for simplicity.
- For a real app, passwords should be hashed and stored securely.
