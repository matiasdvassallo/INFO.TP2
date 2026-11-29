# \# Marta Minujín — Lo que pasó y lo que queda

# 

# Sitio web editorial y archivo digital dedicado a la producción efímera, los happenings y las intervenciones públicas de Marta Minujín. El proyecto reconstruye acciones que ocurrieron en un momento determinado y desaparecieron —desmontadas, quemadas o repartidas entre el público— a partir de sus registros fotográficos, audiovisuales y documentales.

# 

# \---

# 

# \## Información académica

# 

# \* \*\*Materia:\*\* Informática General (Turno Noche — 2026)

# \* \*\*Trabajo Práctico:\*\* TP2 — Sitio web para un artista

# \* \*\*Institución:\*\* Universidad Nacional de las Artes (UNA) — Área Transdepartamental de Artes Multimediales

# \* \*\*Cátedra:\*\* Valeria Drelichman, Pedro Paleo, Leonardo Nadel, Norma Morales

# 

# \### Integrantes — Grupo 4

# \* \*\*Matías Diego Vassallo\*\*

# \* \*\*Sofía Suárez\*\*

# \* \*\*Gabriel Raimundo\*\*

# 

# \---

# 

# \## Enlaces del proyecto

# 

https://matiasdvassallo.github.io/INFO.TP2/index.html
https://github.com/matiasdvassallo/INFO.TP2
===

# \---

# 

# \## Arquitectura del sitio

# 

# El sitio cuenta con 11 páginas HTML independientes organizadas en tres secciones temáticas principales más las vistas institucionales:

# 

# \* `index.html` — Página de inicio con presentación curatorial, carrusel hero y accesos a las secciones.

# \* \*\*Acciones\*\*:

# &#x20; \* `acciones/index.html` — Introducción y distribuidor de recorridos.

# &#x20; \* `acciones/di-tella.html` — Experiencias en el Instituto Torcuato Di Tella (1965–1966).

# &#x20; \* `acciones/intervenir-ciudad.html` — Intervenciones urbanas masivas.

# &#x20; \* `acciones/otros-escenarios.html` — Acciones en París, Montevideo y Washington.



# \* \*\*Después del evento\*\*:

# &#x20; \* `despues-del-evento.html` — Galería interactiva de registros documentales.



# \* \*\*Trayectoria\*\* (`trayectoria/`):

# &#x20; \* `trayectoria/index.html` — Síntesis biográfica y acceso a archivo temporal y recepción.

# &#x20; \* `trayectoria/cronologia.html` — Línea de tiempo filtrable por tipo, destino y registro.

# &#x20; \* `trayectoria/recepcion.html` — Premios, distinciones y mirada crítica.



# \* \*\*Institucional\*\*:

# &#x20; \* `contacto.html` — Formulario de consultas y aportes al archivo.

# &#x20; \* `creditos.html` — Equipo, marco académico y fuentes bibliográficas.

# 

# \---

# 

# \## Tecnologías utilizadas

# 

# \* \*\*HTML5:\*\* Maquetación semántica y estructura multipágina.

# \* \*\*CSS3:\*\* Hoja de estilos personalizada (`css/estilos.css`) con variables CSS (`:root`), estética editorial/brutalista y diseño adaptable \*mobile-first\*.

# \* \*\*Bootstrap 5.3 (CDN):\*\* Sistema de grilla responsive de 12 columnas, barra de navegación `sticky-top` desplegable, carrusel y utilidades de espaciado.

# \* \*\*JavaScript (ES6+):\*\* Programación de interacciones, manipulación del DOM, filtros combinados, paginación y validación de formularios.

# \* \*\*VenoBox (Librería JS):\*\* Visor modal responsive para ampliar fotografías de archivo y reproducir videos documentales en la galería.

# \* \*\*Google Fonts:\*\* Tipografías \*Syne\* (encabezados) y \*DM Sans\* (cuerpo de lectura).

# \---

# 

# \## Funcionalidades principales

# 

# 1\. \*\*Galería interactiva con visor modal (`despues-del-evento.html` + `js/despues-del-evento.js`):\*\* Filtrado combinado por obra y tipo de soporte (fotos, videos, prensa), paginación dinámica, vista ampliada mediante \*\*VenoBox\*\* y función \*"Ver mi recorrido"\* para guardar registros seleccionados.

# 2\. \*\*Línea de tiempo interactiva (`trayectoria/cronologia.html` + `js/cronologia.js`):\*\* Filtrado múltiple por categoría (tipo de obra, destino posterior y tipo de registro conservado), fichas desplegables y vinculación directa desde la galería mediante parámetros de URL.

# 3\. \*\*Explorador aleatorio de obras (`acciones/otros-escenarios.html` + `js/otros-escenarios.js`):\*\* Selector dinámico en JavaScript que permite descubrir obras fuera del recorrido lineal.

# 4\. \*\*Formulario de contacto validado (`contacto.html` + `js/validacion.js`):\*\* Verificación en tiempo real y al enviar mediante expresiones regulares (formato de email y caracteres permitidos), control de longitudes mínimas/máximas, contador de caracteres y mensajes de error accesibles.

# 

# \---

# 

# \## Declaración de uso de Inteligencia Artificial

# 

# Durante el desarrollo del proyecto se utilizaron herramientas de Inteligencia Artificial generativa (ChatGPT, Gemini, Claude) como apoyo en la organización de la arquitectura de información, la revisión de estructura HTML/CSS con Bootstrap 5.3, la depuración de scripts en JavaScript y la redacción de documentación técnica. Todas las propuestas y fragmentos generados fueron revisados, adaptados, probados y validados críticamente por los integrantes del equipo para garantizar la coherencia con la propuesta curatorial y los requisitos de la cátedra.

