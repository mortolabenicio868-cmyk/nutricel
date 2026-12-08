# Nutricel

Sitio web estático de **Nutricel, Medicina Orthomolecular** (Dra. Ana Gabriela Gonzalez, Posadas, Misiones) para pedir turnos por WhatsApp: consulta médica, sueroterapia y consulta domiciliaria. Está hecho solo con HTML, CSS y JavaScript, sin frameworks, y queda listo para GitHub Pages.

## Archivos

| Archivo | Qué es |
|---|---|
| `index.html` | Inicio: portada, datos de confianza, servicios destacados, cómo funciona, quién te atiende, preguntas frecuentes y llamado a la acción |
| `servicios.html` | Todos los servicios, cada uno con su botón «Sacar turno» |
| `turnos.html` | Formulario paso a paso que arma el pedido y lo abre en WhatsApp |
| `contacto.html` | WhatsApp, Instagram, email, dirección, horarios, mapa opcional y preguntas frecuentes |
| `privacidad.html` | Política de privacidad (texto de ejemplo para revisar con un abogado) |
| `style.css` | Estilos compartidos |
| `script.js` | **Configuración** (arriba de todo) y funcionamiento del sitio |
| `favicon.svg`, `og-image.png` | Ícono del sitio e imagen que se ve al compartir el enlace |
| `img/logo-icono.svg`, `img/logo-nutricel.svg` | Ícono del suero y logotipo (PROVISORIOS hasta tener los archivos oficiales) |
| `img/` | Carpeta para las fotos |

## Cómo editar los datos

Todos los datos del consultorio están en la parte de arriba de `script.js`. Ese es el único lugar donde se escriben. Lo marcado con `EJEMPLO` hay que reemplazarlo. La sección Formación está oculta hasta que cargues los datos reales y pongas `SHOW_FORMACION = true`.

Lo único que no sale de `script.js` son los textos del `<head>` de cada página (título, descripción y Open Graph), porque los buscadores y las redes sociales los leen sin ejecutar JavaScript. Si cambiás el nombre o la dirección web, actualizalos ahí.

## Publicar en GitHub Pages

```bash
git add .
git commit -m "Sitio Nutricel"
git push origin main
```

Después, en GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**.

En uno o dos minutos el sitio queda publicado en https://mortolabenicio868-cmyk.github.io/nutricel/
