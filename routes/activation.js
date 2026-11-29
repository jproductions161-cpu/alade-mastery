const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { requireAuth, requireAdmin } = require('../middleware/auth');
const crypto = require('crypto');

// Generate a unique activation code
function genCode() {
  return 'SKILL-' + crypto.randomBytes(3).toString('hex').toUpperCase() + '-' + crypto.randomBytes(2).toString('hex').toUpperCase();
}

// Student: show activation page
router.get('/', requireAuth, (req, res) => {
  res.render('activation', { title: 'Activer un cours', error: null, success: null });
});

// Student: submit activation code
router.post('/use', requireAuth, (req, res) => {
  const { code } = req.body;
  const ac = db.prepare('SELECT * FROM activation_codes WHERE code = ?').get(code.trim().toUpperCase());
  if (!ac) {
    return res.render('activation', { title: 'Activer un cours', error: 'Code invalide.', success: null });
  }
  if (ac.status !== 'unused') {
    return res.render('activation', { title: 'Activer un cours', error: 'Ce code a déjà été utilisé ou est expiré.', success: null });
  }
  if (ac.expires_at && new Date(ac.expires_at) < new Date()) {
    db.prepare("UPDATE activation_codes SET status = 'expired' WHERE id = ?").run(ac.id);
    return res.render('activation', { title: 'Activer un cours', error: 'Ce code a expiré.', success: null });
  }
  // Activate
  db.prepare("UPDATE activation_codes SET status = 'used', user_id = ?, used_at = datetime('now') WHERE id = ?").run(req.session.userId, ac.id);
  db.prepare('INSERT OR IGNORE INTO enrollments (user_id, course_id, status) VALUES (?,?,?)').run(req.session.userId, ac.course_id, 'active');
  db.prepare("INSERT INTO payments (user_id, course_id, amount, currency, status, provider) VALUES (?,?,?,?, 'succeeded', 'activation_code')").run(req.session.userId, ac.course_id, 0, 'fcfa');
  const course = db.prepare('SELECT title FROM courses WHERE id = ?').get(ac.course_id);
  res.render('activation', { title: 'Activer un cours', error: null, success: `Cours "${course.title}" activé avec succès !` });
});

// Admin: list activation codes
router.get('/admin', requireAuth, requireAdmin, (req, res) => {
  const codes = db.prepare(`
    SELECT ac.*, c.title AS course_title, u.name AS user_name
    FROM activation_codes ac
    JOIN courses c ON c.id = ac.course_id
    LEFT JOIN users u ON u.id = ac.user_id
    ORDER BY ac.id DESC
  `).all();
  const courses = db.prepare('SELECT id, title FROM courses WHERE published = 1 ORDER BY title').all();
  res.render('admin/activation', { title: 'Codes d\'activation', codes, courses });
});

// Admin: generate activation code
router.post('/admin/generate', requireAuth, requireAdmin, (req, res) => {
  const { course_id, expires_days, count } = req.body;
  const n = parseInt(count) || 1;
  const expires = expires_days ? new Date(Date.now() + parseInt(expires_days) * 86400000).toISOString() : null;
  for (let i = 0; i < n; i++) {
    let code = genCode();
    // ensure uniqueness
    while (db.prepare('SELECT id FROM activation_codes WHERE code = ?').get(code)) {
      code = genCode();
    }
    db.prepare('INSERT INTO activation_codes (code, course_id, created_by, expires_at) VALUES (?,?,?,?)').run(code, course_id, req.session.userId, expires);
  }
  res.redirect('/activation/admin');
});

// Admin: delete code
router.post('/admin/:id/delete', requireAuth, requireAdmin, (req, res) => {
  db.prepare('DELETE FROM activation_codes WHERE id = ? AND status = ?').run(req.params.id, 'unused');
  res.redirect('/activation/admin');
});

module.exports = router;