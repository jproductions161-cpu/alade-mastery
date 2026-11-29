const express = require('express');
const router = express.Router();
const db = require('../config/database');

// WhatsApp Business phone number (merchant)
const WHATSAPP_NUMBER = process.env.WHATSAPP_NUMBER || '2250171930743';

// Verify webhook (Meta WhatsApp Cloud API)
router.get('/whatsapp', (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];
  if (mode === 'subscribe' && token === (process.env.WHATSAPP_VERIFY_TOKEN || 'alade_mastery_verify')) {
    return res.status(200).send(challenge);
  }
  res.sendStatus(403);
});

// Receive messages (Meta WhatsApp Cloud API)
router.post('/whatsapp', async (req, res) => {
  try {
    const body = req.body;
    if (body.object === 'whatsapp_business_account') {
      for (const entry of body.entry || []) {
        for (const change of entry.changes || []) {
          const messages = change.value && change.value.messages;
          if (messages) {
            for (const msg of messages) {
              const from = msg.from;
              const text = (msg.text && msg.text.body) ? msg.text.body.trim() : '';
              const reply = await generateReply(text, from);
              await sendWhatsAppMessage(from, reply);
            }
          }
        }
      }
    }
    res.sendStatus(200);
  } catch (e) {
    console.error('WhatsApp webhook error:', e);
    res.sendStatus(200);
  }
});

// Twilio WhatsApp webhook (alternative)
router.post('/whatsapp/twilio', async (req, res) => {
  const from = (req.body.From || '').replace('whatsapp:', '');
  const text = (req.body.Body || '').trim();
  const reply = await generateReply(text, from);
  res.type('text/xml');
  res.send(`<?xml version="1.0" encoding="UTF-8"?><Response><Message>${escapeXml(reply)}</Message></Response>`);
});

function escapeXml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// Generate a reply based on user message
async function generateReply(text, from) {
  const t = text.toLowerCase();
  const baseUrl = process.env.BASE_URL || 'http://localhost:3000';
  const courseCount = db.prepare('SELECT COUNT(*) AS c FROM courses WHERE published=1').get().c;
  const categories = db.prepare("SELECT DISTINCT category FROM courses WHERE published=1").all().map(r => r.category);

  if (!text) {
    return menuMessage(courseCount, categories, baseUrl);
  }
  if (/(bonjour|salut|hello|hi|bonsoir|coucou)/.test(t)) {
    return `Bonjour ! 👋 Bienvenue chez *Aladé Mastery*.\n\nJe suis votre assistant virtuel. Voici ce que je peux faire pour vous :\n\n1️⃣ Voir les formations (${courseCount} cours)\n2️⃣ Tarifs et paiement\n3️⃣ Comment s'inscrire\n4️⃣ Certificats\n5️⃣ Contact support\n\nTapez un numéro ou posez votre question !`;
  }
  if (/(formation|cours|catalogue|matiere|matière)/.test(t)) {
    const cats = categories.slice(0, 10).map((c, i) => `${i + 1}. ${c}`).join('\n');
    return `📚 *Nos formations* (${courseCount} cours disponibles)\n\n${cats}\n\nConsultez le catalogue complet ici :\n${baseUrl}/courses\n\nTapez "prix" pour voir les tarifs.`;
  }
  if (/(prix|tarif|combien|cout|coût|payer|paiement)/.test(t)) {
    return `💰 *Tarifs*\n\nToutes nos formations sont à *3 030 FCFA* seulement !\n\n💳 Paiement via Wave (Mobile Money) :\n${process.env.WAVE_PAYMENT_LINK || 'Lien Wave disponible sur le site'}\n\nAprès paiement, votre accès est activé.\n\nTapez "inscription" pour savoir comment commencer.`;
  }
  if (/(inscription|inscrire|compte|register|créer)/.test(t)) {
    return `📝 *Comment s'inscrire*\n\n1. Créez un compte : ${baseUrl}/auth/register\n2. Parcourez les formations : ${baseUrl}/courses\n3. Choisissez une formation et payez (3 030 FCFA)\n4. Accédez immédiatement aux leçons, quiz et certificats !\n\nTapez "paiement" pour les détails de paiement.`;
  }
  if (/(certificat|diplome|diplôme|attestation)/.test(t)) {
    return `🎓 *Certificats*\n\nÀ la fin de chaque formation, vous obtenez un certificat PDF officiel après avoir :\n✅ Terminé toutes les leçons\n✅ Réussi le quiz (score minimum 70%)\n\nLe certificat est téléchargeable depuis votre profil.\n\nTapez "cours" pour voir les formations.`;
  }
  if (/(contact|support|aide|help|probleme|problème)/.test(t)) {
    return `📞 *Support client*\n\n📱 WhatsApp : +225 01 71 93 07 43\n📧 Email : support@alade-mastery.com\n🌐 Site : ${baseUrl}\n\nNous sommes disponibles pour vous aider !`;
  }
  if (/(wave|mobile money|orange|mtm|mtn|moov)/.test(t)) {
    return `📱 *Paiement Wave*\n\nPayez facilement via l'application Wave :\n${process.env.WAVE_PAYMENT_LINK || baseUrl + '/payment/checkout'}\n\nMontant : 3 030 FCFA par formation.\n\nAprès paiement, envoyez la preuve au support pour activation ou utilisez un code d'activation.`;
  }
  if (/(quiz|examen|test|évaluation)/.test(t)) {
    return `📝 *Quiz et évaluations*\n\nChaque formation inclut un quiz avec un score minimum de 70% pour réussir.\n\nVous pouvez repasser le quiz autant de fois que nécessaire.\n\nTapez "cours" pour voir les formations.`;
  }
  // Default
  return `Je n'ai pas bien compris votre message. 🤔\n\nVoici ce que je peux faire :\n\n1️⃣ "cours" - Voir les formations\n2️⃣ "prix" - Tarifs et paiement\n3️⃣ "inscription" - Comment s'inscrire\n4️⃣ "certificat" - Infos certificats\n5️⃣ "contact" - Support client\n\nOu posez directement votre question !`;
}

function menuMessage(courseCount, categories, baseUrl) {
  return `Bienvenue chez *Aladé Mastery* ! 🎓\n\n${courseCount} formations disponibles.\n\nTapez :\n1️⃣ "cours" - Voir les formations\n2️⃣ "prix" - Tarifs\n3️⃣ "inscription" - S'inscrire\n4️⃣ "certificat" - Certificats\n5️⃣ "contact" - Support`;
}

// Send message via Meta WhatsApp Cloud API
async function sendWhatsAppMessage(to, text) {
  const token = process.env.WHATSAPP_TOKEN;
  const phoneId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  if (!token || !phoneId) return; // not configured, skip
  try {
    const fetch = (await import('node-fetch')).default || require('node-fetch');
    await fetch(`https://graph.facebook.com/v18.0/${phoneId}/messages`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        to: to,
        type: 'text',
        text: { body: text }
      })
    });
  } catch (e) {
    console.error('Send WhatsApp error:', e);
  }
}

module.exports = router;
