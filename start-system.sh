#!/bin/bash

# Health Vault System Startup Script
# This script starts both the backend and frontend in the correct order

echo "🏥 Starting Health Vault System..."
echo "=================================="

# Function to check if a port is available
check_port() {
    local port=$1
    if lsof -Pi :$port -sTCP:LISTEN -t >/dev/null 2>&1; then
        return 1  # Port is in use
    else
        return 0  # Port is available
    fi
}

# Function to wait for backend to be ready
wait_for_backend() {
    echo "⏳ Waiting for backend to start..."
    local max_attempts=30
    local attempt=1
    
    while [ $attempt -le $max_attempts ]; do
        if curl -s http://localhost:8080/api/users/count >/dev/null 2>&1; then
            echo "✅ Backend is ready!"
            return 0
        fi
        echo "   Attempt $attempt/$max_attempts - Backend not ready yet..."
        sleep 2
        ((attempt++))
    done
    
    echo "❌ Backend failed to start within expected time"
    return 1
}

# Check if MySQL is running
echo "🔍 Checking MySQL connection..."
if ! mysql -u root -ppassword -e "SELECT 1;" >/dev/null 2>&1; then
    echo "⚠️  Warning: Cannot connect to MySQL with default credentials"
    echo "   Please ensure MySQL is running and credentials are correct"
    echo "   The system will work with mock data if MySQL is unavailable"
    echo ""
fi

# Check if required ports are available
echo "🔍 Checking required ports..."
if ! check_port 8080; then
    echo "❌ Port 8080 is already in use. Please stop the service using this port."
    exit 1
fi

if ! check_port 5173; then
    echo "⚠️  Port 5173 is in use. Frontend will try to use an alternative port."
fi

# Start backend
echo "🚀 Starting Backend (Spring Boot)..."
cd backend
if [ ! -f "mvnw" ]; then
    echo "❌ Maven wrapper not found. Please ensure you're in the correct directory."
    exit 1
fi

# Start backend in background
nohup ./mvnw spring-boot:run > ../backend.log 2>&1 &
BACKEND_PID=$!
echo "   Backend started with PID: $BACKEND_PID"
echo "   Logs: tail -f backend.log"

# Wait for backend to be ready
if wait_for_backend; then
    echo ""
    echo "🚀 Starting Frontend (React + Vite)..."
    cd ../frontend
    
    if [ ! -d "node_modules" ]; then
        echo "📦 Installing frontend dependencies..."
        npm install
    fi
    
    echo "   Starting development server..."
    echo "   Frontend will open in your browser automatically"
    echo ""
    
    # Start frontend
    npm run dev &
    FRONTEND_PID=$!
    
    echo "✅ System startup complete!"
    echo "=================================="
    echo "🔗 Frontend: http://localhost:5173"
    echo "🔗 Backend API: http://localhost:8080/api"
    echo "📊 Backend Health: http://localhost:8080/api/users/count"
    echo ""
    echo "📝 Test Login Credentials:"
    echo "   Admin: admin@healthvault.com / password123"
    echo "   Doctor: doctor@healthvault.com / password123" 
    echo "   Nurse: nurse@healthvault.com / password123"
    echo ""
    echo "📋 To stop the system:"
    echo "   kill $BACKEND_PID $FRONTEND_PID"
    echo "   or use Ctrl+C to stop frontend, then kill backend"
    echo ""
    echo "📄 View logs:"
    echo "   Backend: tail -f backend.log"
    echo "   Frontend: Check terminal output"
    
    # Save PIDs for easy cleanup
    echo "$BACKEND_PID" > .backend.pid
    echo "$FRONTEND_PID" > .frontend.pid
    
    # Wait for frontend to finish (user will Ctrl+C)
    wait $FRONTEND_PID
    
    # Cleanup backend when frontend stops
    echo ""
    echo "🛑 Stopping backend..."
    kill $BACKEND_PID 2>/dev/null
    rm -f .backend.pid .frontend.pid
    echo "✅ System stopped"
    
else
    echo "❌ Failed to start backend. Check backend.log for details."
    kill $BACKEND_PID 2>/dev/null
    exit 1
fi
