# Database Setup Guide

This guide will help you set up the PostgreSQL database for the Language Pro application.

## Option 1: Using Neon (Recommended - Serverless PostgreSQL)

1. **Create a Neon account and database:**
   - Go to [https://neon.tech](https://neon.tech)
   - Sign up for a free account
   - Create a new project
   - Copy your connection string (it will look like: `postgresql://user:password@host/database?sslmode=require`)

2. **Add DATABASE_URL to .env.local:**
   ```bash
   DATABASE_URL=postgresql://user:password@host/database?sslmode=require
   ```

## Option 2: Using Local PostgreSQL

1. **Install PostgreSQL:**
   - macOS: `brew install postgresql@14` or download from [postgresql.org](https://www.postgresql.org/download/)
   - Start PostgreSQL service: `brew services start postgresql@14`

2. **Create a database:**
   ```bash
   createdb Language Pro
   ```

3. **Add DATABASE_URL to .env.local:**
   ```bash
   DATABASE_URL=postgresql://localhost:5432/Language Pro
   ```

## Option 3: Using Docker PostgreSQL

1. **Run PostgreSQL in Docker:**
   ```bash
   docker run --name Language Pro-postgres -e POSTGRES_PASSWORD=password -e POSTGRES_DB=Language Pro -p 5432:5432 -d postgres:14
   ```

2. **Add DATABASE_URL to .env.local:**
   ```bash
   DATABASE_URL=postgresql://postgres:password@localhost:5432/Language Pro
   ```

## Setting Up the Database Schema

Once you have your DATABASE_URL configured:

1. **Push the schema to your database:**
   ```bash
   npm run db:push
   ```
   This will create all the necessary tables in your database.

2. **Seed the database with initial data:**
   ```bash
   npm run db:seed
   ```
   This will populate your database with:
   - Language courses (Spanish, Italian, French, Korean, German, Japanese, Russian)
   - Units and lessons for each course
   - Sample challenges and challenge options

## Verify Database Setup

1. **Open Drizzle Studio to view your database:**
   ```bash
   npm run db:studio
   ```
   This will open a web interface at `http://localhost:4983` where you can browse your database.

2. **Reset the database (if needed):**
   ```bash
   npm run db:reset
   ```
   This will clear all data from the database (useful for testing).

## Environment Variables

Make sure your `.env.local` file contains:

```env
# Database
DATABASE_URL=your_postgresql_connection_string

# Clerk Authentication (if using Clerk)
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key
CLERK_ADMIN_IDS=comma,separated,admin,user,ids

# Stripe (if using Stripe)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret

# App URL
NEXT_PUBLIC_URL=http://localhost:3000
```

## Troubleshooting

- **Connection errors**: Make sure your DATABASE_URL is correct and the database is accessible
- **Schema push fails**: Ensure you have proper permissions on the database
- **Seed fails**: Make sure the schema has been pushed first (`npm run db:push`)
