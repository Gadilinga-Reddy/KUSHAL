const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

console.log('🔍 Checking .env file...\n');

const envPath = path.join(__dirname, '.env');

// Check if .env exists
if (!fs.existsSync(envPath)) {
  console.log('❌ .env file NOT FOUND!');
  console.log('📝 Creating .env file from template...\n');
  
  const envContent = `PORT=5000
NODE_ENV=development

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=adoptlink
DB_PORT=3306

JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-12345
`;
  
  fs.writeFileSync(envPath, envContent);
  console.log('✅ .env file created!');
  console.log('⚠️  IMPORTANT: Edit .env and set your DB_PASSWORD!\n');
} else {
  console.log('✅ .env file exists\n');
}

// Load and check .env
const result = dotenv.config({ path: envPath });

if (result.error) {
  console.log('❌ Error loading .env:', result.error.message);
} else {
  console.log('✅ .env file loaded successfully\n');
}

// Check required variables
console.log('📋 Current .env values:');
console.log('─'.repeat(50));
const requiredVars = {
  'PORT': process.env.PORT,
  'NODE_ENV': process.env.NODE_ENV,
  'DB_HOST': process.env.DB_HOST,
  'DB_USER': process.env.DB_USER,
  'DB_PASSWORD': process.env.DB_PASSWORD ? `[SET - ${process.env.DB_PASSWORD.length} chars]` : '[NOT SET - EMPTY]',
  'DB_NAME': process.env.DB_NAME,
  'DB_PORT': process.env.DB_PORT,
  'JWT_SECRET': process.env.JWT_SECRET ? '[SET]' : '[NOT SET]'
};

Object.entries(requiredVars).forEach(([key, value]) => {
  const status = value === '[NOT SET - EMPTY]' || value === '[NOT SET]' ? '❌' : '✅';
  console.log(`${status} ${key}: ${value || '[NOT SET]'}`);
});

console.log('─'.repeat(50));

// Check if password is set
if (!process.env.DB_PASSWORD || process.env.DB_PASSWORD.trim() === '') {
  console.log('\n⚠️  WARNING: DB_PASSWORD is NOT SET or EMPTY!');
  console.log('\n📝 To fix:');
  console.log('1. Open .env file');
  console.log('2. Find the line: DB_PASSWORD=');
  console.log('3. Add your MySQL password: DB_PASSWORD=your_password');
  console.log('4. If MySQL has no password, leave it empty: DB_PASSWORD=');
  console.log('5. Save the file');
  console.log('6. Restart the server\n');
} else {
  console.log('\n✅ DB_PASSWORD is set');
  console.log('💡 If you still get connection errors, verify the password matches your MySQL root password\n');
}

