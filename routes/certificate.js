const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { requireAuth } = require('../middleware/auth');
const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

function genNumber() {
  return 'CERT-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).slice(2,7).toUpperCase();
}

// Issue certificate (if course completed)
router.post('/issue/:courseId', requireAuth, (req, res) => {
  const course = db.prepare('SELECT * FROM courses WHERE id = ?').get(req.params.courseId);
  if (!course) return res.redirect('/courses');
  const enrollment = db.prepare('SELECT * FROM enrollments WHERE user_id = ? AND course_id = ?').get(req.session.userId, course.id);
  if (!enrollment || enrollment.status !== 'completed') {
    return res.redirect('/learn/' + course.id);
  }
  const existing = db.prepare('SELECT * FROM certificates WHERE user_id = ? AND course_id = ?').get(req.session.userId, course.id);
  if (existing) return res.redirect('/certificate/view/' + existing.id);
  const number = genNumber();
  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(req.session.userId);
  const fileName = `cert_${req.session.userId}_${course.id}.pdf`;
  const filePath = path.join('public', 'uploads', 'certificates', fileName);
  const fullPath = path.join(__dirname, '..', filePath);
  // generate PDF
  const doc = new PDFDocument({ size: 'A4', layout: 'landscape' });
  const stream = fs.createWriteStream(fullPath);
  doc.pipe(stream);
  doc.fontSize(36).text('Certificat de réussite', { align: 'center' });
  doc.moveDown();
  doc.fontSize(18).text('Ce certificat est décerné à', { align: 'center' });
  doc.moveDown(0.5);
  doc.fontSize(28).fillColor('#2c3e50').text(user.name, { align: 'center' });
  doc.moveDown();
  doc.fontSize(16).fillColor('black').text('pour avoir complété avec succès la formation', { align: 'center' });
  doc.moveDown(0.5);
  doc.fontSize(22).fillColor('#2980b9').text(course.title, { align: 'center' });
  doc.moveDown(2);
  doc.fontSize(12).fillColor('black').text(`Délivré le ${new Date().toLocaleDateString('fr-FR')}`, { align: 'center' });
  doc.text(`Numéro de certificat : ${number}`, { align: 'center' });
  doc.end();
  stream.on('finish', () => {
    const info = db.prepare('INSERT INTO certificates (user_id, course_id, certificate_number, file_path) VALUES (?,?,?,?)').run(req.session.userId, course.id, number, '/uploads/certificates/' + fileName);
    res.redirect('/certificate/view/' + info.lastInsertRowid);
  });
});

router.get('/view/:id', requireAuth, (req, res) => {
  const cert = db.prepare(`
    SELECT c.*, u.name AS user_name, co.title AS course_title
    FROM certificates c JOIN users u ON u.id = c.user_id JOIN courses co ON co.id = c.course_id
    WHERE c.id = ?`).get(req.params.id);
  if (!cert || cert.user_id !== req.session.userId) {
    // allow admin
    if (req.session.role !== 'admin') return res.redirect('/profile');
  }
  res.render('certificate', { title: 'Certificat', cert });
});

// Download
router.get('/download/:id', requireAuth, (req, res) => {
  const cert = db.prepare('SELECT * FROM certificates WHERE id = ?').get(req.params.id);
  if (!cert) return res.redirect('/profile');
  if (cert.user_id !== req.session.userId && req.session.role !== 'admin') return res.redirect('/profile');
  const fullPath = path.join(__dirname, '..', 'public', cert.file_path);
  res.download(fullPath, path.basename(fullPath));
});

module.exports = router;