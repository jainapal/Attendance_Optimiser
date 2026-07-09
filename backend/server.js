require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require("helmet");
const app = express();

app.use(helmet());
// Middleware
app.use(cors());
app.use(express.json()); // Allows the server to read incoming JSON data

const subjectRoutes = require('./routes/subjectRoutes');
const authRoutes = require('./routes/authRoutes');

const connectDB = require("./config/db");


// Connect to MongoDB
connectDB();


// Test Route
app.get('/api/health', (req, res) => {
  res.json({ status: "healthy", message: "Server is up and running!" });
});

app.use('/api/subjects', subjectRoutes);
app.use('/api/auth', authRoutes);


// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Optimizer Engine roaring on port ${PORT}`);
});