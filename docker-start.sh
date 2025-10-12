#!/bin/bash

# Docker Compose startup script for CICD project
echo "Starting CICD project with Docker Compose..."

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "Error: Docker is not running. Please start Docker and try again."
    exit 1
fi

# Check if Docker Compose is available
if ! command -v docker-compose > /dev/null 2>&1; then
    echo "Error: Docker Compose is not installed. Please install Docker Compose and try again."
    exit 1
fi

# Build and start all services
echo "Building and starting all services..."
docker-compose up --build -d

# Wait for services to be healthy
echo "Waiting for services to be ready..."
echo "This may take a few minutes on first run..."

# Wait for MySQL to be ready
echo "Waiting for MySQL database..."
until docker-compose exec mysql mysqladmin ping -h "localhost" --silent; do
    echo "Waiting for MySQL to be ready..."
    sleep 5
done

# Wait for backend to be ready
echo "Waiting for backend service..."
until curl -f http://localhost:8080/actuator/health > /dev/null 2>&1; do
    echo "Waiting for backend to be ready..."
    sleep 5
done

echo "✅ All services are running!"
echo ""
echo "🌐 Frontend: http://localhost:3000"
echo "🔧 Backend API: http://localhost:8080"
echo "🗄️  MySQL: localhost:3306"
echo ""
echo "To view logs: docker-compose logs -f [service-name]"
echo "To stop: docker-compose down"
echo "To stop and remove volumes: docker-compose down -v"
