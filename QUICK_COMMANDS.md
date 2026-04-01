# Quick Start Commands

## First Time Setup

```bash
# 1. Install PostgreSQL via Docker (easiest)
docker run --name auto_jam_postgres \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=password \
  -e POSTGRES_DB=auto_jam \
  -p 5432:5432 \
  -d postgres:15

# 2. Generate Prisma Client
npm run prisma:generate

# 3. Run migrations
npm run prisma:migrate

# 4. Start development server
npm run start:dev
```

## Regular Development Commands

```bash
# Start development server with auto-reload
npm run start:dev

# Build for production
npm run build

# Start production server
npm run start:prod

# Format code
npm run format

# Lint code
npm run lint
```

## Database Management

```bash
# View database in GUI (Prisma Studio)
npm run prisma:studio

# Reset database (WARNING: deletes all data!)
npm run prisma:reset

# Generate fresh Prisma Client
npm run prisma:generate

# Create and run new migration
npm run prisma:migrate

# Deploy existing migrations (production)
npm run prisma:migrate:prod
```

## PostgreSQL Commands

```bash
# Connect to database
psql -U postgres -d auto_jam

# List all databases
\l

# List all tables
\dt

# Exit psql
\q

# Backup database
pg_dump -U postgres auto_jam > backup.sql

# Restore database
psql -U postgres auto_jam < backup.sql
```

## Testing

```bash
# Run unit tests
npm test

# Run tests in watch mode
npm test:watch

# Run tests with coverage
npm test:cov

# Run e2e tests
npm run test:e2e
```

## Troubleshooting

```bash
# Check PostgreSQL is running
pg_isready -h localhost -p 5432

# Check what's on port 5432
netstat -ano | findstr :5432  # Windows
lsof -i :5432  # Mac/Linux

# View npm logs
npm run build 2>&1 | tail -50

# Clear npm cache
npm cache clean --force

# Reinstall dependencies
rm -rf node_modules
npm install --legacy-peer-deps
```

## Environment Variables

```bash
# View current env variables
cat .env

# Update PostgreSQL connection
# Edit .env and change DATABASE_URL:
# DATABASE_URL="postgresql://username:password@localhost:5432/auto_jam"
```

## Docker Commands (if using PostgreSQL in Docker)

```bash
# Start PostgreSQL container
docker start auto_jam_postgres

# Stop PostgreSQL container
docker stop auto_jam_postgres

# View container logs
docker logs auto_jam_postgres

# Access PostgreSQL in container
docker exec -it auto_jam_postgres psql -U postgres

# Remove container (WARNING: deletes data!)
docker rm auto_jam_postgres
```

## Useful Endpoints

```
GET    http://localhost:3000/                          # Health check
POST   http://localhost:3000/api/auth/login            # Admin login
POST   http://localhost:3000/api/auth/register         # Register admin
GET    http://localhost:3000/api/cars                  # Get all cars
POST   http://localhost:3000/api/cars                  # Create car
PATCH  http://localhost:3000/api/cars/:id              # Update car
DELETE http://localhost:3000/api/cars/:id              # Delete car
POST   http://localhost:3000/api/upload/image          # Upload image
```

## Default Credentials

```
Email:    admin@autojam.uz
Password: admin123
```

---

For detailed information, see:
- MIGRATION_COMPLETE.md
- POSTGRESQL_MIGRATION_GUIDE.md
- README_FINAL.md
