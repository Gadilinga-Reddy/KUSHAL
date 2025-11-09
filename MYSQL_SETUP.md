# MySQL Database Setup Guide

## Where to Run MySQL Commands

### Step 1: Open Command Line / Terminal

**On Windows:**
1. Press `Win + R` to open Run dialog
2. Type `cmd` and press Enter
   - OR search for "Command Prompt" in Start menu
   - OR search for "PowerShell" in Start menu

**On Mac/Linux:**
1. Press `Cmd + Space` (Mac) or open Terminal app
2. Search for "Terminal"

**Important:** Make sure you're in your project directory or navigate to it:
```bash
cd C:\Users\manju\OneDrive\Desktop\KUSHAL
```

---

### Step 2: Login to MySQL

In your command prompt/terminal, type:
```bash
mysql -u root -p
```

**What happens:**
- `mysql` - MySQL command line client
- `-u root` - Login as user "root"
- `-p` - Prompt for password

**You'll see:**
```
Enter password: 
```
Type your MySQL root password and press Enter.

**If successful, you'll see:**
```
Welcome to the MySQL monitor...
mysql>
```

**If you get "mysql: command not found":**
- MySQL might not be in your PATH
- Try: `C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe -u root -p` (Windows)
- Or add MySQL to your system PATH

---

### Step 3: Create Database (Inside MySQL)

**You're now INSIDE MySQL** (you'll see `mysql>` prompt)

Type these commands one by one:

```sql
CREATE DATABASE adoptlink;
```

Press Enter. You should see:
```
Query OK, 1 row affected (0.01 sec)
```

Then type:
```sql
exit;
```

Press Enter. This exits MySQL and returns you to your normal command prompt.

---

### Step 4: Import Schema (Back in Command Prompt)

**You're now BACK in your normal command prompt** (no `mysql>` prompt)

Make sure you're in your project directory:
```bash
cd C:\Users\manju\OneDrive\Desktop\KUSHAL
```

Then run:
```bash
mysql -u root -p adoptlink < database/schema.sql
```

**What happens:**
- `mysql -u root -p` - Login to MySQL
- `adoptlink` - Use the adoptlink database
- `< database/schema.sql` - Import/execute the SQL file

**You'll be prompted for password again:**
```
Enter password: 
```

Type your MySQL password and press Enter.

**If successful:**
- You'll see no errors
- Database tables are created
- You can verify by logging back into MySQL

---

## Visual Guide

```
┌─────────────────────────────────────────┐
│  Command Prompt / Terminal              │
│  (Your normal command line)             │
│                                         │
│  C:\Users\manju\...\KUSHAL>            │
└─────────────────────────────────────────┘
                    │
                    │ Type: mysql -u root -p
                    ▼
┌─────────────────────────────────────────┐
│  MySQL Command Line                     │
│  (Inside MySQL)                         │
│                                         │
│  mysql> CREATE DATABASE adoptlink;      │
│  mysql> exit;                           │
└─────────────────────────────────────────┘
                    │
                    │ Back to command prompt
                    ▼
┌─────────────────────────────────────────┐
│  Command Prompt / Terminal              │
│  (Your normal command line again)       │
│                                         │
│  C:\Users\manju\...\KUSHAL>            │
│  mysql -u root -p adoptlink <          │
│    database/schema.sql                  │
└─────────────────────────────────────────┘
```

---

## Alternative: Using MySQL Workbench (GUI)

If you prefer a graphical interface:

1. **Open MySQL Workbench**
2. **Connect to your MySQL server** (localhost, root user)
3. **Create database:**
   - Click "Create Schema" button
   - Name: `adoptlink`
   - Click "Apply"
4. **Import schema:**
   - Click on `adoptlink` database
   - Go to File → Open SQL Script
   - Select `database/schema.sql`
   - Click the "Execute" button (lightning bolt icon)

---

## Verify Database Setup

To verify everything worked:

```bash
# Login to MySQL
mysql -u root -p

# Use the database
USE adoptlink;

# Show all tables
SHOW TABLES;

# You should see:
# - users
# - children
# - parents
# - staff
# - documents
# - visits
# - tasks
# - health_records
# - immunizations
# - academic_records
# - activities

# Exit
exit;
```

---

## Troubleshooting

### "mysql: command not found"
- **Windows:** Add MySQL bin folder to PATH, or use full path:
  ```
  "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe" -u root -p
  ```
- **Mac/Linux:** Install MySQL or use: `sudo mysql -u root -p`

### "Access denied for user 'root'"
- Check your MySQL root password
- Try: `mysql -u root` (without -p if no password set)

### "Cannot connect to MySQL server"
- Make sure MySQL service is running
- **Windows:** Check Services → MySQL
- **Mac:** Check System Preferences → MySQL
- **Linux:** `sudo systemctl start mysql`

### "No such file or directory: database/schema.sql"
- Make sure you're in the project root directory
- Check if `database/schema.sql` file exists
- Use full path if needed: `mysql -u root -p adoptlink < C:\Users\manju\OneDrive\Desktop\KUSHAL\database\schema.sql`

---

## Quick Summary

1. **Open Command Prompt/Terminal**
2. **Login to MySQL:** `mysql -u root -p` (enter password)
3. **Create database:** `CREATE DATABASE adoptlink;`
4. **Exit MySQL:** `exit;`
5. **Import schema:** `mysql -u root -p adoptlink < database/schema.sql` (enter password)

Done! ✅

