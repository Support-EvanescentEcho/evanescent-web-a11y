# Registro de cambios y pendientes

Fichero vivo: se actualiza **cada vez que se completa o cambia algo**, en el mismo commit que el cambio.

**Cómo se usa**
- **Pendientes:** al abrir una tarea, una fila nueva. Al cerrarla, se borra de la tabla y se anota en el registro con su fecha.
- **Registro:** lo más reciente arriba, una entrada por día, en lenguaje llano. Se citan los commits cuando ayudan a encontrar el cambio.
- **Regla de oro:** un push a `main` cambia todas las webs a la vez. Antes de publicar, `cd tests && npm test` con las webs de la suite como carpetas hermanas (ver README).

Documentos relacionados: [README](../README.md) · declaración de accesibilidad de las webs: `support-evanescentecho.github.io/accessibility.html` · auditoría: `project-ideas-docs/docs/ACCESSIBILITY_AUDIT.md`

---

## Pendientes

| Área | Tarea | Desde | Notas |
|---|---|---|---|
| Pruebas | Probar a mano con lector de pantalla (NVDA, VoiceOver, TalkBack) el portal y una web de proyecto | 2026-12-02 | La prueba automática no oye lo que se lee ni el orden real; hasta entonces la declaración dice "parcialmente conforme" |
| Pruebas | Correr `npm test` en la CI | 2026-12-02 | Necesita las 6 webs como carpetas hermanas; varias son repos privados, así que la CI tendría que clonarlas con un token. Por ahora se corre en local |

---

## Registro

### 2026-12-02
- **Prueba automática** (`tests/run.mjs`, `npm test`): sirve las webs hermanas como GitHub Pages ("/" el portal, "/<repo>/" cada web) y, con el Chrome o Edge instalado, pasa en cada página axe-core (WCAG 2.0, 2.1 y 2.2, A y AA) en claro, oscuro y alto contraste claro y oscuro; mira que haya `lang`, enlace de salto y un solo botón de accesibilidad en su sitio; reflujo sin desplazamiento lateral a 320 y 375 px con texto al 200 % y más espaciado; y el comportamiento de la capa (el enlace de salto es lo primero con Tab, el panel tiene nombre, guarda y aplica, Esc lo cierra y devuelve el foco, la preferencia llega a otra web, Restablecer lo borra). Sin transiciones dentro de la prueba, para no dar falsos errores de contraste.
- **Lo que encontró, corregido:** en alto contraste los enlaces dentro de un texto (el "por qué no está firmado" de las descargas de Hours Lived y Echoes) solo se distinguían por el color, que allí es casi el del texto (1.4.1): ahora la capa los subraya en alto contraste. A 320 px con texto al 200 % los botones de Hours Lived y Echoes (Ko-fi, proponer frase, descargas) desbordaban por su `min-width` fijo: ahora `min(240px, 100%)` en cada web.
- **Declaración de accesibilidad** (hallazgo L3 de la auditoría): `accessibility.html` en el portal, en los 10 idiomas, enlazada desde el pie de todas las webs. Autoevaluación, "parcialmente conforme" con WCAG 2.2 AA: qué ofrecen las webs, cómo se comprobó, límites conocidos y contacto.
- **71 comprobaciones en 10 páginas, sin fallos.**
