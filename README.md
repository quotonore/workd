# Express.js Firebase Authentication Website

A complete Express.js website with user authentication, login/logout functionality, and protected pages.

## Features

- ✅ Login/Logout functionality
- ✅ Protected dashboard page
- ✅ Navigation menu with login/logout buttons
- ✅ Session management
- ✅ Responsive design
- ✅ Firebase authentication ready
- ✅ Error handling

## Project Structure

```
express-firebase-auth/
├── public/
│   └── css/
│       └── style.css
├── views/
│   ├── home.ejs
│   ├── login.ejs
│   └── dashboard.ejs
├── package.json
├── server.js
└── README.md
```

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Setup

Create a `.env` file in the root directory:

```env
PORT=3000
NODE_ENV=development
```

### 3. Run the Application

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The application will be available at `http://localhost:3000`

## Usage

### Home Page
- Visit `/` to see the home page
- If logged in, displays user information and dashboard link
- If not logged in, shows login link

### Login Page
- Navigate to `/login`
- Enter credentials (email and password)
- Click "Login" to create a session
- Get redirected to the dashboard

### Dashboard (Protected Page)
- Only accessible to authenticated users
- Displays user information
- Shows logout button in navigation

### Logout
- Click "Logout" button in navigation
- Session is destroyed
- Redirected to home page

## Demo Credentials

For testing purposes, you can use any email and password:
- **Email:** demo@example.com
- **Password:** password123

## Firebase Integration

To integrate with your Firebase project, update the configuration in the views:

1. Replace the session-based authentication with Firebase SDK
2. Add Firebase SDK script to the views
3. Update the login form to use Firebase authentication

### Firebase Configuration

Your Firebase config is:
```javascript
const firebaseConfig = {
  apiKey: "AIzaSyBlJGO4YqRL2CtMq9hpYOWMuesnpDRbyR4",
  authDomain: "signup-6c531.firebaseapp.com",
  projectId: "signup-6c531",
  storageBucket: "signup-6c531.firebasestorage.app",
  messagingSenderId: "1075553175213",
  appId: "1:1075553175213:web:257c58be44959c48b7e824",
  measurementId: "G-L47L95383V"
};
```

## Technologies Used

- **Express.js** - Web server framework
- **EJS** - Template engine
- **express-session** - Session management
- **Firebase** - Authentication (ready to integrate)
- **Body-parser** - Request body parsing
- **Dotenv** - Environment variables

## Security Notes

⚠️ **Important:**
- Change the session secret in `server.js` to a secure random string
- Use HTTPS in production
- Never commit `.env` file with sensitive data
- Implement proper password hashing with Firebase
- Use CSRF protection in production
- Validate all user inputs server-side

## Routes

| Route | Method | Protected | Description |
|-------|--------|-----------|-------------|
| `/` | GET | No | Home page |
| `/login` | GET | No | Login form |
| `/login` | POST | No | Process login |
| `/dashboard` | GET | Yes | Protected dashboard |
| `/logout` | GET | No | Logout user |

## Next Steps

1. Integrate Firebase Authentication
2. Add user registration
3. Add password reset functionality
4. Add email verification
5. Add user profile page
6. Add database integration for user data

## Troubleshooting

### Port already in use
```bash
# Kill process on port 3000
# Linux/Mac:
lsof -ti:3000 | xargs kill -9

# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Dependencies not installed
```bash
rm -rf node_modules
npm install
```

## License

MIT
