# COMP 4002 Full Stack Development Project Plan

## Authors

- Patrick Arevalo
- Leann Mekler
- Chan Madut

## Project Theme

Community Events Management Platform

## Key Features

- Browsing Events
- Saved Events
- Organizer Events

### User Stories

- *"As a User, I want to be able to browse community events happening in my area, so that I know which events to go to."*
- *"As a User, I want to be able to see all the events I saved in a separate page so that I know which events I'm going to."*
- *"As a User, I want to be able to see events hosted by an organizer I support so that I can be more involved in their programming."*

## Feature Owners

- Browsing Events (Leann)
- Saved Events (Patrick)
- Organizer Events (Chan)

## Tech Stack

**Frontend**: TypeScript, React, Vite

**Backend**: TypeScript, Express, Prisma

**Database**: Neon (PostgreSQL)

**Auth**: Clerk

## Local Setup

To run the application on a local development environment, clone the repo to your machine:

```bash
git clone https://github.com/lmekler/fsd_project.git
```

Once cloned, run the following command in your project directory:

```bash
npm install
```

### Neon Set up

[Create a Neon account](https://neon.com/) and create a new Project to host the database. After the project has been created, select **"Prefer to wire it up yourself?"** and copy the `DATABASE_URL` and `DATABASE_URL_POOLED` variables. Create a `.env` file inside `apps/backend` and paste your copied Neon variables in the file.

### Clerk Set Up

[Create a Clerk account](https://clerk.com) and create a new Project. During set up, you can select different sign-in options. Once created, go to the **API** section, copy and paste your `CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY` to put in your `.env` file inside `apps/backend`. Only put your `CLERK_PUBLISHABLE_KEY` in your `.env` file inside `apps/frontend`.

### Environment Variables

Your `apps/frontend` should have a `.env` file with the following variables:

```env
VITE_API_BASE_URL=http://localhost:3000
CLERK_PUBLISHABLE_KEY=pk_test_key
```

Your `apps/backend` should have a `.env` file with the following variables:

```env
PORT=3000
FRONTEND_URL=http://localhost:5173

# Postgres - Neon
DATABASE_URL="sample_url"
DATABASE_URL_POOLED="sample_url"

# Clerk
CLERK_PUBLISHABLE_KEY=pk_test_key
CLERK_SECRET_KEY=sk_test_key
```

### Seeding the database

Before running the application, navigate to the backend directory:

```bash
cd apps/backend
```

Then, apply the migrations from Prisma:

```bash
npx prisma migrate dev
```

And run `prisma generate` to ensure the local application is up-to-date with types:

```bash
npx prisma generate
```

Finally, seed the database:

```bash
npx prisma db seed
```

### Running the application

To run the application, **run the following command at the project root**:

```bash
cd ../..
npm run dev
```
