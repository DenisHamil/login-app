function mostrarSeccion(id) {
  document.querySelectorAll('.seccion').forEach(sec => sec.classList.remove('activa'));
  document.getElementById(id).classList.add('activa');
}

window.addEventListener('DOMContentLoaded', () => { 
  const username = localStorage.getItem('user') || 'admin';
  const greeting = document.getElementById('user-greeting');
  if (greeting) {
    greeting.textContent = `Bienvenido, ${username}`;
  }


  
  mostrarSeccion('inicio');
});