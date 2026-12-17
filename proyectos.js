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
    "id": "circo-maravilla",
    "titulo": "Circo Maravilla",
    "resumen": "Imagen de sus espectáculos y campañas: Casandra, Noche de Nobles, La Elfa de los Tranvías, Equilibrio y el Mercado Medieval de Olite",
    "categorias": [
      "Campañas",
      "Cartelería",
      "Digital",
      "Editorial",
      "Motion"
    ],
    "cliente": "Circo Maravilla",
    "anio": "2020 – 2026",
    "rol": "Diseñador gráfico: dirección de arte, carteles, mupis, invitaciones, redes, banners, newsletter, retoque y animación",
    "reto": "Circo Maravilla necesita una imagen propia para cada espectáculo y campaña, que funcione en la calle, en redes y en la web, y que se reconozca al primer vistazo.",
    "solucion": "Para cada encargo creo una línea gráfica a partir de las fotos de la compañía y la adapto a todos los soportes. Aquí reúno cinco de esos trabajos.",
    "herramientas": [
      "Dirección de arte",
      "Retoque fotográfico",
      "Tipografía",
      "Preimpresión",
      "Animación",
      "IA generativa"
    ],
    "ext": "jpg",
    "imagenes": [],
    "color": "#A63D2A",
    "secciones": [
      {
        "titulo": "Casandra",
        "subtitulo": "espectáculo «Casandra»",
        "reto": "Lanzar un espectáculo sobre una pitonisa que lee el destino en las estrellas con una imagen reconocible en la calle, en redes y en el correo, a partir de las fotos de la compañía.",
        "solucion": "Creé una línea gráfica que nace de la propia escenografía: el arco lobulado del decorado enmarca la foto, el cielo estrellado y la luna acompañan al título en dorado. A partir del key visual adapté cartel 50×70, flyer A5 con sangrado para imprenta, story, carrusel de Instagram, banner web, banners de Paid Media, newsletter y un GIF animado.",
        "imagenes": [
          "casandra/01.jpg",
          "casandra/02.jpg",
          "casandra/03.jpg",
          "casandra/04.jpg",
          "casandra/05.gif"
        ]
      },
      {
        "titulo": "Noche de Nobles",
        "subtitulo": "espectáculo en la Cámara de Comercio de Teruel",
        "reto": "Anunciar una velada teatral en la que una noble del siglo XIV guía al público con su farol, con una imagen elegante a la altura del lugar y fiel a la época.",
        "solucion": "Recorté a la actriz y la reiluminé en una escena nocturna en la que la única luz sale de su farol, con motas de polvo flotando y una gradación cinematográfica. Para el diseño tomé como referencia el gótico-mudéjar de Teruel: arco apuntado como marco de la foto, una celosía de estrellas de ocho puntas como fondo, tipografía de inspiración histórica en dorado y una paleta de vino, negro y ámbar que nace de la luz del farol. A partir del cartel adapté la invitación A6 y las piezas para Instagram.",
        "imagenes": [
          "noche-nobles/01.jpg",
          "noche-nobles/02.jpg",
          "noche-nobles/03.jpg"
        ]
      },
      {
        "titulo": "La Elfa de los Tranvías",
        "subtitulo": "campaña de Navidad en el tranvía de Zaragoza",
        "reto": "Dar a conocer una acción de Navidad en la que una elfa viaja en los tranvías de la ciudad repartiendo magia, con piezas que funcionen en la calle y en redes y que inviten a buscarla.",
        "solucion": "La foto se convierte en la ventana del tranvía: un marco dorado con las esquinas redondeadas del que se escapa la estela mágica de la elfa y recorre toda la pieza. Como la foto tenía poca resolución, le di un tratamiento de cartel pintado (color, brillo de la estela, posterizado suave y textura de papel) y construí la campaña con verde abeto, rojo terciopelo y oro, un titular caligráfico y luces desenfocadas de fondo. A partir de la marquesina adapté story, post y banner web.",
        "imagenes": [
          "elfa-tranvias/04.jpg",
          "elfa-tranvias/01.jpg",
          "elfa-tranvias/02.jpg",
          "elfa-tranvias/03.jpg",
          "elfa-tranvias/05.jpg"
        ]
      },
      {
        "titulo": "Equilibrio",
        "subtitulo": "temporada de verano (propuesta)",
        "reto": "Anunciar unas noches de circo bajo la carpa con una imagen que recuerde a los carteles clásicos de circo sin perder la frescura de una foto real.",
        "solucion": "Mantuve la carpa de rayas de la foto, que ya es muy gráfica, y le di un tratamiento de cartel antiguo: un foco de luz con rayos sobre la acróbata, color cálido de película, viñeta y grano. Encima, una cabecera de papel crema con toldo ondulado, tipografía de cartel de feria con sombra azul marino y una franja inferior para la información. A partir del cartel adapté story, carrusel y banner web.",
        "imagenes": [
          "equilibrio/01.jpg",
          "equilibrio/02.jpg",
          "equilibrio/03.jpg"
        ]
      },
      {
        "titulo": "Mercado Medieval de Olite",
        "subtitulo": "Cartel de la actuación de los juglares en el mercado medieval",
        "reto": "Anunciar la participación de los juglares de la compañía en el Mercado Medieval de Olite con un cartel que se lea desde la calle y que transmita fiesta y época.",
        "solucion": "Partí de una foto real de los tres juglares bajo la tracería gótica del palacio de Olite y la convertí, con apoyo de IA generativa, en un cartel de estilo códice iluminado: rotulación gótica con iniciales decoradas, orla vegetal, banderines y escudos de Navarra sobre pergamino. Jerarquía clara: nombre del mercado, actuación, fecha y entrada libre.",
        "imagenes": [
          "olite/01.jpg",
          "olite/02.jpg"
        ]
      }
    ]
  },
  {
    "id": "moncayo-outdoor",
    "titulo": "Moncayo Outdoor",
    "resumen": "Identidad, campaña y e-commerce para una marca de montaña",
    "categorias": [
      "Identidad",
      "Campañas",
      "Digital"
    ],
    "cliente": "Proyecto personal (marca ficticia)",
    "anio": "2026",
    "rol": "Dirección de arte, identidad, diseño UI y desarrollo",
    "reto": "Crear desde cero una marca de material de montaña creíble y una tienda online que transmita aventura sin perder claridad a la hora de comprar.",
    "solucion": "Diseñé el logotipo, la paleta y la tipografía, una línea gráfica inspirada en el Moncayo y la tienda online completa, apoyándome en IA generativa para explorar conceptos y generar imágenes de campaña.",
    "herramientas": [
      "Illustrator",
      "Photoshop",
      "Midjourney",
      "Firefly"
    ],
    "enlace": "https://moncayo-outdoor.vercel.app",
    "ext": "webp",
    "imagenes": 6,
    "color": "#2F4A3A"
  },
  {
    "id": "carteles",
    "titulo": "Carteles",
    "resumen": "Invencible (8M) y Voz Viva (festival de poesía oral)",
    "categorias": [
      "Cartelería",
      "Ilustración",
      "Identidad"
    ],
    "cliente": "Proyecto personal",
    "anio": "2026",
    "rol": "Dirección de arte, ilustración, tipografía y cartel",
    "reto": "Carteles para causas culturales y sociales que tienen que funcionar en la calle: impacto a distancia y un mensaje claro en pocos segundos.",
    "solucion": "Cada cartel tiene su propio lenguaje visual, pensado para su público y su mensaje.",
    "herramientas": [
      "Ilustración vectorial",
      "Retrato tipográfico",
      "Tipografía",
      "Composición"
    ],
    "ext": "jpg",
    "imagenes": [],
    "color": "#F2462E",
    "secciones": [
      {
        "titulo": "Invencible",
        "subtitulo": "Cartel para el Día Internacional de la Mujer (8M)",
        "reto": "Un cartel para el 8M que hablara de fuerza y libertad sin recurrir a los símbolos de siempre, y que funcionara en la calle y en redes.",
        "solucion": "Retrato vectorial de formas planas en rojo, azul y crema, con palabras integradas en el pelo y el rostro (libre, salvaje, aventura, valiente) que se descubren al acercarse. Un titular rotundo, INVENCIBLE, en una franja inclinada que da movimiento, y el 8M en grande como llamada.",
        "imagenes": [
          "carteles/01.jpg"
        ]
      },
      {
        "titulo": "Voz Viva",
        "subtitulo": "Cartel de un festival de poesía oral en Zaragoza (propuesta)",
        "reto": "Crear la imagen de un festival de poesía oral que se viera desde lejos en la calle y que transmitiera que aquí la poesía se dice en voz alta, no se lee en silencio.",
        "solucion": "La poesía se convierte en imagen: el retrato del cartel está construido con texto, línea a línea, sobre fondo negro. Un amarillo ácido y una tipografía condensada muy grande dan la fuerza de un grito, y una onda de sonido funciona como símbolo del festival. La información se ordena en una franja lateral y un pie para que se lea de un vistazo.",
        "imagenes": [
          "carteles/02.jpg",
          "carteles/03.jpg"
        ]
      }
    ]
  },
  {
    "id": "kitaido",
    "titulo": "Kitaido España",
    "resumen": "Cartelería y folletos para eventos",
    "categorias": [
      "Cartelería"
    ],
    "cliente": "Kitaido España",
    "anio": "2020 – 2026",
    "rol": "Diseñador gráfico",
    "reto": "Comunicar cursos, seminarios y eventos de forma clara y con una línea gráfica reconocible.",
    "solucion": "Diseñé carteles y folletos manteniendo una línea gráfica coherente en cada evento y preparé los originales para imprenta.",
    "herramientas": [
      "Illustrator",
      "Photoshop",
      "InDesign"
    ],
    "ext": "jpg",
    "imagenes": 3,
    "color": "#1F2937"
  },
  {
    "id": "logotipos",
    "titulo": "Logotipos e identidades",
    "resumen": "Selección de marcas para clientes freelance",
    "categorias": [
      "Identidad"
    ],
    "cliente": "Varios clientes",
    "anio": "2017 – 2020",
    "rol": "Diseñador gráfico freelance",
    "reto": "Dar a pequeños negocios una marca propia, sencilla de usar y que funcione en cualquier tamaño.",
    "solucion": "Para cada cliente: briefing, bocetos, propuesta de conceptos, revisiones y entrega del logotipo con sus versiones y colores.",
    "herramientas": [
      "Illustrator"
    ],
    "ext": "jpg",
    "imagenes": 4,
    "color": "#C08A2E"
  },
  {
    "id": "packaging",
    "titulo": "Packaging",
    "resumen": "Diseño de envases y etiquetas",
    "categorias": [
      "Packaging"
    ],
    "cliente": "Varios clientes",
    "anio": "2017 – 2020",
    "rol": "Diseñador gráfico freelance",
    "reto": "Que el producto destaque en el lineal y cuente lo que es de un vistazo.",
    "solucion": "Diseño del envase y la etiqueta, con troquel y artes finales preparados para producción.",
    "herramientas": [
      "Illustrator",
      "Photoshop"
    ],
    "ext": "jpg",
    "imagenes": 3,
    "color": "#3B6E8F"
  },
  {
    "id": "editorial",
    "titulo": "Portadas de libros",
    "resumen": "Diseño editorial: La memoria del aire",
    "categorias": [
      "Editorial"
    ],
    "cliente": "Proyecto personal (editorial ficticia)",
    "anio": "2026",
    "rol": "Diseño de cubierta, fotomontaje y tipografía",
    "reto": "Una novela sobre la memoria y el paisaje necesitaba una cubierta poética, que se entendiera en miniatura en una tienda online y destacara en la mesa de novedades.",
    "solucion": "Fotomontaje de doble exposición: el perfil de una mujer contiene la montaña y la niebla, y una bandada de pájaros sale de su silueta hacia una cala. Tipografía serif elegante con el subtítulo en cursiva dorada, y una paleta fría de azules y blancos que transmite calma y nostalgia.",
    "herramientas": [
      "Fotomontaje",
      "Tipografía",
      "Diseño editorial"
    ],
    "ext": "jpg",
    "imagenes": [
      "memoria_mock.jpg",
      "memoria_plana.jpg"
    ],
    "color": "#1F3A52"
  },
  {
    "id": "restauracion-eventos",
    "titulo": "Cartas e invitaciones",
    "resumen": "Cartas de restaurante e invitaciones de boda",
    "categorias": [
      "Editorial",
      "Cartelería"
    ],
    "cliente": "Restaurantes y particulares",
    "anio": "2017 – 2020",
    "rol": "Diseñador gráfico freelance",
    "reto": "Piezas impresas que se tocan y se guardan: tienen que ser bonitas y fáciles de leer.",
    "solucion": "Maquetación, tipografía y elección de papel y acabados junto al cliente y la imprenta.",
    "herramientas": [
      "InDesign",
      "Illustrator"
    ],
    "ext": "jpg",
    "imagenes": 3,
    "color": "#8A5A44"
  },
  {
    "id": "ilustracion",
    "titulo": "Ilustración",
    "resumen": "Fotomontaje: Neón bajo la lluvia",
    "categorias": [
      "Ilustración"
    ],
    "cliente": "Proyecto personal",
    "anio": "2026",
    "rol": "Fotomontaje, retoque e iluminación",
    "reto": "Crear una escena onírica a partir de una fotografía urbana: una calle de Tokio de noche transformada en un mundo cyberpunk donde lo imposible parece real.",
    "solucion": "Fotomontaje en Photoshop: etalonaje en morados y cian, neones reforzados con brillos, lluvia y reflejos en el asfalto mojado, y un pez de colores holográfico que flota entre los letreros como elemento sorprendente. La iluminación del pez se integra con la luz de la calle para que parezca parte de la escena.",
    "herramientas": [
      "Photoshop",
      "Fotomontaje",
      "Etalonaje"
    ],
    "ext": "jpg",
    "imagenes": [
      "01.jpg",
      "02.jpg"
    ],
    "color": "#3A1E7A"
  }
];
