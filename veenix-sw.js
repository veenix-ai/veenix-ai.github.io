/* Veenix service worker - push reminders.
   Lives next to index.html on the same origin. It shows the system notification when a
   push arrives (app open or closed) and hands the reminder back to the page when tapped. */
self.addEventListener("install", function (e) { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener("push", function (e) {
  var d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) { try { d = { body: e.data ? e.data.text() : "" }; } catch (e2) { d = {}; } }
  var title = d.title || "Veenix reminder";
  var body = d.body || "";
  var id = d.id || "";
  e.waitUntil(self.registration.showNotification(title, {
    body: body,
    tag: "veenix-" + (id || "rem"),
    renotify: true,
    requireInteraction: true,
    vibrate: [300, 120, 300, 120, 300],
    data: { id: id, body: body }
  }));
});
self.addEventListener("notificationclick", function (e) {
  e.notification.close();
  var d = e.notification.data || {};
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) {
      try {
        list[i].postMessage({ veenixPush: { id: d.id || "", body: d.body || "" } });
        return list[i].focus();
      } catch (err) {}
    }
    return self.clients.openWindow("./?rem=" + encodeURIComponent(d.id || "") + "&t=" + encodeURIComponent(String(d.body || "").slice(0, 120)));
  }));
});
