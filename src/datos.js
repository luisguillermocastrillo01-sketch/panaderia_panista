// EDITA ESTE ARCHIVO: datos de la panadería, textos, precios y fotografías.
// Las imágenes se guardan en public/img. Escribe aquí la ruta /img/nombre.jpg.
// Los precios están expresados en pesos colombianos (sin puntos ni comas).
export const negocio = {
  nombre: 'El Panista',
  apellido: 'PANADERÍA ARTESANAL',
  logo: '/img/logo.png', // Ejemplo: '/img/logo.png'. Si está vacío se usa un icono.
  whatsapp: '573207002893', // Ejemplo: '573001234567' (código de país + número, sin + ni espacios)
  moneda: 'COP',
  ciudad: 'Medellín, Colombia',
  direccion: 'Medellín, Barrio Villa Cafe',
  horario: 'Consulta por WhatsApp',
  instagram: '', // URL completa, si aplica
  heroImagen: '/img/hero.jpeg',
  heroTitulo: 'El pan de cada día, hecho con amor.',
  heroDescripcion: 'Panes suaves, dulces irresistibles y sabores de hogar. Elige tus favoritos y haz tu pedido en pocos pasos.',
  historia: 'Creemos en el sabor de las cosas hechas con cuidado. En nuestra panadería reunimos recetas tradicionales y antojos de todos los días, para disfrutar en familia, con amigos o junto a un buen café.',
  domicilio: null, // Número en COP si el costo es fijo; null = por confirmar
  modoDemo: true, // Cambia a false al actualizar los datos reales.
}
export const categorias = ['Todos','Panes','Dulces','Salados']
export const productos = [
  {id:'pan-jamon', nombre:'Pan de jamón', categoria:'Panes', descripcion:'Pan suave relleno de jamón, aceitunas y pasas.', precio:55000, unidad:'unidad', imagen:'/img/pan_de_jamon.jpeg'},
  {id:'pan-sobado', nombre:'Pan salado', categoria:'Panes', descripcion:'Suave y tradicional, ideal para sándwiches o choripán.', precio:11000, unidad:'paquete de 10 unidades', imagen:'/img/pan_salado.jpeg'},
  {id:'pan-guayaba', nombre:'Pan de guayaba', categoria:'Panes', descripcion:'Masa dulce con un delicioso relleno de guayaba.', precio:11000, unidad:'unidad', imagen:'/img/pan_guyaba.jpeg'},
  {id:'croissant', nombre:'Croissant de Queso', categoria:'Salados', descripcion:'Capas ligeras y doradas de hojaldre crujiente.', precio:4500, unidad:'unidad', imagen:'/img/croisant.jpeg'},
  {id:'croissant2', nombre:'Croissant de Jamón', categoria:'Salados', descripcion:'Capas ligeras y doradas de hojaldre crujiente.', precio:5000, unidad:'unidad', imagen:'/img/croisant.jpeg'},
  {id:'pan-queso', nombre:'Pan de queso', categoria:'Panes', descripcion:'Tierno y aromático, con delicioso sabor a queso.', precio:1700, unidad:'unidad', imagen:'/img/pan_de_queso.jpeg'},
  {id:'torta-vainilla', nombre:'Torta de vainilla', categoria:'Dulces', descripcion:'Esponjosa, suave y con el clásico aroma de vainilla.', precio:4000, unidad:'unidad', imagen:'/img/torta_vainilla.jpeg'},
  {id:'milhoja', nombre:'Milhoja', categoria:'Dulces', descripcion:'Hojaldre con crema pastelera, arequipe y chocolate blanco.', precio:6500, unidad:'unidad', imagen:'/img/milhoja.jpeg'},
  {id:'corazones', nombre:'Corazones / Palmerita', categoria:'Dulces', descripcion:'Palmeritas de hojaldre, dulces y crujientes.', precio:1000, unidad:'unidad', imagen:'/img/palmerita.jpeg'},
  {id:'churros', nombre:'Churros', categoria:'Dulces', descripcion:'Churros dorados con un delicioso toque de arequipe.', precio:2000, unidad:'unidad', imagen:'/img/churros.jpeg'},
  {id:'pan-agridulce', nombre:'Pan agridulce', categoria:'Panes', descripcion:'Miga delicada y un equilibrio entre dulce y salado.', precio:25000, unidad:'10 unidades', imagen:'/img/pan_agridulce.jpeg'},
  {id:'pan-con-queso', nombre:'Pan con queso', categoria:'Panes', descripcion:'Una miga suave acompañada de un rico relleno de queso.', precio:6000, unidad:'unidad', imagen:'/img/pan_con_queso.jpeg'},
  {id:'bomba', nombre:'Bomba Trisabor (par)', categoria:'Dulces', descripcion:'Delicioso postre para compartir.', precio:7000, unidad:'unidad', imagen:'/img/bombas.jpeg'},
  {id:'bomba2', nombre:'Bomba Mocaccino (par)', categoria:'Dulces', descripcion:'Delicioso postre para compartir.', precio:8000, unidad:'unidad', imagen:'/img/bombas.jpeg'},
   {id:'pan_arequipe', nombre:'Pan de Arequipe', categoria:'Panes', descripcion:'Delicioso pan relleno de arequipe.', precio:11000, unidad:'unidad', imagen:'/img/pan_arequipe.jpeg'},
   {id:'pan-pinita', nombre:'Pan piñita', categoria:'Panes', descripcion:'Pan dulce tradicional de textura suave y ligera con un toque de anis.', precio:11000, unidad:'10 unidades', imagen:'/img/pan_pinita.jpeg'},
  {id:'pan-integral', nombre:'Pan integral de molde', categoria:'Panes', descripcion:'Pan de molde integral saludable para tostadas y sándwiches.', precio:9000, unidad:'unidad', imagen:'/img/pan_integral.jpeg'},
  {id:'pan-baka', nombre:'Pan babka', categoria:'Panes', descripcion:'Pan de chocolate de molde 29 x 11 cm, estilo babka.', precio:18000, unidad:'unidad', imagen:'/img/babka.jpeg'},
 
  {id:'tequenos', nombre:'Tequeños / Palitos', categoria:'Salados', descripcion:'Crujientes rellenos de queso o queso y bocadillo.', precio:1700, unidad:'unidad', imagen:'/img/tequenos.jpeg'},
]
