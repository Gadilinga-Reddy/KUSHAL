# AdoptLink Backend API

Backend API server for AdoptLink - Orphanage Adoption Management System.

## Features

- ✅ MySQL database integration
- ✅ JWT-based authentication
- ✅ User management (Parent, Staff, Admin)
- ✅ Child management
- ✅ Document upload and verification
- ✅ Home visit scheduling
- ✅ Task assignment and tracking
- ✅ Health and education records
- ✅ RESTful API endpoints

## Prerequisites

- Node.js (v14 or higher)
- MySQL (v5.7 or higher)
- npm or yarn

## Installation

1. **Clone the repository** (if applicable) or navigate to the project directory

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` file with your MySQL credentials:
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=adoptlink
   DB_PORT=3306
   JWT_SECRET=your-super-secret-jwt-key
   PORT=5000
   ```

4. **Initialize the database:**
   
   Option 1: Using the initialization script
   ```bash
   node database/init.js
   ```
   
   Option 2: Manual setup
   ```bash
   mysql -u root -p < database/schema.sql
   ```

5. **Start the server:**
   ```bash
   npm start
   ```
   
   For development with auto-reload:
   ```bash
   npm run dev
   ```

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login user
- `POST /api/auth/signup` - Register new user
- `GET /api/auth/me` - Get current user

### Children
- `GET /api/children` - Get all children
- `GET /api/children/:id` - Get child by ID
- `POST /api/children` - Create new child (Staff/Admin)
- `PUT /api/children/:id` - Update child (Staff/Admin)
- `DELETE /api/children/:id` - Delete child (Admin)

### Parents
- `GET /api/parents` - Get all parents
- `GET /api/parents/:id` - Get parent by ID
- `POST /api/parents` - Create parent profile
- `PUT /api/parents/:id` - Update parent profile

### Staff
- `GET /api/staff` - Get all staff
- `GET /api/staff/:id` - Get staff by ID
- `POST /api/staff` - Create staff (Admin)
- `PUT /api/staff/:id` - Update staff

### Documents
- `GET /api/documents` - Get all documents
- `GET /api/documents/:id` - Get document by ID
- `POST /api/documents` - Upload document
- `PUT /api/documents/:id` - Update document status

### Visits
- `GET /api/visits` - Get all visits
- `GET /api/visits/:id` - Get visit by ID
- `POST /api/visits` - Schedule visit
- `PUT /api/visits/:id` - Update visit

### Tasks
- `GET /api/tasks` - Get all tasks
- `GET /api/tasks/:id` - Get task by ID
- `POST /api/tasks` - Create task
- `PUT /api/tasks/:id` - Update task

## Database Schema

The database includes the following tables:
- `users` - User accounts
- `children` - Children available for adoption
- `parents` - Parent profiles
- `staff` - Staff profiles
- `documents` - Uploaded documents
- `visits` - Home visits
- `tasks` - Staff tasks
- `health_records` - Health records
- `immunizations` - Immunization records
- `academic_records` - Academic records
- `activities` - Extracurricular activities

## Authentication

Most endpoints require authentication. Include the JWT token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

## File Uploads

Document uploads are stored in the `uploads/` directory. Make sure this directory exists and has write permissions.

## Development

The server runs on `http://localhost:5000` by default. You can change this in the `.env` file.

## Project Structure

```
backend/
├── config/
│   └── database.js       # Database configuration
├── database/
│   ├── schema.sql        # Database schema
│   └── init.js          # Database initialization script
├── middleware/
│   └── auth.js          # Authentication middleware
├── models/
│   ├── User.js          # User model
│   ├── Child.js         # Child model
│   ├── Parent.js        # Parent model
│   ├── Staff.js         # Staff model
│   ├── Document.js      # Document model
│   ├── Visit.js         # Visit model
│   └── Task.js          # Task model
├── routes/
│   ├── auth.js          # Authentication routes
│   ├── users.js         # User routes
│   ├── children.js      # Child routes
│   ├── parents.js       # Parent routes
│   ├── staff.js         # Staff routes
│   ├── documents.js     # Document routes
│   ├── visits.js       # Visit routes
│   └── tasks.js         # Task routes
├── uploads/             # File upload directory
├── .env                 # Environment variables
├── .env.example         # Environment variables example
├── .gitignore
├── package.json
├── server.js            # Main server file
└── README.md
```

## Troubleshooting

1. **Database connection error:**
   - Make sure MySQL is running
   - Check database credentials in `.env`
   - Ensure the database exists

2. **Port already in use:**
   - Change the PORT in `.env`
   - Or stop the process using the port

3. **Module not found:**
   - Run `npm install` again
   - Check Node.js version

## License

ISC

