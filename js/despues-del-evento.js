// ---------- Datos y elementos ----------
const items = [...document.querySelectorAll('.galeria-item')];
const botonesFiltro = document.querySelectorAll('.filtro-galeria');
const contador = document.getElementById('contador');
const vacia = document.getElementById('galeria-vacia');
const grilla = document.querySelector('.galeria-grid');
const estado = { seccion: 'todas', categoria: 'todas', soloGuardados: false };

// ---------- Mi recorrido (localStorage con try/catch) ----------
const CLAVE = 'minujin-recorrido';

function leerRecorrido() {
  try {
    const datos = JSON.parse(localStorage.getItem(CLAVE));
    return Array.isArray(datos) ? datos : [];
  } catch (e) {
    return [];
  }
}

function guardarRecorrido(ids) {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(ids));
  } catch (e) {
    // Si el navegador bloquea el almacenamiento, el recorrido dura solo esta visita
  }
}

// ---------- Estado de la galería (para volver desde la cronología) ----------
const CLAVE_ESTADO = 'minujin-galeria-estado';

function guardarEstadoGaleria() {
  try {
    const orden = items.map(item => item.dataset.id);
    sessionStorage.setItem(CLAVE_ESTADO, JSON.stringify({
      estado: { ...estado },
      pagina,
      orden,
      scrollY: window.scrollY
    }));
  } catch (e) {
    // Si el navegador bloquea sessionStorage, simplemente no se recuerda
  }
}

function restaurarEstadoGaleria() {
  try {
    const datos = JSON.parse(sessionStorage.getItem(CLAVE_ESTADO));
    if (!datos) return false;

    Object.assign(estado, datos.estado);
    pagina = datos.pagina;

    // Reordenar las tarjetas según el orden guardado
    datos.orden.forEach(id => {
      const item = items.find(i => i.dataset.id === id);
      if (item) grilla.appendChild(item);
    });

    // Reflejar los botones de filtro activos
    botonesFiltro.forEach(b => {
      const activo = estado[b.dataset.grupo] === b.dataset.valor;
      b.classList.toggle('active', activo);
      b.setAttribute('aria-pressed', activo);
    });
    botonVerRecorrido.classList.toggle('active', estado.soloGuardados);
    botonVerRecorrido.setAttribute('aria-pressed', estado.soloGuardados);
    botonVerRecorrido.textContent = estado.soloGuardados ? 'Ver toda la galería' : 'Ver solo mi recorrido';

    // Volver a la posición de scroll guardada, después de que la página se dibuje
    if (typeof datos.scrollY === 'number') {
      requestAnimationFrame(() => window.scrollTo({ top: datos.scrollY, behavior: 'auto' }));
    }
    return true;
  } catch (e) {
    return false;
  }
}

function alternarRegistro(id) {
  const ids = leerRecorrido();
  const nuevos = ids.includes(id) ? ids.filter(x => x !== id) : [...ids, id];
  guardarRecorrido(nuevos);
  pintarRecorrido();
  aplicarFiltros();
}

function pintarRecorrido() {
  const ids = leerRecorrido();
  document.querySelectorAll('.btn-guardar').forEach(boton => {
    const guardado = ids.includes(boton.dataset.id);
    boton.textContent = guardado ? 'Quitar' : 'Guardar';
    boton.setAttribute('aria-pressed', guardado);
  });
}

// ---------- Paginación de a 10 ----------
const POR_PAGINA = 10;
let pagina = 1;
const botonAnterior = document.getElementById('pagina-anterior');
const botonSiguiente = document.getElementById('pagina-siguiente');
const infoPagina = document.getElementById('pagina-info');
const paginacion = document.querySelector('.galeria-paginacion') || document.querySelector('.galeria-wrap');

// ---------- Filtros + modo "solo guardados" + paginación ----------
function aplicarFiltros() {
  const guardados = leerRecorrido();

  // 1. Qué tarjetas cumplen los filtros
  const filtradas = items.filter(item => {
    const cumpleSeccion = estado.seccion === 'todas' || item.dataset.seccion === estado.seccion;
    const cumpleCategoria = estado.categoria === 'todas' || item.dataset.categoria === estado.categoria;
    const cumpleGuardado = !estado.soloGuardados || guardados.includes(item.dataset.id);
    return cumpleSeccion && cumpleCategoria && cumpleGuardado;
  });

  // 2. Solo se muestran las de la página actual
  const totalPaginas = Math.max(1, Math.ceil(filtradas.length / POR_PAGINA));
  if (pagina > totalPaginas) pagina = totalPaginas;

  const inicio = (pagina - 1) * POR_PAGINA;
  const visibles = filtradas.slice(inicio, inicio + POR_PAGINA);

  items.forEach(item => { item.hidden = !visibles.includes(item); });

  // 3. Contador, mensaje de vacío y estado de las flechas
  contador.textContent = estado.soloGuardados
    ? `Mostrando ${filtradas.length} registros guardados`
    : `Mostrando ${filtradas.length} de ${items.length} registros`;
  vacia.textContent = estado.soloGuardados
    ? 'Todavía no guardaste registros. Usá el botón "Guardar" de cada imagen.'
    : 'No hay registros para esta combinación de filtros.';
  vacia.hidden = filtradas.length > 0;
  infoPagina.textContent = `Página ${pagina} de ${totalPaginas}`;
  botonAnterior.disabled = pagina <= 1;
  botonSiguiente.disabled = pagina >= totalPaginas;
  guardarEstadoGaleria();
  iniciarVisor();
}

botonAnterior.addEventListener('click', () => {
  pagina--;
  aplicarFiltros();
});

botonSiguiente.addEventListener('click', () => {
  pagina++;
  aplicarFiltros();
});

// ---------- Botones de filtro (sección y categoría) ----------
botonesFiltro.forEach(boton => {
  boton.addEventListener('click', () => {
    const grupo = boton.dataset.grupo;
    estado[grupo] = boton.dataset.valor;
    pagina = 1;

    document.querySelectorAll(`.filtro-galeria[data-grupo="${grupo}"]`).forEach(b => {
      const activo = b === boton;
      b.classList.toggle('active', activo);
      b.setAttribute('aria-pressed', activo);
    });

    aplicarFiltros();
  });
});

// ---------- Botón "Ver solo mi recorrido" ----------
const botonVerRecorrido = document.getElementById('ver-recorrido');

botonVerRecorrido.addEventListener('click', () => {
  estado.soloGuardados = !estado.soloGuardados;
  botonVerRecorrido.classList.toggle('active', estado.soloGuardados);
  botonVerRecorrido.setAttribute('aria-pressed', estado.soloGuardados);
  botonVerRecorrido.textContent = estado.soloGuardados ? 'Ver toda la galería' : 'Ver solo mi recorrido';
  pagina = 1;
  aplicarFiltros();
});

// ---------- Botones "Guardar" de cada tarjeta ----------
document.querySelectorAll('.btn-guardar').forEach(boton => {
  boton.addEventListener('click', () => alternarRegistro(boton.dataset.id));
});

// ---------- Orden aleatorio (Fisher-Yates) ----------
function mezclar(lista) {
  for (let i = lista.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [lista[i], lista[j]] = [lista[j], lista[i]];
  }
  return lista;
}

// ---------- VenoBox: solo recorre las tarjetas visibles ----------
let visor = null;

function iniciarVisor() {
  if (typeof VenoBox === 'undefined') return;

  // Destruye la instancia anterior para que no conserve las tarjetas viejas
  if (visor && typeof visor.destroy === 'function') visor.destroy();

  // Cada tarjeta visible va a un grupo nuevo, para que el visor la recorra
  items.forEach(item => {
    item.querySelector('.venobox').dataset.gall = item.hidden ? 'oculto' : 'registros';
  });

  visor = new VenoBox({
    selector: '.galeria-item:not([hidden]) .venobox',
    numeration: true,
    infinigall: true
  });
}

// ---------- Inicio ----------
const restaurado = restaurarEstadoGaleria();
if (!restaurado) mezclar(items).forEach(item => grilla.appendChild(item));
aplicarFiltros();
pintarRecorrido();

// Guarda la posición justo antes de salir hacia la cronología
document.querySelectorAll('.galeria-acciones a').forEach(enlace => {
  enlace.addEventListener('click', guardarEstadoGaleria);
});