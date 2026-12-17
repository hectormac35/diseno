(function () {
  const grid = document.getElementById('grid');
  const filtersEl = document.getElementById('filters');
  const dialog = document.getElementById('case');
  const body = document.getElementById('case-body');
  document.getElementById('year').textContent = new Date().getFullYear();

  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const src = (p, name) => name.includes('/') ? `img/proyectos/${name}` : name.includes('.') ? `img/proyectos/${p.id}/${name}` : `img/proyectos/${p.id}/${name}.${p.ext || 'jpg'}`;

  // Imagen con recuadro de color si todavía no existe el archivo
  function picture(p, name, alt, cls) {
    return `<div class="pic ${cls || ''}" style="--c:${p.color || '#A63D2A'}">
      <span class="pic-ph">${esc(p.titulo)}</span>
      <img src="${src(p, name)}" alt="${esc(alt)}" loading="lazy" onerror="this.remove()">
    </div>`;
  }

  // ---------- Filtros ----------
  const cats = ['Todos', ...new Set(PROYECTOS.flatMap((p) => p.categorias))];
  filtersEl.innerHTML = cats.map((c, i) =>
    `<button type="button" class="chip${i === 0 ? ' active' : ''}" data-cat="${esc(c)}" aria-pressed="${i === 0}">${esc(c)}</button>`
  ).join('');
  filtersEl.addEventListener('click', (e) => {
    const b = e.target.closest('.chip');
    if (!b) return;
    filtersEl.querySelectorAll('.chip').forEach((x) => { x.classList.toggle('active', x === b); x.setAttribute('aria-pressed', x === b); });
    render(b.dataset.cat);
  });

  // ---------- Cuadrícula ----------
  function render(cat) {
    const list = cat && cat !== 'Todos' ? PROYECTOS.filter((p) => p.categorias.includes(cat)) : PROYECTOS;
    grid.innerHTML = list.map((p, i) => `
      <button type="button" class="card${i === 0 && (!cat || cat === 'Todos') ? ' card-big' : ''}" data-id="${esc(p.id)}">
        ${picture(p, 'portada', p.titulo)}
        <span class="card-info">
          <span class="card-title">${esc(p.titulo)}</span>
          <span class="card-sub">${esc(p.resumen)}</span>
          <span class="card-cats">${p.categorias.map(esc).join(' · ')}</span>
        </span>
      </button>`).join('');
  }
  render();

  // ---------- Caso de estudio ----------
  grid.addEventListener('click', (e) => {
    const c = e.target.closest('.card');
    if (c) open(c.dataset.id);
  });

  function open(id) {
    const p = PROYECTOS.find((x) => x.id === id);
    if (!p) return;
    const lista = Array.isArray(p.imagenes) ? p.imagenes : Array.from({ length: p.imagenes || 0 }, (_, i) => String(i + 1).padStart(2, '0'));
    const imgs = lista.map((n, i) => picture(p, n, `${p.titulo} · imagen ${i + 1}`, 'case-pic')).join('');
    body.innerHTML = `
      <p class="case-cats">${p.categorias.map(esc).join(' · ')}</p>
      <h2 id="case-title">${esc(p.titulo)}</h2>
      <p class="case-lead">${esc(p.resumen)}</p>
      <dl class="case-meta">
        <div><dt>Cliente</dt><dd>${esc(p.cliente)}</dd></div>
        <div><dt>Año</dt><dd>${esc(p.anio)}</dd></div>
        <div><dt>Mi papel</dt><dd>${esc(p.rol)}</dd></div>
        <div><dt>Herramientas</dt><dd>${(p.herramientas || []).map(esc).join(' · ')}</dd></div>
      </dl>
      <div class="case-text">
        <div><h3>El reto</h3><p>${esc(p.reto)}</p></div>
        <div><h3>La solución</h3><p>${esc(p.solucion)}</p></div>
      </div>
      ${p.enlace ? `<p><a class="btn" href="${esc(p.enlace)}" target="_blank" rel="noopener">Ver proyecto en vivo</a></p>` : ''}
      <div class="case-gallery">${imgs}</div>
      ${(p.secciones || []).map((sec, k) => `
        <section class="case-sec">
          <p class="case-cats">Encargo ${k + 1} de ${p.secciones.length}</p>
          <h3 class="case-sec-title">${esc(sec.titulo)}</h3>
          <p class="case-lead">${esc(sec.subtitulo)}</p>
          <div class="case-text">
            <div><h3>El reto</h3><p>${esc(sec.reto)}</p></div>
            <div><h3>La solución</h3><p>${esc(sec.solucion)}</p></div>
          </div>
          <div class="case-gallery">${sec.imagenes.map((n, i) => picture(p, n, `${sec.titulo} · imagen ${i + 1}`, 'case-pic')).join('')}</div>
        </section>`).join('')}`;
    dialog.showModal();
    dialog.scrollTop = 0;
  }
  document.getElementById('case-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
})();
