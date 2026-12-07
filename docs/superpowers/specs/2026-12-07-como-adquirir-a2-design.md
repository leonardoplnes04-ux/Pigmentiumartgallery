# Cómo adquirir obra: diseño A2 (aprobado 2026-12-07)

## Intención
Que la página de compra atraiga y convierta: el visitante deja sus datos (meta principal), o escribe por WhatsApp, o pide una visita. Debe sentirse exclusiva y moderna sin romper la identidad del sitio.

## Aprobado por el dueño
- Propuesta A («Invitación privada») con la paleta y tipografías del sitio (prototipo `prototipos/como-adquirir/a2-invitacion.html`).
- Texto formal ya aprobado (`data/topicPages.ts`, `acquire`); no se cambia.
- Enlaces nuevos hacia la página: menú principal, ficha de obra, catálogo, contacto.

## Enfoques considerados
1. **Página propia para `acquire` (elegido):** componente `AcquirePage` con su composición; `/arte-cubano-generacion-80` sigue en `TopicPage`.
2. Ampliar `TopicPage` con variantes: mezcla dos composiciones en un componente y arriesga la otra página.
3. Rehacer el molde para ambas: el dueño solo aprobó esta página.

## Diseño
- Primera vista: tarjeta doble (obra 001.jpg con cédula | H1 + entrada + «Solicitar costo y disponibilidad» + «Agendar una visita» + «Respuesta en 48 horas hábiles»), franja «Obra en colecciones de…».
- «Tarjeta de respuesta»: banda en tinta (`bg-ink`) con accesos a WhatsApp y correo + formulario (nombre, correo, teléfono, obra opcional, motivo, mensaje opcional) que guarda en Convex `leads.submit` como el contacto, con honeypot, errores, enviando, éxito y respaldo por correo.
  - Motivos: costo y disponibilidad → `purchase`; visita → `purchase` con mensaje «Solicitud de visita…»; exposición → `exhibition`; encargo → `commission`. Si el mensaje queda vacío se envía una frase según el motivo (Convex exige ≥10 caracteres). Sin cambios en el backend.
  - GA: `generate_lead` con `method: "acquire_form"` y el motivo.
- Cuerpo: índice lateral fijo en computadora; secciones Proceso (pasos en línea), Conocer en persona, Quiénes pueden adquirir (colecciones en dos columnas), Sobre el artista (línea 1965–1989), Obras, Información de cada ficha / Galerías, Preguntas frecuentes (acordeón; JSON-LD FAQPage 1:1 se conserva).
- Cierre en tinta con dos acciones; barra fija en celular (solicitar costo / agendar visita) que reemplaza a la barra de contacto general en esta página.
- Modo oscuro por los tokens del sitio. Bilingüe: todo texto nuevo en ES/EN.

## Fuera de alcance
Cambios en Convex, textos de certificado/envíos/pagos, otras páginas temáticas.
