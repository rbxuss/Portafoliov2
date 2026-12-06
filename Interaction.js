
(() => {
    const hamburguesa = document.querySelector('.hamburguesa');
    const navPrincipal = document.querySelector('.nav-principal');
    const main = document.querySelector('main');
    const vistaMovilVertical = window.matchMedia('(max-width: 600px) and (orientation: portrait)');
    let modoMovilVertical = vistaMovilVertical.matches;

    window.addEventListener('resize', () => {
        if (vistaMovilVertical.matches === modoMovilVertical) return;
        main.scrollTop = 0;
        modoMovilVertical = vistaMovilVertical.matches;
    });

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
      nombre: 'Bodega 3D',
      descripcion: 'Es un diseño sin conexion a una BD debido a la proteccion de datos, que esta enfocado en el uso del entorno de appscript, conectado a una hoja de calculo',
      tecnologias: ['Three.js', 'HtML','Css','JavaScript'],
      imagen: 'https://i.postimg.cc/cJ6Fbj28/Captura-de-pantalla-2026-11-29-185205.png',
      demo: 'https://rbxuss.github.io/Bodega3D/',
      github: 'https://github.com/rbxuss/Bodega3D'
    },
    {
      nombre: 'Gran Destino',
      descripcion: 'Diseño de pagina para reservas de hotel con modulo de Cliente y Administracion aun en proceso para la ejecucion por parte de un proyecto integral',
      tecnologias: ['JavaScript', 'Html','Css','React','Vite'],
      imagen: 'https://i.postimg.cc/cLf34c3g/Captura-de-pantalla-2026-11-29-192313.png',
      demo: 'https://sistemadereservasr.netlify.app/',
      github: 'https://github.com/rbxuss/Sistema-de-Reservas'
    },
    {
      nombre: '[Proyecto 3]',
      descripcion: '[Describe aquí el objetivo del proyecto y las tecnologías que utilizaste.]',
      tecnologias: ['JavaScript', 'Html','Css','React','Vite'],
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
