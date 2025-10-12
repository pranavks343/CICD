# MySQL Query Reference for CICD Database

## 🔌 Connection Information
- **Database**: `cicd`
- **Username**: `root`
- **Password**: `PRANAVk@28`
- **Host**: `localhost`
- **Port**: `3306`

---

## 📥 Connect to MySQL

### Interactive Shell
```bash
# Connect to MySQL directly to the cicd database
mysql -u root -pPRANAVk@28 cicd
```

### Run Single Query
```bash
mysql -u root -pPRANAVk@28 cicd -e "YOUR_QUERY_HERE"
```

---

## 📊 Basic Queries

### 1. Show All Tables
```sql
SHOW TABLES;
```

### 2. View Table Structure
```sql
DESCRIBE users;
-- OR
SHOW COLUMNS FROM users;
```

### 3. View All Users
```sql
SELECT * FROM users;
```

### 4. View Users with Specific Columns
```sql
SELECT id, email, name, role, department, is_active 
FROM users 
ORDER BY role, id;
```

---

## 👥 User Queries

### View Users by Role

#### All Admins
```sql
SELECT id, name, email, department 
FROM users 
WHERE role = 'ADMIN';
```

#### All Doctors
```sql
SELECT id, name, email, department 
FROM users 
WHERE role = 'DOCTOR';
```

#### All Nurses
```sql
SELECT id, name, email, department 
FROM users 
WHERE role = 'NURSE';
```

### Count Users by Role
```sql
-- Total users
SELECT COUNT(*) as total_users FROM users;

-- Count by each role
SELECT role, COUNT(*) as count 
FROM users 
GROUP BY role 
ORDER BY role;
```

### Search Users
```sql
-- By email
SELECT * FROM users WHERE email LIKE '%healthvault%';

-- By name
SELECT * FROM users WHERE name LIKE '%Dr.%';

-- By department
SELECT * FROM users WHERE department = 'Emergency Care';
```

### Active/Inactive Users
```sql
-- Active users only
SELECT id, name, email, role 
FROM users 
WHERE is_active = 1;

-- Inactive users
SELECT id, name, email, role 
FROM users 
WHERE is_active = 0 OR is_active IS NULL;
```

---

## 📈 Statistics & Analytics

### User Statistics
```sql
-- Total users by role
SELECT 
    role,
    COUNT(*) as total,
    COUNT(CASE WHEN is_active = 1 THEN 1 END) as active,
    COUNT(CASE WHEN is_active = 0 OR is_active IS NULL THEN 1 END) as inactive
FROM users
GROUP BY role;
```

### Department Distribution
```sql
-- Users per department
SELECT 
    department, 
    COUNT(*) as user_count,
    GROUP_CONCAT(role) as roles
FROM users 
GROUP BY department 
ORDER BY user_count DESC;
```

### Recent Users
```sql
-- Most recently created users
SELECT id, name, email, role, created_at 
FROM users 
ORDER BY created_at DESC 
LIMIT 10;
```

### User Activity Summary
```sql
-- Summary of all users with creation dates
SELECT 
    id,
    name,
    email,
    role,
    department,
    DATE_FORMAT(created_at, '%Y-%m-%d %H:%i') as created,
    DATE_FORMAT(updated_at, '%Y-%m-%d %H:%i') as updated,
    CASE WHEN is_active = 1 THEN 'Active' ELSE 'Inactive' END as status
FROM users
ORDER BY created_at DESC;
```

---

## ✏️ Update Queries

### Update User Information
```sql
-- Update user name
UPDATE users 
SET name = 'New Name' 
WHERE email = 'user@example.com';

-- Update department
UPDATE users 
SET department = 'New Department' 
WHERE id = 1;

-- Activate/Deactivate user
UPDATE users 
SET is_active = 1 
WHERE email = 'user@example.com';

-- Update timestamp
UPDATE users 
SET updated_at = NOW() 
WHERE id = 1;
```

### Change User Role
```sql
UPDATE users 
SET role = 'ADMIN' 
WHERE email = 'user@example.com';
```

---

## ➕ Insert Queries

### Add New User
```sql
INSERT INTO users (email, password, name, role, department, is_active, created_at, updated_at)
VALUES (
    'newuser@healthvault.com',
    '$2a$10$encodedPasswordHash',  -- Use BCrypt encrypted password
    'New User Name',
    'DOCTOR',
    'General Medicine',
    1,
    NOW(),
    NOW()
);
```

---

## 🗑️ Delete Queries

### Delete Specific User
```sql
-- By ID
DELETE FROM users WHERE id = 99;

-- By email
DELETE FROM users WHERE email = 'user@example.com';
```

### Delete Users by Criteria
```sql
-- Delete inactive users
DELETE FROM users WHERE is_active = 0;

-- Delete users from specific department
DELETE FROM users WHERE department = 'Old Department';
```

---

## 🔍 Advanced Queries

### Find Duplicate Emails (should be none due to UNIQUE constraint)
```sql
SELECT email, COUNT(*) as count 
FROM users 
GROUP BY email 
HAVING count > 1;
```

### Users Created in Last 30 Days
```sql
SELECT id, name, email, role, created_at 
FROM users 
WHERE created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)
ORDER BY created_at DESC;
```

### Department-wise Role Distribution
```sql
SELECT 
    department,
    SUM(CASE WHEN role = 'ADMIN' THEN 1 ELSE 0 END) as admins,
    SUM(CASE WHEN role = 'DOCTOR' THEN 1 ELSE 0 END) as doctors,
    SUM(CASE WHEN role = 'NURSE' THEN 1 ELSE 0 END) as nurses,
    COUNT(*) as total
FROM users
GROUP BY department
ORDER BY total DESC;
```

### Full User Report
```sql
SELECT 
    id,
    name,
    email,
    role,
    department,
    CASE WHEN is_active = 1 THEN '✓ Active' ELSE '✗ Inactive' END as status,
    DATE_FORMAT(created_at, '%b %d, %Y') as joined,
    DATEDIFF(NOW(), created_at) as days_registered
FROM users
ORDER BY role, name;
```

---

## 🔒 Security Queries

### List All Admin Users
```sql
SELECT id, name, email, department 
FROM users 
WHERE role = 'ADMIN'
ORDER BY created_at;
```

### Check User Exists
```sql
SELECT EXISTS(SELECT 1 FROM users WHERE email = 'test@example.com') as user_exists;
```

---

## 🛠️ Maintenance Queries

### Backup Data
```bash
# Export entire database
mysqldump -u root -pPRANAVk@28 cicd > cicd_backup.sql

# Export only users table
mysqldump -u root -pPRANAVk@28 cicd users > users_backup.sql
```

### Restore Data
```bash
mysql -u root -pPRANAVk@28 cicd < cicd_backup.sql
```

### Show Database Size
```sql
SELECT 
    table_name AS 'Table',
    ROUND(((data_length + index_length) / 1024 / 1024), 2) AS 'Size (MB)'
FROM information_schema.TABLES
WHERE table_schema = 'cicd'
ORDER BY (data_length + index_length) DESC;
```

---

## 💡 Quick Commands

```bash
# View all users in terminal
mysql -u root -pPRANAVk@28 cicd -e "SELECT id, name, email, role FROM users;"

# Count total users
mysql -u root -pPRANAVk@28 cicd -e "SELECT COUNT(*) as total FROM users;"

# View by role counts
mysql -u root -pPRANAVk@28 cicd -e "SELECT role, COUNT(*) as count FROM users GROUP BY role;"

# Export to CSV
mysql -u root -pPRANAVk@28 cicd -e "SELECT * FROM users;" > users.csv

# Pretty print in terminal
mysql -u root -pPRANAVk@28 cicd -e "SELECT id, name, email, role, department FROM users;" | column -t
```

---

## 🎯 Testing Login Credentials

These users exist in the database with password: `password123`

```sql
-- Verify test accounts exist
SELECT email, name, role 
FROM users 
WHERE email IN (
    'admin@healthvault.com',
    'doctor@healthvault.com',
    'nurse@healthvault.com'
);
```

---

## 📝 Notes

- **Password Storage**: Passwords are encrypted using BCrypt hashing
- **Unique Constraint**: Email must be unique
- **Role Values**: Only 'ADMIN', 'DOCTOR', 'NURSE' are allowed
- **Auto Increment**: ID field auto-increments
- **Timestamps**: created_at and updated_at track record changes

---

## 🚀 Quick Start

1. **Open MySQL Shell:**
   ```bash
   mysql -u root -pPRANAVk@28 cicd
   ```

2. **Run a query:**
   ```sql
   SELECT * FROM users;
   ```

3. **Exit:**
   ```sql
   exit;
   ```

---

**Happy Querying! 🎉**

