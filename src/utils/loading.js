export function showLoading() {
  const app = document.querySelector('#app');
  app.innerHTML = `
    <div class="loading">
      <div class="spinner"></div>
      <p>Cargando...</p>
    </div>
  `;
}