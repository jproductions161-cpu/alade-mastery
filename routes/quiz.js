const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { requireAuth } = require('../middleware/auth');

// Show quiz
router.get('/:quizId', requireAuth, (req, res) => {
  const quiz = db.prepare('SELECT q.*, l.title AS lesson_title, l.course_id FROM quizzes q JOIN lessons l ON l.id = q.lesson_id WHERE q.id = ?').get(req.params.quizId);
  if (!quiz) return res.redirect('/courses');
  const questions = db.prepare('SELECT * FROM quiz_questions WHERE quiz_id = ? ORDER BY position, id').all(quiz.id);
  res.render('quiz', { title: quiz.title, quiz, questions });
});

// Submit quiz
router.post('/:quizId/submit', requireAuth, (req, res) => {
  const quiz = db.prepare('SELECT * FROM quizzes WHERE id = ?').get(req.params.quizId);
  if (!quiz) return res.redirect('/courses');
  const questions = db.prepare('SELECT * FROM quiz_questions WHERE quiz_id = ?').all(quiz.id);
  let correct = 0;
  const answers = {};
  questions.forEach(q => {
    const ans = (req.body['q_' + q.id] || '').toLowerCase();
    answers[q.id] = ans;
    if (ans === q.correct_option) correct++;
  });
  const score = questions.length ? Math.round((correct / questions.length) * 100) : 0;
  const passed = score >= quiz.passing_score ? 1 : 0;
  db.prepare('INSERT INTO quiz_attempts (user_id, quiz_id, score, passed, answers) VALUES (?,?,?,?,?)').run(req.session.userId, quiz.id, score, passed, JSON.stringify(answers));
  res.render('quiz_result', { title: 'Résultat du quiz', quiz, questions, score, passed, correct, total: questions.length, answers });
});

module.exports = router;