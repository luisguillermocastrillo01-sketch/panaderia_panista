# Miga Artesanal — landing page
Proyecto React + Vite + Lucide React, adaptable a celulares, tabletas y PC. No requiere API, backend ni base de datos.

## Ejecutar localmente en VS Code
1. Abre la carpeta del proyecto.
2. En la terminal, ejecuta `npm install`.
3. Ejecuta `npm run dev` y abre la URL que muestra Vite.
4. Para publicar por tu cuenta, ejecuta `npm run build` y sube el contenido de `dist/` a un hosting estático.

## Cambiar datos
En `src/datos.js` se centralizan el nombre de la panadería, logo, WhatsApp, dirección, horarios, contenido introductorio, historia, modalidad de domicilio y los 17 productos de ejemplo.
- Reemplaza cada precio por el número real en pesos colombianos.
- Guarda las imágenes reales en `public/img/` y cambia su ruta en `src/datos.js`.
- Coloca el teléfono de WhatsApp internacional, solo dígitos (ejemplo: 573001234567, no usar el número de ejemplo).
- Ajusta `domicilio`: null significa por confirmar; número significa costo fijo.
- Cambia `modoDemo` a false una vez reemplazados los datos.
- Ajusta colores y fuentes al comienzo de `src/styles.css`.
- Los textos funcionales adicionales (botones y preguntas del asistente) están en `src/main.jsx`.
- Ajusta el título y descripción SEO de `index.html`.

## Cómo funciona
Los productos aparecen en una sola página. Se pueden filtrar por categoría o buscar. El carrito queda guardado en el navegador y se puede editar. Un asistente de opciones guía al cliente, sin IA. El checkout pide nombre, teléfono, forma de entrega, dirección y barrio si es domicilio, horario preferido y observaciones. El mensaje incluye productos, cantidades, subtotal, domicilio (si es fijo) y datos. La URL abre WhatsApp con el mensaje precargado; el cliente debe enviarlo y la panadería confirmarlo. Mientras el WhatsApp no se configure, se puede copiar el mensaje de prueba.
Las fotos y precios son ilustrativos: no corresponden necesariamente a productos reales del negocio. No hay pago electrónico ni registro centralizado de pedidos.

## Fotografías de demostración
Las imágenes son referencias visuales de Unsplash y sitios públicos (La Margarita, Antojos Criollos, Pastelos, Pita Pan Kosher, TQM, Rawpixel, Nestlé Recetas, SnapCalorie, Cookpad, Aire Digital, DiDi, Una Pizca de Amor, Panes Venezolanos e Indonesia Sourcing). Sustitúyelas por fotos propias o con licencia antes de un lanzamiento público.
