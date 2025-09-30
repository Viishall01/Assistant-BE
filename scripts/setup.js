const fs = require("fs");
const path = require("path");

console.log("🚀 Setting up Express Backend with MongoDB Authentication...\n");

// Check if .env exists
const envPath = path.join(__dirname, "../.env");
if (!fs.existsSync(envPath)) {
  console.log("📝 Creating .env file from env.example...");
  const envExample = fs.readFileSync(
    path.join(__dirname, "../env.example"),
    "utf8"
  );
  fs.writeFileSync(envPath, envExample);
  console.log("✅ .env file created successfully");
  console.log(
    "⚠️  Please update the .env file with your actual configuration values\n"
  );
} else {
  console.log("✅ .env file already exists\n");
}

// Create logs directory
const logsDir = path.join(__dirname, "../logs");
if (!fs.existsSync(logsDir)) {
  console.log("📁 Creating logs directory...");
  fs.mkdirSync(logsDir);
  console.log("✅ Logs directory created\n");
} else {
  console.log("✅ Logs directory already exists\n");
}

console.log("🎉 Setup completed successfully!");
console.log("\nNext steps:");
console.log("1. Update .env file with your configuration");
console.log("2. Make sure MongoDB is running");
console.log("3. Run: npm run dev");
console.log("4. Test database connection: node scripts/test-database.js");
console.log("\n📚 For more information, check the README.md file");
