import { navbar } from '../components/navbar.js';
import { footer } from '../components/footer.js';

export function renderHome() {
    const app = document.querySelector('#app');
    app.innerHTML = `
    ${navbar({ active: 'home' })}
    <main>
        <section class="view home">
            <div class="hero">
                <p class="kicker">UN NUEVO TIPO DE ENCUENTRO</p>
                <img class="logo" src="/assets/logo.png" alt="Logo">
                <p class="logo-sub">LA NUEVA GENERACIÓN</p>
                <h2>Conversa más allá<br>de las estrellas.</h2>
                <p class="lead">Entra en el despacho del capitán y explora nuevas ideas con un chatbot inspirado en
                    Jean-Luc Picard.</p>
                <a class="btn btn--large" href="/chat">INICIAR CONVERSACIÓN →</a>
                <p class="footnote">NO HACE FALTA TRANSPORTADOR</p>
            </div>
            <div class="orbit">
                <p>FEDERACIÓN UNIDA<br>DE PLANETAS<small>✦ &nbsp; 24.6 / 1701-D &nbsp; ✦</small></p>
            </div>
        </section>
    </main>
    ${footer()}`;
}