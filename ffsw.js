// Service worker used only to show match reminder notifications.
// It has no fetch handler, so it does not cache or change any page requests.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil((async () => {
    const list = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    const open = list.find(c => "focus" in c);
    if (open) return open.focus();
    return self.clients.openWindow("./");
  })());
});
