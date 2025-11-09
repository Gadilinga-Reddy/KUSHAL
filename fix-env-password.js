const fs = require('fs');
const readline = require('readline');

console.log('🔧 .env Password Fixer\n');
console.log('This will help you set your MySQL password in .env file\n');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Enter your MySQL root password (or press Enter if no password): ', (password) => {
  // Read current .env
  let envContent = fs.readFileSync('.env', 'utf8');
  
  // Replace DB_PASSWORD line
  if (envContent.includes('DB_PASSWORD=')) {
    // Replace the line, handling both with and without password
    envContent = envContent.replace(/DB_PASSWORD=.*/g, `DB_PASSWORD=${password || ''}`);
  } else {
    // Add it if it doesn't exist
    envContent += `\nDB_PASSWORD=${password || ''}\n`;
  }
  
  // Write back
  fs.writeFileSync('.env', envContent, 'utf8');
  
  console.log('\n✅ .env file updated!');
  console.log(`📝 DB_PASSWORD is now set to: ${password ? `[${password.length} characters]` : '[empty - no password]'}`);
  console.log('\n💡 Now restart your server: npm start\n');
  
  rl.close();
});

