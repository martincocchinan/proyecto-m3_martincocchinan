export function navbar({ active } = {}) {
    const link = (id, href, label) =>
        `<a href="${href}"${active === id ? ' aria-current="page"' : ''}>${label}</a>`;

    return `
    <header class="nav">
        <a class="brand" href="/">✦&nbsp; TEN FORWARD<small>Una experiencia de chat con Picard</small></a>
        <nav id="main-nav" aria-label="Principal">
            ${link('home', '/', 'Inicio')}
            ${link('chat', '/chat', 'Chat')}
            ${link('about', '/about', 'Acerca de')}
        </nav>
        <a class="btn" href="/chat">ABRIR CHAT ↗</a>
    </header>`;
}