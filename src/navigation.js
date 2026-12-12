import { navigateTo } from './router.js';

export function setupLinkInterception() {
    document.addEventListener('click', (event) => {
        // Otro handler ya se encargó del click
        if (event.defaultPrevented) return;

        // Solo click izquierdo
        if (event.button !== 0) return;

        // Clicks modificados (Ctrl, Cmd, Shift, Alt): dejar que el navegador abra pestaña nueva, etc.
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

        // Buscar el link más cercano (el click puede venir de un <span> dentro del <a>)
        const link = event.target.closest('a');
        if (!link) return;

        const href = link.getAttribute('href');
        if (!href) return;

        // Exclusiones
        if (link.target === '_blank') return;            // nueva pestaña
        if (link.hasAttribute('download')) return;       // descargas
        if (link.origin !== window.location.origin) return; // links externos
        if (href.startsWith('#')) return;                // anclas
        if (href.startsWith('mailto:')) return;
        if (href.startsWith('tel:')) return;
        if (!href.startsWith('/')) return;               // solo rutas internas absolutas

        // Interceptar
        event.preventDefault();
        navigateTo(link.pathname + link.search + link.hash);
    });
}