# CI/CD Pipeline Setup Guide

This guide explains the complete CI/CD implementation for the CICD project using GitHub Actions.

## 🚀 Pipeline Overview

### Workflows

1. **Main CI/CD Pipeline** (`.github/workflows/ci-cd.yml`)
   - Triggered on push to `main` and `develop` branches
   - Runs tests, builds Docker images, and deploys

2. **Security Scan** (`.github/workflows/security-scan.yml`)
   - Weekly security scans
   - Vulnerability detection with Trivy
   - CodeQL analysis

3. **Docker Release** (`.github/workflows/docker-release.yml`)
   - Triggered on version tags
   - Creates GitHub releases
   - Builds production images

## 📋 Prerequisites

### GitHub Repository Setup

1. **Enable GitHub Actions**
   - Go to repository Settings → Actions → General
   - Allow all actions and reusable workflows

2. **Set up Secrets**
   - Go to Settings → Secrets and variables → Actions
   - Add the following secrets:

```bash
# Required Secrets
MYSQL_ROOT_PASSWORD=your_mysql_password
MYSQL_USER=your_mysql_user
MYSQL_PASSWORD=your_mysql_password
JWT_SECRET=your_jwt_secret_key

# Optional (for advanced features)
SNYK_TOKEN=your_snyk_token
DOCKER_HUB_TOKEN=your_docker_hub_token
```

3. **Set up Environments**
   - Go to Settings → Environments
   - Create `staging` and `production` environments
   - Add protection rules as needed

## 🔧 Pipeline Stages

### 1. Test and Build Stage

**Triggers:**
- Push to `main` or `develop` branches
- Pull requests to `main`

**Actions:**
- ✅ Checkout code
- ✅ Set up Java 17 and Node.js 18
- ✅ Cache dependencies (Maven, npm)
- ✅ Run backend tests with MySQL service
- ✅ Run frontend tests with coverage
- ✅ Build frontend and backend
- ✅ Security scanning with Trivy
- ✅ Upload security results

### 2. Docker Build and Push Stage

**Triggers:**
- Only on push events (not PRs)

**Actions:**
- ✅ Build Docker images for backend and frontend
- ✅ Push to GitHub Container Registry (ghcr.io)
- ✅ Tag images with commit SHA and branch name
- ✅ Multi-platform builds (linux/amd64, linux/arm64)

### 3. Deployment Stages

**Staging Deployment:**
- Triggered on push to `develop` branch
- Uses `docker-compose.staging.yml`
- Deploys to staging environment

**Production Deployment:**
- Triggered on push to `main` branch
- Uses `docker-compose.prod.yml`
- Deploys to production environment

## 🐳 Docker Images

### Image Registry
- **Registry**: GitHub Container Registry (ghcr.io)
- **Organization**: Your GitHub username/organization
- **Images**:
  - `ghcr.io/username/repo-backend:latest`
  - `ghcr.io/username/repo-frontend:latest`

### Image Tags
- `latest` - Latest from main branch
- `develop` - Latest from develop branch
- `{commit-sha}` - Specific commit
- `v{version}` - Version tags

## 🚀 Deployment Options

### Option 1: Docker Compose (Recommended for small deployments)

**Staging:**
```bash
# Set environment variables
export GITHUB_REPOSITORY=your-username/your-repo
export MYSQL_ROOT_PASSWORD=your_password
export MYSQL_USER=your_user
export MYSQL_PASSWORD=your_password
export JWT_SECRET=your_jwt_secret

# Deploy
docker-compose -f docker-compose.staging.yml up -d
```

**Production:**
```bash
# Set environment variables
export GITHUB_REPOSITORY=your-username/your-repo
export MYSQL_ROOT_PASSWORD=your_secure_password
export MYSQL_USER=your_user
export MYSQL_PASSWORD=your_secure_password
export JWT_SECRET=your_secure_jwt_secret

# Deploy
docker-compose -f docker-compose.prod.yml up -d
```

### Option 2: Kubernetes (Recommended for production)

**Deploy to Kubernetes:**
```bash
# Apply all Kubernetes manifests
kubectl apply -f k8s/

# Check deployment status
kubectl get pods -n cicd-app
kubectl get services -n cicd-app
```

## 🔒 Security Features

### Automated Security Scanning
- **Trivy**: Container vulnerability scanning
- **CodeQL**: Static code analysis
- **Snyk**: Dependency vulnerability scanning
- **SARIF**: Security results uploaded to GitHub Security tab

### Secrets Management
- All sensitive data stored in GitHub Secrets
- Environment-specific configurations
- Base64 encoded secrets in Kubernetes

## 📊 Monitoring and Observability

### Health Checks
- **Backend**: `/actuator/health` endpoint
- **Frontend**: HTTP health check
- **Database**: MySQL ping check

### Logging
- Container logs available via Docker/Kubernetes
- Structured logging in Spring Boot
- Nginx access logs

## 🛠️ Local Development

### Running the Pipeline Locally

**Test the pipeline:**
```bash
# Install act (GitHub Actions runner)
brew install act

# Run the CI pipeline locally
act push

# Run specific job
act -j test-and-build
```

### Manual Docker Builds

**Build images locally:**
```bash
# Backend
docker build -t cicd-backend ./backend

# Frontend
docker build -t cicd-frontend ./frontend

# Run with Docker Compose
docker-compose up --build
```

## 🔄 Workflow Triggers

### Automatic Triggers
- **Push to main**: Full pipeline + production deployment
- **Push to develop**: Full pipeline + staging deployment
- **Pull Request**: Test and build only
- **Version tag**: Release workflow

### Manual Triggers
- **Workflow dispatch**: Manual trigger from GitHub UI
- **Repository dispatch**: External trigger via API

## 📈 Performance Optimizations

### Caching
- Maven dependencies cached
- npm dependencies cached
- Docker layer caching
- Build artifacts cached

### Parallel Execution
- Backend and frontend tests run in parallel
- Docker builds run in parallel
- Security scans run in parallel

## 🚨 Troubleshooting

### Common Issues

1. **Build Failures**
   - Check dependency versions
   - Verify test database connection
   - Review build logs

2. **Deployment Failures**
   - Verify environment variables
   - Check resource availability
   - Review deployment logs

3. **Security Scan Failures**
   - Update vulnerable dependencies
   - Review security advisories
   - Fix code quality issues

### Debug Commands

```bash
# Check workflow runs
gh run list

# View workflow logs
gh run view {run-id}

# Check container status
docker ps
kubectl get pods -n cicd-app

# View logs
docker-compose logs -f
kubectl logs -f deployment/backend -n cicd-app
```

## 📚 Next Steps

### Advanced Features to Add
1. **Blue-Green Deployment**
2. **Canary Releases**
3. **Database Migrations**
4. **Performance Testing**
5. **Load Testing**
6. **Monitoring Integration**
7. **Alerting**

### Integration Options
- **Slack Notifications**
- **Email Alerts**
- **JIRA Integration**
- **Monitoring Tools** (Prometheus, Grafana)
- **Log Aggregation** (ELK Stack)

## 🎯 Best Practices

1. **Branch Protection**: Enable branch protection rules
2. **Code Reviews**: Require PR reviews
3. **Testing**: Maintain high test coverage
4. **Security**: Regular dependency updates
5. **Documentation**: Keep documentation updated
6. **Monitoring**: Set up proper monitoring
7. **Backups**: Regular database backups
8. **Rollbacks**: Plan for quick rollbacks
