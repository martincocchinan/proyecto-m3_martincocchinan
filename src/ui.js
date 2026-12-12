export function render(state) {
    const loading = document.querySelector('#loading');
    const content = document.querySelector('#content');
    const error = document.querySelector('#error');

    // Ocultar todo primero
    loading.classList.add('hidden');
    content.classList.add('hidden');
    error.classList.add('hidden');

    // Mostrar según estado
    if (state.status === 'loading') {
        loading.classList.remove('hidden');
    } else if (state.status === 'success') {
        content.classList.remove('hidden');
        content.innerHTML = renderData(state.data);
    } else if (state.status === 'error') {
        error.classList.remove('hidden');
        document.querySelector('#error-message').textContent = state.error;
    }
}

function renderData(data) {
    // Renderizar datos (depende de la API elegida)
    return `
    <div class="data-card">
      <h2>${data.title || data.name}</h2>
      <p>${data.body || data.description || ''}</p>
    </div>
  `;
}