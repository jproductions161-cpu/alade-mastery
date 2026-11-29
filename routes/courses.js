const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { requireAuth } = require('../middleware/auth');

// List all published courses
router.get('/', (req, res) => {
  const { q, category, level } = req.query;
  let sql = `SELECT c.*, (SELECT COUNT(*) FROM enrollments e WHERE e.course_id = c.id) AS students,
             (SELECT COUNT(*) FROM lessons l WHERE l.course_id = c.id) AS lessons_count
             FROM courses c WHERE c.published = 1`;
  const params = [];
  if (q) { sql += ' AND (c.title LIKE ? OR c.description LIKE ?)'; params.push('%'+q+'%','%'+q+'%'); }
  if (category) { sql += ' AND c.category = ?'; params.push(category); }
  if (level) { sql += ' AND c.level = ?'; params.push(level); }
  sql += ' ORDER BY c.created_at DESC';
  const courses = db.prepare(sql).all(...params);
  const categories = db.prepare("SELECT DISTINCT category FROM courses WHERE published=1 AND category IS NOT NULL").all().map(r=>r.category);
  res.render('courses', { title: 'Formations', courses, categories, filters: { q, category, level } });
});

// Course detail
router.get('/:slug', (req, res) => {
  const course = db.prepare(`
    SELECT c.*, u.name AS instructor_name,
      (SELECT COUNT(*) FROM enrollments e WHERE e.course_id = c.id) AS students,
      (SELECT COUNT(*) FROM lessons l WHERE l.course_id = c.id) AS lessons_count
    FROM courses c LEFT JOIN users u ON u.id = c.created_by
    WHERE c.slug = ?`).get(req.params.slug);
  if (course && !course.published && !(req.session && req.session.role === 'admin')) {
    return res.status(404).render('error', { title: 'Introuvable', message: 'Formation introuvable.', user: res.locals.user });
  }
  if (!course) return res.status(404).render('error', { title: 'Introuvable', message: 'Formation introuvable.', user: res.locals.user });
  const lessons = db.prepare('SELECT * FROM lessons WHERE course_id = ? ORDER BY position, id').all(course.id);
  const related = db.prepare('SELECT id, title, slug, level, price FROM courses WHERE published = 1 AND category = ? AND id <> ? ORDER BY RANDOM() LIMIT 4').all(course.category, course.id);
  let enrolled = null;
  let progress = 0;
  if (req.session.userId) {
    enrolled = db.prepare('SELECT * FROM enrollments WHERE user_id = ? AND course_id = ?').get(req.session.userId, course.id);
    if (enrolled) {
      const total = lessons.length || 1;
      const done = db.prepare('SELECT COUNT(*) AS c FROM lesson_progress WHERE user_id = ? AND completed = 1 AND lesson_id IN (SELECT id FROM lessons WHERE course_id = ?)').get(req.session.userId, course.id).c;
      progress = Math.round((done / total) * 100);
    }
  }
  res.render('course', { title: course.title, course, lessons, enrolled, progress, related });
});

// Enroll (free) / start
router.post('/:id/enroll', requireAuth, (req, res) => {
  const course = db.prepare('SELECT * FROM courses WHERE id = ?').get(req.params.id);
  if (!course) return res.redirect('/courses');
  const exists = db.prepare('SELECT id FROM enrollments WHERE user_id = ? AND course_id = ?').get(req.session.userId, course.id);
  if (!exists) {
    db.prepare('INSERT INTO enrollments (user_id, course_id, status) VALUES (?,?,?)').run(req.session.userId, course.id, 'active');
  }
  res.redirect('/learn/' + course.id);
});

module.exports = router;