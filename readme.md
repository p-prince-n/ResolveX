# ResolveX -- Support Ticket Management System

ResolveX is a full-stack support ticket management application that
helps users raise support requests and track their progress while giving
administrators a central place to review tickets and manage their
status.

The application has separate **User** and **Admin** experiences with
role-based access control.

## Table of Contents

-   [Project Overview](#project-overview)
-   [Core Features](#core-features)
-   [Application Workflow](#application-workflow)
-   [Technology Stack](#technology-stack)
-   [Project Structure](#project-structure)
-   [Getting Started](#getting-started)
-   [Environment Variables](#environment-variables)
-   [Available Routes](#available-routes)
-   [API Overview](#api-overview)
-   [Authentication and Security](#authentication-and-security)
-   [Demo Credentials](#demo-credentials)
-   [Known Limitations and Incomplete
    Features](#known-limitations-and-incomplete-features)
-   [AI Assistance Disclosure](#ai-assistance-disclosure)

## Project Overview

Support requests are often difficult to organize when they are handled
through scattered messages or manual processes. ResolveX provides a
single system where users can submit support tickets and administrators
can manage those requests from an admin dashboard.

A user can create a ticket, view their submitted tickets, open an
individual ticket, and update or delete their own ticket where
permitted. An administrator can view the tickets submitted by users,
review their details, and update ticket statuses so users can track
progress.

## Core Features

### User

-   Sign up and log in.
-   Authenticate using Google sign-in.
-   Access a protected user dashboard.
-   Create support tickets with the required details.
-   View a list of their own tickets.
-   View an individual ticket.
-   Update or delete their own tickets, subject to backend rules.
-   View and update profile information.
-   Track ticket status changes made by an administrator.

### Admin

-   Access a protected admin dashboard.
-   View the users list.
-   View tickets submitted across the application.
-   Review ticket details.
-   Update ticket status.
-   Access and update the admin profile.

### Platform and Security

-   Role-based access for `USER` and `ADMIN`.
-   Protected frontend routes and backend endpoints.
-   JWT access and refresh token authentication.
-   Password hashing with bcrypt.
-   Firebase Authentication integration for Google sign-in, verified by
    Firebase Admin on the backend.
-   Request validation with Zod.
-   HTTP security headers with Helmet.
-   CORS configuration and cookie parsing.
-   API rate limiting with structured `429 Too Many Requests` responses.
-   MongoDB persistence through Mongoose.



## Database Seeding

ResolveX provides a database seeder to populate MongoDB with sample data for testing and demonstration purposes.

The seeder automatically creates:

| Collection | Records | Description |
|---|---:|---|
| Users | 11 | 1 Admin and 10 normal users |
| Tickets | 20 | Sample support tickets assigned to users |

### Seed Data Includes

- One administrator account and ten normal user accounts.
- Twenty realistic support tickets.
- Different ticket priorities: `LOW`, `MEDIUM`, and `HIGH`.
- Different ticket statuses: `OPEN`, `IN_PROGRESS`, and `RESOLVED`.
- Tickets distributed among all ten users.
- Password hashing using bcrypt.
- MongoDB ObjectId references between users and tickets.
- Duplicate prevention using MongoDB upsert operations.

### 1. Configure Environment Variables

Make sure your backend `.env` file contains your MongoDB connection string:

```env
MONGO_URI="your_mongodb_connection_string"
```

### 2. Install Dependencies

Navigate to the backend directory and install the required dependencies:

```bash
cd backend
npm install
npm install bcrypt dotenv mongoose
npm install -D tsx
```

### 3. Configure the Seed Script

Add the following command to the `scripts` section of your backend `package.json`:

```json
{
  "scripts": {
    "seed": "tsx src/seed/seed.ts"
  }
}
```

Make sure the seed file exists at:

```text
backend/
└── src/
    └── seed/
        └── seed.ts
```

### 4. Run the Seeder

Execute the following command from the backend directory:

```bash
npm run seed
```

The script connects to MongoDB, creates the administrator and user accounts, inserts sample tickets, and disconnects from the database.

### 5. Verify Seeded Data

After successful execution, open MongoDB Atlas or MongoDB Compass and check the following collections:

- `users` — 1 administrator and 10 normal users.
- `tickets` — 20 sample support tickets.

Each ticket is associated with its respective user through the `createdBy` field.

### Demo Credentials

The following credentials are available for newly created demo accounts:

| Account | Email | Password |
|---|---|---|
| Admin | `admin@resolvex.com` | `ResolveX@123` |
| User | `rahul@example.com` | `ResolveX@123` |

The same password is used for all seeded user accounts.

### Important Notes

- The seeder uses bcrypt to hash passwords before saving them.
- Existing demo accounts and tickets are not overwritten.
- Running the seeder multiple times does not create duplicate demo records.
- If you change existing seed data, `$setOnInsert` will not automatically update previously inserted records.
- Run the seeder only against development or demo databases.
- Never use the demo credentials in production.



## Application Workflow

``` mermaid
flowchart TD
    A[Visitor opens ResolveX] --> B{Has an account?}
    B -- No --> C[Sign up]
    B -- Yes --> D[Log in]
    C --> D
    D --> E{Authenticated role}
    E -- USER --> F[User Dashboard]
    E -- ADMIN --> G[Admin Dashboard]
    F --> H[Create Support Ticket]
    H --> I[Ticket saved in MongoDB]
    I --> J[User views ticket and current status]
    J --> K[Admin views all tickets]
    G --> K
    K --> L[Admin reviews ticket]
    L --> M[Admin updates ticket status]
    M --> N[Updated status is saved]
    N --> O[User views the latest ticket status]
```

### Ticket lifecycle

1.  A user registers or signs in.
2.  The user opens **Create Ticket** and submits a support request.
3.  The backend validates the request, associates it with the
    authenticated user, and stores it in MongoDB.
4.  The user can view their ticket in **My Tickets** and check its
    current status.
5.  An administrator signs in to the admin area and opens the tickets
    section.
6.  The administrator reviews the ticket and changes its status.
7.  The updated status is persisted by the backend.
8.  The user can see the latest status when viewing their tickets.

> The administrator is responsible for managing ticket progress. Users
> can track the status but cannot use the admin-only status update
> endpoint.

## Technology Stack

### Frontend

  -----------------------------------------------------------------------
  Technology                          Purpose
  ----------------------------------- -----------------------------------
  React 19                            Component-based user interface

  TypeScript                          Static typing

  Vite                                Development server and build
                                      tooling

  Tailwind CSS 4                      Utility-first styling

  Redux Toolkit                       Application state management

  React Redux                         React bindings for Redux

  React Router                        Client-side routing

  Axios                               HTTP requests to the backend

  Firebase                            Google sign-in on the client

  React Hook Form                     Form state management

  Zod                                 Form and data validation

  Framer Motion                       UI animations and transitions

  Lucide React / React Icons          Icons

  react-phone-number-input /          Phone number input and handling
  libphonenumber-js                   
  -----------------------------------------------------------------------

### Backend

  Technology           Purpose
  -------------------- -----------------------------------------
  Node.js              JavaScript runtime
  Express 5            REST API framework
  TypeScript           Static typing
  MongoDB Atlas        Database
  Mongoose             MongoDB object modelling
  JWT                  Access and refresh token authentication
  bcrypt               Password hashing
  Firebase Admin SDK   Server-side Firebase token verification
  Zod                  Request validation
  Helmet               HTTP security headers
  CORS                 Cross-origin access configuration
  cookie-parser        Cookie parsing
  express-rate-limit   API rate limiting
  dotenv               Environment configuration
  tsx                  TypeScript execution during development

## Project Structure

The repository is organized into separate frontend and backend
applications:

``` text
ResolveX/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── redux/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── types/
│   │   └── ...
│   ├── .env.example
│   └── package.json
│
├── backend/
│   ├── config/
│   ├── controller/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── types/
│   ├── utils/
│   ├── validators/
│   ├── app.ts
│   ├── server.ts
│   ├── .env.example
│   └── package.json
│
└── README.md
```

*The tree above describes the main application areas. Exact filenames
and additional folders may differ slightly as the project evolves.*

## Getting Started

### Prerequisites

Install the following before running the project:

-   Node.js (use a current LTS release compatible with the project
    dependencies).
-   npm.
-   A MongoDB Atlas cluster or local MongoDB instance.
-   A Firebase project with Google Authentication enabled.
-   Git.

### 1. Clone the repository

``` bash
git clone https://github.com/p-prince-n/ResolveX.git
cd ResolveX
```

### 2. Configure and run the backend

``` bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory using the template in
the [Backend Environment Variables](#backend-environment-variables)
section.

Start the backend using the development script configured in
`backend/package.json`:

``` bash
npm run dev
```

If the project uses a different script name, check the `scripts` section
of `backend/package.json` and use the corresponding command.

The supplied server configuration uses port `5000` by default. The
health endpoint is:

``` text
GET http://localhost:5000/api/health
```

Expected response:

``` json
{
  "success": true,
  "message": "Support Ticket API is running"
}
```

### 3. Configure and run the frontend

Open a second terminal:

``` bash
cd frontend
npm install
```

Create a `.env` file in the `frontend` directory using the template in
the [Frontend Environment Variables](#frontend-environment-variables)
section.

Start the Vite development server:

``` bash
npm run dev
```

Open the local URL printed by Vite. The configured client origin in the
provided backend environment is `http://localhost:5173`.

### 4. Build for production

Run the following from each application directory:

``` bash
npm run build
```

For linting, if the script is available in the relevant `package.json`:

``` bash
npm run lint
```

## Environment Variables

Do not commit real `.env` files, passwords, API keys, private keys, or
token secrets. Use placeholders in documentation and keep actual values
in your local environment or deployment provider's secret manager.

### Frontend Environment Variables

Create `frontend/.env`:

``` env
VITE_FIREBASE_API_KEY="your_firebase_web_api_key"
VITE_FIREBASE_AUTH_DOMAIN="your_firebase_auth_domain"
VITE_FIREBASE_PROJECT_ID="your_firebase_project_id"
VITE_FIREBASE_STORAGE_BUCKET="your_firebase_storage_bucket"
VITE_FIREBASE_MESSAGING_SENDER_ID="your_firebase_messaging_sender_id"
VITE_FIREBASE_APP_ID="your_firebase_app_id"
VITE_FIREBASE_MEASUREMENT_ID="your_firebase_measurement_id"

VITE_API_URL="http://localhost:5000/api"
```

Replace the Firebase values with the configuration from your Firebase
project's web app. Set `VITE_API_URL` to the backend API base URL for
your environment.

### Firebase Client Configuration (`client/src/utils/firebase.ts`)

The frontend initializes Firebase using Vite environment variables. The Firebase web configuration belongs in the client application and is used for Google sign-in. Create `client/src/utils/firebase.ts` (or keep the equivalent file at your existing frontend path) with the following implementation:

```ts
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
```

The values are read from the `VITE_FIREBASE_*` variables in the frontend `.env` file. The Firebase web API key and other web-app configuration values are intended to be available to the browser; protect the Firebase project with appropriate Authentication settings, authorized domains, and security rules. **Never place Firebase Admin service-account credentials or private keys in frontend code or `VITE_` variables.** The backend uses `FIREBASE_SERVICE_ACCOUNT_BASE64` for trusted server-side token verification.

### Backend Environment Variables

Create `backend/.env`:

``` env
NODE_ENV=development
PORT=5000

MONGO_URI="your_mongodb_connection_string"

JWT_ACCESS_SECRET="replace_with_a_long_random_access_secret"
JWT_REFRESH_SECRET="replace_with_a_different_long_random_refresh_secret"

ACCESS_TOKEN_EXPIRES_IN=900
REFRESH_TOKEN_EXPIRES_IN=604800

CLIENT_URL="http://localhost:5173"
COOKIE_SAME_SITE=lax

FIREBASE_SERVICE_ACCOUNT_BASE64="your_base64_encoded_firebase_service_account_json"
```

  -----------------------------------------------------------------------
  Variable                            Description
  ----------------------------------- -----------------------------------
  `NODE_ENV`                          Runtime environment, such as
                                      `development` or `production`

  `PORT`                              Port on which the API server
                                      listens

  `MONGO_URI`                         MongoDB connection string

  `JWT_ACCESS_SECRET`                 Secret used to sign access tokens

  `JWT_REFRESH_SECRET`                Separate secret used to sign
                                      refresh tokens

  `ACCESS_TOKEN_EXPIRES_IN`           Access token lifetime in seconds;
                                      the supplied value is 900 seconds

  `REFRESH_TOKEN_EXPIRES_IN`          Refresh token lifetime in seconds;
                                      the supplied value is 604800
                                      seconds

  `CLIENT_URL`                        Allowed frontend origin for CORS

  `COOKIE_SAME_SITE`                  SameSite cookie policy

  `FIREBASE_SERVICE_ACCOUNT_BASE64`   Base64-encoded Firebase Admin
                                      service-account JSON used by the
                                      backend
  -----------------------------------------------------------------------

**Firebase Admin setup:** In Firebase Console, create or use a service
account and securely provide its JSON configuration to the backend in
the format expected by the application. Never put the service-account
private key in frontend variables or commit it to Git.

### Convert the Firebase Service Account JSON to Base64

The backend expects the Firebase Admin service-account JSON as a Base64
string in `FIREBASE_SERVICE_ACCOUNT_BASE64`. In Firebase Console, open
**Project settings → Service accounts → Generate new private key** and
save the downloaded JSON file locally, for example as
`serviceAccountKey.json`.

Keep this file private. Do not commit it to Git, upload it to a public
website, or share the generated Base64 value. **Base64 is encoding, not
encryption.**

#### Windows PowerShell

Run this command from the directory containing `serviceAccountKey.json`:

```powershell
$base64 = [Convert]::ToBase64String([IO.File]::ReadAllBytes(".\\serviceAccountKey.json"))
$base64 | Set-Clipboard
```

The Base64 value is copied to your clipboard. Paste it into `backend/.env`:

```env
FIREBASE_SERVICE_ACCOUNT_BASE64="paste_the_base64_value_here"
```

#### macOS

```bash
base64 < serviceAccountKey.json | tr -d '\\n' | pbcopy
```

This copies the encoded value to your clipboard.

#### Linux

```bash
base64 -w 0 serviceAccountKey.json | xclip -selection clipboard
```

If `xclip` is unavailable, print the value in the terminal with:

```bash
base64 -w 0 serviceAccountKey.json
```

After updating the environment variable, restart the backend so it loads
the new value. Keep the original JSON file in a secure location and
remove unnecessary local copies.

**Deployment note:** For production, configure the frontend origin, API
URL, cookie settings, MongoDB connection, Firebase credentials, and
secure token secrets for the deployed environment. Cross-site cookies
may require `SameSite=None` and `Secure=true` over HTTPS; confirm the
application's cookie configuration before deployment.

## Available Routes

### Public and authentication routes

  Path        Description
  ----------- -------------------
  `/signup`   User registration
  `/login`    User login

### Admin frontend routes

  Path                 Description
  -------------------- ---------------------------------
  `/admin/dashboard`   Admin overview
  `/admin/profile`     Admin profile
  `/admin/users`       User management
  `/admin/tickets`     View and manage support tickets

### User frontend routes

  Path                    Description
  ----------------------- ----------------------------------
  `/user/dashboard`       User overview
  `/user/profile`         User profile
  `/user/create-ticket`   Submit a new support ticket
  `/user/tickets`         View and track submitted tickets

These are frontend application routes. Backend API endpoints are listed
separately below.

## API Overview

The backend mounts its API route groups under `/api`.

### Health

  Method   Endpoint        Access   Description
  -------- --------------- -------- ------------------------
  `GET`    `/api/health`   Public   Check API availability

### Authentication -- `/api/auth`

  ----------------------------------------------------------------------------
  Method            Endpoint               Access            Description
  ----------------- ---------------------- ----------------- -----------------
  `POST`            `/api/auth/register`   Public            Register an
                                                             account

  `POST`            `/api/auth/login`      Public            Log in

  `POST`            `/api/auth/refresh`    Refresh token     Refresh
                                                             authentication
                                                             tokens

  `POST`            `/api/auth/logout`     Authenticated     Log out

  `GET`             `/api/auth/me`         Authenticated     Get the current
                                                             user

  `POST`            `/api/auth/google`     Public            Authenticate
                                                             using Firebase
                                                             Google sign-in

  `PATCH`           `/api/auth/me`         Authenticated     Update the
                                                             current user's
                                                             profile
  ----------------------------------------------------------------------------

### Tickets -- `/api/tickets`

All ticket routes require authentication.

  ---------------------------------------------------------------------------------------
  Method            Endpoint                          Access            Description
  ----------------- --------------------------------- ----------------- -----------------
  `POST`            `/api/tickets`                    Authenticated     Create a ticket
                                                      user              

  `GET`             `/api/tickets/my-tickets`         Authenticated     Get the current
                                                      user              user's tickets

  `GET`             `/api/tickets/my-tickets/:id`     Authenticated     Get one of the
                                                      user              current user's
                                                                        tickets

  `PATCH`           `/api/tickets/my-tickets/:id`     Authenticated     Update one of the
                                                      user              current user's
                                                                        tickets

  `DELETE`          `/api/tickets/my-tickets/:id`     Authenticated     Delete one of the
                                                      user              current user's
                                                                        tickets

  `GET`             `/api/tickets/admin/all`          Admin             Get all tickets

  `PATCH`           `/api/tickets/admin/:id/status`   Admin             Update a ticket's
                                                                        status
  ---------------------------------------------------------------------------------------

### Admin user management -- `/api/admin`

  Method   Endpoint        Access   Description
  -------- --------------- -------- --------------------
  `GET`    `/api/admin/`   Admin    Get the users list

> Access labels describe the route middleware shown in the project
> configuration. Request validation, ownership checks, pagination, and
> allowed status transitions should be confirmed against the
> corresponding controller and service implementations.

## Authentication and Security

-   Passwords are hashed using bcrypt; plain-text passwords should never
    be stored.
-   JWT access and refresh tokens are used for session authentication.
-   Protected routes require authentication.
-   Admin-only operations are protected by role authorization
    middleware.
-   Firebase Google sign-in tokens are handled by the backend's Firebase
    Admin integration.
-   Zod validators are used on supported request routes.
-   Helmet adds common HTTP security headers.
-   CORS is configured to allow the configured client origin and
    credentials.
-   API-wide rate limiting is configured for 200 requests per 15
    minutes.
-   Authentication routes have an additional limit of 20 requests per 15
    minutes.
-   Rate-limit responses include a retry message and retry timing
    information.

These controls are part of the application implementation; production
security should still be reviewed and tested before real user data is
handled.

## Demo Credentials

No verified application-level demo user or admin credentials were
supplied with the project configuration. The MongoDB and Firebase
credentials are infrastructure secrets, **not demo login credentials**,
and must never be used as application login details.

To provide a demo:

1.  Register a normal user through `/signup`.
2.  Create an administrator account through a secure seed script or a
    controlled database setup process that assigns the `ADMIN` role.
3.  Share only dedicated demo account credentials, and ensure the
    accounts contain no real user data.

Fill in this section once demo accounts have been created:

  Account      Email                           Password
  ------------ ------------------------------- -----------------------
  Demo User    `your-demo-user@example.com`    `Set a demo password`
  Demo Admin   `your-demo-admin@example.com`   `Set a demo password`

Do not publish production credentials or reuse personal passwords.

## Known Limitations and Incomplete Features

The following items should be reviewed before presenting the project as
production-ready:

-   **Demo accounts:** Verified demo user and admin credentials still
    need to be created and added to this README.
-   **Live deployment details:** Production frontend and backend URLs
    have not been provided here.
-   **Notifications:** No real-time or email notification workflow for
    ticket status changes has been confirmed from the supplied
    implementation details.
-   **Ticket workflow:** The supplied API supports admin status updates.
    More advanced assignment, escalation, priority rules, SLA tracking,
    and status history are not documented as implemented.
-   **Testing:** Automated test coverage and CI results have not been
    provided. Add test instructions and results once verified.
-   **Production hardening:** Review cookie security, HTTPS, CORS
    origins, rate limits, secret rotation, logging, and database access
    rules before deployment.
-   **API documentation:** A generated Swagger/OpenAPI page has not been
    confirmed. The endpoint list above is based on the supplied route
    configuration.

Update this section as features are completed. Remove items that are no
longer limitations and avoid claiming functionality that has not been
tested.

## AI Assistance Disclosure

AI tools (including ChatGPT) were used to assist with parts of the
development workflow, such as code guidance, debugging, TypeScript error
resolution, UI refinement, and README documentation.

The project implementation, integration, configuration, and testing
should be reviewed and verified by the developer. AI-generated
suggestions were treated as assistance and should not be considered a
substitute for code review or security testing.

## License

No license information was supplied. Add a `LICENSE` file and update
this section if you intend to distribute the project under an
open-source license.
