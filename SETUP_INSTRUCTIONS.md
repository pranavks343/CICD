# Health Vault System - Setup Instructions

This document provides step-by-step instructions to set up the complete Health Vault system with backend-frontend integration and MySQL database.

## Prerequisites

1. **Java 17 or higher** - for Spring Boot backend
2. **Node.js 16 or higher** - for React frontend
3. **MySQL 8.0 or higher** - for database
4. **Maven** - for building the backend (included with most Java installations)

## Database Setup

### Option 1: Using MySQL Server

1. **Install MySQL Server** (if not already installed)
   - Download from: https://dev.mysql.com/downloads/mysql/
   - Or use package manager:
     - macOS: `brew install mysql`
     - Ubuntu: `sudo apt install mysql-server`
     - Windows: Download and run the installer

2. **Start MySQL Service**
   ```bash
   # macOS with Homebrew
   brew services start mysql
   
   # Ubuntu/Linux
   sudo systemctl start mysql
   
   # Windows: Start MySQL service from Services app
   ```

3. **Create Database and User** (Optional - the app will create the database automatically)
   ```sql
   mysql -u root -p
   CREATE DATABASE healthvault_db;
   -- The application will handle table creation automatically
   ```

### Option 2: Using Docker (Recommended for Development)

```bash
# Run MySQL in Docker
docker run --name healthvault-mysql \
  -e MYSQL_ROOT_PASSWORD=password \
  -e MYSQL_DATABASE=healthvault_db \
  -p 3306:3306 \
  -d mysql:8.0

# Verify it's running
docker ps
```

## Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend/
   ```

2. **Update Database Configuration** (if needed)
   Edit `src/main/resources/application.properties`:
   ```properties
   # Update these if your MySQL setup is different
   spring.datasource.url=jdbc:mysql://localhost:3306/healthvault_db?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true
   spring.datasource.username=root
   spring.datasource.password=password
   ```

3. **Build and Run the Backend**
   ```bash
   # Build the project
   ./mvnw clean install
   
   # Run the application
   ./mvnw spring-boot:run
   ```

   The backend will start on `http://localhost:8080`

4. **Verify Backend is Running**
   ```bash
   # Check if the API is responding
   curl http://localhost:8080/api/users/count
   ```

## Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend/
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start the Development Server**
   ```bash
   npm run dev
   ```

   The frontend will start on `http://localhost:5173` (or `http://localhost:3000`)

## Testing the Integration

### 1. Access the Application
Open your browser and go to `http://localhost:5173` (or whatever port Vite shows)

### 2. Login with Test Users
The system comes with pre-populated test users:

**Admin User:**
- Email: `admin@healthvault.com`
- Password: `password123`

**Doctor User:**
- Email: `doctor@healthvault.com`
- Password: `password123`

**Nurse User:**
- Email: `nurse@healthvault.com`
- Password: `password123`

### 3. Test User Management
1. Login as an admin user
2. Navigate to "User Management" in the sidebar
3. You should see all users displayed in a table
4. The page will show a green indicator if connected to the backend/MySQL
5. You can filter users by role (Admin, Doctor, Nurse)

### 4. Verify Database Integration
1. **Check MySQL Database:**
   ```sql
   mysql -u root -p
   USE healthvault_db;
   SHOW TABLES;
   SELECT * FROM users;
   ```

2. **API Endpoints to Test:**
   ```bash
   # Get all users
   curl http://localhost:8080/api/users
   
   # Get users by role
   curl http://localhost:8080/api/users/role/doctor
   curl http://localhost:8080/api/users/role/nurse
   curl http://localhost:8080/api/users/role/admin
   
   # Test login
   curl -X POST http://localhost:8080/api/auth/login \
     -H "Content-Type: application/json" \
     -d '{"email":"admin@healthvault.com","password":"password123"}'
   ```

## Troubleshooting

### Backend Issues

1. **Port 8080 already in use:**
   - Change the port in `application.properties`: `server.port=8081`
   - Update the API URL in frontend: `src/services/api.js`

2. **MySQL Connection Error:**
   - Verify MySQL is running: `brew services list | grep mysql` (macOS)
   - Check credentials in `application.properties`
   - Ensure MySQL is accessible on port 3306

3. **Build Errors:**
   - Ensure Java 17+ is installed: `java -version`
   - Clean and rebuild: `./mvnw clean install -U`

### Frontend Issues

1. **CORS Errors:**
   - The backend is configured for CORS, but if issues persist, check the `SecurityConfig.java`

2. **API Connection Issues:**
   - The frontend will fallback to mock data if backend is unavailable
   - Check the backend status indicator on the Users page

3. **Build Issues:**
   - Delete `node_modules` and reinstall: `rm -rf node_modules && npm install`

## Architecture Overview

### Backend (Spring Boot)
- **Port:** 8080
- **Database:** MySQL (healthvault_db)
- **Key Endpoints:**
  - `/api/auth/login` - User authentication
  - `/api/auth/register` - User registration
  - `/api/users` - User management
  - `/api/users/role/{role}` - Users by role

### Frontend (React + Vite)
- **Port:** 5173
- **Framework:** React 18 with Vite
- **Styling:** Tailwind CSS
- **Key Features:**
  - Role-based authentication
  - Real-time backend connection status
  - Fallback to mock data when backend is offline
  - Responsive user management interface

### Database Schema
The application automatically creates these tables:
- `users` - Stores all user information (admins, doctors, nurses)

### Initial Data
The system automatically populates initial users on first run:
- 1 Admin user
- 2 Doctor users  
- 3 Nurse users
- 1 Additional admin user

## Next Steps

1. **Add More Features:**
   - User creation/editing interface
   - Password reset functionality
   - User activity logging

2. **Security Enhancements:**
   - JWT token authentication
   - Role-based API permissions
   - Password encryption improvements

3. **Database Optimizations:**
   - Add indexes for better performance
   - Implement database migrations
   - Add data validation constraints

4. **Monitoring:**
   - Add application health checks
   - Implement logging
   - Add performance metrics

## Support

If you encounter any issues:
1. Check the console logs in both frontend and backend
2. Verify all services are running on correct ports
3. Ensure database connectivity
4. Check the troubleshooting section above

The system is designed to be robust with fallbacks, so even if the backend is unavailable, the frontend will continue to work with mock data.
