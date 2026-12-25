# 🚀 Frontend-Backend Connection Guide

## ✅ Connection Status: WORKING!

Your helpdesk application is now fully connected and running:

- **Frontend:** http://localhost:4028 (React + Vite)
- **Backend:** http://localhost:5000 (Node.js + Express + SQLite)

## 🔧 How the Connection Works

### 1. API Configuration
The connection is configured in `src/services/api.js`:
```javascript
const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});
```

### 2. Authentication Flow
- Frontend sends login requests to `/api/auth/login`
- Backend validates credentials and returns JWT token
- Frontend stores token in localStorage
- All subsequent requests include the token in headers

### 3. Data Flow
- Frontend components call API functions from `src/services/api.js`
- API functions make HTTP requests to backend endpoints
- Backend processes requests and queries SQLite database
- Data flows back to frontend components

## 🌐 Available Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/verify` - Verify JWT token

### Tickets
- `GET /api/tickets` - Get all tickets
- `GET /api/tickets/:id` - Get single ticket
- `POST /api/tickets` - Create new ticket
- `PUT /api/tickets/:id` - Update ticket
- `DELETE /api/tickets/:id` - Delete ticket
- `POST /api/tickets/:id/comments` - Add comment

### Health Check
- `GET /api/health` - Server status

## 🎯 How to Use

### 1. Access the Application
Open your browser and go to: **http://localhost:4028**

### 2. Login
Use these credentials:
- **Username:** `admin`
- **Password:** `admin123`

### 3. Navigate the App
- **Dashboard:** Overview of tickets and metrics
- **Ticket List:** View and manage all tickets
- **Database Viewer:** http://localhost:4028/database (view database data)

## 🔍 Database Access

### Option 1: Built-in Database Viewer
Visit: **http://localhost:4028/database**
- View tickets in a nice table format
- Real-time data from your API
- Quick access to external database tools

### Option 2: DB Browser for SQLite
1. Download from: https://sqlitebrowser.org
2. Open database file: `backend/database/helpdesk.db`
3. Browse tables, run SQL queries, edit data

## 🛠️ Development Workflow

### Starting Both Servers
1. **Backend:** `cd backend && npm start`
2. **Frontend:** `npm start` (in root directory)

### Making Changes
- **Frontend changes:** Automatically reloaded by Vite
- **Backend changes:** Restart backend server
- **Database changes:** Use DB Browser or API endpoints

## 🐛 Troubleshooting

### If Frontend Can't Connect to Backend:
1. Check if backend is running on port 5000
2. Verify CORS settings in `backend/server.js`
3. Check browser console for errors

### If Database Issues:
1. Restart backend server
2. Check if `backend/database/helpdesk.db` exists
3. Run `npm run init-db` in backend directory

### Connection Test:
Run: `node test-connection.js` to verify everything is working

## 📊 Database Schema

### Users Table
- `id` - Primary key
- `username` - Unique username
- `email` - User email
- `password` - Hashed password
- `role` - admin/user
- `created_at` - Timestamp

### Tickets Table
- `id` - Primary key
- `title` - Ticket title
- `description` - Ticket description
- `status` - open/closed/in-progress
- `priority` - low/medium/high
- `category` - Ticket category
- `assigned_to` - Assigned user ID
- `created_by` - Creator user ID
- `created_at` - Creation timestamp
- `updated_at` - Last update timestamp

### Comments Table
- `id` - Primary key
- `ticket_id` - Related ticket ID
- `user_id` - Comment author ID
- `content` - Comment text
- `created_at` - Creation timestamp

## 🎉 Success!

Your helpdesk application is now fully functional with:
- ✅ React frontend
- ✅ Node.js backend
- ✅ SQLite database
- ✅ JWT authentication
- ✅ REST API
- ✅ Database browser tools

You can now create tickets, manage users, and view your data!
