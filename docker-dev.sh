#!/bin/bash

# Development mode Docker Compose script
echo "Starting CICD project in development mode..."

# Start with logs following
docker-compose up --build

echo "Development mode stopped."
