# Quick Start Guide - Task Management API

## ⚡ 5-Minute Setup

### Prerequisites
- Node.js 14+ installed
- MongoDB running locally OR MongoDB Atlas account
- npm installed

### Step 1: Setup Backend (Terminal 1)

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env and ensure MongoDB URI is correct
# If using local MongoDB:
#   MONGODB_URI=mongodb://localhost:27017/task-management-api
# If using MongoDB Atlas:
#   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/task-management-api

# Start backend server
npm run dev
```

✅ **Backend running on**: http://localhost:5000
📚 **API Docs**: http://localhost:5000/api-docs

### Step 2: Setup Frontend (Terminal 2)

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Start frontend development server
npm start
```

✅ **Frontend running on**: http://localhost:3000

### Step 3: Test the Application

1. **Register a new user**
   - Visit http://localhost:3000/register
   - Fill in name, email, and password
   - Click Register

2. **Login**
   - You'll be automatically redirected to dashboard
   - Or visit http://localhost:3000/login

3. **Create Tasks**
   - Click "Create New Task"
   - Fill in task details
   - Click "Create Task"

4. **Manage Tasks**
   - View all your tasks
   - Click "Edit" to update a task
   - Click "Delete" to remove a task

### Step 4: Test API with Postman (Optional)

1. Import `Postman_Collection.json` into Postman
2. Set `base_url` variable to `http://localhost:5000/api/v1`
3. Create a user and copy the token to `token` variable
4. Test all endpoints

## 🧪 Test Credentials

```
Email: test@example.com
Password: test123456
```

Create your own account for testing!

## 📚 Documentation

- **[README.md](./README.md)** - Full documentation with API endpoints
- **[SCALABILITY.md](./SCALABILITY.md)** - Scalability recommendations and deployment guide
- **[Postman_Collection.json](./Postman_Collection.json)** - API testing collection

## 🔗 Important URLs

| URL | Purpose |
|-----|---------|
| http://localhost:3000 | Frontend Application |
| http://localhost:5000 | Backend API Server |
| http://localhost:5000/api-docs | Swagger API Documentation |

## 🐛 Common Issues

### Port 5000 Already in Use
```bash
# Kill the process using port 5000
# On Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# On Mac/Linux:
lsof -i :5000
kill -9 <PID>
```

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Or update MONGODB_URI in `.env` with MongoDB Atlas credentials

### CORS Error
- Check CORS_ORIGIN in backend/.env matches frontend URL
- Default: `CORS_ORIGIN=http://localhost:3000`

## 📁 Project Structure

```
├── backend/
│   ├── src/
│   │   ├── config/      # Database config
│   │   ├── controllers/ # Route handlers
│   │   ├── middleware/  # Auth & error handling
│   │   ├── models/      # Data schemas
│   │   ├── routes/      # API endpoints
│   │   └── index.js     # Express app
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── api/         # API client
│   │   ├── components/  # React components
│   │   ├── context/     # Auth context
│   │   ├── pages/       # Page components
│   │   └── styles/      # CSS files
│   └── package.json
│
├── README.md            # Full documentation
├── SCALABILITY.md       # Scalability guide
└── Postman_Collection.json
```

## 🚀 Next Steps

1. **Explore the API**
   - Check [README.md](./README.md) for all endpoints
   - Use Swagger UI for interactive documentation

2. **Study the Code**
   - Backend structure in `backend/src/`
   - Frontend components in `frontend/src/`

3. **Deploy (Optional)**
   - See [SCALABILITY.md](./SCALABILITY.md) for deployment options
   - Options: Heroku, Docker, AWS, Vercel, etc.

4. **Enhance the Project**
   - Add Redis caching
   - Implement pagination
   - Add tests
   - Deploy to cloud

## 💡 Tips

- Use Postman for API testing (collection provided)
- Check browser DevTools Console for frontend errors
- Backend logs in terminal show request/response info
- Use `console.log()` for debugging in both backend and frontend

---

**Happy Coding! 🎉**

For detailed documentation, see [README.md](./README.md)
