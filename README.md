# HostelMate - Hostel Management System

HostelMate is a full-stack hostel management application built with the MERN stack. It provides separate dashboards and tools for hostel administrators and students.

## Features

### Students

- Sign in with credentials provided by hostel administration
- Change temporary password on first login
- View personal profile and allocated room
- Read hostel notices and food menus
- Submit complaints and track their status
- View payment history

### Administrators

- View hostel dashboard statistics
- Create, view, update, and remove student accounts
- Manage rooms and room allocations
- Manage complaints, payment records, notices, and food menus

## Account and authentication flow

There is no public registration page or signup API route. An administrator creates student accounts in **Manage Students** and assigns each a temporary password. The backend hashes the password with bcrypt, assigns the `student` role, and marks the account as requiring a password change. The student logs in with the issued credentials and is prompted to choose a new password.

Students and administrators use the same email/password login page. The backend verifies credentials and issues a JWT containing the user id and role. The frontend uses the role to route the user to the appropriate dashboard. Protected API routes verify the JWT, and administrator routes also check the role on the server.

The first administrator must be provisioned through a trusted setup process. There is no seed script or default admin account in this repository. The `/api/auth/create-admin` endpoint requires an existing authenticated admin, so it cannot create the first admin.

Authentication uses JWT and bcrypt. **Google OAuth is not included.**

## Technology

- Frontend: React, React Router, Vite, JavaScript, CSS
- Backend: Node.js, Express
- Database: MongoDB and Mongoose
- Authentication: JSON Web Tokens (JWT) and bcrypt

## Project structure

```text
HostelMate/
├── backend/
│   ├── config/       # MongoDB connection
│   ├── controllers/  # API handlers and application logic
│   ├── middleware/   # JWT authentication and role checks
│   ├── models/       # Mongoose schemas
│   ├── routes/       # Express API routes
│   └── index.js      # Express app setup and startup
├── client/
│   ├── src/
│   │   ├── api/      # Frontend API request functions
│   │   ├── context/  # Shared authentication state
│   │   ├── layouts/  # Admin and student layouts
│   │   ├── pages/    # Login, admin, and student pages
│   │   └── components/
│   └── vite.config.js
├── PROJECT_GUIDE.md  # Detailed end-to-end architecture and data-flow guide
└── README.md
```

## Data flow overview

1. A React page calls a function in `client/src/api/api.js`.
2. The API helper sends an HTTP request to the Express backend and includes `Authorization: Bearer <JWT>` for authenticated requests.
3. Express routes the request to middleware and then to a controller.
4. Authentication middleware verifies the JWT. Admin-only routes additionally use role middleware.
5. The controller reads or writes MongoDB through a Mongoose model and returns JSON.
6. The frontend updates its state and renders the returned information.

For a full explanation of JWT issuance and verification, authorization, account workflows, models, and API routes, see [PROJECT_GUIDE.md](PROJECT_GUIDE.md).

## Run locally

Requirements: Node.js, npm, and a MongoDB database.

Run the backend and frontend in separate terminals.

### Backend

```bash
cd backend
npm install
```

Create `backend/.env`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
JWT_EXPIRES_IN=7d
```

Start the API:

```bash
npm start
```

The backend defaults to `http://localhost:5000`.

### Frontend

In another terminal:

```bash
cd client
npm install
```

Create `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the client:

```bash
npm run dev
```

Vite normally serves the app at `http://localhost:5173`.

Do not commit `.env` files or secrets. The backend CORS allowlist is configured in `backend/index.js`; update it to include the deployed frontend origin. Set `VITE_API_URL` to the deployed API URL (including `/api`) when building the production client.

## Useful commands

From `client/`:

```bash
npm run dev      # start development server
npm run build    # create production build
npm run lint     # run ESLint
npm run preview  # preview production build locally
```

From `backend/`:

```bash
npm start        # start Express API
```

## Current scope and limitations

- The first admin account requires trusted manual provisioning; no seed script is included.
- The first-login password change is prompted by the client. Backend middleware does not yet block all other protected API requests until the password is changed.
- The student payment action marks a record as paid in MongoDB. It is not connected to a payment gateway.
- Room allocation and room occupancy updates are separate database writes.
- JWTs are stored in browser `localStorage` and are not revoked server-side on logout.

## Author

**Bhargav Reddy Karre**  
B.Tech - Artificial Intelligence & Machine Learning  
[Email](mailto:bhargavchinnu25@gmail.com) · [LinkedIn](https://www.linkedin.com/in/bhargav-reddy-7688652b4/) · [GitHub](https://github.com/BHARGAV3009)
