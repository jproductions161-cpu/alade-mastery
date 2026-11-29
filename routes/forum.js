const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { requireAuth } = require('../middleware/auth');

// List posts for a course
router.get('/:courseId', requireAuth, (req, res) => {
  const course = db.prepare('SELECT * FROM courses WHERE id = ?').get(req.params.courseId);
  if (!course) return res.redirect('/courses');
  const posts = db.prepare(`
    SELECT fp.*, u.name AS user_name, u.role AS user_role
    FROM forum_posts fp JOIN users u ON u.id = fp.user_id
    WHERE fp.course_id = ? ORDER BY fp.created_at ASC
  `).all(course.id);
  res.render('forum', { title: 'Forum - ' + course.title, course, posts });
});

// Add a post
router.post('/:courseId', requireAuth, (req, res) => {
  const course = db.prepare('SELECT * FROM courses WHERE id = ?').get(req.params.courseId);
  if (!course) return res.redirect('/courses');
  const content = (req.body.content || '').trim();
  if (content) {
    db.prepare('INSERT INTO forum_posts (course_id, user_id, content) VALUES (?,?,?)').run(course.id, req.session.userId, content);
  }
  res.redirect('/forum/' + course.id);
});

module.exports = router;
