# TaskFlow - Team Task Management Web Application

TaskFlow is a production-ready, full-stack Team Task Management Web Application (similar to Trello or Asana) built with the MERN stack (MongoDB, Express, React, Node.js). 

It features Role-Based Access Control (RBAC), a drag-and-drop Kanban board, real-time dashboard analytics, and a beautiful modern UI utilizing Tailwind CSS v4 and a custom dark mode.

## Features
- **Authentication System**: Secure JWT-based auth with bcrypt password hashing.
- **Role-Based Access Control (RBAC)**: Admin users can create projects and assign tasks, while Members can only view and update their assigned items.
- **Kanban Board**: Drag and drop tasks between 'To Do', 'In Progress', and 'Done' columns smoothly.
- **Dashboard Analytics**: Visualize project statistics with Recharts (pie charts and bar charts).
- **Modern UI/UX**: Premium styling, toast notifications, responsive layout, and full Dark Mode support.

## Architecture

- **Frontend**: React 19 + Vite, Tailwind CSS v4, Axios, React Router, Recharts, @hello-pangea/dnd (Drag and drop).
- **Backend**: Node.js, Express.js, Mongoose (MongoDB ODM), jsonwebtoken.

---

## Getting Started Locally

### 1. Backend Setup
1. Open a terminal and navigate to the `server` directory.
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up Environment Variables:
   Open the `.env` file in the `server` directory and add your MongoDB connection string (from MongoDB Atlas or your local instance):
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=supersecretjwtkey123!
   FRONTEND_URL=http://localhost:5173
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

### 2. Frontend Setup
1. Open a new terminal and navigate to the `client` directory.
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Open your browser to `http://localhost:5173`. Create an Admin account first, log in, create a project, and start adding tasks!

---

## Deployment Guide

### Deploying Backend to Railway
1. Push this repository to GitHub.
2. Log into [Railway](https://railway.app/).
3. Click **New Project** -> **Deploy from GitHub repo**.
4. Select this repository.
5. In the settings for the new service, change the **Root Directory** to `/server`.
6. Go to the **Variables** tab and add your `.env` variables:
   - `MONGO_URI`
   - `JWT_SECRET`
   - `PORT`
   - `FRONTEND_URL` (set this to your Vercel URL once you deploy the frontend).
7. Railway will automatically detect the `npm start` script in `server/package.json` and deploy.

### Deploying Frontend to Vercel
1. Log into [Vercel](https://vercel.com/).
2. Click **Add New** -> **Project**.
3. Import your GitHub repository.
4. Set the **Framework Preset** to Vite.
5. Set the **Root Directory** to `client`.
6. In **Environment Variables**, add:
   - `VITE_API_URL` -> Your deployed Railway backend URL (e.g., `https://your-backend.up.railway.app/api`)
7. Click **Deploy**.

---

## Interview Bonus: How to Explain This Project

If you are asked about this project in an interview, here are the key technical points to highlight:

1. **State Management & Data Flow**: 
   - *"I used React Context (`AuthContext`) for global authentication state, preventing prop drilling. For standard data fetching, I used localized component state with `useEffect` to keep the application lightweight."*
   
2. **Security & Authentication Flow**:
   - *"I implemented JWT-based authentication. On successful login, the server issues a token, which the client stores locally. I configured an Axios interceptor (`api.js`) to automatically attach this Bearer token to all outgoing protected API requests. The backend middleware validates the token before executing controller logic."*

3. **Handling Kanban Drag-and-Drop efficiently**:
   - *"I utilized `@hello-pangea/dnd` for an accessible and performant drag-and-drop experience. When a task is dropped in a new column, the UI updates instantly using optimistic UI updates (local state manipulation) while simultaneously firing an asynchronous API call to sync the new status in the MongoDB database. This ensures the UI feels incredibly responsive without waiting for server round-trips."*

4. **Database Schema & Relational Modeling in NoSQL**:
   - *"While MongoDB is NoSQL, I designed the schemas relationally using Mongoose `ref` properties. Tasks reference Projects and Assignees. This allowed me to easily `populate()` queries (e.g., pulling user names inside task queries) while maintaining data integrity."*

5. **Modern CSS Architecture**:
   - *"I adopted the newly released Tailwind CSS v4, completely eliminating the need for `tailwind.config.js` and instead relying on CSS variables in `index.css`. This drastically simplified the configuration while allowing me to easily implement a seamless Dark Mode toggle."*
