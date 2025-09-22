#!/bin/bash

# Health Vault System Stop Script
# This script stops both backend and frontend processes

echo "🛑 Stopping Health Vault System..."
echo "================================="

# Function to kill process by PID file
kill_by_pid_file() {
    local pid_file=$1
    local service_name=$2
    
    if [ -f "$pid_file" ]; then
        local pid=$(cat "$pid_file")
        if kill -0 "$pid" 2>/dev/null; then
            echo "🛑 Stopping $service_name (PID: $pid)..."
            kill "$pid"
            sleep 2
            
            # Force kill if still running
            if kill -0 "$pid" 2>/dev/null; then
                echo "   Force stopping $service_name..."
                kill -9 "$pid"
            fi
            
            echo "✅ $service_name stopped"
        else
            echo "ℹ️  $service_name was not running"
        fi
        rm -f "$pid_file"
    else
        echo "ℹ️  No PID file found for $service_name"
    fi
}

# Stop processes using PID files
kill_by_pid_file ".frontend.pid" "Frontend"
kill_by_pid_file ".backend.pid" "Backend"

# Also try to kill by port (fallback)
echo "🔍 Checking for remaining processes..."

# Kill processes using port 8080 (backend)
BACKEND_PIDS=$(lsof -ti:8080 2>/dev/null)
if [ ! -z "$BACKEND_PIDS" ]; then
    echo "🛑 Found backend processes on port 8080, stopping..."
    echo "$BACKEND_PIDS" | xargs kill -9 2>/dev/null
fi

# Kill processes using port 5173 (frontend)
FRONTEND_PIDS=$(lsof -ti:5173 2>/dev/null)
if [ ! -z "$FRONTEND_PIDS" ]; then
    echo "🛑 Found frontend processes on port 5173, stopping..."
    echo "$FRONTEND_PIDS" | xargs kill -9 2>/dev/null
fi

# Clean up log files (optional)
read -p "🗑️  Remove log files? (y/N): " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    rm -f backend.log
    echo "✅ Log files removed"
fi

echo "✅ System stopped successfully"
echo "================================="
