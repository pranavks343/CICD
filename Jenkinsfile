pipeline {
    agent any
    
    environment {
        // Docker registry configuration
        DOCKER_REGISTRY = 'your-docker-registry.com'
        DOCKER_IMAGE_BACKEND = "${DOCKER_REGISTRY}/cicd-backend"
        DOCKER_IMAGE_FRONTEND = "${DOCKER_REGISTRY}/cicd-frontend"
        
        // Application configuration
        APP_NAME = 'cicd-project'
        NAMESPACE = 'cicd-app'
        
        // Database configuration
        MYSQL_ROOT_PASSWORD = credentials('mysql-root-password')
        MYSQL_USER = credentials('mysql-user')
        MYSQL_PASSWORD = credentials('mysql-password')
        JWT_SECRET = credentials('jwt-secret')
        
        // Docker credentials
        DOCKER_CREDENTIALS = credentials('docker-registry-credentials')
    }
    
    options {
        // Keep builds for 30 days
        buildDiscarder(logRotator(numToKeepStr: '30'))
        // Timeout after 30 minutes
        timeout(time: 30, unit: 'MINUTES')
        // Skip default checkout
        skipDefaultCheckout()
    }
    
    stages {
        stage('Checkout') {
            steps {
                script {
                    // Checkout code
                    checkout scm
                    
                    // Get commit information
                    env.GIT_COMMIT_SHORT = sh(
                        script: 'git rev-parse --short HEAD',
                        returnStdout: true
                    ).trim()
                    
                    env.GIT_BRANCH = sh(
                        script: 'git rev-parse --abbrev-ref HEAD',
                        returnStdout: true
                    ).trim()
                    
                    // Set image tags
                    if (env.GIT_BRANCH == 'main') {
                        env.IMAGE_TAG = 'latest'
                        env.DEPLOY_ENV = 'production'
                    } else if (env.GIT_BRANCH == 'develop') {
                        env.IMAGE_TAG = 'staging'
                        env.DEPLOY_ENV = 'staging'
                    } else {
                        env.IMAGE_TAG = "${env.GIT_COMMIT_SHORT}"
                        env.DEPLOY_ENV = 'development'
                    }
                }
                
                echo "Building ${APP_NAME} - Branch: ${env.GIT_BRANCH}, Commit: ${env.GIT_COMMIT_SHORT}"
            }
        }
        
        stage('Build Backend') {
            steps {
                script {
                    dir('backend') {
                        echo "Building Spring Boot backend..."
                        
                        // Build with Maven
                        sh '''
                            ./mvnw clean package -DskipTests
                        '''
                        
                        // Run tests
                        sh '''
                            ./mvnw test
                        '''
                    }
                }
            }
            post {
                always {
                    // Publish test results
                    publishTestResults testResultsPattern: 'backend/target/surefire-reports/*.xml'
                    // Publish coverage reports
                    publishCoverage adapters: [jacocoAdapter('backend/target/site/jacoco/jacoco.xml')]
                }
            }
        }
        
        stage('Build Frontend') {
            steps {
                script {
                    dir('frontend') {
                        echo "Building React frontend..."
                        
                        // Install dependencies
                        sh 'npm ci'
                        
                        // Run tests
                        sh 'npm test -- --coverage --watchAll=false'
                        
                        // Build application
                        sh 'npm run build'
                    }
                }
            }
            post {
                always {
                    // Publish test results
                    publishTestResults testResultsPattern: 'frontend/coverage/jest-junit.xml'
                    // Publish coverage reports
                    publishCoverage adapters: [jacocoAdapter('frontend/coverage/lcov.info')]
                }
            }
        }
        
        stage('Security Scan') {
            parallel {
                stage('Dependency Check') {
                    steps {
                        script {
                            dir('backend') {
                                // Maven dependency check
                                sh './mvnw org.owasp:dependency-check-maven:check'
                            }
                        }
                    }
                    post {
                        always {
                            // Publish dependency check results
                            dependencyCheckPublisher pattern: 'backend/target/dependency-check-report.json'
                        }
                    }
                }
                
                stage('Container Scan') {
                    steps {
                        script {
                            // Scan Docker images for vulnerabilities
                            sh '''
                                docker run --rm -v /var/run/docker.sock:/var/run/docker.sock \
                                    aquasec/trivy image --format json --output trivy-backend.json \
                                    ${DOCKER_IMAGE_BACKEND}:${IMAGE_TAG} || true
                                    
                                docker run --rm -v /var/run/docker.sock:/var/run/docker.sock \
                                    aquasec/trivy image --format json --output trivy-frontend.json \
                                    ${DOCKER_IMAGE_FRONTEND}:${IMAGE_TAG} || true
                            '''
                        }
                    }
                }
            }
        }
        
        stage('Build Docker Images') {
            steps {
                script {
                    // Build backend image
                    dir('backend') {
                        sh """
                            docker build -t ${DOCKER_IMAGE_BACKEND}:${IMAGE_TAG} .
                            docker tag ${DOCKER_IMAGE_BACKEND}:${IMAGE_TAG} ${DOCKER_IMAGE_BACKEND}:latest
                        """
                    }
                    
                    // Build frontend image
                    dir('frontend') {
                        sh """
                            docker build -t ${DOCKER_IMAGE_FRONTEND}:${IMAGE_TAG} .
                            docker tag ${DOCKER_IMAGE_FRONTEND}:${IMAGE_TAG} ${DOCKER_IMAGE_FRONTEND}:latest
                        """
                    }
                }
            }
        }
        
        stage('Push to Registry') {
            when {
                anyOf {
                    branch 'main'
                    branch 'develop'
                }
            }
            steps {
                script {
                    // Login to Docker registry
                    sh 'echo $DOCKER_CREDENTIALS_PSW | docker login $DOCKER_REGISTRY -u $DOCKER_CREDENTIALS_USR --password-stdin'
                    
                    // Push backend image
                    sh """
                        docker push ${DOCKER_IMAGE_BACKEND}:${IMAGE_TAG}
                        docker push ${DOCKER_IMAGE_BACKEND}:latest
                    """
                    
                    // Push frontend image
                    sh """
                        docker push ${DOCKER_IMAGE_FRONTEND}:${IMAGE_TAG}
                        docker push ${DOCKER_IMAGE_FRONTEND}:latest
                    """
                }
            }
        }
        
        stage('Deploy to Staging') {
            when {
                branch 'develop'
            }
            steps {
                script {
                    echo "Deploying to staging environment..."
                    
                    // Deploy using Docker Compose
                    sh """
                        export GITHUB_REPOSITORY=${DOCKER_IMAGE_BACKEND}
                        export MYSQL_ROOT_PASSWORD=${MYSQL_ROOT_PASSWORD}
                        export MYSQL_USER=${MYSQL_USER}
                        export MYSQL_PASSWORD=${MYSQL_PASSWORD}
                        export JWT_SECRET=${JWT_SECRET}
                        
                        docker-compose -f docker-compose.staging.yml down --remove-orphans
                        docker-compose -f docker-compose.staging.yml pull
                        docker-compose -f docker-compose.staging.yml up -d
                    """
                    
                    // Wait for deployment
                    sh 'sleep 30'
                    
                    // Health checks
                    sh '''
                        curl -f http://localhost:8080/actuator/health || exit 1
                        curl -f http://localhost:3000 || exit 1
                    '''
                }
            }
        }
        
        stage('Deploy to Production') {
            when {
                branch 'main'
            }
            steps {
                script {
                    echo "Deploying to production environment..."
                    
                    // Deploy using Docker Compose
                    sh """
                        export GITHUB_REPOSITORY=${DOCKER_IMAGE_BACKEND}
                        export MYSQL_ROOT_PASSWORD=${MYSQL_ROOT_PASSWORD}
                        export MYSQL_USER=${MYSQL_USER}
                        export MYSQL_PASSWORD=${MYSQL_PASSWORD}
                        export JWT_SECRET=${JWT_SECRET}
                        
                        docker-compose -f docker-compose.prod.yml down --remove-orphans
                        docker-compose -f docker-compose.prod.yml pull
                        docker-compose -f docker-compose.prod.yml up -d
                    """
                    
                    // Wait for deployment
                    sh 'sleep 60'
                    
                    // Health checks
                    sh '''
                        curl -f http://localhost:8080/actuator/health || exit 1
                        curl -f http://localhost:80 || exit 1
                    '''
                }
            }
        }
        
        stage('Kubernetes Deployment') {
            when {
                anyOf {
                    branch 'main'
                    branch 'develop'
                }
            }
            steps {
                script {
                    echo "Deploying to Kubernetes..."
                    
                    // Update image tags in Kubernetes manifests
                    sh """
                        sed -i 's|ghcr.io/your-username/cicd-project-backend:latest|${DOCKER_IMAGE_BACKEND}:${IMAGE_TAG}|g' k8s/backend-deployment.yaml
                        sed -i 's|ghcr.io/your-username/cicd-project-frontend:latest|${DOCKER_IMAGE_FRONTEND}:${IMAGE_TAG}|g' k8s/frontend-deployment.yaml
                    """
                    
                    // Apply Kubernetes manifests
                    sh '''
                        kubectl apply -f k8s/namespace.yaml
                        kubectl apply -f k8s/mysql-deployment.yaml
                        kubectl apply -f k8s/backend-deployment.yaml
                        kubectl apply -f k8s/frontend-deployment.yaml
                    '''
                    
                    // Wait for deployment
                    sh '''
                        kubectl rollout status deployment/backend -n cicd-app --timeout=300s
                        kubectl rollout status deployment/frontend -n cicd-app --timeout=300s
                    '''
                }
            }
        }
    }
    
    post {
        always {
            // Clean up Docker images
            sh '''
                docker system prune -f
                docker volume prune -f
            '''
            
            // Archive artifacts
            archiveArtifacts artifacts: '**/target/*.jar', fingerprint: true
            archiveArtifacts artifacts: '**/dist/**', fingerprint: true
        }
        
        success {
            script {
                if (env.DEPLOY_ENV == 'production') {
                    // Send success notification
                    slackSend(
                        channel: '#deployments',
                        color: 'good',
                        message: "✅ Production deployment successful!\n" +
                                "Application: ${APP_NAME}\n" +
                                "Branch: ${env.GIT_BRANCH}\n" +
                                "Commit: ${env.GIT_COMMIT_SHORT}\n" +
                                "Build: ${env.BUILD_URL}"
                    )
                }
            }
        }
        
        failure {
            script {
                // Send failure notification
                slackSend(
                    channel: '#deployments',
                    color: 'danger',
                    message: "❌ Deployment failed!\n" +
                            "Application: ${APP_NAME}\n" +
                            "Branch: ${env.GIT_BRANCH}\n" +
                            "Commit: ${env.GIT_COMMIT_SHORT}\n" +
                            "Build: ${env.BUILD_URL}\n" +
                            "Logs: ${env.BUILD_URL}console"
                )
            }
        }
        
        unstable {
            script {
                // Send unstable notification
                slackSend(
                    channel: '#deployments',
                    color: 'warning',
                    message: "⚠️ Build unstable!\n" +
                            "Application: ${APP_NAME}\n" +
                            "Branch: ${env.GIT_BRANCH}\n" +
                            "Build: ${env.BUILD_URL}"
                )
            }
        }
    }
}
