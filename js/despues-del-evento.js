// ---------- Elementos del DOM y constantes ----------
const items = [];
document.querySelectorAll('.galeria-item').forEach(elemento => {
  items.push(elemento);
});
const botonesFiltro = document.querySelectorAll('.filtro-galeria');
const botonVerRecorrido = document.querySelector('#ver-recorrido');
const botonAnterior = document.querySelector('#pagina-anterior');
const botonSiguiente = document.querySelector('#pagina-siguiente');
const infoPagina = document.querySelector('#pagina-info');
const contador = document.querySelector('#contador');
const vacia = document.querySelector('#galeria-vacia');
const grilla = document.querySelector('.galeria-grid');

const POR_PAGINA = 10;
const CLAVE_RECORRIDO = 'minujin-recorrido';
const CLAVE_ESTADO = 'minujin-galeria-estado';

// ---------- Estado actual de la vista ----------
const estado = { seccion: 'todas', categoria: 'todas', soloGuardados: false };
let pagina = 1;
let visor = null;

// ---------- Utilidades ----------
// Devuelve true si el valor está en la lista. Corta la búsqueda al encontrarlo.
function contiene(lista, valor) {
  for (let i = 0; i < lista.length; i++) {
    if (lista[i] === valor) {
      return true;
    }
  }
  return false;
}

// Mezcla la lista en el lugar (algoritmo Fisher-Yates)
function mezclar(lista) {
  for (let i = lista.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temporal = lista[i];
    lista[i] = lista[j];
    lista[j] = temporal;
  }
  return lista;
}

// ---------- Guardados (localStorage) ----------
// Los registros marcados con "Guardar" se conservan entre visitas en este navegador.
function leerRecorrido() {
  try {
    const datos = JSON.parse(localStorage.getItem(CLAVE_RECORRIDO));
    if (datos === null) {
      return [];
    }
    return datos;
  } catch (e) {
    return [];
  }
}

function guardarRecorrido(ids) {
  try {
    localStorage.setItem(CLAVE_RECORRIDO, JSON.stringify(ids));
  } catch (e) {
    // Si el navegador bloquea el almacenamiento, el recorrido dura solo esta visita
  }
}

function alternarRegistro(id) {
  const ids = leerRecorrido();

  // Copia todos los ids menos el que se quiere quitar
  const nuevos = [];
  for (let i = 0; i < ids.length; i++) {
    if (ids[i] !== id) {
      nuevos.push(ids[i]);
    }
  }
  // Si no estaba guardado, lo agrega
  if (!contiene(ids, id)) {
    nuevos.push(id);
  }

  guardarRecorrido(nuevos);
  pintarRecorrido();
  aplicarFiltros();
}

function pintarRecorrido() {
  const ids = leerRecorrido();
  document.querySelectorAll('.btn-guardar').forEach(boton => {
    const guardado = contiene(ids, boton.dataset.id);
    boton.innerText = guardado ? 'Quitar' : 'Guardar';
    boton.setAttribute('aria-pressed', guardado);
  });
}

// ---------- Estado de la galería (sessionStorage) ----------
// Permite volver desde la cronología con los mismos filtros, página, orden y scroll.
function guardarEstadoGaleria() {
  try {
    const orden = [];
    items.forEach(item => {
      orden.push(item.dataset.id);
    });

    const estadoCopia = {
      seccion: estado.seccion,
      categoria: estado.categoria,
      soloGuardados: estado.soloGuardados
    };

    sessionStorage.setItem(CLAVE_ESTADO, JSON.stringify({
      estado: estadoCopia,
      pagina: pagina,
      orden: orden,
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

    estado.seccion = datos.estado.seccion;
    estado.categoria = datos.estado.categoria;
    estado.soloGuardados = datos.estado.soloGuardados;
    pagina = datos.pagina;

    // Reordena las tarjetas según el orden guardado
    datos.orden.forEach(id => {
      for (let i = 0; i < items.length; i++) {
        if (items[i].dataset.id === id) {
          grilla.append(items[i]);
        }
      }
    });

    // Refleja los botones activos
    botonesFiltro.forEach(boton => {
      const activo = estado[boton.dataset.grupo] === boton.dataset.valor;
      boton.classList.toggle('active', activo);
      boton.setAttribute('aria-pressed', activo);
    });
    botonVerRecorrido.classList.toggle('active', estado.soloGuardados);
    botonVerRecorrido.setAttribute('aria-pressed', estado.soloGuardados);
    botonVerRecorrido.innerText = estado.soloGuardados ? 'Ver toda la galería' : 'Ver solo mi recorrido';

    // Vuelve a la posición de scroll guardada, después de que la grilla se reordene
    if (datos.scrollY !== undefined) {
      setTimeout(() => {
        window.scrollTo({ top: datos.scrollY, behavior: 'auto' });
      }, 100);
    }
    return true;
  } catch (e) {
    return false;
  }
}

// ---------- Filtros y paginación ----------
// 1. Tarjetas que cumplen todos los filtros activos
function filtrarTarjetas() {
  const guardados = leerRecorrido();
  const filtradas = [];

  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    const cumpleSeccion = estado.seccion === 'todas' || item.dataset.seccion === estado.seccion;
    const cumpleCategoria = estado.categoria === 'todas' || item.dataset.categoria === estado.categoria;
    const cumpleGuardado = !estado.soloGuardados || contiene(guardados, item.dataset.id);

    if (cumpleSeccion && cumpleCategoria && cumpleGuardado) {
      filtradas.push(item);
    }
  }
  return filtradas;
}

// 2. Muestra solo las tarjetas de la página actual
function mostrarPagina(filtradas) {
  const inicio = (pagina - 1) * POR_PAGINA;
  const visibles = filtradas.slice(inicio, inicio + POR_PAGINA);

  for (let i = 0; i < items.length; i++) {
    items[i].style.display = contiene(visibles, items[i]) ? '' : 'none';
  }
}

// 3. Actualiza contador, mensajes y flechas
function actualizarTextos(filtradas, totalPaginas) {
  contador.innerText = estado.soloGuardados
    ? `Mostrando ${filtradas.length} registros guardados`
    : `Mostrando ${filtradas.length} de ${items.length} registros`;
  vacia.innerText = estado.soloGuardados
    ? 'Todavía no guardaste registros. Usá el botón "Guardar" de cada imagen.'
    : 'No hay registros para esta combinación de filtros.';
  vacia.style.display = filtradas.length > 0 ? 'none' : '';
  infoPagina.innerText = `Página ${pagina} de ${totalPaginas}`;
  botonAnterior.disabled = pagina <= 1;
  botonSiguiente.disabled = pagina >= totalPaginas;
}

function aplicarFiltros() {
  const filtradas = filtrarTarjetas();
  const totalPaginas = Math.max(1, Math.ceil(filtradas.length / POR_PAGINA));
  if (pagina > totalPaginas) pagina = totalPaginas;

  mostrarPagina(filtradas);
  actualizarTextos(filtradas, totalPaginas);
  guardarEstadoGaleria();
  iniciarVisor();
}

// ---------- Listeners de paginación, filtros y guardados ----------
botonAnterior.addEventListener('click', () => {
  pagina--;
  aplicarFiltros();
});

botonSiguiente.addEventListener('click', () => {
  pagina++;
  aplicarFiltros();
});

botonesFiltro.forEach(boton => {
  boton.addEventListener('click', () => {
    if (boton.dataset.grupo === 'seccion') {
      estado.seccion = boton.dataset.valor;
    } else {
      estado.categoria = boton.dataset.valor;
    }
    pagina = 1;

    document.querySelectorAll(`.filtro-galeria[data-grupo="${boton.dataset.grupo}"]`).forEach(b => {
      const activo = b === boton;
      b.classList.toggle('active', activo);
      b.setAttribute('aria-pressed', activo);
    });

    aplicarFiltros();
  });
});

botonVerRecorrido.addEventListener('click', () => {
  estado.soloGuardados = !estado.soloGuardados;
  botonVerRecorrido.classList.toggle('active', estado.soloGuardados);
  botonVerRecorrido.setAttribute('aria-pressed', estado.soloGuardados);
  botonVerRecorrido.innerText = estado.soloGuardados ? 'Ver toda la galería' : 'Ver solo mi recorrido';
  pagina = 1;
  aplicarFiltros();
});

document.querySelectorAll('.btn-guardar').forEach(boton => {
  boton.addEventListener('click', () => alternarRegistro(boton.dataset.id));
});

// Guarda la posición justo antes de salir hacia la cronología
document.querySelectorAll('.galeria-acciones a').forEach(enlace => {
  enlace.addEventListener('click', guardarEstadoGaleria);
});

// ---------- VenoBox: recorre solo las tarjetas visibles ----------
// Se reinicia en cada cambio de vista porque el visor depende de qué tarjetas quedan visibles.
function iniciarVisor() {
  if (window.VenoBox === undefined) return;

  if (visor && visor.destroy) visor.destroy();

  for (let i = 0; i < items.length; i++) {
    const enlace = items[i].querySelector('.venobox');
    enlace.dataset.gall = items[i].style.display === 'none' ? 'oculto' : 'registros';
  }

  visor = new VenoBox({
    selector: '.galeria-item .venobox[data-gall="registros"]',
    numeration: true,
    infinigall: true
  });
}

// ---------- Inicio ----------
const restaurado = restaurarEstadoGaleria();
if (!restaurado) {
  mezclar(items);
  for (let i = 0; i < items.length; i++) {
    grilla.append(items[i]);
  }
}
aplicarFiltros();
pintarRecorrido();