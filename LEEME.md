# Abrir en NetBeans

Proyecto **Maven · Java Web Application (WAR)** con el frontend estático en `src/main/webapp`.
No hay código Java ni base de datos: los datos de ejemplo están en `js/data/` y el estado
(puntos, recompensas, voluntariados creados) se guarda en `localStorage` del navegador.

## Requisitos
- NetBeans 12 o superior (con soporte Maven y Java Web / "Java with Maven")
- JDK 11 o superior
- Un servidor: Apache Tomcat 9/10 o GlassFish/Payara (Tools ▸ Servers ▸ Add Server)

## Pasos
1. `File ▸ Open Project…` y selecciona la carpeta `app-paginas` (la que contiene `pom.xml`).
2. Clic derecho en el proyecto ▸ `Properties ▸ Run` y elige tu servidor.
3. `Run` (F6). Se abre `http://localhost:8080/app-paginas/` con el mapa.

## Sin servidor
Los ficheros de `src/main/webapp` también funcionan abriendo `index.html` con doble clic.
