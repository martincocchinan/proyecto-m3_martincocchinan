
import { navbar } from '../components/navbar.js';
/*
import { footer } from '../components/footer.js';
${footer()}
*/

export function renderChat(params = {}) {
  const app = document.querySelector('#app');
  
  app.innerHTML = `
    ${navbar({ active: 'chat' })}
    <main class="chat">
      <h1>Chat</h1>
      <div id="messages"></div>
      <form id="chat-form">
        <input type="text" placeholder="Escribe un mensaje...">
        <button type="submit">Enviar</button>
      </form>
    </main>
    
  `;
  
  // Event listeners específicos de esta vista
  setupChatHandlers();

  // ... render
  
  const interval = setInterval(() => {}, 1000);
  
  // Retornar cleanup
  return () => clearInterval(interval);
}

function setupChatHandlers() {
  const form = document.querySelector('#chat-form');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    // Lógica del chat
  });
}


