// Register service worker for PWA
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch((err) => {
      console.warn('Service worker registration failed:', err);
    });
  });
}

// Small helpers
document.addEventListener('DOMContentLoaded', () => {
  // confirm forms already have onsubmit; nothing else needed
});