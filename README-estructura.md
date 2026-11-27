# Participación Social

Prototipo web estático (sin build), ahora **dividido en páginas**. Se abre con doble clic en `index.html`.
Los scripts son clásicos (no ES modules); cada página carga solo los que necesita.

## Páginas
| Fichero | Pantalla |
|---|---|
| `index.html` | Mapa (inicio) |
| `explorar.html` | Explorar / búsqueda |
| `chats.html` | Chats |
| `crear.html` | Nuevo voluntariado |
| `perfil.html` | Perfil · Actividad |
| `recompensas.html` | Perfil · Recompensas |

La barra inferior, la cabecera y el menú de ajustes son enlaces normales entre páginas.

## Estructura
- `css/` – `base` y `nav` y `settings` en todas las páginas; el resto, uno por zona (map, search, chat, create, profile)
- `js/main.js` – común a todas: delegación de clics vía `data-action` / `data-args`
- `js/state.js` – puntos y recompensas canjeadas, guardados en `localStorage` (se mantienen entre páginas)
- `js/{settings,ui}.js` – compartidos; `js/{map,chat,create,rewards,filters}.js` – uno por página
- `js/data/` – datos de ejemplo (pins, chats); sustituir por API más adelante
- `assets/img/` – avatar
