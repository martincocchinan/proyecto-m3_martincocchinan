export function renderNotFound() {
  const app = document.querySelector('#app');

  app.innerHTML = `
    <div class="not-found">
      <h1>404 — Página no encontrada</h1>
      <p>La URL <code>${window.location.pathname}</code> no existe en esta app.</p>
      <nav>
        <a href="/">Ir al inicio</a>
        <a href="/chat">Ir al chat</a>
      </nav>
    </div>
  `;
}