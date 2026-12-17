# Examen Virtual de Optación a Beca — Facultad de Ingeniería (UNIVALLE Bolivia)

Aplicación web estática (HTML, CSS y JavaScript puro, sin dependencias externas) diseñada para evaluar postulantes a una **Beca Académica en cualquier carrera de Ingeniería de la Universidad Privada del Valle (UNIVALLE)**, con nivel y formato basados en los exámenes de ingreso de la FCyT – UMSS (SAGAA).

## Características incluidas

1. **Bienvenida e ingreso con cuenta Gmail (`@gmail.com`)** y selección opcional de carrera de Ingeniería.
2. **Saludo personalizado:** `¡Bienvenido: Santiago Machado Lague!` (configurable también por enlace mediante `?postulante=Nombre+Apellido`).
3. **Protocolo de seguridad interactivo:**
   - **Habilita tu cámara** (acceso real a cámara web + vista previa en vivo).
   - **Habilita tu micrófono** (acceso real al micrófono + medidor de audio en tiempo real).
   - **Control de pestaña y pantallas adicionales:** aviso obligatorio *«No salgas de esta pestaña, ni coloques pantallas adicionales o serás descalificado»*, detección de cambio de pestaña/foco y pantallas extendidas, con descalificación automática al llegar a 3 infracciones.
4. **Cuestionario de opción múltiple (25 preguntas · 2 horas · 100 puntos):**
   - Álgebra (5)
   - Química (4)
   - Trigonometría (4)
   - Física (5)
   - Series (3)
   - Razonamiento Lógico (4)
5. **Resultados y PDF descargable:** calificación inmediata sobre 100 puntos, desglose por materia y descarga de **PDF multi-página** con el desarrollo paso a paso de las 25 respuestas.

## Cómo enviarlo mediante enlace al postulante

Al ser una aplicación 100% estática, puedes publicarla gratis con HTTPS (necesario para cámara y micrófono en cualquier celular o PC) en cualquiera de estas opciones:

- **Netlify Drop (más rápido, 30 segundos):** Arrastra la carpeta `examen-beca-univalle` a https://app.netlify.com/drop y copia el enlace `https://...netlify.app` para enviarlo por WhatsApp o correo.
- **Firebase Hosting:** Ejecuta `firebase init hosting` apuntando a esta carpeta y luego `firebase deploy`.
- **GitHub Pages / Vercel:** Sube la carpeta a un repositorio y activa Pages o importa en Vercel.

### Enlace personalizado por postulante

Por defecto el examen saluda a **Santiago Machado Lague**. Si deseas reutilizar el mismo enlace para otro postulante, agrega `?postulante=Nombre+Apellido` al final de la URL:

```text
https://tu-enlace.netlify.app/?postulante=Santiago+Machado+Lague
```
