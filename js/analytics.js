/* Mock analytics — sync at top of head, no async/defer. */
(function () {
  var page = location.pathname;
  var ts = Date.now();
  // Pretend to enqueue a beacon
  window.__analytics = { page: page, ts: ts, queue: [] };
})();
