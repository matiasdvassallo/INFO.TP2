const categorias = document.querySelectorAll('.categoria-btn');
const chips = document.querySelectorAll('.filtro-chip');
const eventos = document.querySelectorAll('.evento');
const sinResultados = document.getElementById('sin-resultados');

// Categorías activas (arranca con tipo) y opciones elegidas en cada una
const activas = new Set(['destino']);
const seleccionados = {
  tipo: new Set(),
  destino: new Set(),
  registro: new Set()
};

// Un evento cumple si, en cada categoría activa, tiene TODAS las opciones elegidas
function cumpleFiltros(evento) {
  return [...activas].every(cat => {
    const elegidos = [...seleccionados[cat]];
    if (elegidos.length === 0) return true;
    const valores = (evento.dataset[cat] || '').trim().split(/\s+/);
    return elegidos.every(v => valores.includes(v));
  });
}

function aplicarFiltros() {
  let visibles = 0;
  eventos.forEach(evento => {
    const mostrar = cumpleFiltros(evento);
    evento.hidden = !mostrar;
    if (mostrar) visibles++;
  });
  sinResultados.hidden = visibles > 0;
}

// Sincroniza el aspecto de botones y chips con el estado actual
function actualizarUI() {
  categorias.forEach(boton => {
    const cat = boton.dataset.categoria;
    const activa = activas.has(cat);
    boton.setAttribute('aria-pressed', activa);
    document.getElementById('panel-' + cat).hidden = !activa;
  });

  chips.forEach(chip => {
    const elegido = seleccionados[chip.dataset.categoria].has(chip.dataset.valor);
    chip.classList.toggle('active', elegido);
    chip.setAttribute('aria-pressed', elegido);
  });

  document.querySelectorAll('.evento summary [data-valor]').forEach(etiqueta => {
  const elegido = seleccionados[etiqueta.dataset.categoria].has(etiqueta.dataset.valor);
  etiqueta.hidden = !elegido;
  });
}

// ---------- Abrir la obra indicada en la URL (cronologia.html#slug) ----------
function abrirObraDesdeHash() {
  const slug = decodeURIComponent(window.location.hash.slice(1));
  if (!slug) return;

  const evento = document.getElementById(slug);
  if (!evento || !evento.classList.contains('evento')) return;

  // Si un filtro la oculta, se quitan los filtros para mostrarla
  if (evento.hidden) {
    chips.forEach(chip => seleccionados[chip.dataset.categoria].delete(chip.dataset.valor));
    activas.clear();
    activas.add('destino');
    actualizarUI();
    aplicarFiltros();
  }

  const detalle = evento.querySelector('details');
  if (detalle) detalle.open = true;

  evento.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

abrirObraDesdeHash();

// Activar o desactivar una categoría
categorias.forEach(boton => {
  boton.addEventListener('click', () => {
    const cat = boton.dataset.categoria;
    if (activas.has(cat)) {
      activas.delete(cat);
      seleccionados[cat].clear(); // al desactivarla, se quitan sus filtros
    } else {
      activas.add(cat);
    }
    actualizarUI();
    aplicarFiltros();
  });
});

// Elegir o quitar una opción dentro de una categoría
chips.forEach(chip => {
  chip.addEventListener('click', () => {
    const set = seleccionados[chip.dataset.categoria];
    const valor = chip.dataset.valor;
    if (set.has(valor)) set.delete(valor);
    else set.add(valor);
    actualizarUI();
    aplicarFiltros();
  });
});

actualizarUI();
aplicarFiltros();

// ---------- Botón "Volver a la galería" junto a la obra de origen ----------
const params = new URLSearchParams(window.location.search);
if (params.get('desde') === 'galeria') {
  const slugOrigen = decodeURIComponent(window.location.hash.slice(1));
  const eventoOrigen = document.getElementById(slugOrigen);
  const botonVolver = eventoOrigen?.querySelector('.volver-galeria');
  if (botonVolver) botonVolver.hidden = false;
}

// Evita que el botón abra o cierre la ficha al hacer clic
document.querySelectorAll('.volver-galeria').forEach(boton => {
  boton.addEventListener('click', e => e.stopPropagation());
});