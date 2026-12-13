import { navbar } from '../components/navbar.js';
import { footer } from '../components/footer.js';

// Ruta de tu backend Express (la API key de Groq se queda en el servidor)
const CHAT_URL = '/api/chat';

// Se mantiene al navegar entre vistas; se borra al recargar la página
const history = [];

export function renderChat(params = {}) {
  const app = document.querySelector('#app');

  app.innerHTML = `
    ${navbar({ active: 'chat' })}
    <main>
      <section class="view chat">
        <aside class="host">
          <p class="kicker">TU ANFITRIÓN</p>
          <img class="portrait" src="/assets/jean-luc-picard-portrait.png" alt="Jean-Luc Picard">
          <h2>Jean-Luc Picard</h2>
          <p class="role">CAPITÁN · USS ENTERPRISE-D</p>
          <p class="bio">Una conversación reflexiva, a tu servicio.</p>
          <p class="status">LISTO PARA CONVERSAR</p>
        </aside>

        <div class="panel">
          <div class="panel-head">
            <p class="kicker">CONVERSACIÓN / 01</p>
            <h2>El despacho del capitán</h2>
            <p>Un lugar tranquilo para intercambiar ideas.</p>
            <button type="button" class="btn btn--ghost" id="clear">BORRAR CHAT</button>
          </div>

          <div class="messages" id="messages" aria-live="polite">
            <div class="message">
              <img class="avatar" src="/assets/jean-luc-picard-portrait.png" alt="">
              <div>
                <p class="speaker">JEAN-LUC PICARD</p>
                <p class="bubble">Bienvenido a bordo. ¿Qué te gustaría explorar hoy?</p>
              </div>
            </div>
            <p class="label">ALGUNAS IDEAS PARA EMPEZAR</p>
            <div class="prompts">
              <button type="button">Sobre liderazgo</button>
              <button type="button">Lo desconocido</button>
              <button type="button">Charlar con té</button>
            </div>
          </div>

          <form class="composer" id="composer">
            <input id="input" type="text" placeholder="Escribe a Picard…" aria-label="Mensaje para Picard"
              maxlength="4000" autocomplete="off" required>
            <button class="btn" type="submit">ENVIAR ↑</button>
          </form>
          <p class="disclaimer">La IA puede cometer errores. Esta es una experiencia ficticia creada por fans.</p>
        </div>
      </section>
    </main>
    ${footer()}
  `;

  history.forEach(({ role, content }) => addMessage(role, content));

  // Cleanup: cancela la petición pendiente al salir de la vista
  const cleanup = setupChatHandlers();

  // El router sube al inicio después de renderizar; esto vuelve a mostrar el final del chat
  if (history.length) {
    requestAnimationFrame(() => {
      document.querySelector('#composer')?.scrollIntoView({ block: 'nearest' });
    });
  }

  return cleanup;
}

function addMessage(role, text) {
  const container = document.querySelector('#messages');
  const message = document.createElement('div');
  message.className = `message message--${role}`;

  if (role === 'assistant') {
    message.innerHTML = `
      <img class="avatar" src="/assets/jean-luc-picard-portrait.png" alt="">
      <div><p class="speaker">JEAN-LUC PICARD</p><p class="bubble"></p></div>`;
  } else {
    message.innerHTML = '<div><p class="bubble"></p></div>';
  }

  message.querySelector('.bubble').textContent = text;
  container.appendChild(message);
  message.scrollIntoView({ block: 'nearest' });
  return message;
}

function setupChatHandlers() {
  const form = document.querySelector('#composer');
  const input = form.querySelector('input');
  const button = form.querySelector('button');
  let controller = new AbortController();
  let sending = false;

  document.querySelectorAll('.prompts button').forEach((prompt) => {
    prompt.addEventListener('click', () => {
      if (sending) return;
      input.value = prompt.textContent;
      form.requestSubmit();
    });
  });

  document.querySelector('#clear').addEventListener('click', () => {
    controller.abort(); // cancela la respuesta pendiente
    controller = new AbortController();
    history.length = 0;
    document
      .querySelectorAll('.message--user, .message--assistant, .message--error')
      .forEach((el) => el.remove());
    input.value = '';
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const text = input.value.trim();
    if (!text || sending) return;

    sending = true;
    input.value = '';
    button.disabled = true;

    document.querySelectorAll('.message--error').forEach((el) => el.remove());

    const userMessage = { role: 'user', content: text };
    const userBubble = addMessage('user', text);
    const pending = addMessage('assistant', 'Escribiendo...');
    const { signal } = controller;

    try {
      const response = await fetch(CHAT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: [...history, userMessage].slice(-10) }),
        signal,
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.reply) {
        throw new Error(data.error || `Error ${response.status}: respuesta no válida.`);
      }

      // Solo se guardan los mensajes que recibieron respuesta
      history.push(userMessage, { role: 'assistant', content: data.reply });
      pending.querySelector('.bubble').textContent = data.reply;
      pending.scrollIntoView({ block: 'nearest' });
    } catch (error) {
      // Si saliste de la vista o borraste el chat, no hay nada que mostrar
      if (signal.aborted) return;

      console.error('Chat error:', error);
      userBubble.remove();
      pending.className = 'message message--error';
      pending.innerHTML = '<div><p class="bubble"></p></div>';
      pending.querySelector('.bubble').textContent = 'No se pudo obtener una respuesta. Inténtalo de nuevo.';
      input.value ||= text;
    } finally {
      sending = false;
      button.disabled = false;
    }
  });

  return () => controller.abort();
}