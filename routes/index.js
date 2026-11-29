const express = require('express');
const router = express.Router();
const db = require('../config/database');

router.get('/', (req, res) => {
  const courses = db.prepare(`
    SELECT c.*, (SELECT COUNT(*) FROM enrollments e WHERE e.course_id = c.id) AS students
    FROM courses c WHERE c.published = 1 ORDER BY c.created_at DESC
  `).all();
  const featured = courses.slice(0, 6);
  res.render('index', { title: 'Accueil', courses: featured, allCourses: courses });
});

router.get('/about', (req, res) => {
  res.render('about', { title: 'À propos' });
});

module.exports = router;