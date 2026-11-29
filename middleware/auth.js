function requireAuth(req, res, next) {
  if (req.session && req.session.userId) return next();
  req.session = req.session || {};
  req.session.returnTo = req.originalUrl;
  res.redirect('/login');
}

function requireAdmin(req, res, next) {
  if (req.session && req.session.userId && req.session.role === 'admin') return next();
  res.status(403).render('error', { title: 'Accès refusé', message: 'Vous devez être administrateur.' , user: req.session ? { id: req.session.userId, name: req.session.userName, role: req.session.role } : null });
}

function loadUser(req, res, next) {
  if (req.session && req.session.userId) {
    const db = require('../config/database');
    const u = db.prepare('SELECT id, name, email, role FROM users WHERE id = ?').get(req.session.userId);
    if (u) {
      req.user = u;
      res.locals.user = u;
    } else {
      req.session.destroy(() => {});
      req.user = null;
      res.locals.user = null;
    }
  } else {
    req.user = null;
    res.locals.user = null;
  }
  next();
}

module.exports = { requireAuth, requireAdmin, loadUser };