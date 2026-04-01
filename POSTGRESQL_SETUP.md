# PostgreSQL Migration Guide for AUTO_JAM

## Prerequisites

Before running migrations, you need to set up PostgreSQL on your system.

### Step 1: Install PostgreSQL

**Windows:**
1. Download PostgreSQL from: https://www.postgresql.org/download/windows/
2. Run the installer (PostgreSQL 15+ recommended)
3. Remember your password for the `postgres` user
4. Install pgAdmin (optional, for GUI management)

**Mac:**
```bash
brew install postgresql@15
```

**Linux (Ubuntu):**
```bash
sudo apt-get install postgresql postgresql-contrib
```

### Step 2: Create Database and User

After PostgreSQL is installed, run these commands:

```bash
# Connect to PostgreSQL (opens psql shell)
psql -U postgres

# In psql, run:
CREATE DATABASE auto_jam;
CREATE USER auto_jam_user WITH PASSWORD 'your_secure_password';
ALTER ROLE auto_jam_user SET client_encoding TO 'utf8';
ALTER ROLE auto_jam_user SET default_transaction_isolation TO 'read committed';
ALTER ROLE auto_jam_user SET default_transaction_deferrable TO on;
ALTER ROLE auto_jam_user SET default_transaction_read_only TO off;
GRANT ALL PRIVILEGES ON DATABASE auto_jam TO auto_jam_user;
\q  # Exit psql
```

### Step 3: Update .env File

Update the `DATABASE_URL` in your `.env` file:

```env
DATABASE_URL="postgresql://auto_jam_user:your_secure_password@localhost:5432/auto_jam"
```

### Step 4: Run Migrations

```bash
npm run prisma:migrate
```

---

## Quick Setup (Local Development)

For local development, you can use the default PostgreSQL setup:

```bash
# Default connection string (postgres user)
DATABASE_URL="postgresql://postgres:password@localhost:5432/auto_jam"
```

### Using Docker (Optional)

If you have Docker installed, you can run PostgreSQL in a container:

```bash
docker run --name auto_jam_postgres \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=password \
  -e POSTGRES_DB=auto_jam \
  -p 5432:5432 \
  -d postgres:15
```

---

## Troubleshooting

### Connection Refused
- Ensure PostgreSQL is running
- Check if port 5432 is not blocked
- Verify credentials in `.env`

### Database Does Not Exist
```bash
psql -U postgres -c "CREATE DATABASE auto_jam;"
```

### Port Already in Use
Change the port in `.env`:
```env
DATABASE_URL="postgresql://postgres:password@localhost:5433/auto_jam"
```

Then start PostgreSQL on port 5433.

---

## Available npm Scripts

```bash
npm run prisma:generate   # Generate Prisma Client
npm run prisma:migrate    # Run migrations
npm run prisma:studio     # Open Prisma Studio (GUI)
```

---

## Next Steps

After PostgreSQL is set up and running:

1. Update your `.env` file with correct credentials
2. Run: `npm run prisma:migrate`
3. Run: `npm run start:dev`
4. Visit: http://localhost:3000

---

**Default Admin Credentials:**
- Email: `admin@autojam.uz`
- Password: `admin123`

**Note:** Change these in production!

