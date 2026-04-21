# Task Management API - Backend Developer Assignment

A scalable REST API with authentication, role-based access, and CRUD operations for task management, along with a React frontend for demonstration.

## 📋 Features

### Backend
- ✅ **User Authentication**: Registration & login with JWT tokens
- ✅ **Password Security**: bcrypt hashing for secure password storage
- ✅ **Role-Based Access Control**: User and Admin roles with different permissions
- ✅ **CRUD Operations**: Complete task management (Create, Read, Update, Delete)
- ✅ **Input Validation**: Request data validation using Joi
- ✅ **API Versioning**: Version 1.0 (v1) API structure
- ✅ **Error Handling**: Comprehensive error responses with proper HTTP status codes
- ✅ **API Documentation**: Swagger/OpenAPI documentation with interactive UI
- ✅ **Database Schema**: MongoDB with mongoose ORM
- ✅ **CORS Support**: Configured for cross-origin requests

### Frontend
- ✅ **Authentication Pages**: Registration and login forms
- ✅ **Protected Routes**: JWT-based route protection
- ✅ **Dashboard**: User dashboard with task management
- ✅ **CRUD UI**: Create, read, update, and delete tasks
- ✅ **Responsive Design**: Mobile-friendly interface
- ✅ **Error Handling**: User-friendly error messages
- ✅ **Token Management**: Automatic token refresh and logout

## 🏗️ Project Structure

```
Backend-Intern-Assignment/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js          # MongoDB connection
│   │   ├── controllers/
│   │   │   ├── authController.js    # Auth endpoints
│   │   │   └── taskController.js    # Task CRUD endpoints
│   │   ├── middleware/
│   │   │   ├── auth.js              # JWT authentication & authorization
│   │   │   └── errorHandler.js      # Global error handling
│   │   ├── models/
│   │   │   ├── User.js              # User schema with password hashing
│   │   │   └── Task.js              # Task schema
│   │   ├── routes/
│   │   │   ├── authRoutes.js        # Authentication endpoints
│   │   │   └── taskRoutes.js        # Task CRUD endpoints
│   │   ├── utils/
│   │   │   └── jwt.js               # JWT token generation & verification
│   │   ├── validators/
│   │   │   └── inputValidator.js    # Joi validation schemas
│   │   └── index.js                 # Express app entry point
│   ├── package.json
│   ├── .env.example
│   └── .gitignore
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   ├── apiClient.js         # Axios instance with interceptors
│   │   │   └── endpoints.js         # API endpoints wrapper
│   │   ├── components/
│   │   │   ├── ProtectedRoute.js    # Route protection component
│   │   │   ├── TaskForm.js          # Task form component
│   │   │   └── TaskList.js          # Task list component
│   │   ├── context/
│   │   │   └── AuthContext.js       # Auth context & hooks
│   │   ├── pages/
│   │   │   ├── Login.js             # Login page
│   │   │   ├── Register.js          # Registration page
│   │   │   └── Dashboard.js         # Main dashboard page
│   │   ├── styles/
│   │   │   ├── auth.css
│   │   │   ├── dashboard.css
│   │   │   ├── taskForm.css
│   │   │   ├── taskList.css
│   │   │   └── index.css
│   │   ├── App.js                   # Main app component
│   │   └── index.js                 # React entry point
│   ├── public/
│   │   └── index.html
│   ├── package.json
│   ├── .env.example
│   └── .gitignore
└── README.md
```

## 🛠️ Tech Stack

### Backend
- **Node.js** & **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** (jsonwebtoken) - Authentication tokens
- **bcryptjs** - Password hashing
- **Joi** - Input validation
- **Swagger** - API documentation
- **CORS** - Cross-origin requests

### Frontend
- **React 18** - UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **CSS3** - Styling

## 🚀 Installation & Setup

### Prerequisites
- Node.js 14+
- MongoDB (local or cloud instance like MongoDB Atlas)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create .env file**
   ```bash
   cp .env.example .env
   ```

4. **Configure environment variables**
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/task-management-api
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   JWT_EXPIRE=7d
   BCRYPT_ROUNDS=10
   CORS_ORIGIN=http://localhost:3000
   ```

5. **Start the backend server**
   ```bash
   npm run dev    # Development mode with nodemon
   # or
   npm start      # Production mode
   ```

   Server will be running at `http://localhost:5000`
   API Documentation: `http://localhost:5000/api-docs`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create .env file**
   ```bash
   cp .env.example .env
   ```

4. **Configure environment variables**
   ```env
   REACT_APP_API_URL=http://localhost:5000/api/v1
   ```

5. **Start the development server**
   ```bash
   npm start
   ```

   Frontend will be running at `http://localhost:3000`

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api/v1
```

### Interactive Documentation
- Swagger UI: `http://localhost:5000/api-docs`

### Authentication Endpoints

#### Register User
```
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}

Response (201):
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "...",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user"
    },
    "token": "eyJhbGc..."
  }
}
```

#### Login User
```
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response (200):
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {...},
    "token": "eyJhbGc..."
  }
}
```

#### Get Current User
```
GET /auth/me
Authorization: Bearer <token>

Response (200):
{
  "success": true,
  "data": {
    "id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

### Task Endpoints

#### Create Task
```
POST /tasks
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Complete project",
  "description": "Finish the backend API",
  "status": "in-progress",
  "priority": "high",
  "dueDate": "2024-05-01",
  "tags": ["backend", "api"]
}

Response (201):
{
  "success": true,
  "message": "Task created successfully",
  "data": {...}
}
```

#### Get All Tasks
```
GET /tasks
Authorization: Bearer <token>

Response (200):
{
  "success": true,
  "count": 5,
  "data": [...]
}
```

#### Get Single Task
```
GET /tasks/:id
Authorization: Bearer <token>

Response (200):
{
  "success": true,
  "data": {...}
}
```

#### Update Task
```
PUT /tasks/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "completed",
  "priority": "medium"
}

Response (200):
{
  "success": true,
  "message": "Task updated successfully",
  "data": {...}
}
```

#### Delete Task
```
DELETE /tasks/:id
Authorization: Bearer <token>

Response (200):
{
  "success": true,
  "message": "Task deleted successfully"
}
```

## 🔐 Security Features

### 1. **Password Security**
- Bcrypt hashing with configurable salt rounds
- Passwords never returned in API responses
- Passwords compared securely in authentication

### 2. **JWT Authentication**
- Token-based authentication
- Tokens include user ID and expiration
- Automatic token verification on protected routes
- Token stored securely in localStorage (frontend)

### 3. **Role-Based Access Control**
- Two roles: `user` and `admin`
- Users can only view/edit their own tasks
- Admins can view all tasks
- Middleware enforces role-based access

### 4. **Input Validation**
- Joi schema validation for all requests
- Email format validation
- Password strength requirements
- Sanitized and trimmed input

### 5. **Error Handling**
- Comprehensive error messages
- No sensitive information exposed
- Proper HTTP status codes
- Validation error details

### 6. **CORS Protection**
- Configured CORS for frontend domain
- Credentials allowed for cross-origin requests

## 🔄 User Flow

### Registration
1. User enters name, email, password
2. Frontend validates input
3. Backend validates and hashes password
4. User stored in database with "user" role
5. JWT token generated and returned
6. User redirected to dashboard

### Login
1. User enters email and password
2. Backend finds user by email
3. Password compared with hash
4. JWT token generated
5. Token stored in localStorage
6. Used in Authorization header for API requests

### Task Management
1. User creates, reads, updates, or deletes tasks
2. All requests include JWT token
3. Middleware verifies token and user
4. User can only access own tasks (non-admins)
5. Admins can view all tasks

## 📈 Scalability Considerations

### Current Implementation
- Basic monolithic structure
- Single MongoDB connection
- Synchronous error handling
- Simple in-memory caching (can be added)

### Future Scalability Improvements

#### 1. **Microservices Architecture**
```
├── auth-service (registration, login)
├── task-service (CRUD operations)
├── user-service (user management)
└── notification-service (email, notifications)
```

#### 2. **Caching Layer (Redis)**
- Cache user data after login
- Cache frequently accessed tasks
- Session management
- Rate limiting

```javascript
// Example Redis implementation
const redis = require('redis');
const client = redis.createClient();

// Cache user after login
await client.set(`user:${userId}`, JSON.stringify(user), 'EX', 3600);
```

#### 3. **Database Optimization**
- Add database indexing on frequently queried fields
- Implement pagination for large datasets
- Connection pooling
- Read replicas for scaling reads

#### 4. **Load Balancing**
- Use Nginx or HAProxy for load balancing
- Horizontal scaling with multiple servers
- Session affinity for stateful operations

#### 5. **API Gateway**
- Kong or Express Gateway
- Rate limiting
- API versioning
- Request/response transformation

#### 6. **Logging & Monitoring**
```javascript
// Winston for logging
const logger = require('winston');

logger.info('Task created', {
  userId: user.id,
  taskId: task.id,
  timestamp: new Date()
});

// Sentry for error tracking
Sentry.captureException(error);
```

#### 7. **Docker Deployment**
```dockerfile
# Dockerfile for backend
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

#### 8. **CI/CD Pipeline**
- Automated testing on push
- Linting and code quality checks
- Docker image building
- Automated deployment to staging/production

#### 9. **Database Sharding**
- Shard by user ID or organization
- Distribute load across multiple databases
- Improve query performance

#### 10. **Queue System (Bull/RabbitMQ)**
- Background job processing
- Task notifications
- Email sending
- Report generation

```javascript
// Example Bull queue
const Queue = require('bull');
const taskQueue = new Queue('tasks', 'redis://localhost');

taskQueue.process(async (job) => {
  // Process task asynchronously
  await sendNotification(job.data);
});
```

## 📝 Environment Variables

### Backend (.env)
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/task-management-api
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=7d
BCRYPT_ROUNDS=10
CORS_ORIGIN=http://localhost:3000
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api/v1
```

## 🧪 Testing the API

### Using Postman
1. Import the Swagger API documentation from `http://localhost:5000/api-docs`
2. Create a new environment with:
   - `base_url`: http://localhost:5000/api/v1
   - `token`: (will be filled after login)
3. Test endpoints with provided examples

### Using cURL

**Register**
```bash
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

**Login**
```bash
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

**Create Task**
```bash
curl -X POST http://localhost:5000/api/v1/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "title": "My Task",
    "description": "Task description",
    "priority": "high"
  }'
```

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod` (local) or check MongoDB Atlas credentials
- Verify MONGODB_URI in .env file

### CORS Error
- Check CORS_ORIGIN in backend .env matches frontend URL
- Ensure credentials are enabled in Axios

### JWT Errors
- Verify JWT_SECRET is set in .env
- Check token is included in Authorization header: `Bearer <token>`

### Port Already in Use
- Change PORT in .env to an available port
- Or kill the process: `lsof -i :5000` then `kill -9 <PID>`

## 📦 Deployment

### Heroku Deployment
```bash
# Create Heroku app
heroku create your-app-name

# Set environment variables
heroku config:set JWT_SECRET=your_secret_key
heroku config:set MONGODB_URI=your_mongodb_uri

# Deploy
git push heroku main
```

### Docker Deployment
```bash
# Build image
docker build -t task-api .

# Run container
docker run -p 5000:5000 --env-file .env task-api
```

## 📄 License

MIT License - Feel free to use this project for learning and development purposes.

## 👨‍💻 Author

Backend Developer Intern - 2024

---

**Happy Coding! 🚀**
