@echo off
echo Starting Online Shop Application...
echo.

REM Check if Docker is running
docker info >nul 2>&1
if errorlevel 1 (
    echo Docker is not running. Please start Docker and try again.
    exit /b 1
)

echo Docker is running
echo.

REM Build and start services
echo Building and starting services...
docker-compose up --build -d

REM Wait for database
echo Waiting for database to be ready...
timeout /t 10 /nobreak >nul

REM Run migrations
echo Running database migrations...
docker-compose exec -T app npx prisma migrate deploy

REM Seed database
echo Seeding database with sample data...
docker-compose exec -T app npm run prisma:seed

echo.
echo Application is ready!
echo.
echo Access the application at: http://localhost:3000
echo Database is running on: localhost:5432
echo.
echo To stop: docker-compose down
echo To view logs: docker-compose logs -f
pause
