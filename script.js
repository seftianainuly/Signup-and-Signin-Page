document.addEventListener('DOMContentLoaded', function () {
  const passwordInput = document.getElementById('password');
  const toggle = document.getElementById('togglePassword');
  if (toggle && passwordInput) {
    toggle.addEventListener('click', function () {
      const type = passwordInput.type === 'password' ? 'text' : 'password';
      passwordInput.type = type;
      toggle.setAttribute('aria-pressed', type === 'text');
    });
  }

  const form = document.querySelector('form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      alert('Sign in submitted');
    });
  }
});
