import { navigateTo } from './router.js';

export function setupLinkInterception() {
    document.addEventListener('click', (event) => {
        
        if (event.defaultPrevented) return;

        
        if (event.button !== 0) return;

        
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

        
        const link = event.target.closest('a');
        if (!link) return;

        const href = link.getAttribute('href');
        if (!href) return;

        // Exclusiones
        if (link.target === '_blank') return;            
        if (link.hasAttribute('download')) return;       
        if (link.origin !== window.location.origin) return; 
        if (href.startsWith('#')) return;               
        if (href.startsWith('mailto:')) return;
        if (href.startsWith('tel:')) return;
        if (!href.startsWith('/')) return;               

        // Interceptar
        event.preventDefault();
        navigateTo(link.pathname + link.search + link.hash);
    });
}