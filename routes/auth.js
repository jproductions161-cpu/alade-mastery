const express = require('express');
const router = express.Router();
const db = require('../config/database');
const bcrypt = require('bcrypt');

router.get('/login', (req, res) => {
  res.render('login', { title: 'Connexion', error: null });
});

router.post('/login', (req, res) => {
  const { email, password } = req.body;
  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
  if (!user || !bcrypt.compareSync(password, user.password_hash)) {
    return res.render('login', { title: 'Connexion', error: 'Email ou mot de passe incorrect.' });
  }
  req.session.userId = user.id;
  req.session.userName = user.name;
  req.session.role = user.role;
  const returnTo = req.session.returnTo || '/';
  delete req.session.returnTo;
  res.redirect(returnTo);
});

router.get('/register', (req, res) => {
  res.render('register', { title: 'Inscription', error: null });
});

router.post('/register', (req, res) => {
  const { name, email, password, password2 } = req.body;
  if (!name || !email || !password) {
    return res.render('register', { title: 'Inscription', error: 'Tous les champs sont obligatoires.' });
  }
  if (password !== password2) {
    return res.render('register', { title: 'Inscription', error: 'Les mots de passe ne correspondent pas.' });
  }
  if (password.length < 6) {
    return res.render('register', { title: 'Inscription', error: 'Le mot de passe doit contenir au moins 6 caractères.' });
  }
  const exists = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
  if (exists) {
    return res.render('register', { title: 'Inscription', error: 'Cet email est déjà utilisé.' });
  }
  const hash = bcrypt.hashSync(password, 10);
  const info = db.prepare('INSERT INTO users (name, email, password_hash, role) VALUES (?,?,?,?)').run(name, email, hash, 'student');
  req.session.userId = info.lastInsertRowid;
  req.session.userName = name;
  req.session.role = 'student';
  res.redirect('/');
});

router.post('/logout', (req, res) => {
  req.session.destroy(() => res.redirect('/'));
});

router.get('/logout', (req, res) => {
  req.session.destroy(() => res.redirect('/'));
});

module.exports = router;