const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { requireAuth } = require('../middleware/auth');

const stripeSecret = process.env.STRIPE_SECRET_KEY;
let stripe = null;
if (stripeSecret) {
  try { stripe = require('stripe')(stripeSecret); } catch (e) { stripe = null; }
}

// Checkout page
router.get('/checkout/:courseId', requireAuth, (req, res) => {
  const course = db.prepare('SELECT * FROM courses WHERE id = ?').get(req.params.courseId);
  if (!course) return res.redirect('/courses');
  res.render('checkout', { title: 'Paiement', course });
});

// Demo payment (no Stripe) - marks as paid
router.post('/demo/:courseId', requireAuth, (req, res) => {
  const course = db.prepare('SELECT * FROM courses WHERE id = ?').get(req.params.courseId);
  if (!course) return res.redirect('/courses');
  db.prepare("INSERT INTO payments (user_id, course_id, amount, currency, status, provider) VALUES (?,?,?,?, 'succeeded', 'demo')").run(req.session.userId, course.id, course.price, 'fcfa');
  db.prepare('INSERT OR IGNORE INTO enrollments (user_id, course_id, status) VALUES (?,?,?)').run(req.session.userId, course.id, 'active');
  res.redirect('/learn/' + course.id);
});

// Stripe checkout session
router.post('/stripe/:courseId', requireAuth, async (req, res) => {
  if (!stripe) return res.redirect('/payment/demo/' + req.params.courseId);
  const course = db.prepare('SELECT * FROM courses WHERE id = ?').get(req.params.courseId);
  if (!course) return res.redirect('/courses');
  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [{
        price_data: {
          currency: 'fcfa',
          product_data: { name: course.title, description: course.description || '' },
          unit_amount: Math.round(course.price * 100)
        },
        quantity: 1
      }],
      mode: 'payment',
      success_url: `${process.env.BASE_URL || 'http://localhost:3000'}/payment/success?session_id={CHECKOUT_SESSION_ID}&course=${course.id}`,
      cancel_url: `${process.env.BASE_URL || 'http://localhost:3000'}/payment/checkout/${course.id}`,
      metadata: { userId: String(req.session.userId), courseId: String(course.id) }
    });
    res.redirect(303, session.url);
  } catch (e) {
    console.error(e);
    res.redirect('/payment/checkout/' + course.id);
  }
});

router.get('/success', requireAuth, async (req, res) => {
  const courseId = req.query.course;
  const course = db.prepare('SELECT * FROM courses WHERE id = ?').get(courseId);
  if (!course) return res.redirect('/courses');
  // record payment if not already
  const existing = db.prepare("SELECT id FROM payments WHERE user_id = ? AND course_id = ? AND status = 'succeeded'").get(req.session.userId, course.id);
  if (!existing) {
    db.prepare("INSERT INTO payments (user_id, course_id, amount, currency, status, provider, provider_payment_id) VALUES (?,?,?,?, 'succeeded', 'stripe', ?)").run(req.session.userId, course.id, course.price, 'fcfa', req.query.session_id || '');
    db.prepare('INSERT OR IGNORE INTO enrollments (user_id, course_id, status) VALUES (?,?,?)').run(req.session.userId, course.id, 'active');
  }
  res.redirect('/learn/' + course.id);
});

module.exports = router;