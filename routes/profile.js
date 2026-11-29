const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { requireAuth } = require('../middleware/auth');

router.get('/', (req, res) => {
  const user = db.prepare('SELECT id,name,email,role,created_at FROM users WHERE id = ?').get(req.session.userId);
  const enrollments = db.prepare(`
    SELECT e.*, c.title, c.slug, c.thumbnail, c.price
    FROM enrollments e JOIN courses c ON c.id = e.course_id
    WHERE e.user_id = ? ORDER BY e.enrolled_at DESC`).all(req.session.userId);
  const certs = db.prepare(`
    SELECT cert.*, c.title AS course_title FROM certificates cert JOIN courses c ON c.id = cert.course_id
    WHERE cert.user_id = ? ORDER BY cert.issued_at DESC`).all(req.session.userId);
  const payments = db.prepare(`
    SELECT p.*, c.title AS course_title FROM payments p JOIN courses c ON c.id = p.course_id
    WHERE p.user_id = ? ORDER BY p.id DESC`).all(req.session.userId);
  res.render('profile', { title: 'Mon profil', user, enrollments, certs, payments });
});

router.post('/update', requireAuth, (req, res) => {
  const { name } = req.body;
  db.prepare('UPDATE users SET name = ? WHERE id = ?').run(name, req.session.userId);
  req.session.userName = name;
  res.redirect('/profile');
});

module.exports = router;