#!/bin/bash

echo "🚀 Starting Online Shop Application..."
echo ""

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker and try again."
    exit 1
fi

echo "✓ Docker is running"
echo ""

# Build and start services
echo "📦 Building and starting services..."
docker-compose up --build -d

# Wait for database to be ready
echo "⏳ Waiting for database to be ready..."
sleep 10

# Run database migrations
echo "🔄 Running database migrations..."
docker-compose exec -T app npx prisma migrate deploy

# Seed the database
echo "🌱 Seeding database with sample data..."
docker-compose exec -T app npm run prisma:seed

echo ""
echo "✅ Application is ready!"
echo ""
echo "🌐 Access the application at: http://localhost:3000"
echo "📊 Database is running on: localhost:5432"
echo ""
echo "To stop the application, run: docker-compose down"
echo "To view logs, run: docker-compose logs -f"
