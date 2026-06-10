/* Bootstraps "the app" — synchronous, blocks paint while it iterates. */
(function () {
  var dummyData = [];
  for (var i = 0; i < 8000; i++) {
    dummyData.push({ id: i, label: 'item-' + i, weight: Math.random() });
  }
  dummyData.sort(function (a, b) { return a.weight - b.weight; });
  // Pretend we're hydrating something
  window.__APP_STATE__ = { ready: true, count: dummyData.length };
})();
