document.getElementById('loginForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();
  const message = document.getElementById('message');

  const validUser = 'admin';
  const validPass = '1234';

  message.textContent = '';
  message.style.color = '#e74c3c';

  if (username === validUser && password === validPass) {
    message.style.color = '#27ae60';
    message.textContent = `Bienvenido, ${username}!`;

    // Guardar usuario en localStorage
    localStorage.setItem('user', username);

    // Redirigir al dashboard después de un breve mensaje
    setTimeout(() => {
      window.location.href = 'admin.html';
    }, 1000);
  } else {
    message.textContent = 'Credenciales incorrectas. Intenta de nuevo.';
  }
});
