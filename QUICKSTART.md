# Quick Start Guide - AdoptLink Backend

## Prerequisites
- Node.js (v14 or higher) - [Download](https://nodejs.org/)
- MySQL (v5.7 or higher) - [Download](https://dev.mysql.com/downloads/mysql/)
- npm (comes with Node.js)

## Step-by-Step Setup

### 1. Install Dependencies
Open terminal/command prompt in the project folder and run:
```bash
npm install
```

### 2. Set Up MySQL Database

**Option A: Using MySQL Command Line**
```bash
# Login to MySQL
mysql -u root -p

# Create database
CREATE DATABASE adoptlink;

# Exit MySQL
exit;

# Run the schema
mysql -u root -p adoptlink < database/schema.sql
```

**Option B: Using the Initialization Script**
```bash
# Make sure MySQL is running first
node database/init.js
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory:
```bash
# Copy the example file
copy .env.example .env
```

Or create `.env` manually with:
```env
PORT=5000
NODE_ENV=development

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=adoptlink
DB_PORT=3306

JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

**Important:** Replace `your_mysql_password` with your actual MySQL root password.

### 4. Create Uploads Directory
```bash
mkdir uploads
```

### 5. Start the Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

### 6. Verify It's Running

You should see:
```
✅ MySQL connected successfully
🚀 Server running on http://localhost:5000
```

Test the API:
- Open browser: `http://localhost:5000`
- Or test health endpoint: `http://localhost:5000/api/health`

## Troubleshooting

### MySQL Connection Error
- Make sure MySQL service is running
- Check your MySQL credentials in `.env`
- Verify database exists: `mysql -u root -p -e "SHOW DATABASES;"`

### Port Already in Use
- Change PORT in `.env` to a different number (e.g., 5001)
- Or stop the process using port 5000

### Module Not Found
- Run `npm install` again
- Delete `node_modules` folder and run `npm install`

### Database Schema Errors
- Make sure you're using MySQL 5.7 or higher
- Check if database exists: `SHOW DATABASES;`
- Try running schema manually: `mysql -u root -p adoptlink < database/schema.sql`

## Testing the API

### Using curl:
```bash
# Health check
curl http://localhost:5000/api/health

# Login (example)
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"parent@example.com","password":"password123","userType":"parent"}'
```

### Using Postman or Browser:
1. Open Postman or any API client
2. Set base URL: `http://localhost:5000/api`
3. Test endpoints as documented in README.md

## Next Steps

1. ✅ Backend is running
2. Connect your frontend HTML files to use these API endpoints
3. Update frontend JavaScript to make API calls instead of using localStorage

## Common Commands

```bash
# Install dependencies
npm install

# Start server (production)
npm start

# Start server (development with auto-reload)
npm run dev

# Initialize database
node database/init.js
```

