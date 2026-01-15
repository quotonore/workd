require('dotenv').config();
const express = require('express');
const session = require('express-session');
const bodyParser = require('body-parser');
const path = require('path');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// Session configuration
app.use(session({
  secret: 'your-secret-key-change-this',
  resave: false,
  saveUninitialized: true,
  cookie: {
    secure: false, // Set to true if using HTTPS
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000 // 24 hours
  }
}));

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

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

  // Simulate user authentication (in production, validate with Firebase)
  // For now, we'll create a session for any valid email/password
  req.session.user = {
    email: email,
    name: email.split('@')[0]
  };

  res.redirect('/dashboard');
});

app.get('/dashboard', isAuthenticated, (req, res) => {
  const user = req.session.user;
  res.render('dashboard', { user });
});

// Google OAuth endpoint
app.post('/auth/google', async (req, res) => {
  try {
    const { idToken, email, displayName, photoURL } = req.body;

    // Verify the token with Firebase (optional but recommended)
    // For now, we'll trust the client-side token validation
    
    // Create session with Google user info
    req.session.user = {
      email: email,
      name: displayName || email.split('@')[0],
      photoURL: photoURL,
      provider: 'google'
    };

    res.json({ 
      success: true, 
      message: 'Google authentication successful',
      user: req.session.user 
    });
  } catch (error) {
    console.error('Error in Google authentication:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Authentication failed',
      error: error.message 
    });
  }
});

app.get('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      console.error('Error destroying session:', err);
    }
    res.redirect('/');
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
