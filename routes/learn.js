const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { requireAuth } = require('../middleware/auth');

// Learning home for a course
router.get('/:courseId', requireAuth, (req, res) => {
  const course = db.prepare('SELECT * FROM courses WHERE id = ?').get(req.params.courseId);
  if (!course) return res.redirect('/courses');
  const enrolled = db.prepare('SELECT * FROM enrollments WHERE user_id = ? AND course_id = ?').get(req.session.userId, course.id);
  if (!enrolled && course.price > 0) {
    // check payment
    const paid = db.prepare("SELECT id FROM payments WHERE user_id = ? AND course_id = ? AND status = 'succeeded'").get(req.session.userId, course.id);
    if (!paid) return res.redirect('/courses/' + course.slug);
  }
  if (!enrolled) {
    db.prepare('INSERT OR IGNORE INTO enrollments (user_id, course_id, status) VALUES (?,?,?)').run(req.session.userId, course.id, 'active');
  }
  const lessons = db.prepare('SELECT * FROM lessons WHERE course_id = ? ORDER BY position, id').all(course.id);
  const completedIds = db.prepare('SELECT lesson_id FROM lesson_progress WHERE user_id = ? AND completed = 1').all(req.session.userId).map(r=>r.lesson_id);
  res.render('learn', { title: 'Apprentissage - ' + course.title, course, lessons, completedIds });
});

// View a lesson
router.get('/:courseId/lesson/:lessonId', requireAuth, (req, res) => {
  const course = db.prepare('SELECT * FROM courses WHERE id = ?').get(req.params.courseId);
  const lesson = db.prepare('SELECT * FROM lessons WHERE id = ? AND course_id = ?').get(req.params.lessonId, req.params.courseId);
  if (!course || !lesson) return res.redirect('/courses');
  // Access control: enrolled or free lesson
  if (!lesson.is_free) {
    const enrolled = db.prepare('SELECT id FROM enrollments WHERE user_id = ? AND course_id = ?').get(req.session.userId, course.id);
    const paid = db.prepare("SELECT id FROM payments WHERE user_id = ? AND course_id = ? AND status = 'succeeded'").get(req.session.userId, course.id);
    if (!enrolled && !paid) return res.redirect('/courses/' + course.slug);
  }
  const lessons = db.prepare('SELECT * FROM lessons WHERE course_id = ? ORDER BY position, id').all(course.id);
  const idx = lessons.findIndex(l => l.id === lesson.id);
  const prev = idx > 0 ? lessons[idx-1] : null;
  const next = idx < lessons.length - 1 ? lessons[idx+1] : null;
  const completed = db.prepare('SELECT completed FROM lesson_progress WHERE user_id = ? AND lesson_id = ?').get(req.session.userId, lesson.id);
  const quiz = db.prepare('SELECT * FROM quizzes WHERE lesson_id = ?').get(lesson.id);
  res.render('lesson', { title: lesson.title, course, lesson, lessons, prev, next, completed: completed && completed.completed, quiz });
});

// Mark lesson complete
router.post('/:courseId/lesson/:lessonId/complete', requireAuth, (req, res) => {
  db.prepare('INSERT INTO lesson_progress (user_id, lesson_id, completed, completed_at) VALUES (?,?,1,datetime(\'now\')) ON CONFLICT(user_id, lesson_id) DO UPDATE SET completed=1, completed_at=datetime(\'now\')').run(req.session.userId, req.params.lessonId);
  // update enrollment progress
  const course = db.prepare('SELECT * FROM courses WHERE id = ?').get(req.params.courseId);
  const total = db.prepare('SELECT COUNT(*) AS c FROM lessons WHERE course_id = ?').get(course.id).c || 1;
  const done = db.prepare('SELECT COUNT(*) AS c FROM lesson_progress lp JOIN lessons l ON l.id=lp.lesson_id WHERE lp.user_id=? AND lp.completed=1 AND l.course_id=?').get(req.session.userId, course.id).c;
  const progress = Math.round((done/total)*100);
  db.prepare('UPDATE enrollments SET progress = ?, status = CASE WHEN ? >= 100 THEN \'completed\' ELSE status END, completed_at = CASE WHEN ? >= 100 THEN datetime(\'now\') ELSE completed_at END WHERE user_id = ? AND course_id = ?').run(progress, progress, progress, req.session.userId, course.id);
  res.redirect('/learn/' + req.params.courseId + '/lesson/' + req.params.lessonId);
});

module.exports = router;