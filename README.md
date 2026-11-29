# BLOG LANE – MERN Stack Blog Application

BLOG LANE is a full-stack blogging web application developed using the MERN stack. It allows users to view and create blog posts through a responsive user interface.

## Technologies Used

- **MongoDB Atlas** – Database
- **Express.js** – Backend framework
- **React.js** – Frontend library
- **Node.js** – Runtime environment
- **Docker & Docker Compose** – Containerization
- **GitHub** – Source code management
- **Vercel** – Cloud deployment

## Project Features

- View published blog posts.
- Create new blog posts.
- Responsive user interface for desktop and mobile.
- Backend API integration.
- MongoDB Atlas database connectivity.

## Live Application

**Frontend:** https://blog-lane-frontend.vercel.app

**Backend:** https://blog-lane-backend-pi.vercel.app

## Project Structure

```text
blog-LAN-updated/
├── backend/
│   ├── src/
│   ├── index.js
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   └── package.json
├── docker-compose.yml
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/krbarun52/blog-LANE.git
cd blog-LAN-updated
```

### 2. Backend Setup

```bash
cd backend
npm install
npm start
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

### 4. Docker Compose

From the project root directory, run:

```bash
docker compose up --build
```

To stop the containers:

```bash
docker compose down
```

## Deployment

The frontend and backend are deployed using Vercel, and MongoDB Atlas is used for cloud database connectivity.

## Author

**Barun Kumar Shaw**

B.Tech – Computer Science and Information Technology

Institute of Technical Education and Research (ITER), SOA University