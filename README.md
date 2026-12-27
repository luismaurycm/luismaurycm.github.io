# luismaurycm.github.io

Catálogo de mis juegos y apps: https://luismaurycm.github.io/

GitHub Pages arma el sitio con Jekyll en cada cambio de `main`. No hay que compilar nada.

## Agregar una app

1. Copia `_apps/tres-soles.md` como `_apps/mi-app.md`. El nombre del archivo es la dirección: `/apps/mi-app/`.
2. Cambia los datos de arriba del archivo (ver la tabla).
3. Pon las imágenes en `assets/img/mi-app/`.

La portada, las tarjetas, los filtros y la página de la app salen de ese archivo.

| Campo | Qué es |
| --- | --- |
| `nombre` | Nombre en español. Si cambia en inglés, agrega `nombre_en` |
| `tipo` | `juego` o `app` |
| `estado` | `disponible`, `beta` o `pronto`. Si falta, no se muestra |
| `orden` | Posición en el catálogo |
| `color`, `tinta` | Fondo y texto de la app |
| `icono`, `franja` | Ícono cuadrado e imagen de la portada. Sin capturas, la franja va también en la tarjeta. Si faltan, se dibuja una onda con el color |
| `foco` | Opcional. Parte de la franja que se ve al recortarla: `0%` izquierda, `100%` derecha |
| `tienda` | Enlace de la App Store. Sin él no aparece el botón |
| `frase`, `texto`, `puntos` | Textos en `es` y `en` |
| `capturas` | Lista de imágenes en `es` y `en` |
| `privacidad`, `soporte`, `sitio` | Enlaces, todos opcionales |

## Cuidado con

- `app-ads.txt` debe seguir en la raíz: lo leen las redes de anuncios.
- `/milirun/` y `/nexo-tv-site/` son de otros repositorios. Por eso las páginas de aquí van en `/apps/`.

La letra es [Gabarito](https://fonts.google.com/specimen/Gabarito), con licencia SIL OFL 1.1.
