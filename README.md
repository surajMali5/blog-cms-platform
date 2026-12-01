# Blog CMS Platform

A full stack MERN blog and content management system.

**Stack:** React (Vite) + Redux Toolkit, Node + Express, MongoDB (Mongoose), JWT auth, Firebase Storage for images.

## Features
- Public site: home, blogs list with search, category filter and pagination, single post with SEO tags, related posts and comments, categories, about, contact
- Auth: register, login, profile (avatar upload, password change), JWT protected routes
- Admin dashboard: posts CRUD with rich text editor, categories CRUD, users (role and delete), comment moderation, analytics charts
- Image upload through the API to Firebase Storage
- XSS safe rendering of post HTML using DOMPurify

## Setup

### 1. Requirements
Node 18+ and a running MongoDB (local or Atlas).

### 2. Install
```bash
npm run install-all
```

### 3. Configure the server
Edit `server/.env`:
- `MONGO_URI` and `JWT_SECRET`
- Firebase Admin values (Firebase console > Project settings > Service accounts > Generate new private key). Copy `project_id`, `client_email` and `private_key` into the matching variables. Keep the `\n` characters in `FIREBASE_PRIVATE_KEY` and wrap it in double quotes.
- `FIREBASE_STORAGE_BUCKET`, for example `your-project.appspot.com`

### 4. Configure the client (optional)
Copy `client/.env.example` to `client/.env`. The Firebase web values are optional because uploads go through the API.

### 5. Run
```bash
npm run dev
```
- Client: http://localhost:5173
- API: http://localhost:5000/api/health

## First admin
The first account you register automatically becomes the admin. Log in with it and open `/dashboard`. Create a category first, then create posts.

## API overview
| Method | Route | Access |
|---|---|---|
| POST | /api/auth/register, /api/auth/login | public |
| GET / PUT | /api/auth/me, /api/auth/profile | user |
| GET | /api/posts, /api/posts/:slug, /api/posts/:slug/related | public |
| GET | /api/posts/manage/all, /api/posts/stats/overview, /api/posts/id/:id | admin |
| POST | /api/posts/upload | user |
| POST / PUT / DELETE | /api/posts | admin |
| GET | /api/categories | public |
| POST / PUT / DELETE | /api/categories | admin |
| GET / POST | /api/comments/post/:postId | public / user |
| GET / PUT / DELETE | /api/comments | admin (delete also owner) |
| GET / PUT / DELETE | /api/users | admin |

## Production
```bash
npm run build
```
Serve `client/dist` with any static host and point `VITE_API_URL` at your API URL. Set `NODE_ENV=production` and `CLIENT_URL` on the server.
