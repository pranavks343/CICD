#!/bin/bash

# Deployment script for CICD project
# Usage: ./deploy.sh [staging|production]

set -e

ENVIRONMENT=${1:-staging}
GITHUB_REPOSITORY=${GITHUB_REPOSITORY:-"your-username/your-repo"}

echo "🚀 Deploying to $ENVIRONMENT environment..."

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Error: Docker is not running. Please start Docker and try again."
    exit 1
fi

# Check if required environment variables are set
if [ -z "$MYSQL_ROOT_PASSWORD" ] || [ -z "$MYSQL_USER" ] || [ -z "$MYSQL_PASSWORD" ] || [ -z "$JWT_SECRET" ]; then
    echo "❌ Error: Required environment variables are not set."
    echo "Please set: MYSQL_ROOT_PASSWORD, MYSQL_USER, MYSQL_PASSWORD, JWT_SECRET"
    exit 1
fi

# Export GitHub repository for Docker Compose
export GITHUB_REPOSITORY

case $ENVIRONMENT in
    "staging")
        echo "📦 Deploying to staging..."
        docker-compose -f docker-compose.staging.yml down --remove-orphans
        docker-compose -f docker-compose.staging.yml pull
        docker-compose -f docker-compose.staging.yml up -d
        
        echo "⏳ Waiting for services to be ready..."
        sleep 30
        
        # Health checks
        echo "🔍 Running health checks..."
        if curl -f http://localhost:8080/actuator/health > /dev/null 2>&1; then
            echo "✅ Backend is healthy"
        else
            echo "❌ Backend health check failed"
            exit 1
        fi
        
        if curl -f http://localhost:3000 > /dev/null 2>&1; then
            echo "✅ Frontend is healthy"
        else
            echo "❌ Frontend health check failed"
            exit 1
        fi
        
        echo "🎉 Staging deployment successful!"
        echo "🌐 Frontend: http://localhost:3000"
        echo "🔧 Backend: http://localhost:8080"
        ;;
        
    "production")
        echo "📦 Deploying to production..."
        docker-compose -f docker-compose.prod.yml down --remove-orphans
        docker-compose -f docker-compose.prod.yml pull
        docker-compose -f docker-compose.prod.yml up -d
        
        echo "⏳ Waiting for services to be ready..."
        sleep 60
        
        # Health checks
        echo "🔍 Running health checks..."
        if curl -f http://localhost:8080/actuator/health > /dev/null 2>&1; then
            echo "✅ Backend is healthy"
        else
            echo "❌ Backend health check failed"
            exit 1
        fi
        
        if curl -f http://localhost:80 > /dev/null 2>&1; then
            echo "✅ Frontend is healthy"
        else
            echo "❌ Frontend health check failed"
            exit 1
        fi
        
        echo "🎉 Production deployment successful!"
        echo "🌐 Frontend: http://localhost"
        echo "🔧 Backend: http://localhost:8080"
        ;;
        
    *)
        echo "❌ Error: Invalid environment. Use 'staging' or 'production'"
        echo "Usage: ./deploy.sh [staging|production]"
        exit 1
        ;;
esac

echo "📊 Deployment Summary:"
echo "Environment: $ENVIRONMENT"
echo "Repository: $GITHUB_REPOSITORY"
echo "Timestamp: $(date)"
echo ""
echo "To view logs: docker-compose -f docker-compose.$ENVIRONMENT.yml logs -f"
echo "To stop: docker-compose -f docker-compose.$ENVIRONMENT.yml down"
