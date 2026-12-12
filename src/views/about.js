import { navbar } from '../components/navbar.js';

export function renderAbout() {
    const app = document.querySelector("#app");
    app.innerHTML = `
    ${navbar({ active: 'about' })}
    <h1>About</h1><p>Acerca de esta SPA.</p>`;
}