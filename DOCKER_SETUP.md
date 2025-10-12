# Docker Setup Guide

This guide explains how to run the CICD project using Docker Compose.

## Prerequisites

- Docker Desktop installed and running
- Docker Compose (included with Docker Desktop)
- At least 4GB of available RAM
- Ports 80, 3000, 8080, and 3306 available

## Quick Start

### Option 1: Production Mode (Recommended)
```bash
./docker-start.sh
```

### Option 2: Development Mode (with logs)
```bash
./docker-dev.sh
```

### Option 3: Manual Docker Compose
```bash
# Build and start all services
docker-compose up --build -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

## Services

The Docker Compose setup includes three services:

### 1. MySQL Database (`mysql`)
- **Image**: mysql:8.0
- **Port**: 3306
- **Database**: cicd
- **Root Password**: PRANAVk@28
- **Volume**: Persistent data storage

### 2. Spring Boot Backend (`backend`)
- **Port**: 8080
- **Health Check**: http://localhost:8080/actuator/health
- **Profile**: docker (uses application-docker.properties)
- **Dependencies**: MySQL database

### 3. React Frontend (`frontend`)
- **Ports**: 80 (primary), 3000 (alternative)
- **Built with**: Vite + React
- **Served by**: Nginx
- **Dependencies**: Backend service

## Access Points

- **Frontend**: http://localhost:3000 or http://localhost
- **Backend API**: http://localhost:8080
- **Database**: localhost:3306

## Useful Commands

### View Logs
```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f mysql
```

### Service Management
```bash
# Stop all services
./docker-stop.sh
# or
docker-compose down

# Stop and remove volumes (deletes database data)
docker-compose down -v

# Restart a specific service
docker-compose restart backend

# Rebuild a specific service
docker-compose up --build backend
```

### Database Access
```bash
# Connect to MySQL container
docker-compose exec mysql mysql -u root -p

# Backup database
docker-compose exec mysql mysqldump -u root -p cicd > backup.sql

# Restore database
docker-compose exec -T mysql mysql -u root -p cicd < backup.sql
```

### Development Commands
```bash
# Execute command in running container
docker-compose exec backend bash
docker-compose exec frontend sh

# View container status
docker-compose ps

# View resource usage
docker stats
```

## Troubleshooting

### Common Issues

1. **Port conflicts**: Make sure ports 80, 3000, 8080, 3306 are not in use
2. **MySQL connection issues**: Wait for health check to pass
3. **Frontend not loading**: Check if backend is healthy first
4. **Build failures**: Clear Docker cache with `docker system prune`

### Health Checks

The services include health checks:
- **MySQL**: `mysqladmin ping`
- **Backend**: `/actuator/health` endpoint
- **Frontend**: Nginx process check

### Logs Location

Logs are available through Docker Compose:
```bash
docker-compose logs [service-name]
```

## Configuration

### Environment Variables

Backend environment variables (set in docker-compose.yml):
- `SPRING_PROFILES_ACTIVE=docker`
- `SPRING_DATASOURCE_URL`
- `JWT_SECRET`
- `JWT_EXPIRATION`

### Volumes

- `mysql_data`: Persistent MySQL data storage

### Networks

All services run on the `cicd-network` bridge network for internal communication.

## Performance Notes

- First startup may take 5-10 minutes to download images and build
- Subsequent startups are much faster (1-2 minutes)
- Database data persists between container restarts
- Images are cached for faster rebuilds

## Production Considerations

For production deployment:

1. Use environment-specific configuration files
2. Set up proper secrets management
3. Configure proper logging
4. Set up monitoring and alerting
5. Use a reverse proxy (nginx/traefik)
6. Set up SSL certificates
7. Configure backup strategies
