import { router } from './router.js';
import { setupLinkInterception } from './navigation.js';

// 1. Configurar intercepción de links
setupLinkInterception();

// 2. Escuchar Back/Forward
window.addEventListener('popstate', () => {
  router(); // Re-renderizar según la URL actual
});

// 3. Render inicial
router();


