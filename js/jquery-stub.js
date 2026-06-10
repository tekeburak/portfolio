/* Pretend "jQuery" stub — render-blocking, never used. Just here to add weight. */
(function (root) {
  function $(selector) {
    if (typeof selector === 'function') {
      if (document.readyState !== 'loading') selector();
      else document.addEventListener('DOMContentLoaded', selector);
      return;
    }
    return document.querySelectorAll(selector);
  }
  $.ajax = function (opts) {
    return fetch(opts.url, opts).then(function (r) { return r.json(); });
  };
  $.fn = {};
  root.$ = root.jQuery = $;
})(this);
