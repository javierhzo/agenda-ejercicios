# Agenda de ejercicios

Portal personal con mapa muscular y catálogo de ejercicios filtrable por **músculo**, **equipo** y **objetivo**.
Primera etapa: postura (cuello adelantado, espalda alta) y definición de mentón/papada.

## Estructura

```
index.html        Página
css/styles.css    Estilos
js/data.js        Catálogo de ejercicios y filtros  ← aquí se agregan ejercicios
js/body.js        Mapa corporal SVG
js/app.js         Lógica de filtros
gifs/             GIFs de cada ejercicio (<id>.gif)
```

## Agregar un GIF

1. Guarda el archivo en `gifs/` con el `id` del ejercicio, p. ej. `gifs/chin-tuck.gif`.
2. En `js/data.js` cambia `gif: null` por `gif: "gifs/chin-tuck.gif"`.

## Publicación

GitHub Pages desde la rama `main`. Para Google Sites: **Insertar → Insertar → Por URL** y pega la URL de Pages.
