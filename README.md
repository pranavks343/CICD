# Health Vault System

A full-stack healthcare management system built with Spring Boot (backend) and React (frontend).

## 🏥 Features

- **User Authentication & Authorization**: Role-based access control (Admin, Doctor, Nurse)
- **Patient Management**: Comprehensive patient records management
- **Appointment System**: Schedule and manage appointments
- **Medical Records**: Lab reports, prescriptions, and medical history
- **Real-time Updates**: Live status indicators and notifications
- **Responsive Design**: Modern UI with Material-UI components

## 🛠️ Technology Stack

### Backend
- **Framework**: Spring Boot 3.5.6
- **Database**: MySQL (configurable to H2 for development)
- **Security**: Spring Security with JWT authentication
- **Build Tool**: Maven
- **Java Version**: 17+

### Frontend
- **Framework**: React 18
- **Build Tool**: Vite
- **UI Library**: Material-UI (MUI)
- **Styling**: Tailwind CSS
- **State Management**: React Context API

## 🚀 Quick Start

### Prerequisites
- Java 17 or higher
- Node.js 16 or higher
- MySQL (optional - can use H2 for development)

### Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd "CICD project"
   ```

2. **Backend Setup**
   ```bash
   cd backend
   ./mvnw clean install
   ```

3. **Frontend Setup**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Database Configuration**
   
   The application is configured to use MySQL by default. Update `backend/src/main/resources/application.properties` with your database credentials:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/cicd?useSSL=false&allowPublicKeyRetrieval=true
   spring.datasource.username=your_username
   spring.datasource.password=your_password
   ```

### Running the Application

#### Option 1: Use the startup script (Recommended)
```bash
./start-system.sh
```

#### Option 2: Manual startup

1. **Start Backend**
   ```bash
   cd backend
   ./mvnw spring-boot:run
   ```

2. **Start Frontend** (in a new terminal)
   ```bash
   cd frontend
   npm run dev
   ```

### Access the Application

- **Frontend**: http://localhost:3002 (or the port shown in terminal)
- **Backend API**: http://localhost:8080/api
- **H2 Console** (if using H2): http://localhost:8080/h2-console

## 👥 Default Users

The system comes with pre-configured test users:

- **Admin**: admin@healthvault.com / password123
- **Doctor**: doctor@healthvault.com / password123
- **Nurse**: nurse@healthvault.com / password123

## 📁 Project Structure

```
CICD project/
├── backend/                 # Spring Boot application
│   ├── src/main/java/
│   │   └── com/example/klu/
│   │       ├── config/      # Security & data configuration
│   │       ├── controller/  # REST API controllers
│   │       ├── dto/         # Data transfer objects
│   │       ├── model/       # JPA entities
│   │       ├── repository/  # Data access layer
│   │       └── service/     # Business logic
│   └── src/main/resources/
│       └── application.properties
├── frontend/                # React application
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── context/         # React context providers
│   │   ├── hooks/           # Custom React hooks
│   │   ├── pages/           # Page components
│   │   ├── services/        # API service layer
│   │   └── utils/           # Utility functions
│   └── public/
├── start-system.sh          # System startup script
├── stop-system.sh           # System shutdown script
└── README.md
```

## 🔧 Configuration

### Backend Configuration
Key configuration options in `application.properties`:
- Database connection settings
- Server port configuration
- CORS settings
- JPA/Hibernate settings

### Frontend Configuration
- API endpoint configuration in `src/services/api.js`
- Theme configuration in `src/theme/theme.js`
- Vite configuration in `vite.config.ts`

## 🧪 Testing

### Backend Tests
```bash
cd backend
./mvnw test
```

### Frontend Tests
```bash
cd frontend
npm test
```

## 🚀 Deployment

The application can be deployed using various methods:
- Docker containers
- Traditional server deployment
- Cloud platforms (AWS, Azure, GCP)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 📞 Support

For support and questions, please open an issue in the GitHub repository.
# CICD
# CICD
