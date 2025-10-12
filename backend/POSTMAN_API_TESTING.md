# 🚀 Postman API Testing Guide

## 📋 Base URL
```
http://localhost:8080/api
```

---

## 🔐 Authentication Endpoints

### 1. Login
**POST** `http://localhost:8080/api/auth/login`

**Headers:**
```
Content-Type: application/json
```

**Body (raw JSON):**
```json
{
  "email": "admin@healthvault.com",
  "password": "password123"
}
```

**Other Test Accounts:**
```json
// Doctor Account
{
  "email": "doctor@healthvault.com",
  "password": "password123"
}

// Nurse Account
{
  "email": "nurse@healthvault.com",
  "password": "password123"
}
```

**Expected Response (200 OK):**
```json
{
  "success": true,
  "message": "Login successful",
  "user": {
    "id": 1,
    "email": "admin@healthvault.com",
    "name": "Admin Michael Smith",
    "role": "ADMIN",
    "department": "Administration",
    "isActive": true
  }
}
```

---

### 2. Register New User
**POST** `http://localhost:8080/api/auth/register`

**Headers:**
```
Content-Type: application/json
```

**Body (raw JSON):**
```json
{
  "email": "newuser@healthvault.com",
  "password": "password123",
  "name": "New User Name",
  "role": "DOCTOR",
  "department": "Cardiology"
}
```

**Role Options:** `ADMIN`, `DOCTOR`, `NURSE`

**Expected Response (200 OK):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "user": {
    "id": 15,
    "email": "newuser@healthvault.com",
    "name": "New User Name",
    "role": "DOCTOR",
    "department": "Cardiology",
    "isActive": true
  }
}
```

---

### 3. Logout
**POST** `http://localhost:8080/api/auth/logout`

**Expected Response (200 OK):**
```json
{
  "success": true,
  "message": "Logout successful"
}
```

---

## 👥 User Management Endpoints

### 4. Get All Users
**GET** `http://localhost:8080/api/users`

**Expected Response (200 OK):**
```json
[
  {
    "id": 1,
    "email": "admin@healthvault.com",
    "name": "Admin Michael Smith",
    "role": "ADMIN",
    "department": "Administration",
    "createdAt": "2025-09-22T20:32:20.346108",
    "updatedAt": "2025-09-22T20:32:20.346119",
    "isActive": true
  },
  {
    "id": 2,
    "email": "doctor@healthvault.com",
    "name": "Dr. Sarah Johnson",
    "role": "DOCTOR",
    "department": "Internal Medicine",
    "createdAt": "2025-09-22T20:32:20.5233",
    "updatedAt": "2025-09-22T20:32:20.523309",
    "isActive": true
  }
  // ... more users
]
```

---

### 5. Get Users by Role

#### Get All Admins
**GET** `http://localhost:8080/api/users/role/admin`

#### Get All Doctors
**GET** `http://localhost:8080/api/users/role/doctor`

#### Get All Nurses
**GET** `http://localhost:8080/api/users/role/nurse`

**Expected Response (200 OK):**
```json
[
  {
    "id": 2,
    "email": "doctor@healthvault.com",
    "name": "Dr. Sarah Johnson",
    "role": "DOCTOR",
    "department": "Internal Medicine",
    "createdAt": "2025-09-22T20:32:20.5233",
    "updatedAt": "2025-09-22T20:32:20.523309",
    "isActive": true
  }
  // ... more doctors
]
```

---

### 6. Get User by ID
**GET** `http://localhost:8080/api/users/1`

**Expected Response (200 OK):**
```json
{
  "id": 1,
  "email": "admin@healthvault.com",
  "name": "Admin Michael Smith",
  "role": "ADMIN",
  "department": "Administration",
  "createdAt": "2025-09-22T20:32:20.346108",
  "updatedAt": "2025-09-22T20:32:20.346119",
  "isActive": true
}
```

---

### 7. Get User by Email
**GET** `http://localhost:8080/api/users/email/doctor@healthvault.com`

**Note:** URL encode special characters (@, +, etc.)
- Use: `doctor%40healthvault.com` or Postman will encode automatically

**Expected Response (200 OK):**
```json
{
  "id": 2,
  "email": "doctor@healthvault.com",
  "name": "Dr. Sarah Johnson",
  "role": "DOCTOR",
  "department": "Internal Medicine",
  "createdAt": "2025-09-22T20:32:20.5233",
  "updatedAt": "2025-09-22T20:32:20.523309",
  "isActive": true
}
```

---

### 8. Update User
**PUT** `http://localhost:8080/api/users/2`

**Headers:**
```
Content-Type: application/json
```

**Body (raw JSON):**
```json
{
  "email": "doctor@healthvault.com",
  "password": "password123",
  "name": "Dr. Sarah Johnson (Updated)",
  "role": "DOCTOR",
  "department": "Cardiology"
}
```

**Expected Response (200 OK):**
```json
{
  "id": 2,
  "email": "doctor@healthvault.com",
  "name": "Dr. Sarah Johnson (Updated)",
  "role": "DOCTOR",
  "department": "Cardiology",
  "isActive": true
}
```

---

### 9. Delete User
**DELETE** `http://localhost:8080/api/users/15`

**Expected Response (200 OK):**
```
(Empty body with 200 status)
```

---

### 10. Activate User
**PUT** `http://localhost:8080/api/users/3/activate`

**Expected Response (200 OK):**
```
(Empty body with 200 status)
```

---

### 11. Get Total User Count
**GET** `http://localhost:8080/api/users/count`

**Expected Response (200 OK):**
```
14
```

---

### 12. Get User Count by Role

#### Count Admins
**GET** `http://localhost:8080/api/users/count/role/admin`

#### Count Doctors
**GET** `http://localhost:8080/api/users/count/role/doctor`

#### Count Nurses
**GET** `http://localhost:8080/api/users/count/role/nurse`

**Expected Response (200 OK):**
```
5
```

---

## 🧪 Test Endpoints

### 13. Basic Test
**GET** `http://localhost:8080/api/test`

**Expected Response (200 OK):**
```json
{
  "message": "Test endpoint is working!",
  "timestamp": "2025-10-08T21:50:00.123456",
  "status": "success"
}
```

---

### 14. Hello Test
**GET** `http://localhost:8080/api/test/hello`

**Expected Response (200 OK):**
```json
{
  "message": "Hello from Spring Boot!",
  "greeting": "Welcome to the test API"
}
```

---

### 15. Info Test
**GET** `http://localhost:8080/api/test/info`

**Expected Response (200 OK):**
```json
{
  "application": "KLU Application",
  "version": "1.0.0",
  "environment": "development",
  "server": "Spring Boot",
  "timestamp": "2025-10-08T21:50:00.123456"
}
```

---

### 16. Health Check
**GET** `http://localhost:8080/api/test/health`

**Expected Response (200 OK):**
```json
{
  "status": "UP",
  "database": "Connected",
  "timestamp": "2025-10-08T21:50:00.123456"
}
```

---

### 17. Echo Test
**POST** `http://localhost:8080/api/test/echo`

**Headers:**
```
Content-Type: application/json
```

**Body (raw JSON):**
```json
{
  "message": "Hello World",
  "test": true,
  "number": 123
}
```

**Expected Response (200 OK):**
```json
{
  "message": "Echo endpoint",
  "received_data": {
    "message": "Hello World",
    "test": true,
    "number": 123
  },
  "timestamp": "2025-10-08T21:50:00.123456"
}
```

---

## 📦 Postman Collection Quick Import

Create a new collection in Postman and add these requests:

### Collection Structure:
```
CICD Backend API
├── 🔐 Authentication
│   ├── Login (POST)
│   ├── Register (POST)
│   └── Logout (POST)
├── 👥 Users
│   ├── Get All Users (GET)
│   ├── Get User by ID (GET)
│   ├── Get User by Email (GET)
│   ├── Get Users by Role (GET)
│   ├── Update User (PUT)
│   ├── Delete User (DELETE)
│   ├── Activate User (PUT)
│   ├── Get User Count (GET)
│   └── Get User Count by Role (GET)
└── 🧪 Tests
    ├── Basic Test (GET)
    ├── Hello Test (GET)
    ├── Info Test (GET)
    ├── Health Check (GET)
    └── Echo Test (POST)
```

---

## 🎯 Quick Test Sequence

Test these in order to verify everything works:

1. **Health Check:** `GET /api/test/health`
2. **Get User Count:** `GET /api/users/count`
3. **Get All Users:** `GET /api/users`
4. **Login:** `POST /api/auth/login` (with admin credentials)
5. **Get Users by Role:** `GET /api/users/role/doctor`
6. **Get User by ID:** `GET /api/users/1`
7. **Register New User:** `POST /api/auth/register`
8. **Update User:** `PUT /api/users/{id}`

---

## 🔧 Environment Variables (Optional)

Set up Postman environment variables:

| Variable | Value |
|----------|-------|
| `base_url` | `http://localhost:8080/api` |
| `admin_email` | `admin@healthvault.com` |
| `admin_password` | `password123` |
| `doctor_email` | `doctor@healthvault.com` |
| `nurse_email` | `nurse@healthvault.com` |

Then use: `{{base_url}}/users` instead of full URL

---

## ⚠️ Common Issues

### CORS Error
If you get CORS error, the backend allows:
- `http://localhost:3000`
- `http://localhost:5173`
- `http://localhost:3002`

Postman usually doesn't have CORS issues.

### 500 Internal Server Error
- Check if backend is running: `lsof -ti:8080`
- Check backend logs for errors
- Verify MySQL is running and database exists

### 404 Not Found
- Verify the URL is correct
- Check if endpoint path matches exactly (case-sensitive)

### 400 Bad Request
- Check JSON syntax in request body
- Verify all required fields are present
- Check data types match (string, number, boolean)

---

## 📝 Valid Test Data

### Valid Emails:
- `admin@healthvault.com`
- `doctor@healthvault.com`
- `nurse@healthvault.com`
- `doctor2@healthvault.com`
- `doctor3@healthvault.com`
- `nurse2@healthvault.com`
- `nurse3@healthvault.com`

### Valid Roles:
- `ADMIN`
- `DOCTOR`
- `NURSE`

### Valid Departments:
- Administration
- Internal Medicine
- Cardiology
- Pediatrics
- Emergency Care
- Intensive Care Unit
- Surgery
- IT Administration

---

## 🎨 Postman Tips

1. **Save Responses:** Click "Save Response" to compare with future tests
2. **Use Tests Tab:** Add automatic assertions
3. **Use Collections:** Organize related requests
4. **Use Environments:** Switch between dev/prod easily
5. **Use Variables:** Store tokens and IDs for reuse

### Example Test Script (Tests Tab):
```javascript
pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});

pm.test("Response has user data", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData).to.have.property('id');
    pm.expect(jsonData).to.have.property('email');
});
```

---

## 🚀 Ready to Test!

Start with the health check endpoint to verify the backend is running:
```
GET http://localhost:8080/api/test/health
```

Then try the user count:
```
GET http://localhost:8080/api/users/count
```

Happy Testing! 🎉

