require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');


const app = express();

const subjectRoutes = require('./routes/subjectRoutes');
const authRoutes = require('./routes/authRoutes');

// Middleware
app.use(cors());
app.use(express.json()); // Allows the server to read incoming JSON data

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('⚡ MongoDB Connected Successfully'))
  .catch(err => console.error('❌ MongoDB Connection Error:', err));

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