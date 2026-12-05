(() => {
 const form = document.getElementById('access-form');
 const input = document.getElementById('access-password');
 const error = document.getElementById('access-error');
 form.addEventListener('submit', event => {
   event.preventDefault();
   if (input.value === '74123') {
     document.getElementById('gated-biography').hidden = false;
     document.getElementById('access-panel').hidden = true;
     input.value = '';
     const article = document.getElementById('gated-biography');
     article.tabIndex = -1; article.focus();
   } else { error.textContent = 'Incorrect password. Please try again.'; input.select(); }
 });
})();
