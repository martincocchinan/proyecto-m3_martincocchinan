import { renderHome } from './views/home.js';
import { renderChat } from './views/chat.js';
import { renderAbout } from './views/about.js';
import { renderNotFound } from './views/notFound.js';

const routes = {
    '/': renderHome,
    '/home': renderHome,
    '/chat': renderChat,
    '/about': renderAbout,
};

let currentCleanup = null; // cleanup de la vista actual
let renderId = 0;          // evita que un render viejo pise a uno nuevo

// /chat y /chat/ se tratan igual (excepto '/')
function normalizePath(path) {
    return path.length > 1 ? path.replace(/\/+$/, '') : path;
}

export async function router() {
    const id = ++renderId;

    // 1. Cleanup de la vista anterior
    if (currentCleanup) {
        currentCleanup();
        currentCleanup = null;
    }

    // 2. Resolver la ruta
    const path = normalizePath(window.location.pathname);
    const render = routes[path] || renderNotFound;

    // 3. Renderizar (puede ser async y devolver una función de cleanup)
    try {
        const cleanup = await render();

        // Si mientras tanto se navegó a otra ruta, descartar este resultado
        if (id !== renderId) {
            if (typeof cleanup === 'function') cleanup();
            return;
        }

        if (typeof cleanup === 'function') {
            currentCleanup = cleanup;
        }
    } catch (error) {
        if (id !== renderId) return;
        console.error('Error rendering view:', error);
        renderError(error);
    }

    // 4. Marcar link activo y volver arriba
    updateActiveLink(path);
    window.scrollTo(0, 0);
}

export function navigateTo(href) {
    const url = new URL(href, window.location.origin);
    const target = normalizePath(url.pathname) + url.search;
    const current = normalizePath(window.location.pathname) + window.location.search;

    // Ya estamos ahí: no agregar una entrada duplicada al historial
    if (target === current) return;

    // pushState NO dispara popstate, por eso se llama a router() a mano
    history.pushState(null, '', url.pathname + url.search + url.hash);
    return router();
}

function updateActiveLink(currentPath) {
    const active = currentPath === '/home' ? '/' : currentPath;

    document.querySelectorAll('#main-nav a').forEach((link) => {
        const linkPath = normalizePath(link.pathname);
        const normalized = linkPath === '/home' ? '/' : linkPath;
        link.classList.toggle('active', normalized === active);
    });
}

function renderError(error) {
    const app = document.querySelector('#app');
    app.innerHTML = '';

    const box = document.createElement('div');
    box.className = 'error';

    const title = document.createElement('h1');
    title.textContent = 'Error';

    const text = document.createElement('p');
    text.textContent = 'Ocurrió un error al cargar la vista.';

    const detail = document.createElement('pre');
    detail.textContent = error.message; // textContent: no interpreta HTML

    const back = document.createElement('a');
    back.href = '/';
    back.textContent = 'Volver al inicio';

    box.append(title, text, detail, back);
    app.append(box);
}