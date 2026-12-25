# How to Open Your Helpdesk Database in DB Browser for SQLite

## Step 1: Start Your Backend First
Before opening the database, make sure your backend is running to create the database file:

```bash
cd backend
npm start
```

This will create the database file at: `backend/database/helpdesk.db`

## Step 2: Open Database in DB Browser

1. **Launch DB Browser for SQLite**
2. **Click "Open Database"**
3. **Navigate to your project folder:**
   - Go to: `C:\Users\dell\Desktop\New folder\backend\database\`
   - Select: `helpdesk.db`
   - Click "Open"

## Step 3: Explore Your Database

### View Tables
- Click on the **"Database Structure"** tab
- You'll see your tables:
  - `users` - User accounts
  - `tickets` - Support tickets  
  - `comments` - Ticket comments

### Browse Data
- Click on the **"Browse Data"** tab
- Select a table from the dropdown
- View and edit records directly

### Run SQL Queries
- Click on the **"Execute SQL"** tab
- Write custom SQL queries
- Click "Execute" to run them

## Sample Queries to Try

### View All Users
```sql
SELECT * FROM users;
```

### View All Tickets
```sql
SELECT t.*, u.username as created_by_username 
FROM tickets t 
LEFT JOIN users u ON t.created_by = u.id;
```

### View Tickets with Comments
```sql
SELECT t.title, t.status, c.content, u.username as commenter
FROM tickets t
LEFT JOIN comments c ON t.id = c.ticket_id
LEFT JOIN users u ON c.user_id = u.id
ORDER BY t.created_at DESC;
```

## Database Schema Overview

### Users Table
- `id` - Primary key
- `username` - Unique username
- `email` - User email
- `password` - Hashed password
- `role` - User role (admin/user)
- `created_at` - Creation timestamp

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
