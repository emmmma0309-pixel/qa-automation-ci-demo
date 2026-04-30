(function () {
  var VALID_USER = 'admin';
  var VALID_PASS = 'password123';

  var form = document.getElementById('login-form');
  var usernameInput = document.getElementById('username');
  var passwordInput = document.getElementById('password');
  var messageEl = document.getElementById('login-message');

  function showMessage(text, isError) {
    messageEl.textContent = text;
    messageEl.className = 'msg ' + (isError ? 'error' : 'success');
    messageEl.hidden = !text;
  }

  function clearMessage() {
    messageEl.textContent = '';
    messageEl.className = 'msg';
    messageEl.hidden = true;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    clearMessage();

    var username = (usernameInput.value || '').trim();
    var password = passwordInput.value || '';

    if (!username || !password) {
      showMessage('Username and password are required', true);
      return;
    }

    if (username === VALID_USER && password === VALID_PASS) {
      try {
        sessionStorage.setItem('qa_demo_logged_in', '1');
      } catch (_) {}
      window.location.href = 'index.html';
      return;
    }

    showMessage('Invalid username or password', true);
  });
})();
