# Next Steps - Complete Backend Setup

## ✅ Step 1: Database Setup (DONE!)
Your MySQL database is now ready with all tables created.

## Step 2: Create .env File

Create a `.env` file in your project root directory (`C:\Users\manju\OneDrive\Desktop\KUSHAL\.env`)

**Option A: Copy from example**
```bash
copy .env.example .env
```

**Option B: Create manually**
Create a new file named `.env` with this content:

```env
PORT=5000
NODE_ENV=development

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password_here
DB_NAME=adoptlink
DB_PORT=3306

JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-12345
```

**Important:** Replace `your_mysql_password_here` with your actual MySQL root password!

## Step 3: Install Dependencies

Open Command Prompt in your project folder and run:

```bash
npm install
```

This will install all required packages (express, mysql2, bcryptjs, etc.)

## Step 4: Create Uploads Directory

```bash
mkdir uploads
```

This folder will store uploaded documents.

## Step 5: Start the Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

You should see:
```
✅ MySQL connected successfully
🚀 Server running on http://localhost:5000
📝 API Documentation available at http://localhost:5000
```

## Step 6: Test the API

### Test in Browser:
Open: `http://localhost:5000`

You should see a JSON response with API information.

### Test Health Endpoint:
Open: `http://localhost:5000/api/health`

### Test with curl (Command Prompt):
```bash
curl http://localhost:5000/api/health
```

## Step 7: Test Authentication

### Register a User:
```bash
curl -X POST http://localhost:5000/api/auth/signup ^
  -H "Content-Type: application/json" ^
  -d "{\"name\":\"Test User\",\"email\":\"test@example.com\",\"password\":\"password123\",\"phone\":\"1234567890\",\"userType\":\"parent\"}"
```

### Login:
```bash
curl -X POST http://localhost:5000/api/auth/login ^
  -H "Content-Type: application/json" ^
  -d "{\"email\":\"test@example.com\",\"password\":\"password123\",\"userType\":\"parent\"}"
```

## Common Issues & Solutions

### "Cannot find module"
- Run `npm install` again

### "MySQL connection error"
- Check MySQL is running
- Verify password in `.env` file
- Test connection: `mysql -u root -p`

### "Port 5000 already in use"
- Change PORT in `.env` to 5001 or another port
- Or stop the process using port 5000

### "ENOENT: no such file or directory 'uploads'"
- Create the folder: `mkdir uploads`

## Next: Connect Frontend

Once the backend is running, you'll need to:
1. Update your HTML files to use API endpoints instead of localStorage
2. Change JavaScript fetch calls to point to `http://localhost:5000/api`
3. Store JWT tokens from login responses
4. Include tokens in API request headers

## Quick Command Reference

```bash
# Install dependencies
npm install

# Start server (development)
npm run dev

# Start server (production)
npm start

# Check if server is running
curl http://localhost:5000/api/health
```

