# Plan de desarrollo · Hotel Berlín

Propuesta de renovación del sitio de Hotel Berlín, hotel 2 estrellas superior en el centro de Gualeguaychú. Este repositorio tiene una **demo navegable** que se le muestra al dueño para ofrecerle el trabajo; no es el sitio oficial.

- Sitio actual: https://hotelberlin.com.ar/
- Demo: https://berlin.devnex.com.ar
- Diseño: “El centro, a pie”: la portada muestra un plano tipo línea de recorrido desde la puerta del hotel (2 cuadras a la calle principal, 8 a la costanera). Azul noche, amarillo de cartel y letra Familjen Grotesk.

## Qué tiene mal hoy
- **El sitio está comprometido.** El código de la página tiene decenas de enlaces ocultos a casinos en línea (más de 50 apariciones de “casino”). Los visitantes no los ven, pero Google sí: perjudica el posicionamiento y puede terminar marcando el sitio como peligroso.
- El mail de reservas que se muestra primero es una casilla de Yahoo, junto a la del dominio.
- Faltas de ortografía en las habitaciones (“matrionial”, “prefrerencia”, “equpado”, “cabelo”, “menteca”).
- El formulario de contacto no dice qué pasa después de enviarlo y trae textos en inglés de la plantilla.
- El título de la pestaña es “Home - Hotel Berlin”, sin ciudad ni tilde, lo que no ayuda en Google.

(Relevado el 22 y 23/12/2026 leyendo el sitio público, sin entrar a ninguna cuenta.)

## Qué mejora la propuesta
- Plano “a pie” en la portada: lo que más valoran los huéspedes en las reseñas es la ubicación.
- Los cuatro tipos de habitación con su insignia (M, M+S, 2, 3) y un botón que deja elegida esa habitación en la consulta.
- Consulta que arma el mensaje de WhatsApp con fechas, personas, habitación, planta preferida y si necesita cochera: el recepcionista recibe todo junto y no tiene que preguntar.
- Desayuno contado como una carta, y enlace directo a las más de 1.100 reseñas de Google.
- Sitio estático: no hay WordPress ni plugins que actualizar, así que no hay por dónde volver a meter publicidad ajena.
- Datos estructurados de hotel (schema.org) para que Google muestre dirección y servicios.

## Cómo está hecho
- HTML, CSS y JavaScript sin compilación ni dependencias: se abre `index.html` y funciona. Cualquier hosting estático sirve (Cloudflare Pages, GitHub Pages, Netlify).
- `js/sitio.js` (común a todas las propuestas): datos de contacto, formularios que arman el mensaje de WhatsApp, menú del celular, franja de “propuesta” y créditos de fotos.
- `js/config.js` guarda teléfonos y mails. **No se sube a git** (`.gitignore`); en el repo queda `js/config.ejemplo.js` con los campos vacíos.
- Las consultas no pasan por ningún servidor: el formulario abre WhatsApp con el texto armado. No guardamos datos personales.
- Fotos: Wikimedia Commons con licencias libres (ver `CREDITOS.md`). Las que no son del lugar se marcan “Foto ilustrativa” mientras dura la demo.
- Mientras es propuesta: `<meta name="robots" content="noindex">` y el servidor manda `X-Robots-Tag: noindex`, para que Google no la confunda con el sitio oficial.

## Fases

### Fase 0 · Propuesta (hecha)
- Relevamiento del sitio actual, diseño propio, demo publicada en https://berlin.devnex.com.ar.
- Documentos: este plan, el manual de usuario y la propuesta para el dueño (`docs/PROPUESTA.md`).

### Fase 1 · Limpieza urgente del sitio actual (aunque no nos contraten)
- Avisar al dueño del hackeo. Ofrecer: copia de seguridad, quitar el código inyectado, actualizar WordPress y plugins, cambiar todas las contraseñas (panel, hosting, FTP, base de datos).
- Revisar Google Search Console por avisos de seguridad y pedir una nueva revisión cuando esté limpio.
- Estimado: 1 a 2 días.

### Fase 2 · Contenido real
- Sesión de fotos del lugar (o fotos que pase el dueño) para reemplazar todas las “Foto ilustrativa”.
- Video corto vertical (15 a 30 s) para la portada y las redes; se puede grabar con el celular.
- Revisar con el dueño cada texto, precio y horario. Corregir lo que la demo dejó como supuesto.
- Logo en SVG si tienen; si no, una versión simple del nombre.
- Estimado: 1 semana, según cuándo lleguen las fotos.

### Fase 3 · Publicación en su dominio
- DNS en Cloudflare, hosting estático con HTTPS y redirecciones desde las páginas viejas.
- Sacar la marca de demo: `demo.activo = false` en `js/config.js` y quitar el `meta robots noindex` de `index.html`.
- Mail con el dominio (por ejemplo reservas@…) en lugar de casillas gratuitas.
- Alta y verificación en Google Search Console y revisión del perfil de Google Maps.
- Estimado: 1 a 2 días.

### Fase 4 · Después de publicar
- Mantenimiento mensual: cambios de tarifas y textos, revisión de enlaces, copia de seguridad, renovación de dominio.
- Estadísticas sin cookies (por ejemplo Cloudflare Web Analytics) para saber cuántas consultas salen del sitio.
- Más adelante, si el hotel quiere reservas pagas en línea: conectar un motor de reservas o el calendario de Booking (fase opcional).

## Pendientes para confirmar con el dueño
- Que los datos de contacto de `js/config.js` siguen vigentes.
- Qué fotos propias tienen y si autorizan a usar las de redes.
- Precios, horarios y servicios que la demo tomó del sitio viejo o de portales.

## Probar en la computadora
```bash
cp js/config.ejemplo.js js/config.js   # y completar los datos
python3 -m http.server 8000            # o cualquier servidor estático
# abrir http://localhost:8000
```
