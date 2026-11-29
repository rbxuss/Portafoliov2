
(() => {
    const hamburguesa = document.querySelector('.hamburguesa');
    const navPrincipal = document.querySelector('.nav-principal');

    hamburguesa.addEventListener('click', () => {
        const abierto = navPrincipal.classList.toggle('is-open');
        hamburguesa.setAttribute('aria-expanded', String(abierto));
    });

    navPrincipal.addEventListener('click', event => {
        if (event.target.closest('[data-abrir]')) {
            navPrincipal.classList.remove('is-open');
            hamburguesa.setAttribute('aria-expanded', 'false');
        }
    });
})();

/* =========================================================
   SELECTOR DE PROYECTOS
   ========================================================= */
(function () {
  const panel = document.getElementById('proyectos');
  if (!panel) return;

  const proyectos = [
    {
      nombre: '[Proyecto 1]',
      descripcion: '[Dos o tres frases: qué problema resuelve y qué parte hiciste tú.]',
      tecnologias: ['# Interfaz 3D', '# Frontend'],
      imagen: '',
      demo: '#',
      github: '#'
    },
    {
      nombre: '[Proyecto 2]',
      descripcion: '[Describe aquí el problema, la solución y tu participación en el proyecto.]',
      tecnologias: ['# Web App', '# JavaScript'],
      imagen: '',
      demo: '#',
      github: '#'
    },
    {
      nombre: '[Proyecto 3]',
      descripcion: '[Describe aquí el objetivo del proyecto y las tecnologías que utilizaste.]',
      tecnologias: ['# Datos', '# Backend'],
      imagen: '',
      demo: '#',
      github: '#'
    }
  ];

  const selectores = [...panel.querySelectorAll('.proyecto-selector')];
  const preview = panel.querySelector('.project-preview');
  const nombre = panel.querySelector('.nombre-proyecto');
  const descripcion = panel.querySelector('.descripcion-proyecto');
  const tecnologias = panel.querySelector('.Protecto_LDP');
  const demo = panel.querySelector('.demo-link');
  const github = panel.querySelector('.github-link');
  let activo = 0;

  function mostrar(indice) {
    activo = (indice + proyectos.length) % proyectos.length;
    const proyecto = proyectos[activo];

    selectores.forEach((selector, i) => {
      const selected = i === activo;
      selector.classList.toggle('is-active', selected);
      selector.setAttribute('aria-pressed', String(selected));
    });

    nombre.textContent = proyecto.nombre;
    descripcion.textContent = proyecto.descripcion;
    tecnologias.replaceChildren(...proyecto.tecnologias.map(texto => {
      const etiqueta = document.createElement('span');
      etiqueta.textContent = texto;
      return etiqueta;
    }));
    demo.href = proyecto.demo;
    github.href = proyecto.github;

    if (proyecto.imagen) {
      preview.replaceChildren();
      const imagen = document.createElement('img');
      imagen.src = proyecto.imagen;
      imagen.alt = 'Vista previa de ' + proyecto.nombre;
      preview.appendChild(imagen);
    } else {
      preview.innerHTML = '<span>Aquí irá tu captura</span>';
    }
  }

  selectores.forEach((selector, indice) => {
    selector.addEventListener('click', () => mostrar(indice));
  });

  panel.addEventListener('keydown', event => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      mostrar(activo + 1);
      selectores[activo].focus();
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      mostrar(activo - 1);
      selectores[activo].focus();
    }
  });
})();
