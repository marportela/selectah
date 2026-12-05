
document.addEventListener('DOMContentLoaded', () => {

  // Actualizar automáticamente el año del footer
  const year = document.querySelector('#year');

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Desplazamiento suave entre secciones
  document.querySelectorAll('a[href^="#"]').forEach((link) => {

    link.addEventListener('click', (event) => {

      const targetId = link.getAttribute('href');

      if (!targetId || targetId === '#') return;

      const target = document.querySelector(targetId);

      if (!target) return;

      event.preventDefault();

      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });

    });

  });

});
