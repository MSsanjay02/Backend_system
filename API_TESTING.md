# API Testing Guide

## 🧪 Test the APIs Locally

### Option 1: Using Postman (Recommended)

#### Setup
1. **Import Collection**
   - Open Postman
   - Click "Import" → "Upload Files"
   - Select `Postman_Collection.json`

2. **Set Variables**
   - Click environment icon (top-right)
   - Create new environment "Local"
   - Set variable: `base_url` = `http://localhost:5000/api/v1`
   - Save

#### Test Workflow

**Step 1: Register**
```
Request: POST {{base_url}}/auth/register
Body:
{
  "name": "Test User",
  "email": "test@example.com",
  "password": "password123"
}
```
Copy the token from response and set as `{{token}}` variable.

**Step 2: Login (Alternative)**
```
Request: POST {{base_url}}/auth/login
Body:
{
  "email": "test@example.com",
  "password": "password123"
}
```

**Step 3: Get Current User**
```
Request: GET {{base_url}}/auth/me
Headers: Authorization: Bearer {{token}}
```

**Step 4: Create Task**
```
Request: POST {{base_url}}/tasks
Headers: Authorization: Bearer {{token}}
Body:
{
  "title": "My First Task",
  "description": "Testing the API",
  "status": "pending",
  "priority": "high",
  "tags": ["test", "api"]
}
```
Copy task ID from response and set as `{{task_id}}` variable.

**Step 5: Get All Tasks**
```
Request: GET {{base_url}}/tasks
Headers: Authorization: Bearer {{token}}
```

**Step 6: Get Single Task**
```
Request: GET {{base_url}}/tasks/{{task_id}}
Headers: Authorization: Bearer {{token}}
```

**Step 7: Update Task**
```
Request: PUT {{base_url}}/tasks/{{task_id}}
Headers: Authorization: Bearer {{token}}
Body:
{
  "status": "in-progress",
  "priority": "medium"
}
```

**Step 8: Delete Task**
```
Request: DELETE {{base_url}}/tasks/{{task_id}}
Headers: Authorization: Bearer {{token}}
```

---

### Option 2: Using cURL (Command Line)

#### 1. Register User
```bash
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

Response:
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Save the token:**
```bash
TOKEN="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

#### 2. Login
```bash
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

#### 3. Get Current User
```bash
curl -X GET http://localhost:5000/api/v1/auth/me \
  -H "Authorization: Bearer $TOKEN"
```

#### 4. Create Task
```bash
curl -X POST http://localhost:5000/api/v1/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "title": "Complete Assignment",
    "description": "Finish the backend API",
    "status": "in-progress",
    "priority": "high",
    "dueDate": "2024-05-15",
    "tags": ["backend", "api"]
  }'
```

Response:
```json
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "title": "Complete Assignment",
    "description": "Finish the backend API",
    "status": "in-progress",
    "priority": "high",
    "dueDate": "2024-05-15T00:00:00.000Z",
    "owner": "507f1f77bcf86cd799439011",
    "tags": ["backend", "api"],
    "createdAt": "2024-04-21T10:30:00.000Z",
    "updatedAt": "2024-04-21T10:30:00.000Z"
  }
}
```

**Save the task ID:**
```bash
TASK_ID="507f1f77bcf86cd799439012"
```

#### 5. Get All Tasks
```bash
curl -X GET http://localhost:5000/api/v1/tasks \
  -H "Authorization: Bearer $TOKEN"
```

#### 6. Get Single Task
```bash
curl -X GET http://localhost:5000/api/v1/tasks/$TASK_ID \
  -H "Authorization: Bearer $TOKEN"
```

#### 7. Update Task
```bash
curl -X PUT http://localhost:5000/api/v1/tasks/$TASK_ID \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "status": "completed",
    "priority": "medium"
  }'
```

#### 8. Delete Task
```bash
curl -X DELETE http://localhost:5000/api/v1/tasks/$TASK_ID \
  -H "Authorization: Bearer $TOKEN"
```

---

### Option 3: Using Browser (Frontend UI)

1. **Open http://localhost:3000**

2. **Register**
   - Fill in name, email, password
   - Click Register
   - Automatically logged in

3. **Create Task**
   - Click "Create New Task"
   - Fill in task details
   - Click "Create Task"

4. **View Tasks**
   - All tasks displayed in grid
   - Click "Edit" to modify
   - Click "Delete" to remove

5. **Logout**
   - Click "Logout" button in top-right
   - Redirected to login page

---

## ✅ Test Scenarios

### Scenario 1: User Registration & Login
```
1. Register new user with valid data ✓
2. Try to register with existing email (should fail) ✓
3. Login with correct credentials ✓
4. Login with incorrect password (should fail) ✓
5. Login with non-existent email (should fail) ✓
```

### Scenario 2: Task Management (User)
```
1. Create task as user ✓
2. View own tasks ✓
3. Update own task ✓
4. Delete own task ✓
5. Try to update another user's task (should fail) ✓
6. Try to delete another user's task (should fail) ✓
```

### Scenario 3: Authentication & Authorization
```
1. Access protected route without token (should fail) ✓
2. Access protected route with invalid token (should fail) ✓
3. Access protected route with valid token ✓
4. Token expires and requires re-login ✓
```

### Scenario 4: Input Validation
```
1. Register with invalid email (should fail) ✓
2. Register with weak password (should fail) ✓
3. Create task without title (should fail) ✓
4. Create task with very long title (should fail) ✓
5. Update task with invalid status (should fail) ✓
```

### Scenario 5: Error Handling
```
1. Try to get non-existent task (404) ✓
2. Send malformed JSON (400) ✓
3. Missing required fields (400) ✓
4. Server error handling (500) ✓
```

---

## 📊 Expected Responses

### Success Response (201/200)
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {...}
}
```

### Validation Error (400)
```json
{
  "success": false,
  "message": "Validation Error",
  "errors": [
    "\"title\" is required",
    "\"email\" must be a valid email"
  ]
}
```

### Authentication Error (401)
```json
{
  "success": false,
  "message": "Not authorized to access this route"
}
```

### Authorization Error (403)
```json
{
  "success": false,
  "message": "User role 'user' is not authorized to access this route"
}
```

### Not Found Error (404)
```json
{
  "success": false,
  "message": "Task not found"
}
```

### Duplicate Error (400)
```json
{
  "success": false,
  "message": "email already exists"
}
```

---

## 🔒 Security Testing

### Test JWT Token Handling
```bash
# Should work with valid token
curl -X GET http://localhost:5000/api/v1/auth/me \
  -H "Authorization: Bearer $VALID_TOKEN"

# Should fail without token
curl -X GET http://localhost:5000/api/v1/auth/me

# Should fail with invalid token
curl -X GET http://localhost:5000/api/v1/auth/me \
  -H "Authorization: Bearer invalid_token"

# Should fail with expired token (after 7 days)
curl -X GET http://localhost:5000/api/v1/auth/me \
  -H "Authorization: Bearer expired_token"
```

### Test Role-Based Access
```bash
# Create two users: admin and regular user
# Test that admin can see all tasks
# Test that regular user can only see their own tasks
```

---

## 🐛 Debugging Tips

### Backend Debugging
```javascript
// Add console logs in controllers
console.log('Request received:', req.body);
console.log('User:', req.user);

// Check middleware order (auth must be before routes)
app.use(protect);
app.use('/api/v1/tasks', taskRoutes);
```

### Frontend Debugging
```javascript
// Open browser DevTools (F12)
// Check Console tab for errors
// Check Network tab for API requests/responses
// Check Application tab for localStorage (token stored)
```

### Common Issues

**CORS Error**
```
Access to XMLHttpRequest has been blocked by CORS policy
Solution: Check CORS_ORIGIN in backend/.env
```

**Token Not Found**
```
Not authorized to access this route
Solution: Ensure token is in localStorage after login
```

**Database Connection Error**
```
MongoDB connection failed
Solution: Ensure MongoDB is running and URI is correct
```

---

## 📈 Performance Testing

### Load Testing with Apache Bench
```bash
# Test GET endpoint
ab -n 1000 -c 10 \
  -H "Authorization: Bearer $TOKEN" \
  http://localhost:5000/api/v1/tasks

# -n: Number of requests (1000)
# -c: Concurrent requests (10)
```

### Measure Response Times
```bash
# Using curl with timing
curl -w "Time: %{time_total}s\n" \
  -X GET http://localhost:5000/api/v1/tasks \
  -H "Authorization: Bearer $TOKEN"
```

---

## ✨ All Tests Checklist

- [ ] User Registration
- [ ] User Login
- [ ] Get Current User
- [ ] Create Task
- [ ] Get All Tasks
- [ ] Get Single Task
- [ ] Update Task
- [ ] Delete Task
- [ ] Authorization Checks
- [ ] Input Validation
- [ ] Error Handling
- [ ] Token Expiration
- [ ] CORS Handling

---

**Ready to test? Start with Option 1 (Postman) for the easiest experience!** 🚀
