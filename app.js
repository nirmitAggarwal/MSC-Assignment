import express from 'express';
import session from 'express-session';
import MongoStore from 'connect-mongo';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/database.js';
import logActivity from './middleware/activityLogger.js';

// Import routes
import authRoutes from './routes/auth.js';
import dashboardRoutes from './routes/dashboard.js';
import todoRoutes from './routes/todo.js';
import notesRoutes from './routes/notes.js';
import urlRoutes from './routes/url.js';
import weatherRoutes from './routes/weather.js';
import passwordRoutes from './routes/password.js';
import converterRoutes from './routes/converter.js';
import settingsRoutes from './routes/settings.js';
import jokesRoutes from './routes/jokes.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/student-dashboard';

// Connect to database
await connectDB();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(logActivity);

// View engine setup
app.set('view engine', 'ejs');
app.set('views', './views');

// Session configuration
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'default-secret-key',
    resave: true,
    saveUninitialized: true,
    store: new MongoStore({
      mongoUrl: MONGODB_URI,
      touchAfter: 24 * 3600
    }),
    cookie: { secure: false, maxAge: 24 * 60 * 60 * 1000 } // 24 hours
  })
);

// Static files
app.use(express.static('public'));

// Middleware to pass user to all views
app.use((req, res, next) => {
  res.locals.user = req.session?.user || null;
  next();
});

// Routes
app.get('/', (req, res) => {
  if (req.session?.user) {
    return res.redirect('/dashboard');
  }
  res.render('index');
});

app.get('/login', (req, res) => {
  res.render('login');
});

app.get('/signup', (req, res) => {
  res.render('signup');
});

// API Routes
app.use('/auth', authRoutes);
app.use('/dashboard', dashboardRoutes);
app.use('/api/todo', todoRoutes);
app.use('/api/notes', notesRoutes);
app.use('/api/url', urlRoutes);
app.use('/s', urlRoutes); // Short URL redirects
app.use('/api/weather', weatherRoutes);
app.use('/api/password', passwordRoutes);
app.use('/api/converter', converterRoutes);
app.use('/settings', settingsRoutes);
app.use('/api/jokes', jokesRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).render('404', { message: 'Page not found' });
});

// Error handling
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).render('error', { error: 'Server error occurred' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
