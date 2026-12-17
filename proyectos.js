/*
  ================================================================
  TUS PROYECTOS
  ================================================================
  Para añadir o cambiar un trabajo solo tienes que editar esta lista.

  Imágenes: créalas en  img/proyectos/<id>/
    - portada.jpg  → la que se ve en la cuadrícula (mejor 1600×1200 px)
    - 01.jpg, 02.jpg, 03.jpg… → las del caso de estudio, en orden
  Puedes usar .jpg, .png o .webp: indícalo en "ext".
  Mientras no haya imagen, se muestra un recuadro de color con el título.

  Categorías disponibles (se usan para los filtros):
    Campañas · Identidad · Cartelería · Digital · Packaging · Editorial · Ilustración · Motion
  ================================================================
*/
const PROYECTOS = [
  {
    id: "casandra",
    titulo: "Casandra",
    resumen: "Campaña completa de un espectáculo de circo y teatro: del key visual a todas las adaptaciones",
    categorias: ["Campañas", "Cartelería", "Digital", "Motion"],
    cliente: "Espectáculo de circo y teatro de calle",
    anio: "2026",
    rol: "Dirección de arte, key visual, adaptaciones y animación",
    reto: "Lanzar un espectáculo sobre una pitonisa que lee el destino en las estrellas con una imagen reconocible en la calle, en redes y en el correo, a partir de las fotos de la compañía.",
    solucion: "Creé una línea gráfica que nace de la propia escenografía: el arco lobulado del decorado enmarca la foto, el cielo estrellado y la luna acompañan al título en dorado. A partir del key visual adapté cartel 50×70, flyer A5 con sangrado para imprenta, story, carrusel de Instagram, banner web, banners de Paid Media, newsletter y un GIF animado.",
    herramientas: ["Key visual", "Maquetación", "Corrección de color", "Animación"],
    ext: "jpg",
    imagenes: ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.gif"],
    color: "#1B3F63"
  },
  {
    id: "noche-nobles",
    titulo: "Noche de Nobles",
    resumen: "Cartel, invitación y redes para un espectáculo de época en Teruel",
    categorias: ["Campañas", "Cartelería", "Editorial", "Digital"],
    cliente: "Espectáculo en la Cámara de Comercio de Teruel",
    anio: "2026",
    rol: "Dirección de arte, cartel, invitación y piezas para redes",
    reto: "Anunciar una velada teatral en la que una noble del siglo XIV guía al público con su farol, con una imagen elegante a la altura del lugar y fiel a la época.",
    solucion: "Recorté a la actriz y la reiluminé en una escena nocturna en la que la única luz sale de su farol, con motas de polvo flotando y una gradación cinematográfica. Para el diseño tomé como referencia el gótico-mudéjar de Teruel: arco apuntado como marco de la foto, una celosía de estrellas de ocho puntas como fondo, tipografía de inspiración histórica en dorado y una paleta de vino, negro y ámbar que nace de la luz del farol. A partir del cartel adapté la invitación A6 y las piezas para Instagram.",
    herramientas: ["Fotomontaje", "Reiluminación", "Tipografía", "Preimpresión"],
    ext: "jpg",
    imagenes: 3,
    color: "#3A0E14"
  },
  {
    id: "elfa-tranvias",
    titulo: "La Elfa de los Tranvías",
    resumen: "Campaña de Navidad: una elfa que recorre los tranvías de Zaragoza",
    categorias: ["Campañas", "Cartelería", "Digital"],
    cliente: "Campaña de Navidad en el tranvía de Zaragoza",
    anio: "2026",
    rol: "Dirección de arte, marquesina, tótem de parada, redes y banner web",
    reto: "Dar a conocer una acción de Navidad en la que una elfa viaja en los tranvías de la ciudad repartiendo magia, con piezas que funcionen en la calle y en redes y que inviten a buscarla.",
    solucion: "La foto se convierte en la ventana del tranvía: un marco dorado con las esquinas redondeadas del que se escapa la estela mágica de la elfa y recorre toda la pieza. Como la foto tenía poca resolución, le di un tratamiento de cartel pintado (color, brillo de la estela, posterizado suave y textura de papel) y construí la campaña con verde abeto, rojo terciopelo y oro, un titular caligráfico y luces desenfocadas de fondo. A partir de la marquesina adapté un tótem vertical para las paradas del tranvía, story, post y banner web.",
    herramientas: ["Retoque fotográfico", "Dirección de arte", "Tipografía", "Adaptaciones"],
    ext: "jpg",
    imagenes: ["04.jpg", "07.jpg", "06.jpg", "05.jpg", "01.jpg", "02.jpg", "03.jpg"],
    color: "#0E3A2C"
  },
  {
    id: "moncayo-outdoor",
    titulo: "Moncayo Outdoor",
    resumen: "Identidad, campaña y e-commerce para una marca de montaña",
    categorias: ["Identidad", "Campañas", "Digital"],
    cliente: "Proyecto personal (marca ficticia)",
    anio: "2026",
    rol: "Dirección de arte, identidad, diseño UI y desarrollo",
    reto: "Crear desde cero una marca de material de montaña creíble y una tienda online que transmita aventura sin perder claridad a la hora de comprar.",
    solucion: "Diseñé el logotipo, la paleta y la tipografía, una línea gráfica inspirada en el Moncayo y la tienda online completa, apoyándome en IA generativa para explorar conceptos y generar imágenes de campaña.",
    herramientas: ["Illustrator", "Photoshop", "Midjourney", "Firefly"],
    enlace: "https://moncayo-outdoor.vercel.app",
    ext: "webp",
    imagenes: 6,
    color: "#2F4A3A"
  },
  {
    id: "circo-maravilla",
    titulo: "Circo Maravilla",
    resumen: "Campañas de temporada: carteles, banners y folletos",
    categorias: ["Campañas", "Cartelería", "Digital"],
    cliente: "Circo Maravilla",
    anio: "2020 – 2026",
    rol: "Diseñador gráfico",
    reto: "Cada temporada y cada ciudad necesita su campaña: piezas que llamen la atención en la calle y en redes y que vendan entradas.",
    solucion: "Creé la imagen de cada espectáculo y la adapté a carteles, folletos y banners para web y redes, con retoque de las fotografías de promoción y artes finales para imprenta.",
    herramientas: ["Photoshop", "Illustrator", "InDesign"],
    ext: "jpg",
    imagenes: 4,
    color: "#A63D2A"
  },
  {
    id: "kitaido",
    titulo: "Kitaido España",
    resumen: "Cartelería y folletos para eventos",
    categorias: ["Cartelería"],
    cliente: "Kitaido España",
    anio: "2020 – 2026",
    rol: "Diseñador gráfico",
    reto: "Comunicar cursos, seminarios y eventos de forma clara y con una línea gráfica reconocible.",
    solucion: "Diseñé carteles y folletos manteniendo una línea gráfica coherente en cada evento y preparé los originales para imprenta.",
    herramientas: ["Illustrator", "Photoshop", "InDesign"],
    ext: "jpg",
    imagenes: 3,
    color: "#1F2937"
  },
  {
    id: "logotipos",
    titulo: "Logotipos e identidades",
    resumen: "Selección de marcas para clientes freelance",
    categorias: ["Identidad"],
    cliente: "Varios clientes",
    anio: "2017 – 2020",
    rol: "Diseñador gráfico freelance",
    reto: "Dar a pequeños negocios una marca propia, sencilla de usar y que funcione en cualquier tamaño.",
    solucion: "Para cada cliente: briefing, bocetos, propuesta de conceptos, revisiones y entrega del logotipo con sus versiones y colores.",
    herramientas: ["Illustrator"],
    ext: "jpg",
    imagenes: 4,
    color: "#C08A2E"
  },
  {
    id: "packaging",
    titulo: "Packaging",
    resumen: "Diseño de envases y etiquetas",
    categorias: ["Packaging"],
    cliente: "Varios clientes",
    anio: "2017 – 2020",
    rol: "Diseñador gráfico freelance",
    reto: "Que el producto destaque en el lineal y cuente lo que es de un vistazo.",
    solucion: "Diseño del envase y la etiqueta, con troquel y artes finales preparados para producción.",
    herramientas: ["Illustrator", "Photoshop"],
    ext: "jpg",
    imagenes: 3,
    color: "#3B6E8F"
  },
  {
    id: "editorial",
    titulo: "Portadas de libros",
    resumen: "Diseño editorial e ilustración de cubiertas",
    categorias: ["Editorial", "Ilustración"],
    cliente: "Autores y editoriales",
    anio: "2017 – 2020",
    rol: "Diseñador e ilustrador",
    reto: "Resumir el tono de un libro en una sola imagen que funcione también en miniatura.",
    solucion: "Ilustración y composición tipográfica de la cubierta, lomo y contracubierta, listos para imprenta.",
    herramientas: ["Photoshop", "Illustrator", "InDesign"],
    ext: "jpg",
    imagenes: 3,
    color: "#6B4E8A"
  },
  {
    id: "restauracion-eventos",
    titulo: "Cartas e invitaciones",
    resumen: "Cartas de restaurante e invitaciones de boda",
    categorias: ["Editorial", "Cartelería"],
    cliente: "Restaurantes y particulares",
    anio: "2017 – 2020",
    rol: "Diseñador gráfico freelance",
    reto: "Piezas impresas que se tocan y se guardan: tienen que ser bonitas y fáciles de leer.",
    solucion: "Maquetación, tipografía y elección de papel y acabados junto al cliente y la imprenta.",
    herramientas: ["InDesign", "Illustrator"],
    ext: "jpg",
    imagenes: 3,
    color: "#8A5A44"
  },
  {
    id: "ilustracion",
    titulo: "Ilustración",
    resumen: "Ilustración digital y vectorial",
    categorias: ["Ilustración"],
    cliente: "Personal",
    anio: "2016 – 2026",
    rol: "Ilustrador",
    reto: "Mi formación de base es la ilustración: aquí reúno una selección de piezas propias.",
    solucion: "Ilustración digital y vectorial con distintas técnicas y estilos.",
    herramientas: ["Photoshop", "Illustrator"],
    ext: "jpg",
    imagenes: 4,
    color: "#2E6B5E"
  }
];
