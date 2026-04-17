const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// ---- User Model (inline for simplicity) ----
const userSchema = new mongoose.Schema({
  name:      { type: String, required: true },
  email:     { type: String, required: true, unique: true, lowercase: true },
  password:  { type: String },
  role:      { type: String, enum: ['user', 'admin'], default: 'user' },
  provider:  { type: String, default: 'local' }, // local / google / facebook
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.models.User || mongoose.model('User', userSchema);

const JWT_SECRET = process.env.JWT_SECRET || 'flavourhub-secret-key-2024';
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@restaurant.com';

// Helper: Generate token
const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
};

// ---- SIGNUP ----
router.post('/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Email already registered. Please sign in.' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Assign admin role if admin email
    const role = email.toLowerCase() === ADMIN_EMAIL.toLowerCase() ? 'admin' : 'user';

    const user = new User({
      name,
      email,
      password: hashedPassword,
      role,
      provider: 'local'
    });

    await user.save();

    const token = generateToken(user);

    console.log(`✅ New ${role} registered: ${email}`);

    res.status(201).json({
      message: 'Account created successfully!',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ message: 'Server error during signup' });
  }
});

// ---- LOGIN ----
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'No account found with this email' });
    }

    if (user.provider !== 'local') {
      return res.status(400).json({ message: `Please sign in with ${user.provider}` });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Incorrect password' });
    }

    const token = generateToken(user);

    console.log(`✅ ${user.role} logged in: ${email}`);

    res.json({
      message: 'Login successful!',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error during login' });
  }
});

// ---- GET CURRENT USER (verify token) ----
router.get('/me', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ message: 'No token provided' });
    }

    const decoded = jwt.verify(token, JWT_SECRET);
    const user = await User.findById(decoded.id).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ user });
  } catch (error) {
    res.status(401).json({ message: 'Invalid or expired token' });
  }
});

// ---- GOOGLE OAUTH (placeholder - needs passport.js for real implementation) ----
router.get('/google', (req, res) => {
  // For real Google OAuth, install: npm install passport passport-google-oauth20
  // Then configure with your Google Client ID and Secret
  // For now, redirect to login with a message
  res.redirect('http://localhost:3000/login?error=google-oauth-not-configured');
});

// ---- FACEBOOK OAUTH (placeholder) ----
router.get('/facebook', (req, res) => {
  // For real Facebook OAuth, install: npm install passport passport-facebook
  // Then configure with your Facebook App ID and Secret
  res.redirect('http://localhost:3000/login?error=facebook-oauth-not-configured');
});

module.exports = { router, User };
