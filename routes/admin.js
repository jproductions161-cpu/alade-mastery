const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { requireAuth, requireAdmin } = require('../middleware/auth');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

router.use(requireAuth, requireAdmin);

// Dashboard
router.get('/', (req, res) => {
  const stats = {
    users: db.prepare('SELECT COUNT(*) AS c FROM users').get().c,
    courses: db.prepare('SELECT COUNT(*) AS c FROM courses').get().c,
    enrollments: db.prepare('SELECT COUNT(*) AS c FROM enrollments').get().c,
    payments: db.prepare("SELECT COALESCE(SUM(amount),0) AS s FROM payments WHERE status='succeeded'").get().s,
    revenue: db.prepare("SELECT COALESCE(SUM(amount),0) AS s FROM payments WHERE status='succeeded'").get().s
  };
  const recentUsers = db.prepare('SELECT id,name,email,role,created_at FROM users ORDER BY id DESC LIMIT 5').all();
  const recentPayments = db.prepare(`SELECT p.*, u.name AS user_name, c.title AS course_title FROM payments p JOIN users u ON u.id=p.user_id JOIN courses c ON c.id=p.course_id ORDER BY p.id DESC LIMIT 5`).all();
  res.render('admin/dashboard', { title: 'Administration', stats, recentUsers, recentPayments });
});

// Courses management
router.get('/courses', (req, res) => {
  const courses = db.prepare('SELECT c.*, u.name AS instructor FROM courses c LEFT JOIN users u ON u.id=c.created_by ORDER BY c.id DESC').all();
  res.render('admin/courses', { title: 'Gestion des formations', courses });
});

router.get('/courses/new', (req, res) => {
  res.render('admin/course_form', { title: 'Nouvelle formation', course: null, lessons: [] });
});

router.post('/courses', (req, res) => {
  const { title, slug, description, price, level, category, published } = req.body;
  const finalSlug = slug || title.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  db.prepare(`INSERT INTO courses (title, slug, description, price, level, category, published, created_by, thumbnail) VALUES (?,?,?,?,?,?,?,?,?)`)
    .run(title, finalSlug, description, parseFloat(price)||0, level, category, published ? 1 : 0, req.session.userId, req.body.thumbnail || null);
  res.redirect('/admin/courses');
});

router.get('/courses/:id/edit', (req, res) => {
  const course = db.prepare('SELECT * FROM courses WHERE id = ?').get(req.params.id);
  if (!course) return res.redirect('/admin/courses');
  const lessons = db.prepare('SELECT * FROM lessons WHERE course_id = ? ORDER BY position, id').all(course.id);
  res.render('admin/course_form', { title: 'Modifier la formation', course, lessons });
});

router.post('/courses/:id', (req, res) => {
  const { title, slug, description, price, level, category, published, thumbnail } = req.body;
  db.prepare(`UPDATE courses SET title=?, slug=?, description=?, price=?, level=?, category=?, published=?, thumbnail=? WHERE id=?`)
    .run(title, slug, description, parseFloat(price)||0, level, category, published ? 1 : 0, thumbnail || null, req.params.id);
  res.redirect('/admin/courses');
});

router.post('/courses/:id/delete', (req, res) => {
  db.prepare('DELETE FROM courses WHERE id = ?').run(req.params.id);
  res.redirect('/admin/courses');
});

// Lessons management
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, '..', 'public', 'uploads', 'courses')),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname.replace(/\s+/g,'_'))
});
const upload = multer({ storage, limits: { fileSize: 200 * 1024 * 1024 } });

router.post('/courses/:id/lessons', upload.single('file'), (req, res) => {
  const { title, description, type, content_url, duration_minutes, position, is_free } = req.body;
  const filePath = req.file ? '/uploads/courses/' + req.file.filename : null;
  db.prepare(`INSERT INTO lessons (course_id, title, description, type, content_url, file_path, duration_minutes, position, is_free) VALUES (?,?,?,?,?,?,?,?,?)`)
    .run(req.params.id, title, description, type, content_url || null, filePath, parseInt(duration_minutes)||0, parseInt(position)||0, is_free ? 1 : 0);
  res.redirect('/admin/courses/' + req.params.id + '/edit');
});

router.post('/lessons/:id/delete', (req, res) => {
  const lesson = db.prepare('SELECT course_id FROM lessons WHERE id = ?').get(req.params.id);
  db.prepare('DELETE FROM lessons WHERE id = ?').run(req.params.id);
  if (lesson) res.redirect('/admin/courses/' + lesson.course_id + '/edit');
  else res.redirect('/admin/courses');
});

// Quiz management
router.get('/lessons/:id/quiz', (req, res) => {
  const lesson = db.prepare('SELECT * FROM lessons WHERE id = ?').get(req.params.id);
  if (!lesson) return res.redirect('/admin/courses');
  const quiz = db.prepare('SELECT * FROM quizzes WHERE lesson_id = ?').get(lesson.id);
  const questions = quiz ? db.prepare('SELECT * FROM quiz_questions WHERE quiz_id = ? ORDER BY position, id').all(quiz.id) : [];
  res.render('admin/quiz_form', { title: 'Quiz', lesson, quiz, questions });
});

router.post('/lessons/:id/quiz', (req, res) => {
  const { title, passing_score } = req.body;
  const existing = db.prepare('SELECT id FROM quizzes WHERE lesson_id = ?').get(req.params.id);
  let quizId;
  if (existing) {
    db.prepare('UPDATE quizzes SET title = ?, passing_score = ? WHERE id = ?').run(title, parseInt(passing_score)||70, existing.id);
    quizId = existing.id;
  } else {
    const info = db.prepare('INSERT INTO quizzes (lesson_id, title, passing_score) VALUES (?,?,?)').run(req.params.id, title, parseInt(passing_score)||70);
    quizId = info.lastInsertRowid;
  }
  const lesson = db.prepare('SELECT course_id FROM lessons WHERE id = ?').get(req.params.id);
  res.redirect('/admin/lessons/' + req.params.id + '/quiz');
});

router.post('/quiz/:quizId/questions', (req, res) => {
  const { question, option_a, option_b, option_c, option_d, correct_option, position } = req.body;
  db.prepare('INSERT INTO quiz_questions (quiz_id, question, option_a, option_b, option_c, option_d, correct_option, position) VALUES (?,?,?,?,?,?,?,?)')
    .run(req.params.quizId, question, option_a, option_b, option_c || null, option_d || null, correct_option, parseInt(position)||0);
  const quiz = db.prepare('SELECT lesson_id FROM quizzes WHERE id = ?').get(req.params.quizId);
  res.redirect('/admin/lessons/' + quiz.lesson_id + '/quiz');
});

router.post('/questions/:id/delete', (req, res) => {
  const q = db.prepare('SELECT quiz_id FROM quiz_questions WHERE id = ?').get(req.params.id);
  db.prepare('DELETE FROM quiz_questions WHERE id = ?').run(req.params.id);
  if (q) {
    const quiz = db.prepare('SELECT lesson_id FROM quizzes WHERE id = ?').get(q.quiz_id);
    res.redirect('/admin/lessons/' + quiz.lesson_id + '/quiz');
  } else res.redirect('/admin/courses');
});

// Users management
router.get('/users', (req, res) => {
  const users = db.prepare('SELECT id,name,email,role,created_at FROM users ORDER BY id DESC').all();
  res.render('admin/users', { title: 'Utilisateurs', users });
});

router.post('/users/:id/role', (req, res) => {
  db.prepare('UPDATE users SET role = ? WHERE id = ?').run(req.body.role, req.params.id);
  res.redirect('/admin/users');
});

router.post('/users/:id/delete', (req, res) => {
  if (parseInt(req.params.id) === req.session.userId) return res.redirect('/admin/users');
  db.prepare('DELETE FROM users WHERE id = ?').run(req.params.id);
  res.redirect('/admin/users');
});

// Payments
router.get('/payments', (req, res) => {
  const payments = db.prepare(`SELECT p.*, u.name AS user_name, c.title AS course_title FROM payments p JOIN users u ON u.id=p.user_id JOIN courses c ON c.id=p.course_id ORDER BY p.id DESC`).all();
  res.render('admin/payments', { title: 'Paiements', payments });
});

module.exports = router;