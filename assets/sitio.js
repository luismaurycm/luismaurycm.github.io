{
  const raiz = document.documentElement;
  const idiomas = document.querySelectorAll('[data-idioma]');
  const titulo = document.title;
  const marcar = () => {
    idiomas.forEach(b => b.setAttribute('aria-pressed', b.dataset.idioma === raiz.lang));
    document.title = raiz.lang === 'en' && raiz.dataset.tituloEn || titulo;
  };
  idiomas.forEach(b => b.addEventListener('click', () => {
    raiz.lang = b.dataset.idioma;
    try { localStorage.setItem('idioma', raiz.lang); } catch (e) {}
    marcar();
  }));
  marcar();

  const filtros = document.querySelectorAll('[data-filtro]');
  filtros.forEach(b => b.addEventListener('click', () => {
    filtros.forEach(f => f.setAttribute('aria-pressed', f === b));
    document.querySelectorAll('.tarjeta').forEach(t => {
      t.hidden = b.dataset.filtro !== 'todo' && t.dataset.tipo !== b.dataset.filtro;
    });
  }));
}
