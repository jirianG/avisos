// Recibe el aviso aunque la página esté cerrada y lo muestra con sonido.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  const { id = 'aviso', titulo = 'Aviso', texto = '' } = e.data?.json() ?? {};
  e.waitUntil(self.registration.showNotification(titulo, {
    body: texto, tag: id, renotify: true, requireInteraction: true, vibrate: [400, 200, 400, 200, 400], icon: 'icono.png',
  }));
});
self.addEventListener('notificationclick', e => e.notification.close());
