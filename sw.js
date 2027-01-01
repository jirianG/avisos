// Muestra el aviso con sonido aunque la página esté cerrada; si está abierta, le dice que llegó.
const mostrar = async ({ id = 'aviso', titulo = 'Aviso', texto = '' } = {}) => {
  await self.registration.showNotification(titulo, {
    body: texto, tag: id, renotify: true, requireInteraction: true, vibrate: [400, 200, 400, 200, 400], icon: 'icono.png',
  });
  for (const pagina of await self.clients.matchAll({ type: 'window', includeUncontrolled: true })) pagina.postMessage({ id, titulo, texto });
};
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => e.waitUntil(mostrar(e.data?.json())));
self.addEventListener('message', e => e.waitUntil(mostrar(e.data)));   // «Que suene otra vez»
self.addEventListener('notificationclick', e => e.notification.close());
