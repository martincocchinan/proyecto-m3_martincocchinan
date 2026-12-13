import { navbar } from '../components/navbar.js';
import { footer } from '../components/footer.js';

export function renderNotFound() {
    const app = document.querySelector('#app');

    app.innerHTML = `
    ${navbar()}
    <main>
        <section class="view not-found">
            <h1>404 — Página no encontrada</h1>
            <p>La URL <code id="path"></code> no existe en esta app.</p>
            <p><a href="/">Ir al inicio</a> · <a href="/chat">Ir al chat</a></p>
        </section>
    </main>
    ${footer()}`;

    // textContent evita inyectar HTML desde la URL
    app.querySelector('#path').textContent = window.location.pathname;
}