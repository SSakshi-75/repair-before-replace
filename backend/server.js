const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const cookieParser = require('cookie-parser');
require('dotenv').config();

const { securityHeaders, sanitizeInput } = require('./middleware/security.middleware');
const adminRoutes = require('./routes/admin.routes');
const repairsRoutes = require('./routes/repairs.routes');
const shopsRoutes = require('./routes/shops.routes');
const categoriesRoutes = require('./routes/categories.routes');
const contactRoutes = require('./routes/contact.routes');

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use(securityHeaders);

const allowedOrigins = (process.env.CLIENT_ORIGIN || 'http://localhost:4200')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error('Not allowed by CORS'));
    },
    credentials: true
  })
);

app.use(cookieParser());
app.use(express.json({ limit: '100kb' }));
app.use(sanitizeInput);

// Serverless-safe cached MongoDB connection
async function connectDb() {
  if (mongoose.connection.readyState === 1) {
    return;
  }
  if (!global.__rbrMongoosePromise) {
    global.__rbrMongoosePromise = mongoose
      .connect(process.env.MONGO_URI)
      .then((conn) => {
        console.log('MongoDB Connected Successfully');
        return conn;
      })
      .catch((err) => {
        global.__rbrMongoosePromise = null;
        throw err;
      });
  }
  await global.__rbrMongoosePromise;
}

// Health Check (no DB required)
app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Repair Before Replace API Running' });
});

// Ensure MongoDB is connected before handling API requests
app.use('/api', async (req, res, next) => {
  try {
    await connectDb();
    next();
  } catch (err) {
    console.error('MongoDB Connection Error:', err.message);
    res.status(500).json({ success: false, message: 'Database connection failed.' });
  }
});

// API Routes
app.use('/api/admin', adminRoutes);
app.use('/api/repairs', repairsRoutes);
app.use('/api/shops', shopsRoutes);
app.use('/api/categories', categoriesRoutes);
app.use('/api/contact', contactRoutes);

// 404 Handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'API route not found' });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('Server Error:', err);
  const status = err.name === 'ValidationError' || err.name === 'CastError' ? 400 : 500;
  res.status(status).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
});

if (!process.env.VERCEL) {
  const PORT = process.env.PORT || 5000;
  connectDb()
    .then(() => {
      app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
      });
    })
    .catch((err) => {
      console.error('Startup DB Error:', err.message);
    });
}

module.exports = app;
