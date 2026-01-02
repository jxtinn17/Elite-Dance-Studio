const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const AppError = require('./utils/AppError');
const errorHandler = require('./middleware/error.middleware');

// Load environment variables
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/videos', require('./routes/video.routes'));
app.use('/api/subscription', require('./routes/subscription.routes'));
app.use('/api/admin', require('./routes/admin.routes'));
app.use('/api/classes', require('./routes/classes.routes'));

// Basic route
app.get('/', (req, res) => {
  res.json({ message: 'DanceStudio API is running!' });
});

// Global error handler (ALWAYS LAST)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});