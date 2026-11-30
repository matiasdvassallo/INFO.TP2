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
https://drive.google.com/file/d/1sJEzotoNuhThs6tG0JFHTnf_MyeZ1H0B/view?usp=sharing
https://docs.google.com/document/d/170aHTnFBQz55dv48-YYMqUw1r3fO3liBZKBgByNvsNA/edit?usp=sharing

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

# Matías.

Declaración de uso de IA

Herramienta utilizada: Chat GPT Plus.

1. Primer boceto de diseño cromático.
Antes de comenzar la realización del proyecto, junto con la IA comencé a charlar la posibilidad de una paleta cromática fuerte, dinámica y simple. Sabía que quería trabajar con colores característicos de Marta Minujin, y recordé una de sus últimas obras en el Lollapalooza: una serie de inflables con patrones y rayas de color primarios muy saturados. Tomé un azul, un magenta y un amarillo y le comenté a la IA la propuesta, pidiendo que me genere un primer boceto para poder visualizar los colores en ejecución. Generó una imagen de una web solo con los colores pedidos, y ningún otro color de acento, descanso, o contraste. 
El boceto sirvió para que luego, el equipo pudiera definir la estructura visual y una paleta de colores final más sobria.

2. Definición de estructuras HTML de las páginas realizadas (Di Tella, Intervenir la ciudad, índex de la sección Acciones, Otros escenarios)
La organización del código HTML utilizando Bootstrap puede resultar confusa de trabajar si uno no está acostumbrado, es por eso que iba realizando junto con la IA un desarrollo pautado del código para acostumbrarme a las estructuras semánticas de este Framework.
Todas las decisiones estructurales y estéticas eran elegidas por mí (a menos que la IA haya propuesto una ejecución más limpia o fácil), en base al concepto propuesto por el equipo. 
Ya que fue alimentada con la forma a trabajar el proyecto, no sentí que se saliera de los márgenes propuestos por el grupo en cuanto al trabajo realizado por mí. Sin embargo, ocurría que agregaba elementos que no eran pedidos, o que no eran compatibles con otras páginas realizadas por el equipo. Lo cual, resultaba contraproducente.

Pros:
Para este proyecto dispuse de tiempo limitado por circunstancias personales, por lo que fue de gran ayuda para poder avanzar con el desarrollo del trabajo. 
En este caso y a diferencia del TP1, en todo momento la herramienta utilizada fue la versión Plus de la IA. Considero que es casi mandatorio poder hacerse con esta versión de Chat GPT, las respuestas son acertadas, personalizadas, completas (no solamente eran textos, devolvía imágenes, grillas, mapas conceptuales y hasta archivos descargable para ver ideas en ejecución). Todo esto hace más dinámico el trabajo, y tener una referencia visual siempre ayuda a la hora de realizar diseños

Contras:
Sigue siendo complejo trabajar con un asistente de este estilo en un proyecto en grupo donde todos van aportando y transformando el concepto general sobre la marcha; Mantener actualizado al asistente en todo momento es crucial para no obstaculizar el proceso de realización.

Sofía.

Declaración de uso de herramientas de Inteligencia Artificial

Herramienta utilizada: Claude, versión gratuita.

1. Búsqueda del concepto del sitio
Pedí propuestas de estructura para un sitio sobre Marta Minujín con la consigna de que cada parte respondiera a una pregunta, como para distinguirlo de los sitios que recopilan obras de distintos artistas.
Después de varios idas y vueltas se decidió un enfoque inicial que fue siendo modificado por nosotros para darle mayor coherencia y sentido.

2. Desarrollo técnico y depuración
Desarrollo de una estructura inicial html para la galería, la cronología y la recepción, siendo ajustada y adaptada a mano y por la IA según el contenido o funcionalidades que quería agregarle.
Desarrollo inicial de los .js para la galería, la cronología y la recepción.
Refactorización de los .js para usar solo arrays, bucles for y funciones auxiliares, en lugar de Set, spread, includes o ?.. Se hizo en tandas y se probó cada una.
Desarrollo de bloques de código para el CSS dadas ideas de diseño que se me iban ocurriendo, como la clase .bloque-obra en CSS para imágenes de fondo detrás de los recuadros de texto.
Depuración de los filtros y del botón "Volver a la galería". Varias propuestas del asistente rompían comportamientos que ya funcionaban, y se detectaron al probarlas.

3. Redacción de contenido
Los textos de El Obelisco de pan dulce, Carlos Gardel de fuego y El Partenón de libros se basaron en fragmentos del catálogo del MALBA y del Museo Nacional de Bellas Artes que le proporcioné. El asistente ordenó la información y propuso una redacción, que revisé y ajusté.
Redacción base de la declaración de uso de la IA, a partir de varios intercambios y siendo revisada y modificada por mí.

Errores y limitaciones detectados
El asistente propuso obras y títulos del concepto que no estaban verificados en fuentes. Se descartaron por no poder respaldarlos.
Un diagnóstico errado: se planteó que style.display podía revelar un elemento con hidden, pero la regla global [hidden]{display:none!important} lo impide. Se resolvió quitando hidden del HTML.

Reflexión crítica
La IA aceleró el desarrollo inicial del código, la búsqueda de un concepto, la refactorización y la lectura de errores, pero casi todas las propuestas requirieron revisión humana. El concepto final lo decidió el equipo a partir de las opciones propuestas, no a partir de una sola respuesta. Las fuentes y datos los verificó el equipo en los documentos originales, y el código fue probado en el navegador antes de incorporarse. 

Gabriel.

Declaración de uso de herramientas de Inteligencia Artificial

Herramientas utilizadas: Gemini y agentes de diseño en Figma / FigJam.

1. Sistema visual, maquetación base y páginas desarrolladas (index.html, trayectoria/index.html, contacto.html, creditos.html)
Utilicé Gemini como apoyo para traducir la propuesta editorial/brutalista del equipo a una arquitectura CSS ordenada en css/estilos.css, centralizando la paleta definitiva y las tipografías (Syne y DM Sans) mediante variables en :root y bordes estructurales de 2px sobre la grilla de Bootstrap 5.3. A partir de esa base maqueté la página de inicio, la portada de Trayectoria, Contacto y Créditos. También lo usé para ajustar recursos visuales específicos, como el degradé direccional (linear-gradient) sobre el retrato de fondo en trayectoria/index.html para asegurar la lectura del título sin tapar la imagen para mantener el estándar de accesibilidad..

2. Validación del formulario de contacto en JavaScript (js/validacion.js)
Para cumplir con los requisitos de la materia, trabajé junto con el asistente en la lógica de validación en JavaScript vainilla: desactivación de las alertas nativas mediante novalidate, captura del evento submit con preventDefault(), normalización de datos con trim(), verificación de formato de correo y caracteres mediante expresiones regulares (test()), contador dinámico de caracteres y mensajes de error en tiempo real por cada campo.

3. Unificación de rutas, depuración e integración en equipo
Como cada integrante desarrolló distintas vistas en paralelo, utilicé la IA para auditar la coherencia general del repositorio antes de publicar en GitHub Pages: unificación de rutas relativas entre la home y las subcarpetas (acciones/ y trayectoria/), corrección de enlaces residuales de versiones anteriores del mapa del sitio, revisión de textos alternativos (alt) para accesibilidad y performance SEO y resolución de conflictos de sincronización en GitHub Desktop.

4. Documentación técnica, Sitemap y Wireframes
Utilicé Gemini para estructurar, ordenar y mejorar las cinco partes del documento técnico según la consigna de la cátedra y preparar los prompts de los diseños de Wireframes y del Sitemap en Figma, aplicandoles el design System,  antes de ajustarlos manualmente con nuestro sistema de diseño.

Errores y limitaciones detectados
Duplicación de contenedores al integrar fragmentos: Al incorporar clases nuevas sobre bloques existentes (por ejemplo, al sumar el fondo con retrato en trayectoria/index.html), algunas sugerencias generaban etiquetas div anidadas por error, lo que rompía las columnas de Bootstrap y obligó a limpiar manualmente la estructura HTML.
Rutas y atributos genéricos: En componentes de Bootstrap como el carrusel de inicio, las propuestas iniciales incluían textos alt genéricos ("Descripción de la foto 1") o rutas pensadas para la carpeta raíz que fallaban dentro de subcarpetas (../), por lo que hubo que revisar y corregir cada archivo a mano.
Ajustes finos de contraste: Las primeras máscaras sugeridas para textos sobre imágenes o videos de fondo resultaban demasiado opacas o insuficientes según la foto, requiriendo pruebas visuales directas en el navegador para calibrar los valores de opacidad y degradé.

Reflexión crítica
La IA resultó muy útil para acelerar la estructura inicial del código, resolver validaciones con expresiones regulares y ordenar la documentación del proyecto. Sin embargo, en un desarrollo grupal donde el sitio evoluciona constantemente, el asistente tiende a perder contexto si no se le pasa el código actualizado de cada página, lo que genera re trabajo y revisiones constantes. Todas las sugerencias debieron ser revisadas, depuradas y probadas en local y en GitHub Pages para garantizar que el resultado final mantuviera coherencia visual, accesibilidad y funcionamiento sin errores.

