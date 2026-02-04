# Simple Microservices Todo App 🚀

A **production-style microservices backend** built with **Node.js, MongoDB, Docker, and CI/CD**.  
This project is designed to **understand microservices architecture, Docker usage, and automated deployment pipelines**.

---

## 👤 Author

**Ritesh Singh**  
Software Developer  
GitHub: https://github.com/riteshSinghTechpro

---

## 🧠 Project Overview

This project demonstrates a **simple microservices architecture** using **two services**:

1. **API Gateway (Main Service)**
2. **Todo Service (Business Logic Service)**

The goal is to keep the system **simple**, **clean**, and **easy to understand**, while still following **real-world backend practices**.

---

## 🏗 Architecture Diagram (Conceptual)

Client / Postman
|
| HTTP Requests
v
API Gateway (Port 4032)
|
| Internal Service Call
v
Todo Service (Port 4033)
|
v
MongoDB


---

## 📦 Services Description

### 1️⃣ API Gateway
- Single entry point for clients
- Logs every incoming API request
- Forwards requests to Todo Service
- Does NOT access database directly

**Responsibilities**
- Routing
- Logging
- Request forwarding

---

### 2️⃣ Todo Service
- Handles all CRUD operations for Todos
- Connects directly to MongoDB
- Independent and scalable service

**Responsibilities**
- Create Todo
- Read Todos
- Update Todo
- Delete Todo

---

## 🔌 API Endpoints

### API Gateway (Public)

| Method | Endpoint | Description |
|------|---------|------------|
| GET | `/health` | Health check |
| POST | `/api/todos` | Create todo |
| GET | `/api/todos` | Get all todos |

---

### Todo Service (Internal)

| Method | Endpoint | Description |
|------|---------|------------|
| POST | `/todos` | Create todo |
| GET | `/todos` | Get all todos |
| GET | `/todos/:id` | Get todo by ID |
| PUT | `/todos/:id` | Update todo |
| DELETE | `/todos/:id` | Delete todo |

---

## 🐳 Docker & Docker Compose

### Why Docker?
- Same environment for all developers
- No local Node.js or MongoDB installation required
- Avoids “works on my machine” issues

### Why Docker Compose?
- Runs multiple services together
- Creates internal networking
- One command to start everything

---

## ▶ Run Project Locally (Recommended Way)

### Prerequisites
- Docker
- Docker Compose
- Git

### Steps
```bash
git clone https://github.com/riteshSinghTechpro/simple-microservices.git
cd simple-microservices
docker-compose up --build
