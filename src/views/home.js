
import { navbar } from '../components/navbar.js';

export function renderHome() {
    const app = document.querySelector("#app");
    app.innerHTML = `
    ${navbar({ active: 'home' })}
    <h1>Home</h1><p>Bienvenido a la app.</p>`;
}