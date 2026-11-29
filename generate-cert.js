require('dotenv').config();
const selfsigned = require('selfsigned');
const fs = require('fs');
const path = require('path');

(async () => {
  const attrs = [{ name: 'commonName', value: 'localhost' }];
  const pems = await selfsigned.generate(attrs, {
    keySize: 2048,
    days: 365,
    algorithm: 'sha256',
    extensions: [
      { name: 'basicConstraints', cA: true },
      { name: 'keyUsage', keyCertSign: true, digitalSignature: true, nonRepudiation: true, keyEncipherment: true, dataEncipherment: true },
      { name: 'subjectAltName', altNames: [
        { type: 2, value: 'localhost' },
        { type: 7, ip: '127.0.0.1' },
        { type: 7, ip: '::1' }
      ]}
    ]
  });

  console.log('keys:', Object.keys(pems));

  const certDir = path.join(__dirname, 'certs');
  if (!fs.existsSync(certDir)) fs.mkdirSync(certDir);

  fs.writeFileSync(path.join(certDir, 'key.pem'), pems.privateKey || pems.private);
  fs.writeFileSync(path.join(certDir, 'cert.pem'), pems.cert);

  console.log('✅ Certificat SSL auto-signé généré dans ./certs/');
  console.log('   - key.pem (clé privée)');
  console.log('   - cert.pem (certificat)');
  console.log('');
  console.log('⚠️  Ce certificat est auto-signé. Le navigateur affichera un avertissement de sécurité.');
  console.log('   Cliquez sur "Avancé" puis "Continuer vers localhost" pour accéder au site.');
  process.exit(0);
})();