import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import authRoutes from './routes/auth.js';
import studentRoutes from './routes/student.js';
import librarianRoutes from './routes/librarian.js';
import teacherRoutes from './routes/teacher.js';
import wardenRoutes from './routes/warden.js';
import paymentRoutes from './routes/payment.js';
import gatepassRoutes from './routes/gatepass.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/college_management')
  .then(() => console.log('MongoDB connected successfully'))
  .catch((err) => console.error('MongoDB connection error:', err));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/student', studentRoutes);
app.use('/api/librarian', librarianRoutes);
app.use('/api/teacher', teacherRoutes);
app.use('/api/warden', wardenRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/gatepass', gatepassRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

