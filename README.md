# FuelEU-Maritime
# ⚓ FuelEU Maritime — Full-Stack Compliance Platform

This project implements the **FuelEU Maritime Regulation (EU) 2023/1805** compliance system for ships, focusing on route emissions, GHG intensity comparison, banking (Article 20), and pooling (Article 21).

---

## 🧠 Overview

The platform is built using a **Hexagonal (Ports & Adapters)** architecture for clarity, modularity, and testability — consisting of a backend API service and a frontend dashboard.

| Layer | Technology |
|-------|-------------|
| **Frontend** | React + TypeScript + TailwindCSS (via Vite) |
| **Backend** | Node.js + Express + TypeScript |
| **ORM** | Prisma |
| **Database** | PostgreSQL |
| **Architecture** | Hexagonal (Clean Architecture) |

---

## 🏗️ Project Structure

### 🧩 Backend Folder Structure
src/
core/
domain/
application/
ports/
adapters/
inbound/http/
outbound/postgres/
infrastructure/
db/
server/
shared/

### 💻 Frontend Folder Structure
src/
core/
domain/
application/
adapters/
ui/ (React Components)
infrastructure/ (API Clients)

---

## ⚙️ Setup Instructions

### 🐘 Database (PostgreSQL)
1. Install PostgreSQL on your machine.
2. Create a database:
   ```sql
   CREATE DATABASE fueleu;
cd backend
npm install
npx prisma db push
npx tsx prisma/seed.ts
npx tsx src/server.ts
🧰 Tools Used
Purpose	Tool
Backend Runtime	Node.js
Web Framework	Express.js
ORM	Prisma
Database	PostgreSQL
Frontend	React + TypeScript + Vite
Styling	TailwindCSS
Architecture	Hexagonal (Clean)
AI Agents	ChatGPT (GPT-5), GitHub Copilot, Cursor Agent
flowchart LR
    A[Frontend (React + Vite)] -->|REST API Calls| B[Backend (Express + TypeScript)]
    B -->|ORM Queries| C[Prisma ORM]
    C -->|Read/Write| D[(PostgreSQL Database)]
    A -.->|Displays Data| A
    B -.->|JSON Response| A
👨‍💻 Author

Devagiri Neeraj Babu
Full-Stack Developer | Computer Science Student
# ⚓ FuelEU Maritime — Full-Stack Compliance Platform

This project implements the **FuelEU Maritime Regulation (EU) 2023/1805** compliance system for ships, focusing on route emissions, GHG intensity comparison, banking (Article 20), and pooling (Article 21).

---

## 🧠 Overview

The platform is built using a **Hexagonal (Ports & Adapters)** architecture for clarity, modularity, and testability — consisting of a backend API service and a frontend dashboard.

| Layer | Technology |
|-------|-------------|
| **Frontend** | React + TypeScript + TailwindCSS (via Vite) |
| **Backend** | Node.js + Express + TypeScript |
| **ORM** | Prisma |
| **Database** | PostgreSQL |
| **Architecture** | Hexagonal (Clean Architecture) |

---

## 🏗️ Project Structure

### 🧩 Backend Folder Structure
src/
core/
domain/
application/
ports/
adapters/
inbound/http/
outbound/postgres/
infrastructure/
db/
server/
shared/

### 💻 Frontend Folder Structure
src/
core/
domain/
application/
adapters/
ui/ (React Components)
infrastructure/ (API Clients)

---

## ⚙️ Setup Instructions

### 🐘 Database (PostgreSQL)
1. Install PostgreSQL on your machine.
2. Create a database:
   ```sql
   CREATE DATABASE fueleu;
cd backend
npm install
npx prisma db push
npx tsx prisma/seed.ts
npx tsx src/server.ts
🧰 Tools Used
Purpose	Tool
Backend Runtime	Node.js
Web Framework	Express.js
ORM	Prisma
Database	PostgreSQL
Frontend	React + TypeScript + Vite
Styling	TailwindCSS
Architecture	Hexagonal (Clean)
AI Agents	ChatGPT (GPT-5), GitHub Copilot, Cursor Agent
flowchart LR
    A[Frontend (React + Vite)] -->|REST API Calls| B[Backend (Express + TypeScript)]
    B -->|ORM Queries| C[Prisma ORM]
    C -->|Read/Write| D[(PostgreSQL Database)]
    A -.->|Displays Data| A
    B -.->|JSON Response| A
👨‍💻 Author

Devagiri Neeraj Babu
Full-Stack Developer | Computer Science Student
