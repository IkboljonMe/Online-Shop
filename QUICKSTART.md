# Quick Start Guide

## Prerequisites
- Docker Desktop installed and running
- Git (optional, for version control)

## Starting the Application

### Windows
Simply double-click `start.bat` or run:
```cmd
start.bat
```

### Linux/Mac
```bash
chmod +x start.sh
./start.sh
```

### Manual Start
```bash
# Start services
docker-compose up --build -d

# Wait 10 seconds for database to initialize

# Run migrations
docker-compose exec app npx prisma migrate deploy

# Seed database
docker-compose exec app npm run prisma:seed
```

## Accessing the Application

- **Web Interface:** http://localhost:3000
- **Database:** localhost:5432

## Stopping the Application

```bash
docker-compose down
```

## Viewing Logs

```bash
docker-compose logs -f
```

## Testing the API

### Get all products
```bash
curl http://localhost:3000/api/products
```

### Add to cart
```bash
curl -X POST http://localhost:3000/api/cart \
  -H "Content-Type: application/json" \
  -d '{"productId":"<product-id>","quantity":1}'
```

### Create order
```bash
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -d '{"customerName":"John Doe","customerEmail":"john@example.com"}'
```

## Troubleshooting

### Database connection issues
```bash
docker-compose down -v
docker-compose up --build
```

### Port already in use
Change ports in `docker-compose.yml`:
- App: Change `3000:3000` to `3001:3000`
- DB: Change `5432:5432` to `5433:5432`

## Development

### Install dependencies locally
```bash
npm install
```

### Run in development mode
```bash
# Start database only
docker-compose up db -d

# Run app locally
npm run dev
```

### Run tests
```bash
npm test
```

## Project Structure

```
online-shop/
├── app/              # Next.js pages and API routes
├── lib/              # Business logic and utilities
├── prisma/           # Database schema and migrations
├── tests/            # Unit tests
├── types/            # TypeScript definitions
└── docker-compose.yml
```

## Support

For issues or questions, refer to:
- README.md - Full documentation
- PROJECT_DOCUMENTATION.md - Course project documentation
