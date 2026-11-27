<div align="center">

# 🌿 Participación Social

**Prototipo web de una app para encontrar y organizar voluntariados cerca de ti**

![HTML5](https://img.shields.io/badge/HTML5-0d5c6e?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1a7a8a?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-3aaa6e?style=for-the-badge&logo=javascript&logoColor=white)
![Maven](https://img.shields.io/badge/Maven-WAR-0a4a5c?style=for-the-badge&logo=apachemaven&logoColor=white)
![NetBeans](https://img.shields.io/badge/NetBeans-12%2B-5cc98a?style=for-the-badge&logo=apachenetbeanside&logoColor=white)

</div>

---

## ✨ ¿Qué es?

Un prototipo **estático** (sin build ni base de datos) con aspecto de aplicación móvil. Permite explorar voluntariados en un mapa, chatear, crear nuevas actividades y ganar puntos canjeables por recompensas.

Los datos de ejemplo viven en `js/data/` y el estado (puntos, recompensas canjeadas, voluntariados creados) se guarda en el `localStorage` del navegador.

## 📱 Pantallas

| Página | Qué hace |
|---|---|
| 🗺️ `index.html` | Mapa con pines de voluntariados (se puede arrastrar) |
| 🔎 `explorar.html` | Búsqueda y filtros por categoría |
| 💬 `chats.html` | Conversaciones con organizaciones |
| ➕ `crear.html` | Nuevo voluntariado: se coloca arrastrando un pin al mapa |
| 👤 `perfil.html` | Perfil y actividad |
| 🎁 `recompensas.html` | Catálogo de recompensas y canje con puntos |

## 🚀 Cómo ejecutarlo

### Opción rápida (sin servidor)
Abre `src/main/webapp/index.html` con doble clic.

### Con NetBeans
1. `File ▸ Open Project…` y elige la carpeta del proyecto (la que contiene `pom.xml`).
2. Clic derecho en el proyecto ▸ `Properties ▸ Run` y selecciona un servidor (Tomcat 9/10 o GlassFish/Payara).
3. Pulsa **Run** (`F6`) y abre `http://localhost:8080/app-paginas/`.

**Requisitos:** NetBeans 12+, JDK 11+ y un servidor de aplicaciones.

## 🗂️ Estructura

```
app-paginas/
├── pom.xml
└── src/main/webapp/
    ├── index.html · explorar.html · chats.html
    ├── crear.html · perfil.html · recompensas.html
    ├── css/        base · nav · settings + uno por zona (map, search, chat, create, profile)
    ├── js/         main (común) · state · ui · settings + uno por página
    │   └── data/   pins.js · chats.js  (datos de ejemplo)
    ├── assets/img/ avatar.jpg
    └── WEB-INF/    web.xml
```

- Los scripts son clásicos (no módulos ES); cada página carga solo los que necesita.
- `js/main.js` gestiona los clics por delegación con `data-action` / `data-args`.
- `js/state.js` guarda puntos y recompensas, y se mantiene entre páginas.

## 🎨 Novedades de diseño

- **Se adapta a la altura de la ventana**: ya no hace falta bajar el zoom al 80 %. En un móvil real ocupa toda la pantalla.
- Fondo con degradado suave y marco más fino alrededor del móvil.
- Animación de entrada al cambiar de pantalla.
- Títulos con degradado, barra inferior con indicador de pestaña activa y efectos *hover*.
- Respeta `prefers-reduced-motion` para quien prefiere menos animaciones.

## 🛣️ Ideas para el futuro

- [ ] Sustituir `js/data/` por una API real
- [ ] Cuentas de usuario y autenticación
- [ ] Mapa interactivo real (por ejemplo, Leaflet)
- [ ] Notificaciones

---

<div align="center">

Hecho con 💚 por [**@alpiedra**](https://github.com/alpiedra)

</div>
