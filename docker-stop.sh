#!/bin/bash

# Docker Compose stop script for CICD project
echo "Stopping CICD project containers..."

# Stop all services
docker-compose down

echo "✅ All containers stopped!"
echo ""
echo "To remove volumes as well: docker-compose down -v"
echo "To remove images as well: docker-compose down --rmi all"
