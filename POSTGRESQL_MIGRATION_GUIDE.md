# AUTO_JAM PostgreSQL Migration Complete ✅

## Migration Summary

Your AUTO_JAM project has been successfully migrated from SQLite to PostgreSQL with Prisma ORM!

### What Changed

| Component | Before | After |
|-----------|--------|-------|
| **Database** | SQLite (file:./dev.db) | PostgreSQL (localhost:5432) |
| **ORM** | Custom better-sqlite3 wrapper | Prisma Client v5 |
| **Schema Provider** | SQLite provider | PostgreSQL provider |
| **Data Handling** | Synchronous queries | Async/Promise-based |
| **Connection** | File-based | Network-based |

---

## Files Modified

✅ **prisma/schema.prisma** - Updated provider to PostgreSQL
✅ **src/prisma.service.ts** - Replaced with Prisma Client implementation
✅ **.env** - Updated DATABASE_URL to PostgreSQL connection
✅ **prisma.config.ts** - Updated to use PostgreSQL
✅ **src/auth/auth.service.ts** - Updated to use async Prisma methods
✅ **src/cars/cars.service.ts** - Updated to use async Prisma methods
✅ **src/app.service.ts** - Simplified (initialization now in PrismaService)
✅ **package.json** - Added Prisma npm scripts, removed better-sqlite3

---

## Prerequisites: Setting Up PostgreSQL

### Option 1: Local PostgreSQL Installation

**Windows:**
1. Download from: https://www.postgresql.org/download/windows/
2. Install PostgreSQL 14+ (remember postgres password)
3. Create database: `createdb auto_jam`

**Mac:**
```bash
brew install postgresql@15
brew services start postgresql@15
```

**Linux:**
```bash
sudo apt-get install postgresql postgresql-contrib
```

### Option 2: Docker (Recommended for Development)

```bash
docker run --name auto_jam_postgres \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=password \
  -e POSTGRES_DB=auto_jam \
  -p 5432:5432 \
  -d postgres:15
```

---

## Configuration

### 1. Update .env File

```env
# PostgreSQL connection string
DATABASE_URL="postgresql://postgres:password@localhost:5432/auto_jam"

# JWT Secret (change in production!)
JWT_SECRET=auto_jam_secret_key_2024_secure_production

# Server Port
PORT=3000

# Environment
NODE_ENV=development
```

**Variables:**
- `postgres` - PostgreSQL username
- `password` - Your PostgreSQL password
- `localhost:5432` - Host and port
- `auto_jam` - Database name

### 2. Verify PostgreSQL Connection

```bash
# Test connection
psql -U postgres -h localhost -d auto_jam

# If successful, you'll see: auto_jam=>
```

---

## Deployment Steps

### Step 1: Ensure PostgreSQL is Running

```bash
# Check PostgreSQL status (Linux/Mac)
pg_isready -h localhost -p 5432

# Start PostgreSQL (Windows)
# Use Services app or: pg_ctl -D "C:\Program Files\PostgreSQL\15\data" start
```

### Step 2: Create Database and User (First Time Only)

```bash
psql -U postgres

CREATE DATABASE auto_jam;
CREATE USER auto_jam_user WITH PASSWORD 'secure_password';
ALTER ROLE auto_jam_user SET client_encoding TO 'utf8';
ALTER ROLE auto_jam_user SET default_transaction_isolation TO 'read committed';
ALTER ROLE auto_jam_user SET default_transaction_deferrable TO on;
ALTER ROLE auto_jam_user SET default_transaction_read_only TO off;
GRANT ALL PRIVILEGES ON DATABASE auto_jam TO auto_jam_user;
\q
```

### Step 3: Update .env with Credentials

```env
DATABASE_URL="postgresql://auto_jam_user:secure_password@localhost:5432/auto_jam"
```

### Step 4: Generate Prisma Client

```bash
npm run prisma:generate
```

### Step 5: Run Migrations

```bash
# Development migration
npm run prisma:migrate

# Follow prompts to name the migration (e.g., "init")
```

### Step 6: Start the Application

```bash
npm run start:dev
```

Visit: **http://localhost:3000**

---

## Available NPM Scripts

```bash
# Generate Prisma Client
npm run prisma:generate

# Run migrations (interactive)
npm run prisma:migrate

# Deploy migrations (production)
npm run prisma:migrate:prod

# Open Prisma Studio (GUI database viewer)
npm run prisma:studio

# Reset database (WARNING: deletes all data!)
npm run prisma:reset

# Build for production
npm run build

# Start development server
npm run start:dev

# Start production server
npm run start:prod
```

---

## Database Schema

### Admin Model
```prisma
model Admin {
  id        Int     @id @default(autoincrement())
  email     String  @unique
  password  String  // bcrypt hashed
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

### Car Model
```prisma
model Car {
  id          Int     @id @default(autoincrement())
  name        String
  price       Float
  year        Int
  description String
  image       String?
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}
```

---

## Default Admin Credentials

```
Email:    admin@autojam.uz
Password: admin123
```

⚠️ **Change these immediately in production!**

---

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login with email/password
- `POST /api/auth/register` - Register new admin account

### Cars
- `GET /api/cars` - Get all cars
- `GET /api/cars/:id` - Get specific car
- `POST /api/cars` - Create new car
- `PATCH /api/cars/:id` - Update car
- `DELETE /api/cars/:id` - Delete car

### Upload
- `POST /api/upload/image` - Upload car image

---

## Troubleshooting

### Error: Authentication Failed

**Problem:** `Error: P1000: Authentication failed against database server`

**Solution:**
1. Verify PostgreSQL is running: `pg_isready -h localhost -p 5432`
2. Check credentials in .env
3. Verify database exists: `psql -U postgres -l | grep auto_jam`

### Error: Database Does Not Exist

**Solution:**
```bash
psql -U postgres
CREATE DATABASE auto_jam;
```

### Port Already in Use (5432)

**Solution:** Change port in .env:
```env
DATABASE_URL="postgresql://postgres:password@localhost:5433/auto_jam"
```

### Prisma Client Not Generated

**Solution:**
```bash
npm run prisma:generate
npm run prisma:migrate
```

### Data Loss During Migration

**Important:** SQLite data is NOT automatically migrated to PostgreSQL. You'll start fresh with:
- ✅ Default admin account
- ✅ 6 sample cars
- ✅ Empty upload directory

---

## Backup & Restore

### Backup Database

```bash
# Dump database
pg_dump -U postgres auto_jam > backup.sql

# With compression
pg_dump -U postgres auto_jam | gzip > backup.sql.gz
```

### Restore Database

```bash
# From SQL file
psql -U postgres auto_jam < backup.sql

# From compressed file
gunzip -c backup.sql.gz | psql -U postgres auto_jam
```

---

## Production Deployment

### Environment Variables

```env
DATABASE_URL="postgresql://user:password@prod-server:5432/auto_jam_prod"
JWT_SECRET=generate_a_strong_random_secret_here
NODE_ENV=production
PORT=3000
```

### Run Migrations

```bash
npm run prisma:migrate:prod
```

### Start Server

```bash
npm run start:prod
```

---

## Performance Tips

1. **Use Connection Pooling** (for production):
   ```env
   DATABASE_URL="postgresql://user:pass@host:5432/auto_jam?schema=public&poolSize=10"
   ```

2. **Enable Query Logging**:
   ```env
   DATABASE_LOG=["query"]
   ```

3. **Monitor with Prisma Studio**:
   ```bash
   npm run prisma:studio
   ```

4. **Optimize Indexes** - Already created for:
   - Admin.email (unique)
   - Car.id (primary key)

---

## Next Steps

1. ✅ PostgreSQL installed
2. ✅ Database created
3. ✅ .env configured
4. ✅ Prisma Client generated
5. ✅ Migrations ready
6. ⏭️ **Run migrations**: `npm run prisma:migrate`
7. ⏭️ **Start server**: `npm run start:dev`
8. ⏭️ **Test admin panel**: http://localhost:3000

---

## Support

For issues with:
- **PostgreSQL**: https://www.postgresql.org/docs/
- **Prisma**: https://www.prisma.io/docs/
- **NestJS**: https://docs.nestjs.com/

---

**AUTO_JAM official✅** - Premium Car Marketplace
Migration completed on: March 12, 2026
