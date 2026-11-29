// ---------- Elementos del DOM ----------
const categorias = document.querySelectorAll('.categoria-btn');
const chips = document.querySelectorAll('.filtro-chip');
const eventos = document.querySelectorAll('.evento');
const sinResultados = document.getElementById('sin-resultados');


// ---------- Funciones para listas ----------
function contiene(lista, valor) {
  for (let i = 0; i < lista.length; i++) {
    if (lista[i] === valor) return true;
  }
  return false;
}

function agregar(lista, valor) {
  if (!contiene(lista, valor)) lista.push(valor);
}

function quitar(lista, valor) {
  for (let i = 0; i < lista.length; i++) {
    if (lista[i] === valor) {
      lista.splice(i, 1);
      return;
    }
  }
}

function vaciar(lista) {
  lista.splice(0, lista.length);
}


// ---------- Estado de los filtros ----------
const activas = ['destino'];

const seleccionados = {
  tipo: [],
  destino: [],
  registro: []
};


// ---------- Lógica de filtrado ----------
// Una obra cumple si tiene TODAS las opciones elegidas en cada categoría activa
function cumpleFiltros(evento) {
  for (let i = 0; i < activas.length; i++) {
    const cat = activas[i];
    const elegidos = seleccionados[cat];
    if (elegidos.length === 0) continue;

    const valores = (evento.dataset[cat] || '').split(' ');
    for (let j = 0; j < elegidos.length; j++) {
      if (!contiene(valores, elegidos[j])) return false;
    }
  }
  return true;
}

function aplicarFiltros() {
  let visibles = 0;
  eventos.forEach(evento => {
    const mostrar = cumpleFiltros(evento);
    evento.style.display = mostrar ? '' : 'none';
    if (mostrar) visibles++;
  });
  sinResultados.style.display = visibles > 0 ? 'none' : '';
}


// ---------- Sincronización visual ----------
function actualizarUI() {
  categorias.forEach(boton => {
    const cat = boton.dataset.categoria;
    const activa = contiene(activas, cat);
    boton.setAttribute('aria-pressed', activa);
    document.getElementById('panel-' + cat).style.display = activa ? '' : 'none';
  });

  chips.forEach(chip => {
    const elegido = contiene(seleccionados[chip.dataset.categoria], chip.dataset.valor);
    chip.classList.toggle('active', elegido);
    chip.setAttribute('aria-pressed', elegido);
  });

  // Las etiquetas del resumen solo se ven si la opción está elegida
  document.querySelectorAll('.evento summary [data-valor]').forEach(etiqueta => {
    const elegido = contiene(seleccionados[etiqueta.dataset.categoria], etiqueta.dataset.valor);
    etiqueta.style.display = elegido ? '' : 'none';
  });
}


// ---------- Eventos ----------
// Al desactivar una categoría se borran sus filtros
categorias.forEach(boton => {
  boton.addEventListener('click', () => {
    const cat = boton.dataset.categoria;
    if (contiene(activas, cat)) {
      quitar(activas, cat);
      vaciar(seleccionados[cat]);
    } else {
      agregar(activas, cat);
    }
    actualizarUI();
    aplicarFiltros();
  });
});

chips.forEach(chip => {
  chip.addEventListener('click', () => {
    const lista = seleccionados[chip.dataset.categoria];
    const valor = chip.dataset.valor;
    if (contiene(lista, valor)) quitar(lista, valor);
    else agregar(lista, valor);
    actualizarUI();
    aplicarFiltros();
  });
});


// ---------- Apertura de obra desde la URL (cronologia.html#slug) ----------
function abrirObraDesdeHash() {
  const slug = window.location.hash.slice(1);
  if (!slug) return;

  const evento = document.getElementById(slug);
  if (!evento || !evento.classList.contains('evento')) return;

  // Si un filtro la oculta, se quitan todos los filtros
  if (evento.style.display === 'none') {
    chips.forEach(chip => quitar(seleccionados[chip.dataset.categoria], chip.dataset.valor));
    vaciar(activas);
    agregar(activas, 'destino');
    actualizarUI();
    aplicarFiltros();
  }

  const detalle = evento.querySelector('details');
  if (detalle) detalle.open = true;
  evento.scrollIntoView({ behavior: 'smooth', block: 'center' });
}


// ---------- Botón "Volver a la galería" ----------
// Solo aparece en la obra indicada en la URL, si se llegó desde la galería
function mostrarBotonVolver() {
  document.querySelectorAll('.volver-galeria').forEach(boton => {
    boton.style.display = 'none';
  });

  if (window.location.search.indexOf('desde=galeria') === -1) return;

  const slugOrigen = window.location.hash.slice(1);
  const eventoOrigen = document.getElementById(slugOrigen);
  const botonVolver = eventoOrigen ? eventoOrigen.querySelector('.volver-galeria') : null;
  if (botonVolver) botonVolver.style.display = '';
}


// ---------- Inicio ----------
abrirObraDesdeHash();
actualizarUI();
aplicarFiltros();
mostrarBotonVolver();