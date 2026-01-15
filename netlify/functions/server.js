require('dotenv').config();
const express = require('express');
const session = require('express-session');
const bodyParser = require('body-parser');
const path = require('path');
const axios = require('axios');
const serverless = require('serverless-http');

const app = express();

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, '../../public')));

// Session configuration
app.use(session({
  secret: process.env.SESSION_SECRET || 'your-secret-key-change-this',
  resave: false,
  saveUninitialized: true,
  cookie: {
    secure: true, // Netlify uses HTTPS
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000 // 24 hours
  }
}));

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '../../views'));

// Middleware to check if user is authenticated
const isAuthenticated = (req, res, next) => {
  if (req.session.user) {
    next();
  } else {
    res.redirect('/login');
  }
};

// Routes
app.get('/', (req, res) => {
  const user = req.session.user || null;
  res.render('home', { user });
});

app.get('/login', (req, res) => {
  const user = req.session.user || null;
  const error = req.query.error || null;
  res.render('login', { user, error });
});

app.post('/login', (req, res) => {
  const { email, password } = req.body;

  // Basic validation
  if (!email || !password) {
    return res.redirect('/login?error=Email and password are required');
  }

  // Add your authentication logic here
  // This is a placeholder - implement your actual auth logic
  req.session.user = { email };
  res.redirect('/dashboard');
});

app.get('/dashboard', isAuthenticated, (req, res) => {
  const user = req.session.user;
  res.render('dashboard', { user });
});

app.get('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.send('Error logging out');
    }
    res.redirect('/');
  });
});

// Health check endpoint
app.get('/.netlify/functions/server/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Export for serverless
module.exports.handler = serverless(app);
