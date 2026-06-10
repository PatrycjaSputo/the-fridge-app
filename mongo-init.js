// Switch to the application database
db = db.getSiblingDB(process.env.MONGO_DATABASE);

// Create application user with read/write permissions
db.createUser({
  user: process.env.MONGO_USER,
  pwd: process.env.MONGO_PASSWORD,
  roles: [
    {
      role: "readWrite",
      db: process.env.MONGO_DATABASE
    }
  ]
});

// Optional: Create initial collections
db.createCollection("users");
db.createCollection("sessions");

print("Application user created successfully!");
