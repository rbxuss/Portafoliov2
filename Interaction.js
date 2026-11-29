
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