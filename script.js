document.getElementById('loginForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();
  const message = document.getElementById('message');

  // Datos válidos (hardcodeados)
  const validUser = 'admin';
  const validPass = '1234';

  // Limpiar mensaje anterior
  message.textContent = '';
  message.style.color = '#e74c3c';

  if (username === validUser && password === validPass) {
    message.style.color = '#27ae60';
    message.textContent = `Bienvenido, ${username}!`;
    // También puedes redirigir:
    // window.location.href = 'dashboard.html';
  } else {
    message.textContent = 'Credenciales incorrectas. Intenta de nuevo.';
  }
});
