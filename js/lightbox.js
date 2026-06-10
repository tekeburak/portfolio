/* Stub lightbox — wires click to log only. */
document.querySelectorAll('.card-img').forEach(function (img) {
  img.addEventListener('click', function () {
    console.log('would open lightbox for', img.getAttribute('src'));
  });
});
