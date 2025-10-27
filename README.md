# Employee Attendance System (EAS)

A full-stack web application for managing employee attendance with Spring Boot backend and React frontend.

## Features

- **User Authentication** - Login/Register with JWT tokens
- **Attendance Tracking** - Check-in/Check-out functionality
- **Pagination & Sorting** - Navigate and sort attendance records
- **Role-based Access** - Admin and Employee roles
- **Real-time Updates** - Live attendance data

## Tech Stack

### Backend
- Spring Boot 3.x
- Spring Security with JWT
- MySQL Database
- Maven

### Frontend
- React 18
- Tailwind CSS
- Framer Motion

## Setup Instructions

### Prerequisites
- Java 17+
- Node.js 16+
- MySQL 8.0+
- Maven 3.6+

### Backend Setup
1. Navigate to backend directory:
   ```bash
   cd employee-attendance-backend
   ```
2. Configure MySQL database in `application.properties`
3. Run the application:
   ```bash
   mvn spring-boot:run
   ```

### Frontend Setup
1. Navigate to frontend directory:
   ```bash
   cd ems-frontend-happyhues-purple
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm start
   ```

### Quick Start
Run both services with the provided script:
```bash
start-dev.bat
```

## API Endpoints

- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/attendance/check-in` - Employee check-in
- `POST /api/attendance/check-out` - Employee check-out
- `GET /api/attendance` - Get user attendance (paginated)
- `GET /api/attendance/all` - Get all attendance (admin only)

## Access Points

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8080
- **API Documentation**: http://localhost:8080/swagger-ui.html

## Database Configuration

Create MySQL database:
```sql
CREATE DATABASE attendance_db;
```

Default credentials (change in production):
- Username: root
- Password: root

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request