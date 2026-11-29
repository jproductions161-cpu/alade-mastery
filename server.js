require('dotenv').config();
const express = require('express');
const session = require('express-session');
const SqliteSessionStore = require('./config/sessionStore');
const path = require('path');
const methodOverride = require('method-override');

const { loadUser } = require('./middleware/auth');

const app = express();
const PORT = process.env.PORT || 3000;

// View engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Static files
app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(path.join(__dirname, 'public', 'uploads')));

// Body parsing
app.use(express.urlencoded({ extended: true, limit: '50mb' }));
app.use(express.json({ limit: '50mb' }));
app.use(methodOverride('_method'));

// Sessions
app.use(session({
  store: new SqliteSessionStore(),
  secret: process.env.SESSION_SECRET || 'dev-secret-change-me',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 1000 * 60 * 60 * 24 * 7 }
}));

app.use(loadUser);

// Logging (morgan optional)

// Make app name available
app.use((req, res, next) => {
  res.locals.appName = process.env.APP_NAME || 'Aladé Mastery';
  res.locals.stripePk = process.env.STRIPE_PUBLISHABLE_KEY || '';
  res.locals.demoPayment = !process.env.STRIPE_SECRET_KEY;
  res.locals.wavePaymentLink = process.env.WAVE_PAYMENT_LINK || '';
  next();
});

// Routes
app.use('/', require('./routes/index'));
app.use('/auth', require('./routes/auth'));
app.use('/courses', require('./routes/courses'));
app.use('/learn', require('./routes/learn'));
app.use('/quiz', require('./routes/quiz'));
app.use('/certificate', require('./routes/certificate'));
app.use('/payment', require('./routes/payment'));
app.use('/admin', require('./routes/admin'));
app.use('/profile', require('./routes/profile'));
app.use('/forum', require('./routes/forum'));
app.use('/activation', require('./routes/activation'));
app.use('/webhook', require('./routes/whatsapp'));

// 404
app.use((req, res) => {
  res.status(404).render('error', { title: 'Page introuvable', message: 'La page demandée n\'existe pas.', user: res.locals.user });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render('error', { title: 'Erreur serveur', message: err.message || 'Une erreur est survenue.', user: res.locals.user });
});

// Seed admin user if none
const db = require('./config/database');
const bcrypt = require('bcrypt');
const adminExists = db.prepare("SELECT id FROM users WHERE role = 'admin'").get();
if (!adminExists) {
  const hash = bcrypt.hashSync('admin123', 10);
  db.prepare('INSERT INTO users (name, email, password_hash, role) VALUES (?,?,?,?)').run('Administrateur', 'admin@skillup-progression.com', hash, 'admin');
  console.log('Admin seed created: admin@skillup-progression.com / admin123');
}

app.listen(PORT, () => {
  console.log(`Alad� Mastery running on http://localhost:${PORT}`);
});