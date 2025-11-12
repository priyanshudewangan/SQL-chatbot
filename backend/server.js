import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { queryHandler } from './routes/query.js';
import { healthCheck } from './routes/health.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/health', healthCheck);
app.post('/api/query', async (req, res, next) => {
  // Wrap async handler to catch errors
  try {
    await queryHandler(req, res);
    // Check if response was sent
    if (!res.headersSent) {
      console.warn('⚠️ No response sent by queryHandler');
      res.status(500).json({
        error: 'Internal server error',
        message: 'No response was generated'
      });
    }
  } catch (error) {
    // Only call next if response hasn't been sent
    if (!res.headersSent) {
      next(error);
    } else {
      console.error('Error after response sent:', error);
    }
  }
});

// 404 handler - must be after all routes
app.use((req, res) => {
  res.status(404).json({
    error: 'Not found',
    message: `Route ${req.method} ${req.path} not found`
  });
});

// Error handling middleware - must be last
app.use((err, req, res, next) => {
  console.error('❌ Unhandled error:', err);
  console.error('Stack trace:', err.stack);
  
  // Ensure we always send JSON
  if (!res.headersSent) {
    res.status(500).json({
      error: 'Internal server error',
      message: err.message || 'An unexpected error occurred',
      ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    });
  }
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
  console.error('❌ Unhandled Rejection at:', promise, 'reason:', reason);
});

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  console.error('❌ Uncaught Exception:', error);
  process.exit(1);
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/health`);
  console.log(`🔌 API endpoint: http://localhost:${PORT}/api/query`);
  
  // Check configuration
  if (process.env.GROQ_API_KEY) {
    console.log(`✅ GROQ_API_KEY configured`);
  } else {
    console.warn(`⚠️ GROQ_API_KEY not configured`);
  }
});

