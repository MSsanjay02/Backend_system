# Scalability & Deployment Guide

## 🏗️ Scalability Architecture

This document outlines how the Task Management API can be scaled from a monolithic application to a distributed, scalable system.

## Current State (Single Server)

```
┌─────────────────────┐
│   Frontend (React)  │
└──────────┬──────────┘
           │
┌──────────▼──────────┐
│  Express Server     │
│  ├─ Auth Routes     │
│  ├─ Task Routes     │
│  └─ Middleware      │
└──────────┬──────────┘
           │
┌──────────▼──────────┐
│    MongoDB          │
└─────────────────────┘
```

**Limitations:**
- Single point of failure
- Limited concurrent users
- Database becomes bottleneck
- No horizontal scaling

## Phase 1: Caching Layer (Quick Win)

### Redis Implementation

```javascript
// redis-client.js
const redis = require('redis');
const client = redis.createClient({
  host: process.env.REDIS_HOST || 'localhost',
  port: process.env.REDIS_PORT || 6379,
});

module.exports = client;
```

### Cache User After Login
```javascript
// controllers/authController.js
const redis = require('redis');
const client = redis.createClient();

exports.login = async (req, res) => {
  // ... existing code ...
  
  // Cache user for 1 hour
  await client.setEx(`user:${user._id}`, 3600, JSON.stringify(user));
  
  res.json({ success: true, data: { user, token } });
};
```

### Cache Task List
```javascript
// controllers/taskController.js
exports.getTasks = async (req, res) => {
  const cacheKey = `tasks:${req.user.id}`;
  
  // Check cache first
  const cached = await client.get(cacheKey);
  if (cached) {
    return res.json({ success: true, data: JSON.parse(cached) });
  }
  
  // Fetch from DB if not cached
  const tasks = await Task.find({ owner: req.user.id });
  
  // Store in cache for 10 minutes
  await client.setEx(cacheKey, 600, JSON.stringify(tasks));
  
  res.json({ success: true, data: tasks });
};
```

**Benefits:**
- ✅ Faster response times
- ✅ Reduced database load
- ✅ Better user experience
- ✅ Simple to implement

## Phase 2: Database Optimization

### Add Indexing
```javascript
// models/Task.js
taskSchema.index({ owner: 1 });
taskSchema.index({ status: 1 });
taskSchema.index({ createdAt: -1 });
taskSchema.index({ owner: 1, status: 1 });
```

### Pagination
```javascript
// controllers/taskController.js
exports.getTasks = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;
  
  const tasks = await Task.find({ owner: req.user.id })
    .skip(skip)
    .limit(limit)
    .lean();
  
  const total = await Task.countDocuments({ owner: req.user.id });
  
  res.json({
    success: true,
    data: tasks,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  });
};
```

### Connection Pooling
```javascript
// config/database.js
mongoose.connect(process.env.MONGODB_URI, {
  maxPoolSize: 10,
  minPoolSize: 5,
  maxIdleTimeMS: 45000,
});
```

## Phase 3: Microservices Architecture

### Service Breakdown

```
┌────────────────────────────────────┐
│     API Gateway (Kong/Express)     │
└────────┬───────────────────────────┘
         │
   ┌─────┴──────────────────────────┐
   │                                │
┌──▼────────────┐    ┌──────────────▼──┐
│ Auth Service  │    │  Task Service    │
│               │    │                  │
│ ├─ Register   │    │ ├─ Create Task   │
│ ├─ Login      │    │ ├─ Get Tasks     │
│ └─ Validate   │    │ ├─ Update Task   │
└──┬────────────┘    │ └─ Delete Task   │
   │                 └──┬──────────────┘
   │                    │
   └────────┬───────────┘
            │
┌───────────▼──────────────┐
│   Shared Services        │
│                          │
│ ├─ Notification Service  │
│ ├─ Logging Service       │
│ └─ Cache Service (Redis) │
└──────────────────────────┘
```

### Auth Service Structure
```
auth-service/
├── src/
│   ├── controllers/auth.js
│   ├── routes/auth.js
│   ├── models/User.js
│   └── middleware/auth.js
├── package.json
└── index.js
```

### Service Communication (Message Queue)

```javascript
// Using RabbitMQ
const amqp = require('amqplib');

// Auth Service - Publish user created event
async function registerUser(userData) {
  const connection = await amqp.connect('amqp://localhost');
  const channel = await connection.createChannel();
  
  // Create user...
  const user = await User.create(userData);
  
  // Publish event
  await channel.assertQueue('user.created');
  await channel.sendToQueue(
    'user.created',
    Buffer.from(JSON.stringify(user))
  );
}

// Notification Service - Subscribe to user created
async function subscribeToUserCreated() {
  const connection = await amqp.connect('amqp://localhost');
  const channel = await connection.createChannel();
  
  await channel.assertQueue('user.created');
  
  channel.consume('user.created', async (msg) => {
    const user = JSON.parse(msg.content.toString());
    // Send welcome email
    await sendWelcomeEmail(user.email);
    channel.ack(msg);
  });
}
```

## Phase 4: Load Balancing

### Nginx Configuration

```nginx
# /etc/nginx/nginx.conf

upstream backend_servers {
    server localhost:5001;
    server localhost:5002;
    server localhost:5003;
}

server {
    listen 80;
    server_name api.example.com;
    
    location /api {
        proxy_pass http://backend_servers;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        
        # Load balancing strategy
        # least_conn - routes to server with least connections
        # ip_hash - routes same IP to same server (session affinity)
    }
    
    # Health check
    location /health {
        proxy_pass http://backend_servers;
    }
}
```

### Run Multiple Backend Instances

```bash
# Terminal 1
PORT=5001 npm start

# Terminal 2
PORT=5002 npm start

# Terminal 3
PORT=5003 npm start
```

## Phase 5: Docker & Container Orchestration

### Dockerfile

```dockerfile
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install --production

# Copy source code
COPY src/ ./src/
COPY .env.example ./.env

# Expose port
EXPOSE 5000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD node -e "require('http').get('http://localhost:5000/api/v1/health', (r) => r.statusCode === 200 ? process.exit(0) : process.exit(1))"

# Start application
CMD ["npm", "start"]
```

### Docker Compose

```yaml
version: '3.8'

services:
  mongodb:
    image: mongo:5
    container_name: task-api-db
    ports:
      - "27017:27017"
    environment:
      MONGO_INITDB_ROOT_USERNAME: root
      MONGO_INITDB_ROOT_PASSWORD: password
    volumes:
      - mongodb_data:/data/db

  redis:
    image: redis:7-alpine
    container_name: task-api-cache
    ports:
      - "6379:6379"

  backend-1:
    build: .
    container_name: task-api-backend-1
    ports:
      - "5001:5000"
    environment:
      PORT: 5000
      MONGODB_URI: mongodb://root:password@mongodb:27017/task-api
      REDIS_HOST: redis
    depends_on:
      - mongodb
      - redis

  backend-2:
    build: .
    container_name: task-api-backend-2
    ports:
      - "5002:5000"
    environment:
      PORT: 5000
      MONGODB_URI: mongodb://root:password@mongodb:27017/task-api
      REDIS_HOST: redis
    depends_on:
      - mongodb
      - redis

  nginx:
    image: nginx:alpine
    container_name: task-api-nginx
    ports:
      - "80:80"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
    depends_on:
      - backend-1
      - backend-2

volumes:
  mongodb_data:
```

### Run Containers

```bash
# Build and start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Scale backend service
docker-compose up -d --scale backend=3

# Stop all services
docker-compose down
```

## Phase 6: Kubernetes Deployment

### Kubernetes Manifests

```yaml
# backend-deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: task-api-backend
spec:
  replicas: 3
  selector:
    matchLabels:
      app: task-api-backend
  template:
    metadata:
      labels:
        app: task-api-backend
    spec:
      containers:
      - name: backend
        image: your-registry/task-api:latest
        ports:
        - containerPort: 5000
        env:
        - name: MONGODB_URI
          valueFrom:
            secretKeyRef:
              name: db-credentials
              key: uri
        livenessProbe:
          httpGet:
            path: /api/v1/health
            port: 5000
          initialDelaySeconds: 30
          periodSeconds: 10
        readinessProbe:
          httpGet:
            path: /api/v1/health
            port: 5000
          initialDelaySeconds: 10
          periodSeconds: 5
        resources:
          requests:
            cpu: "100m"
            memory: "128Mi"
          limits:
            cpu: "500m"
            memory: "512Mi"
```

```yaml
# backend-service.yaml
apiVersion: v1
kind: Service
metadata:
  name: task-api-service
spec:
  selector:
    app: task-api-backend
  ports:
  - protocol: TCP
    port: 80
    targetPort: 5000
  type: LoadBalancer
```

```yaml
# horizontal-pod-autoscaler.yaml
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: task-api-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: task-api-backend
  minReplicas: 2
  maxReplicas: 10
  metrics:
  - type: Resource
    resource:
      name: cpu
      target:
        type: Utilization
        averageUtilization: 70
  - type: Resource
    resource:
      name: memory
      target:
        type: Utilization
        averageUtilization: 80
```

### Deploy to Kubernetes

```bash
# Create secrets
kubectl create secret generic db-credentials --from-literal=uri=mongodb://...

# Apply manifests
kubectl apply -f backend-deployment.yaml
kubectl apply -f backend-service.yaml
kubectl apply -f horizontal-pod-autoscaler.yaml

# Check deployment status
kubectl get deployments
kubectl get pods
kubectl logs -f deployment/task-api-backend

# Scale manually
kubectl scale deployment task-api-backend --replicas=5
```

## Performance Metrics & Monitoring

### Prometheus Metrics

```javascript
// prometheus-metrics.js
const prometheus = require('prom-client');

// Create metrics
const httpDuration = new prometheus.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Duration of HTTP requests in seconds',
  labelNames: ['method', 'route', 'status'],
  buckets: [0.1, 0.5, 1, 2, 5],
});

const httpRequestsTotal = new prometheus.Counter({
  name: 'http_requests_total',
  help: 'Total number of HTTP requests',
  labelNames: ['method', 'route', 'status'],
});

// Middleware
app.use((req, res, next) => {
  const start = Date.now();
  
  res.on('finish', () => {
    const duration = (Date.now() - start) / 1000;
    httpDuration
      .labels(req.method, req.route?.path || req.path, res.statusCode)
      .observe(duration);
    
    httpRequestsTotal
      .labels(req.method, req.route?.path || req.path, res.statusCode)
      .inc();
  });
  
  next();
});

// Metrics endpoint
app.get('/metrics', (req, res) => {
  res.set('Content-Type', prometheus.register.contentType);
  res.end(prometheus.register.metrics());
});
```

### Grafana Dashboard
- Monitor CPU, Memory, Network usage
- Request latency percentiles
- Error rates and types
- Database query performance

## Cost Optimization

| Approach | Cost | Scalability | Complexity |
|----------|------|-------------|-----------|
| Single Server | $ | Low | Low |
| With Caching | $$ | Medium | Low |
| Microservices | $$$ | High | High |
| Kubernetes | $$$$ | Very High | Very High |

## Recommendation

1. **Start with**: Single server + Redis caching
2. **Scale to**: Database optimization + Load balancing
3. **Migrate to**: Microservices + Message queues
4. **Enterprise**: Kubernetes + Auto-scaling

---

**Scalability is a journey, not a destination. Start simple, measure, and scale when needed.**
