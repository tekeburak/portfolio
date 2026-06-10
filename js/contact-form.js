/* No actual form on the page — leftover script. */
var form = document.querySelector('form');
if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    console.log('would submit');
  });
}
