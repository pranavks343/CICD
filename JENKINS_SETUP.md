# Jenkins CI/CD Setup Guide

This guide explains how to set up and configure Jenkins for the CICD project with comprehensive CI/CD pipelines.

## 🚀 Quick Start

### Prerequisites
- Docker and Docker Compose installed
- Git repository access
- Basic understanding of Jenkins

### 1. Start Jenkins Environment

```bash
# Start Jenkins with all services
./jenkins/start-jenkins.sh
```

This will start:
- **Jenkins** (http://localhost:8081)
- **SonarQube** (http://localhost:9000)
- **Nexus Repository** (http://localhost:8082)

### 2. Access Jenkins

1. Open http://localhost:8081
2. Get initial password: `docker exec jenkins cat /var/jenkins_home/secrets/initialAdminPassword`
3. Install suggested plugins
4. Create admin user

## 🔧 Jenkins Configuration

### Pipeline Overview

The Jenkins pipeline includes:

1. **Code Checkout** - Git repository checkout
2. **Backend Build** - Maven build and test
3. **Frontend Build** - npm build and test
4. **Security Scan** - Dependency and container scanning
5. **Docker Build** - Multi-stage Docker builds
6. **Registry Push** - Push to Docker registry
7. **Deployment** - Staging/Production deployment
8. **Kubernetes** - K8s deployment (optional)

### Environment Variables

Configure these in Jenkins → Manage Jenkins → Configure System → Global Properties:

```bash
# Docker Registry
DOCKER_REGISTRY=your-docker-registry.com
DOCKER_IMAGE_BACKEND=your-registry/cicd-backend
DOCKER_IMAGE_FRONTEND=your-registry/cicd-frontend

# Application
APP_NAME=cicd-project
NAMESPACE=cicd-app
```

### Credentials Setup

Add these credentials in Jenkins → Manage Jenkins → Credentials:

1. **mysql-root-password** (Secret text)
2. **mysql-user** (Secret text)
3. **mysql-password** (Secret text)
4. **jwt-secret** (Secret text)
5. **docker-registry-credentials** (Username/Password)
6. **github-credentials** (Username/Password)

## 🐳 Docker Integration

### Docker-in-Docker Setup

Jenkins is configured with Docker-in-Docker support:

```yaml
volumes:
  - /var/run/docker.sock:/var/run/docker.sock
  - /usr/bin/docker:/usr/bin/docker
```

### Multi-stage Builds

The pipeline builds optimized Docker images:

```dockerfile
# Backend - Multi-stage build
FROM openjdk:17-jdk-slim as builder
# ... build steps
FROM openjdk:17-jre-slim
# ... runtime steps

# Frontend - Multi-stage build  
FROM node:18-alpine as builder
# ... build steps
FROM nginx:alpine
# ... serve steps
```

## 🔒 Security Features

### Automated Security Scanning

1. **Dependency Check** - OWASP dependency scanning
2. **Container Scan** - Trivy vulnerability scanning
3. **Code Quality** - SonarQube integration
4. **Secrets Management** - Jenkins credentials

### Security Plugins

- `dependency-check-jenkins-plugin`
- `aqua-security-scanner`
- `snyk-security-scanner`
- `sonar`

## 🚀 Deployment Options

### 1. Docker Compose Deployment

**Staging:**
```bash
docker-compose -f docker-compose.staging.yml up -d
```

**Production:**
```bash
docker-compose -f docker-compose.prod.yml up -d
```

### 2. Kubernetes Deployment

```bash
kubectl apply -f k8s/
kubectl rollout status deployment/backend -n cicd-app
```

### 3. Cloud Deployment

- **AWS**: EKS + ECR
- **Azure**: AKS + ACR
- **GCP**: GKE + GCR

## 📊 Monitoring and Notifications

### Slack Integration

Configure Slack notifications:

1. Install Slack plugin
2. Add Slack token to credentials
3. Configure channels and messages

### Email Notifications

Set up email notifications for:
- Build failures
- Deployment success/failure
- Security alerts

### Monitoring Plugins

- `monitoring` - System monitoring
- `build-timeout` - Build timeout management
- `warnings-ng` - Warning aggregation

## 🔄 Pipeline Stages

### Stage 1: Build and Test
- ✅ Code checkout
- ✅ Backend Maven build
- ✅ Frontend npm build
- ✅ Unit tests execution
- ✅ Coverage reports

### Stage 2: Security Scan
- ✅ Dependency vulnerability scan
- ✅ Container security scan
- ✅ Code quality analysis
- ✅ Security report generation

### Stage 3: Docker Build
- ✅ Multi-stage Docker builds
- ✅ Image optimization
- ✅ Multi-platform builds
- ✅ Image tagging

### Stage 4: Registry Push
- ✅ Docker registry authentication
- ✅ Image push to registry
- ✅ Tag management
- ✅ Cleanup old images

### Stage 5: Deployment
- ✅ Environment-specific deployment
- ✅ Health checks
- ✅ Rollback capability
- ✅ Blue-green deployment

## 🛠️ Advanced Configuration

### Blue-Green Deployment

```groovy
stage('Blue-Green Deployment') {
    steps {
        script {
            // Deploy to green environment
            sh 'kubectl apply -f k8s/green/'
            
            // Health check
            sh 'kubectl rollout status deployment/backend-green'
            
            // Switch traffic
            sh 'kubectl patch service backend-service -p \'{"spec":{"selector":{"version":"green"}}}\''
            
            // Cleanup blue
            sh 'kubectl delete -f k8s/blue/'
        }
    }
}
```

### Canary Deployment

```groovy
stage('Canary Deployment') {
    steps {
        script {
            // Deploy 10% traffic to canary
            sh 'kubectl apply -f k8s/canary/'
            
            // Monitor metrics
            sh 'sleep 300'
            
            // Check metrics
            sh 'curl -f http://canary-backend:8080/actuator/health'
            
            // Increase traffic to 50%
            sh 'kubectl patch service backend-service -p \'{"spec":{"selector":{"version":"canary"}}}\''
        }
    }
}
```

## 📈 Performance Optimization

### Build Optimization

1. **Parallel Execution**
   ```groovy
   parallel {
       stage('Backend Tests') { ... }
       stage('Frontend Tests') { ... }
   }
   ```

2. **Caching**
   ```groovy
   // Maven cache
   sh 'mvn dependency:go-offline'
   
   // npm cache
   sh 'npm ci --cache .npm'
   ```

3. **Docker Layer Caching**
   ```dockerfile
   # Copy package files first
   COPY package*.json ./
   RUN npm ci
   
   # Copy source code
   COPY . .
   ```

### Resource Management

```groovy
options {
    // Build timeout
    timeout(time: 30, unit: 'MINUTES')
    
    // Keep builds
    buildDiscarder(logRotator(numToKeepStr: '30'))
    
    // Parallel builds
    parallelsAlwaysFailFast()
}
```

## 🚨 Troubleshooting

### Common Issues

1. **Docker Permission Denied**
   ```bash
   sudo usermod -aG docker jenkins
   sudo systemctl restart jenkins
   ```

2. **Kubernetes Connection Failed**
   ```bash
   kubectl config view --raw > ~/.kube/config
   ```

3. **Build Timeout**
   - Increase timeout in pipeline
   - Optimize build steps
   - Use parallel execution

### Debug Commands

```bash
# View Jenkins logs
docker logs jenkins

# Check pipeline status
curl http://localhost:8081/job/cicd-project/api/json

# View build logs
curl http://localhost:8081/job/cicd-project/1/consoleText
```

## 📚 Best Practices

### 1. Pipeline Design
- Use declarative pipelines
- Implement proper error handling
- Use parallel execution
- Cache dependencies

### 2. Security
- Scan dependencies regularly
- Use secrets management
- Implement least privilege
- Monitor access logs

### 3. Monitoring
- Set up proper alerting
- Monitor build metrics
- Track deployment success
- Log aggregation

### 4. Maintenance
- Regular plugin updates
- Clean up old builds
- Monitor disk usage
- Backup configurations

## 🎯 Next Steps

### Advanced Features
1. **Multi-branch Pipelines**
2. **Pipeline as Code**
3. **Infrastructure as Code**
4. **GitOps Integration**
5. **Advanced Security Scanning**
6. **Performance Testing**
7. **Load Testing**
8. **Chaos Engineering**

### Integration Options
- **GitLab CI/CD**
- **Azure DevOps**
- **AWS CodePipeline**
- **GitHub Actions**
- **CircleCI**
- **Travis CI**

## 📞 Support

For issues and questions:
- Check Jenkins logs: `docker logs jenkins`
- Review pipeline console output
- Check plugin compatibility
- Update to latest LTS version
