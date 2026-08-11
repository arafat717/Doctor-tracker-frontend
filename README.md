# Doctor Tracker

## Elevator Pitch

Doctor Tracker is a healthcare operations dashboard built for modern clinics and medical admin teams. It helps organizations manage doctors, patients, and performance metrics from a single secure workspace while keeping authentication, API state, and UI interactions efficient and easy to maintain. The app combines a professional admin interface with scalable data flow patterns to support operational oversight and faster decision-making in a clinical setting.

## Features

- Secure authentication flow with protected routes and access token handling
- Redux Toolkit-powered state management with persistence
- RTK Query data fetching for doctors, patients, and dashboard metrics
- Responsive admin dashboard for healthcare operations
- CRUD-style interactions for doctors and patients
- Clean UI built using Next.js, Tailwind design patterns, and reusable Shadcn-inspired components

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Redux Toolkit + RTK Query
- Redux Persist
- js-cookie for cookie-based auth state
- Zod + React Hook Form for validation
- Tailwind CSS
- Sonner for notifications

## Setup Guide

### Prerequisites

Before you begin, make sure you have the following installed:

- Node.js 18 or newer
- npm or another package manager
- A working backend API that exposes the authentication and healthcare endpoints

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd Doctor-tracker-frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root based on the example below:

```bash
cp .env.example .env
```

Example environment file:

```env
NEXT_PUBLIC_BASE_URL=http://localhost:5000/api
```

> The app expects a backend API URL so authentication and dashboard data requests can resolve correctly.

### 4. Run the app locally

```bash
npm run dev
```

Then open:

- http://localhost:3000

### 5. Production build

```bash
npm run build
npm run start
```

## System Architecture

The application follows a standard modern frontend architecture with a secure client-side state layer and API-driven data access patterns.

```mermaid
flowchart LR
    A[User Browser] --> B[Next.js App Router]
    B --> C[Protected Route Middleware]
    C --> D[Redux Store]
    D --> E[Auth Slice]
    D --> F[RTK Query API Layer]
    F --> G[Backend API]
    G --> H[Doctors / Patients / Dashboard Data]
    E --> I[Cookies / persisted auth state]
```

### Data flow overview

1. The user signs in from the login page.
2. The login mutation calls the backend auth endpoint.
3. The access token is saved in Redux and cookies for session continuity.
4. Protected routes check the presence of the token before allowing navigation.
5. RTK Query endpoints fetch doctor, patient, and overview data using the authenticated token.
6. The UI renders dashboards and management screens based on the normalized response payloads.

## Technical Decisions

### 1. Why Redux Toolkit over Context API

This project uses Redux Toolkit because the app has multiple layered concerns:

- shared auth state across protected pages
- API caching and invalidation via RTK Query
- persisted auth data across refreshes
- centralized async state handling for dashboard and CRUD operations

Context API can work for simple shared state, but it becomes harder to maintain once multiple request lifecycles and global data dependencies are involved. Redux Toolkit gives this application predictable state transitions and easier debugging.

### 2. Why RTK Query for API access

RTK Query was chosen to centralize data fetching and reduce repetitive fetch logic. Instead of manually writing loading, error, and cache management for each screen, the project reuses a consistent query layer for:

- authentication
- doctor records
- patient records
- dashboard summaries

This reduces boilerplate, improves cache consistency, and makes invalidation after create/update/delete actions cleaner and more reliable.

## Project Structure

```text
starter-pack-with-redux/
├── components/
│   ├── Common/
│   ├── Dashboard/
│   ├── module/
│   ├── shared/
│   └── ui/
├── redux/
│   ├── api/
│   ├── features/
│   └── hooks.ts
├── src/
│   ├── app/
│   ├── hooks/
│   ├── types/
│   └── utils/
├── public/
├── .env.example
├── package.json
├── README.md
└── tsconfig.json
```

## Visual Evidence

### Desktop view

![Desktop UI preview](public/images/login.jpg)

### Mobile view

![Mobile UI preview](public/images/otp.jpg)

> These preview images are included as visual references in the repository. For production documentation, replace them with final desktop and mobile application screenshots captured from the actual app UI.

## Notes

- The app is structured for a healthcare admin portal with an emphasis on operational visibility.
- Authentication is enforced using token checks and protected-route logic.
- The environment is configured for a backend API at `NEXT_PUBLIC_BASE_URL`.

## License

This project is intended for internal or educational use unless stated otherwise by the repository owner.
