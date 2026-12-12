export function navbar({ active = '' } = {}) {
    const links = [
        { href: '/', label: 'Home' },
        { href: '/chat', label: 'Chat' },
        { href: '/about', label: 'About' },
    ];

    return `
    <nav>
      ${links.map(link => `
        <a 
          href="${link.href}" 
          class="${active === link.href.slice(1) ? 'active' : ''}"
        >
          ${link.label}
        </a>
      `).join('')}
    </nav>
  `;
}