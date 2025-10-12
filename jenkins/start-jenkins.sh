#!/bin/bash

# Jenkins CI/CD Setup Script
echo "🚀 Setting up Jenkins CI/CD environment..."

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Error: Docker is not running. Please start Docker and try again."
    exit 1
fi

# Create Jenkins directory
mkdir -p jenkins-data

# Set up environment variables
export JENKINS_SECRET=$(openssl rand -hex 16)
export JENKINS_AGENT_SECRET=$(openssl rand -hex 16)

echo "📝 Jenkins Secret: $JENKINS_SECRET"
echo "📝 Agent Secret: $JENKINS_AGENT_SECRET"

# Create .env file
cat > jenkins/.env << EOF
JENKINS_SECRET=$JENKINS_SECRET
JENKINS_AGENT_SECRET=$JENKINS_AGENT_SECRET
EOF

# Start Jenkins and related services
echo "🐳 Starting Jenkins services..."
cd jenkins
docker-compose up -d

# Wait for Jenkins to start
echo "⏳ Waiting for Jenkins to start..."
sleep 60

# Get Jenkins initial admin password
echo "🔑 Getting Jenkins initial admin password..."
JENKINS_PASSWORD=$(docker exec jenkins cat /var/jenkins_home/secrets/initialAdminPassword 2>/dev/null || echo "admin")

echo ""
echo "🎉 Jenkins setup complete!"
echo ""
echo "📊 Access Information:"
echo "Jenkins URL: http://localhost:8081"
echo "Username: admin"
echo "Password: $JENKINS_PASSWORD"
echo ""
echo "🔧 Additional Services:"
echo "SonarQube: http://localhost:9000 (admin/admin)"
echo "Nexus: http://localhost:8082 (admin/admin123)"
echo ""
echo "📋 Next Steps:"
echo "1. Open http://localhost:8081 in your browser"
echo "2. Login with admin/$JENKINS_PASSWORD"
echo "3. Install suggested plugins"
echo "4. Create admin user"
echo "5. Configure your pipeline"
echo ""
echo "🛠️ Useful Commands:"
echo "View logs: docker-compose logs -f"
echo "Stop services: docker-compose down"
echo "Restart: docker-compose restart"
