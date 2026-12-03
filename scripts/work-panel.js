/* ===== SHARED SELECTED-WORK DATA + LOGIC ===== */
/* Used by selected-work.html (standalone page) and index.html (inline overlay). */
(function () {
  const projects = {
    "diy-cheap-camera": {
      description: [
        "Camara digital experimental hecha con una Seeed Studio XIAO ESP32S3 Sense, una pantalla redonda GC9A01, botones fisicos y un receptor en Python. El sistema muestra una vista en vivo pixelada, permite cambiar paletas cromaticas y envia capturas por USB/Serial al computador para guardarlas como imagenes escaladas."
      ],
      source: "https://github.com/matbutom/cheap-diy-camera",
      sourceLabel: "código fuente",
      media: [
        { type: "image", src: "assets/diy-cheap-camera/DSC_8149.webp", alt: "DIY Cheap Camera", w: 1539, h: 2048 },
        { type: "image", src: "assets/diy-cheap-camera/DSC_8152.webp", alt: "DIY Cheap Camera", w: 1447, h: 2048 },
        { type: "image", src: "assets/diy-cheap-camera/foto_esp32_20260529_120309.webp", alt: "DIY Cheap Camera capture", w: 240, h: 240 },
        { type: "image", src: "assets/diy-cheap-camera/foto_esp32_20260529_121009_HD.webp", alt: "DIY Cheap Camera capture", w: 1920, h: 1920 },
        { type: "image", src: "assets/diy-cheap-camera/foto_esp32_20260529_122152_HD.webp", alt: "DIY Cheap Camera capture", w: 1920, h: 1920 },
        { type: "image", src: "assets/diy-cheap-camera/foto_esp32_20260529_124516_HD.webp", alt: "DIY Cheap Camera capture", w: 1920, h: 1920 },
        { type: "image", src: "assets/diy-cheap-camera/foto_esp32_20260529_124531_HD.webp", alt: "DIY Cheap Camera capture", w: 1920, h: 1920 },
        { type: "image", src: "assets/diy-cheap-camera/foto_esp32_20260529_124544_HD.webp", alt: "DIY Cheap Camera capture", w: 1920, h: 1920 },
        { type: "image", src: "assets/diy-cheap-camera/foto_esp32_20260529_124554_HD.webp", alt: "DIY Cheap Camera capture", w: 1920, h: 1920 },
        { type: "image", src: "assets/diy-cheap-camera/foto_esp32_20260529_124608_HD.webp", alt: "DIY Cheap Camera capture", w: 1920, h: 1920 }
      ]
    },
    "pcb-mam": {
      description: [
        "Registro del diseño, fabricación, montaje y prueba de placas de circuito impreso desarrolladas en el contexto del Magíster en Artes Mediales.",
        "Las placas constituyen un circuito del chip integrado 555 en versión astable, con el objetivo de generar un pulso de salida que permita controlar un LED RGB.",
        "El diseño de las placas se realizó en el software KiCad, y la fabricación se llevó a cabo mediante el proceso de fotograbado. El montaje de los componentes se realizó de manera manual, y finalmente se realizaron pruebas para verificar el correcto funcionamiento del circuito.",
        "Cuenta también con una placa para un secuenciador usando un chip integrado 4093 que se alimenta del pulso del 555 además de una placa que lleva el 4017 para generar sonidos.",
        "Las pcbs fueron diseñadas para el curso Aplicaciones Tecnológicas A, dictado por Claudia González y distribuidas y fabricadas por piruetas.xyz"
      ],
      source: "projects/pcb-mam.html",
      sourceLabel: "página del proyecto",
      media: [
        { type: "image", src: "assets/pcb-mam/IMG_6040.webp", alt: "PCB MAM", w: 2048, h: 1365 },
        { type: "image", src: "assets/pcb-mam/IMG_6040-2.webp", alt: "PCB MAM", w: 2382, h: 1588 },
        { type: "image", src: "assets/pcb-mam/IMG_6056.webp", alt: "PCB MAM", w: 2048, h: 1365 },
        { type: "image", src: "assets/pcb-mam/IMG_6062.webp", alt: "PCB MAM", w: 2048, h: 1365 },
        { type: "image", src: "assets/pcb-mam/IMG_6090.webp", alt: "PCB MAM", w: 2048, h: 1365 },
        { type: "image", src: "assets/pcb-mam/IMG_6093.webp", alt: "PCB MAM", w: 2048, h: 1365 },
        { type: "image", src: "assets/pcb-mam/IMG_6100-2.webp", alt: "PCB MAM", w: 2231, h: 1487 },
        { type: "image", src: "assets/pcb-mam/IMG_6129.webp", alt: "PCB MAM", w: 2048, h: 1365 },
        { type: "image", src: "assets/pcb-mam/IMG_6130.webp", alt: "PCB MAM", w: 2048, h: 1365 },
        { type: "image", src: "assets/pcb-mam/IMG_6137.webp", alt: "PCB MAM", w: 2048, h: 1365 }
      ]
    },
    "555mas555": {
      description: [
        "555+555=101010 es una obra sonora construida a partir de las placas de circuito impreso diseñadas en el Magíster en Artes Mediales.",
        "La obra explora la capacidad de un circuito de darse feedback a sí mismo y así generar una obra viva, en constante mutación con respecto a su entorno lumínico.",
        "Es una caja de metal que guarda dos placas 555 y una placa Parla —una PCB con un LM386 que amplifica el speaker—, hecha por Aarón Montoya. Una de las placas 555 genera pulsos de luz; la otra los recibe con una fotorresistencia (LDR) y los convierte en sonido. Dentro de la caja, un potenciómetro funciona como resistencia variable para cambiar la velocidad del clock.",
        "La tapa, suspendida de un resorte, vuela sobre la caja: al moverse deja entrar más o menos luz y hace variar el tono del 555.",
        "Hecha para el curso Aplicaciones Tecnológicas A, dictado por Claudia González."
      ],
      source: "projects/555mas555.html",
      sourceLabel: "página del proyecto",
      media: [
        { type: "video", src: "assets/555mas555/555mas555-video.mp4", alt: "555+555=101010", w: 720, h: 1280, sound: true },
        { type: "image", src: "assets/555mas555/555mas555-02.webp", alt: "555+555=101010", w: 2048, h: 1368 },
        { type: "image", src: "assets/555mas555/555mas555-03.webp", alt: "555+555=101010", w: 1368, h: 2048 },
        { type: "image", src: "assets/555mas555/555mas555-05.webp", alt: "555+555=101010", w: 1536, h: 2048 },
        { type: "image", src: "assets/555mas555/555mas555-06.webp", alt: "555+555=101010", w: 1536, h: 2048 },
        { type: "image", src: "assets/555mas555/555mas555-09.webp", alt: "555+555=101010", w: 1536, h: 2048 },
        { type: "image", src: "assets/555mas555/555mas555-11.webp", alt: "555+555=101010", w: 1536, h: 2048 }
      ]
    },
    parla: {
      description: [
        "Parla es un parlante de escritorio con amplificador mono construido alrededor del circuito integrado LM386. Un proyecto de electrónica que explora el diseño de objetos sonoros análogos, desde el esquema del circuito hasta el enclosure físico."
      ],
      source: "projects/parla.html",
      sourceLabel: "página del proyecto",
      media: [
        { type: "image", src: "assets/parla/DSC_6417.webp", alt: "Parla", w: 1704, h: 2274 },
        { type: "image", src: "assets/parla/DSC_6395.webp", alt: "Parla", w: 2592, h: 3872 },
        { type: "image", src: "assets/parla/DSC_6407.webp", alt: "Parla", w: 2592, h: 3872 },
        { type: "image", src: "assets/parla/DSC_6433.webp", alt: "Parla", w: 1531, h: 2144 }
      ]
    },
    "go-skate-day": {
      description: [
        "GoSkateDay es una celebración internacional del skateboarding. En esta edición en Santiago, Chile, fuimos responsables de la identidad visual y las ilustraciones del evento, desarrollando afiches, stickers y gráficos para camisetas. El trabajo combinó estética urbana y elementos propios de la cultura skate."
      ],
      source: "projects/GoSkateDay.html",
      sourceLabel: "página del proyecto",
      media: [
        { type: "image", src: "assets/GoSkateDay/thumb/gsd thumb design.webp", alt: "Go Skate Day", w: 1080, h: 1080 },
        { type: "image", src: "assets/GoSkateDay/thumb/GSD_IG-02.webp", alt: "Go Skate Day", w: 1080, h: 1350 },
        { type: "image", src: "assets/GoSkateDay/assets/GSD_IG-03.webp", alt: "Go Skate Day", w: 1080, h: 1350 },
        { type: "image", src: "assets/GoSkateDay/assets/GSD_IG-04.webp", alt: "Go Skate Day", w: 1080, h: 1350 },
        { type: "image", src: "assets/GoSkateDay/assets/GSD_IG-05.webp", alt: "Go Skate Day", w: 1080, h: 1350 },
        { type: "image", src: "assets/GoSkateDay/assets/GSD_IG-06.webp", alt: "Go Skate Day", w: 1080, h: 1350 },
        { type: "image", src: "assets/GoSkateDay/assets/GSD_IG_Mesa de trabajo 1.webp", alt: "Go Skate Day", w: 1080, h: 1350 }
      ]
    },
    "radio-regalon": {
      description: [
        "Radio Regalón es un proyecto de Aarón Montoya-Moraga desde Santiago de Chile para el mundo. Brand design by Mateo Arce :)",
        "Este proyecto y diseño de marcas fue hecho completamente con código. La diagramación y diseño fueron programados en p5.js. Además, se desarrollaron visuales pensadas para conciertos y pantallas interactivas con sonido."
      ],
      source: "https://github.com/matbutom/radioregalon.github.io",
      sourceLabel: "código fuente",
      media: [
        { type: "image", src: "assets/radio-regalon/logo_animado.gif", alt: "Radio Regalon", w: 1080, h: 1080 },
        { type: "image", src: "assets/radio-regalon/radio regalón tee.webp", alt: "Radio Regalon", w: 1024, h: 1440 },
        { type: "image", src: "assets/radio-regalon/LOGO DEMOS/Captura de pantalla 2025-06-01 a la(s) 18.22.58.webp", alt: "Radio Regalon", w: 1920, h: 913 },
        { type: "video", src: "assets/radio-regalon/LOGO DEMOS/grabacion01.mp4", alt: "Radio Regalon", w: 1920, h: 932 },
        { type: "video", src: "assets/radio-regalon/LOGO DEMOS/grabacion02.mp4", alt: "Radio Regalon", w: 1920, h: 932 },
        { type: "image", src: "assets/radio-regalon/LOGO DEMOS/radio_regalon_demo-02.webp", alt: "Radio Regalon", w: 1080, h: 1080 },
        { type: "image", src: "assets/radio-regalon/LOGO DEMOS/radio_regalon_demo-03.webp", alt: "Radio Regalon", w: 1080, h: 1080 },
        { type: "image", src: "assets/radio-regalon/LOGO DEMOS/radio_regalon_demo_Mesa de trabajo 1.webp", alt: "Radio Regalon", w: 1080, h: 1080 }
      ]
    },
    "subela-news": {
      description: [
        "Fuimos preseleccionados por súbela para el rebranding de Súbela Radio. Se desarrollaron variedad de logos, entre ellos el logo principal de la radio, y distintos programas que vendrían durante el año (El Chile que Viene y Elecciones Súbela 2024)."
      ],
      source: "projects/Subela-News.html",
      sourceLabel: "página del proyecto",
      media: [
        { type: "image", src: "assets/SubelaNews/Subela_OK.001.webp", alt: "Subela News", w: 1024, h: 768 },
        { type: "image", src: "assets/SubelaNews/Subela_OK.002.webp", alt: "Subela News", w: 1024, h: 768 },
        { type: "image", src: "assets/SubelaNews/Subela_OK.003.webp", alt: "Subela News", w: 1024, h: 768 },
        { type: "image", src: "assets/SubelaNews/Subela_OK.004.webp", alt: "Subela News", w: 1024, h: 768 },
        { type: "image", src: "assets/SubelaNews/Subela_OK.005.webp", alt: "Subela News", w: 1024, h: 768 },
        { type: "image", src: "assets/SubelaNews/Subela_OK.006.webp", alt: "Subela News", w: 1024, h: 768 },
        { type: "image", src: "assets/SubelaNews/Subela_OK.007.webp", alt: "Subela News", w: 1024, h: 768 },
        { type: "image", src: "assets/SubelaNews/Subela_OK.008.webp", alt: "Subela News", w: 1024, h: 768 }
      ]
    },
    "colonia-dignidad": {
      description: [
        "Para el encargo, se escogió un hito histórico Chileno, que pudiera dar pie a diseñar una marca, infografías y baldosas de cerámica, con el objetivo de recordar este acontecimiento."
      ],
      source: "projects/Colonia-Dignidad copy.html",
      sourceLabel: "página del proyecto",
      media: [
        { type: "image", src: "assets/Colonia-Dignidad/Colonia Dignidad Marca.001.webp", alt: "Colonia Dignidad", w: 586, h: 768 },
        { type: "image", src: "assets/Colonia-Dignidad/Colonia Dignidad Lamina.webp", alt: "Colonia Dignidad", w: 8268, h: 28346 },
        { type: "image", src: "assets/Colonia-Dignidad/Arce-Salamanca-Sepulveda_Mesa de trabajo 1 copia 2.webp", alt: "Colonia Dignidad", w: 1080, h: 1080 },
        { type: "image", src: "assets/Colonia-Dignidad/Arce-Salamanca-Sepulveda_Mesa de trabajo 1 copia 3.webp", alt: "Colonia Dignidad", w: 1080, h: 1080 },
        { type: "image", src: "assets/Colonia-Dignidad/Arce-Salamanca-Sepulveda_Mesa de trabajo 1 copia 4.webp", alt: "Colonia Dignidad", w: 1080, h: 1080 },
        { type: "image", src: "assets/Colonia-Dignidad/Arce-Salamanca-Sepulveda_Mesa de trabajo 1 copia 5.webp", alt: "Colonia Dignidad", w: 1080, h: 1080 },
        { type: "image", src: "assets/Colonia-Dignidad/Arce-Salamanca-Sepulveda_Mesa de trabajo 1 copia.webp", alt: "Colonia Dignidad", w: 1080, h: 1080 },
        { type: "image", src: "assets/Colonia-Dignidad/IMG_3526.webp", alt: "Colonia Dignidad", w: 2268, h: 4032 },
        { type: "image", src: "assets/Colonia-Dignidad/IMG_3535.webp", alt: "Colonia Dignidad", w: 4032, h: 3024 },
        { type: "image", src: "assets/Colonia-Dignidad/IMG_3536.webp", alt: "Colonia Dignidad", w: 4032, h: 3024 },
        { type: "image", src: "assets/Colonia-Dignidad/IMG_3540.webp", alt: "Colonia Dignidad", w: 4032, h: 3024 },
        { type: "image", src: "assets/Colonia-Dignidad/IMG_3541.webp", alt: "Colonia Dignidad", w: 2268, h: 4032 }
      ]
    },
    "interactive-letters": {
      description: [
        "Exploración visual interactiva con letras y animación generativa. Proyecto experimental diseñado para postular a convocatoria de obras en Museo Interactivo Mirador. Utiliza programación creativa para manipular letras de forma interactiva y visualmente atractiva, combinando código y diseño gráfico."
      ],
      source: "https://github.com/matbutom/interactive-letters",
      sourceLabel: "código fuente",
      media: [
        { type: "video", src: "assets/interactive-letters/interactive_letters01.mp4", alt: "Interactive Letters", w: 924, h: 1280 },
        { type: "video", src: "assets/interactive-letters/interactive_letters02.mp4", alt: "Interactive Letters", w: 2842, h: 1474 },
        { type: "video", src: "assets/interactive-letters/interactive_letters03.mp4", alt: "Interactive Letters", w: 2842, h: 1474 },
        { type: "video", src: "assets/interactive-letters/interactive_letters04.mp4", alt: "Interactive Letters", w: 720, h: 1280 },
        { type: "image", src: "assets/interactive-letters/il_montaje01.webp", alt: "Interactive Letters", w: 1536, h: 2048 },
        { type: "image", src: "assets/interactive-letters/il_montaje02.webp", alt: "Interactive Letters", w: 960, h: 1280 }
      ]
    },
    "lateral-image-editor": {
      description: [
        "Proyecto realizado para criti.ca y su medio digital Lateral. Se programó una herramienta en mechanic.design para editar imágenes de forma fácil, diseñando una interfaz con filtros activables para ver los efectos en tiempo real."
      ],
      source: "https://github.com/criticaLateral/practica-mateo-2024",
      sourceLabel: "código fuente",
      media: [
        { type: "image", src: "assets/Lateral Image Editor/Logo/LIE_logo.webp", alt: "Lateral Image Editor", w: 4500, h: 4500 },
        { type: "image", src: "assets/Lateral Image Editor/Imagenes con efectos/captura01.webp", alt: "Lateral Image Editor", w: 1920, h: 942 },
        { type: "image", src: "assets/Lateral Image Editor/Imagenes con efectos/captura02.webp", alt: "Lateral Image Editor", w: 1920, h: 928 },
        { type: "image", src: "assets/Lateral Image Editor/Imagenes con efectos/captura03.webp", alt: "Lateral Image Editor", w: 1920, h: 1016 },
        { type: "image", src: "assets/Lateral Image Editor/Imagenes con efectos/blendColors-2024-09-23-18-08 (1).webp", alt: "Lateral Image Editor", w: 2214, h: 1476 },
        { type: "image", src: "assets/Lateral Image Editor/Imagenes con efectos/halftonePruebas-2024-09-23-18-08 (1).webp", alt: "Lateral Image Editor", w: 2214, h: 1476 },
        { type: "image", src: "assets/Lateral Image Editor/Imagenes con efectos/imagen-bitmap (1).webp", alt: "Lateral Image Editor", w: 2967, h: 1978 },
        { type: "image", src: "assets/Lateral Image Editor/Imagenes con efectos/lateralImageEditor-2024-11-15-12-50 (1).webp", alt: "Lateral Image Editor", w: 2967, h: 1978 },
        { type: "image", src: "assets/Lateral Image Editor/Imagenes con efectos/lateralImageEditor-2024-11-15-12-54 (1).webp", alt: "Lateral Image Editor", w: 2967, h: 1978 },
        { type: "image", src: "assets/Lateral Image Editor/Imagenes con efectos/lateralImageEditor-2024-11-15-12-56 (1).webp", alt: "Lateral Image Editor", w: 2967, h: 1978 }
      ]
    },
    "pcd-visualizer": {
      description: [
        "Web diseñada y programada para generar posts de Instagram a invitar a la comunidad de Processing a participar en el evento anual \"Processing Community Day\" en la FaAAD, Universidad Diego portales. El sitio permite a los usuarios personalizar el post con animaciones de fondo, videos, grillas, etc. Las animaciones de fondo son creadas con p5.js, generando una imagen que pueden compartir en sus redes sociales para promover el evento. Proyecto realizado en Github, con ayuda de Claude Code."
      ],
      source: "https://github.com/matbutom/PCD-graficas-2026",
      sourceLabel: "código fuente",
      links: [
        { href: "https://github.com/matbutom/PCD-graficas-2026", label: "código fuente" },
        { href: "https://matbutom.github.io/PCD-graficas-2026/", label: "sitio web" }
      ],
      media: [
        { type: "image", src: "assets/PCD-visualizer/banner.webp", alt: "PCD Visualizer", w: 1600, h: 400 },
        { type: "video", src: "assets/PCD-visualizer/thumb.mp4", alt: "PCD Visualizer", w: 1080, h: 1350 },
        { type: "image", src: "assets/PCD-visualizer/pcd2026-01.webp", alt: "PCD Visualizer", w: 3164, h: 2070 },
        { type: "image", src: "assets/PCD-visualizer/pcd2026-02.webp", alt: "PCD Visualizer", w: 1080, h: 1350 },
        { type: "video", src: "assets/PCD-visualizer/pcd2026-01.mp4", alt: "PCD Visualizer", w: 1080, h: 1350 },
        { type: "video", src: "assets/PCD-visualizer/pcd2026-02.mp4", alt: "PCD Visualizer", w: 1080, h: 1350 },
        { type: "video", src: "assets/PCD-visualizer/pcd2026-03.mp4", alt: "PCD Visualizer", w: 1080, h: 1350 },
        { type: "video", src: "assets/PCD-visualizer/pcd2026-04.mp4", alt: "PCD Visualizer", w: 1080, h: 1350 },
        { type: "video", src: "assets/PCD-visualizer/pcd2026-05.mp4", alt: "PCD Visualizer", w: 1080, h: 1350 },
        { type: "video", src: "assets/PCD-visualizer/pcd2026-06.mp4", alt: "PCD Visualizer", w: 1080, h: 1350 },
        { type: "video", src: "assets/PCD-visualizer/pcd2026-07.mp4", alt: "PCD Visualizer", w: 1080, h: 1350 },
        { type: "video", src: "assets/PCD-visualizer/pcd2026-08.mp4", alt: "PCD Visualizer", w: 1080, h: 1350 },
        { type: "video", src: "assets/PCD-visualizer/pcd2026-09.mp4", alt: "PCD Visualizer", w: 1080, h: 1350 },
        { type: "video", src: "assets/PCD-visualizer/pcd2026-10.mp4", alt: "PCD Visualizer", w: 1080, h: 1350 }
      ]
    },
    "rafita-coding-projects": {
      description: [
        "Proyectos realizados para el ramo de Programación Creativa Multimedia, aprendiendo a usar p5.js y programar."
      ],
      source: "projects/rafita-coding-projects.html",
      sourceLabel: "página del proyecto",
      media: [
        { type: "image", src: "assets/rafita-coding-projects/Rafita_coding_pro_thumb.webp", alt: "Rafita Coding Projects", w: 4500, h: 3910 },
        { type: "video", src: "assets/rafita-coding-projects/Rafita Type Creator.mp4", alt: "Rafita Coding Projects", w: 722, h: 1260 },
        { type: "video", src: "assets/rafita-coding-projects/Grabación de pantalla 2024-07-12 a la(s) 16.47.32.mp4", alt: "Rafita Coding Projects", w: 830, h: 888 },
        { type: "video", src: "assets/rafita-coding-projects/Grabación de pantalla 2024-07-12 a la(s) 16.48.41.mp4", alt: "Rafita Coding Projects", w: 734, h: 1028 }
      ]
    },
    "typografica-propagandistica": {
      description: [
        "Typográfica Propagandística investiga cómo la tipografía en afiches políticos latinoamericanos comunica ideas y emociones, apropiándonos de ella y dándole una nueva identidad generativa."
      ],
      source: "https://github.com/matbutom/typo-grafica-propagandistica",
      sourceLabel: "código fuente",
      links: [
        { href: "https://github.com/matbutom/typo-grafica-propagandistica", label: "código fuente" },
        { href: "https://matbutom.github.io/typ-web/", label: "sitio web" }
      ],
      media: [
        { type: "video", src: "assets/typografica-propagandistica/capturas.mp4", alt: "Typografica Propagandistica", w: 1080, h: 1350 },
        { type: "video", src: "assets/typografica-propagandistica/01.mp4", alt: "Typografica Propagandistica", w: 3016, h: 1874 },
        { type: "image", src: "assets/typografica-propagandistica/12.webp", alt: "Typografica Propagandistica", w: 1200, h: 1600 },
        { type: "image", src: "assets/typografica-propagandistica/13.webp", alt: "Typografica Propagandistica", w: 1200, h: 1600 },
        { type: "video", src: "assets/typografica-propagandistica/02.mp4", alt: "Typografica Propagandistica", w: 3104, h: 1962 },
        { type: "video", src: "assets/typografica-propagandistica/03.mp4", alt: "Typografica Propagandistica", w: 1920, h: 1212 },
        { type: "video", src: "assets/typografica-propagandistica/04.mp4", alt: "Typografica Propagandistica", w: 1920, h: 1212 },
        { type: "video", src: "assets/typografica-propagandistica/05.mp4", alt: "Typografica Propagandistica", w: 1538, h: 1540 },
        { type: "video", src: "assets/typografica-propagandistica/06.mp4", alt: "Typografica Propagandistica", w: 1920, h: 1212 },
        { type: "video", src: "assets/typografica-propagandistica/07.mp4", alt: "Typografica Propagandistica", w: 1920, h: 1212 },
        { type: "video", src: "assets/typografica-propagandistica/08.mp4", alt: "Typografica Propagandistica", w: 1920, h: 1128 },
        { type: "video", src: "assets/typografica-propagandistica/09.mp4", alt: "Typografica Propagandistica", w: 1080, h: 1920 },
        { type: "video", src: "assets/typografica-propagandistica/10.mp4", alt: "Typografica Propagandistica", w: 848, h: 480 },
        { type: "video", src: "assets/typografica-propagandistica/11.mp4", alt: "Typografica Propagandistica", w: 848, h: 480 },
        { type: "video", src: "assets/typografica-propagandistica/12.mp4", alt: "Typografica Propagandistica", w: 1080, h: 1920 },
        { type: "video", src: "assets/typografica-propagandistica/13.mp4", alt: "Typografica Propagandistica", w: 1080, h: 1920 },
        { type: "video", src: "assets/typografica-propagandistica/14.mp4", alt: "Typografica Propagandistica", w: 848, h: 480 },
        { type: "video", src: "assets/typografica-propagandistica/entrenamientos.mp4", alt: "Typografica Propagandistica", w: 1080, h: 1350 },
        { type: "video", src: "assets/typografica-propagandistica/recortes.mp4", alt: "Typografica Propagandistica", w: 1080, h: 1350 }
      ]
    },
    "inter-ferencia": {
      description: [
        "Instalacion interactiva hecha en Processing con webcam, vision computacional y sonido. El sistema captura el fondo, detecta la silueta de las personas como diferencia de imagen, la traduce a caracteres ASCII y dispara notas cuando el cuerpo cruza seis barras invisibles en la pantalla."
      ],
      source: "https://github.com/matbutom/inter-ferencia",
      sourceLabel: "código fuente",
      mediaColumns: 1,
      mediaWidth: "58%",
      media: [
        { type: "image", src: "assets/inter-ferencia/DSC_8134.webp", alt: "Inter-Ferencia", w: 2048, h: 1375 },
        { type: "image", src: "assets/inter-ferencia/DSC_8137.webp", alt: "Inter-Ferencia", w: 2048, h: 1375 },
        { type: "image", src: "assets/inter-ferencia/DSC_8157.webp", alt: "Inter-Ferencia", w: 1375, h: 2048 },
        { type: "image", src: "assets/inter-ferencia/DSC_8158.webp", alt: "Inter-Ferencia", w: 2048, h: 1375 },
        { type: "image", src: "assets/inter-ferencia/DSC_8166.webp", alt: "Inter-Ferencia", w: 2048, h: 1375 },
        { type: "image", src: "assets/inter-ferencia/DSC_8169.webp", alt: "Inter-Ferencia", w: 2048, h: 1375 },
        { type: "image", src: "assets/inter-ferencia/DSC_8170.webp", alt: "Inter-Ferencia", w: 2048, h: 1375 },
        { type: "image", src: "assets/inter-ferencia/DSC_8173.webp", alt: "Inter-Ferencia", w: 2048, h: 1375 },
        { type: "image", src: "assets/inter-ferencia/DSC_8247.webp", alt: "Inter-Ferencia", w: 2048, h: 1375 },
        { type: "image", src: "assets/inter-ferencia/DSC_8248.webp", alt: "Inter-Ferencia", w: 2048, h: 1375 },
        { type: "image", src: "assets/inter-ferencia/DSC_8250.webp", alt: "Inter-Ferencia", w: 1375, h: 2048 }
      ]
    },
    "coloring-book": {
      description: [
        "Libro para colorear ilustrado, impreso y diseñado para los amantes de los perritos. 🐶❤️"
      ],
      source: "projects/Coloring-Book.html",
      sourceLabel: "página del proyecto",
      media: [
        { type: "image", src: "assets/Coloring-Book/ColouringBook_v1.webp", alt: "Coloring Book", w: 1748, h: 2480 },
        { type: "image", src: "assets/Coloring-Book/ColouringBook_v12.webp", alt: "Coloring Book", w: 3496, h: 2480 },
        { type: "image", src: "assets/Coloring-Book/ColouringBook_v13.webp", alt: "Coloring Book", w: 3496, h: 2480 },
        { type: "image", src: "assets/Coloring-Book/ColouringBook_v14.webp", alt: "Coloring Book", w: 3496, h: 2480 },
        { type: "image", src: "assets/Coloring-Book/ColouringBook_v15.webp", alt: "Coloring Book", w: 3496, h: 2480 },
        { type: "image", src: "assets/Coloring-Book/ColouringBook_v16.webp", alt: "Coloring Book", w: 3496, h: 2480 },
        { type: "image", src: "assets/Coloring-Book/ColouringBook_v17.webp", alt: "Coloring Book", w: 1748, h: 2480 }
      ]
    },
    "animaciones-benny": {
      description: [
        "Hicimos 4 animaciones distintas para una canción de un artista emergente, en este caso, bennytheghost. Los estilos de animación fueron: animación digital, rotoscopía, animación audiovisual y stop motion"
      ],
      source: "projects/animaciones-benny.html",
      sourceLabel: "página del proyecto",
      media: [
        { type: "video", src: "assets/animaciones-benny/arce_salamanca_animacion_digital.mp4", alt: "Animaciones Benny", w: 1920, h: 1080 },
        { type: "video", src: "assets/animaciones-benny/arce_salamanca_rotoscopia.mp4", alt: "Animaciones Benny", w: 1920, h: 1080 }
      ]
    },
    "biblioteca-cuir": {
      description: [
        "Diseño del sitio web de Biblioteca Cuir, colectivo de investigación y creación que activa en Santiago y cuida una colección de objetos de memorias disidentes. Trabajo realizado junto a Aarón Montoya y Janis Sepúlveda.",
        "Reúne el manifiesto del colectivo, el catálogo de su colección, un portafolio de prácticas, activaciones y obras, y una sección para donar. El portafolio se actualiza desde un formulario, sin tocar código. Parte de un proyecto financiado por el Fondo Regional de las Artes, línea de difusión, 2025."
      ],
      source: "https://bibliotecacuir.org/",
      sourceLabel: "sitio web",
      links: [
        { href: "https://bibliotecacuir.org/", label: "sitio web" },
        { href: "https://github.com/bibliotecaCuir/bibliotecacuir.github.io", label: "código fuente" }
      ],
      mediaColumns: 1,
      mediaWidth: "100%",
      media: [
        { type: "video", src: "assets/biblioteca-cuir/biblioteca-cuir-01.mp4", alt: "Biblioteca Cuir", w: 1440, h: 894 },
        { type: "video", src: "assets/biblioteca-cuir/biblioteca-cuir-02.mp4", alt: "Biblioteca Cuir", w: 1440, h: 894 }
      ]
    },
    "otra-ciudad": {
      description: [
        "Diseño gráfico y digital del sitio web de Otra Ciudad, oficina dedicada al diseño e implementación de estrategias y proyectos de espacio público, en el cruce entre urbanismo, arquitectura, arte y diseño.",
        "El sitio presenta sus proyectos —en ciudades como París, Santiago, Ciudad de México, Nueva York y Boston—, el equipo y su trayectoria. Los contenidos se administran desde un CMS con acceso protegido."
      ],
      source: "https://otraciudad.cl/",
      sourceLabel: "sitio web",
      links: [
        { href: "https://otraciudad.cl/", label: "sitio web" }
      ],
      mediaColumns: 1,
      mediaWidth: "100%",
      media: [
        { type: "video", src: "assets/otra-ciudad/otra-ciudad-01.mp4", alt: "Otra Ciudad", w: 1440, h: 894 },
        { type: "video", src: "assets/otra-ciudad/otra-ciudad-02.mp4", alt: "Otra Ciudad", w: 1440, h: 894 },
        { type: "video", src: "assets/otra-ciudad/otra-ciudad-03.mp4", alt: "Otra Ciudad", w: 1440, h: 894 },
        { type: "video", src: "assets/otra-ciudad/otra-ciudad-04.mp4", alt: "Otra Ciudad", w: 1440, h: 894 }
      ]
    },
    "partitura": {
      description: [
        "Obra sonora interactiva: objetos cotidianos —una piedra, un fósforo, un reloj, un dominó— se ponen sobre un disco que gira; una cámara los lee al pasar y los convierte en sonido. Cada objeto puede sonar como el contorno de su silueta, como una nota de caja de música o como sí mismo: la piedra golpea, el fósforo se enciende, el lápiz escribe.",
        "Trabajo final del curso Laboratorio B, en el segundo módulo del Magíster en Artes Mediales de la Universidad de Chile.",
        "A partir del objeto sonoro de Pierre Schaeffer y las tres escuchas de Michel Chion. Todo corre en el navegador, sin dependencias: análisis de imagen y síntesis de sonido (modal, partículas, procedural y Karplus-Strong) escritos a mano en JavaScript."
      ],
      source: "https://github.com/matbutom/partitura",
      sourceLabel: "código fuente",
      links: [
        { href: "https://github.com/matbutom/partitura", label: "código fuente" },
        { href: "https://partitura.mateoarce.cl/", label: "sitio web" },
        { href: "https://partitura.mateoarce.cl/sonidos/", label: "sonidos" }
      ],
      media: [
        { type: "video", src: "assets/partitura/partitura-taller.mp4", alt: "Partitura", w: 1440, h: 900 },
        { type: "image", src: "assets/partitura/partitura-07.webp", alt: "Partitura", w: 2000, h: 1250 },
        { type: "video", src: "assets/partitura/partitura-sinfonia.mp4", alt: "Partitura", w: 1440, h: 900 },
        { type: "image", src: "assets/partitura/partitura-08.webp", alt: "Partitura", w: 2000, h: 1250 },
        { type: "video", src: "assets/partitura/partitura-caja.mp4", alt: "Partitura", w: 1440, h: 900 },
        { type: "image", src: "assets/partitura/partitura-09.webp", alt: "Partitura", w: 2000, h: 1250 }
      ]
    },
    "rafita-studio": {
      description: [
        "Rafita Studio es mi estudio de diseño y arte personal, que cofundé con Daniela Salamanca. Hacemos ilustraciones, productos y piezas gráficas para celebrar a los perritos con humor, ternura y mucho color.",
        "Diseñé y programé el sitio web del estudio: nuestros proyectos y el catálogo de ilustraciones, prints y stickers, administrados desde un CMS propio para subir contenido sin tocar código."
      ],
      source: "https://rafita-studio.cl/",
      sourceLabel: "sitio web",
      links: [
        { href: "https://rafita-studio.cl/", label: "sitio web" },
        { href: "https://github.com/Rafita-Studio/rafita-studio", label: "código fuente" },
        { href: "https://www.instagram.com/rafita.studio/", label: "instagram" }
      ],
      mediaColumns: 1,
      mediaWidth: "100%",
      media: [
        { type: "video", src: "assets/rafita-studio/rafita-studio-01.mp4", alt: "Rafita Studio", w: 1440, h: 894 },
        { type: "video", src: "assets/rafita-studio/rafita-studio-02.mp4", alt: "Rafita Studio", w: 1440, h: 894 }
      ]
    }
  };

  function shuffleMedia(items) {
    return items
      .map(function (item) {
        return { item: item, order: Math.random() };
      })
      .sort(function (a, b) {
        return a.order - b.order;
      })
      .map(function (entry) {
        return entry.item;
      });
  }

  function initWorkPanel(root, opts) {
    opts = opts || {};
    root = root || document;

    const detail = root.querySelector(".work-detail");
    const grid = root.querySelector(".work-media-grid");
    const title = root.querySelector(".work-project-title");
    const description = root.querySelector(".work-project-description");
    const source = root.querySelector(".work-project-source");
    const projectLinks = root.querySelectorAll("[data-project]");

    if (!detail || !grid || !description || !source) {
      return null;
    }

    function createMedia(item) {
      const element = document.createElement(item.type === "video" ? "video" : "img");
      element.className = "work-media-grid-item";
      element.src = item.src;
      element.alt = item.alt || "";
      if (item.w && item.h) {
        element.style.aspectRatio = item.w + " / " + item.h;
      }
      if (item.type === "video") {
        element.loop = true;
        element.playsInline = true;
        if (item.sound) {
          // Video con sonido: se abre con un clic, así que el navegador suele
          // permitir el audio; si lo bloquea, parte en silencio.
          element.controls = true;
          setTimeout(function () {
            element.play().catch(function () {
              element.muted = true;
              element.play().catch(function () {});
            });
          }, 0);
        } else {
          element.autoplay = true;
          element.muted = true;
        }
      }
      return element;
    }

    function isAllHorizontal(media) {
      return media.every(function (item) {
        return item.w && item.h && item.w >= item.h;
      });
    }

    function openProject(key) {
      const project = projects[key];
      if (!project) return false;

      detail.classList.remove("is-switching");

      const activeLink = root.querySelector('[data-project="' + key + '"]');
      if (title) {
        title.textContent = activeLink ? activeLink.textContent.trim() : key;
      }

      const columns = project.mediaColumns || (isAllHorizontal(project.media) ? 1 : 2);
      grid.classList.toggle("is-single", columns === 1);
      grid.style.maxWidth = project.mediaWidth || "";
      grid.replaceChildren(...shuffleMedia(project.media).map(createMedia));
      description.replaceChildren(
        ...project.description.map(function (text) {
          const paragraph = document.createElement("p");
          paragraph.textContent = text;
          return paragraph;
        })
      );
      const links =
        project.links ||
        (/^https?:\/\//.test(project.source || "")
          ? [{ href: project.source, label: project.sourceLabel || "código fuente" }]
          : []);

      source.replaceChildren(
        ...links.map(function (link, linkIndex) {
          const anchor = document.createElement("a");
          const arrow = document.createElement("span");
          const label = document.createElement("span");

          arrow.className = "work-item-arrow work-source-arrow";
          arrow.setAttribute("aria-hidden", "true");
          label.textContent = link.label;

          anchor.className = "work-source-link";
          anchor.href = link.href;
          anchor.target = "_blank";
          anchor.rel = "noopener noreferrer";
          anchor.append(arrow, label);

          if (linkIndex === 0) return anchor;

          const separator = document.createElement("span");
          separator.textContent = " · ";
          const fragment = document.createDocumentFragment();
          fragment.append(separator, anchor);
          return fragment;
        })
      );
      source.hidden = links.length === 0;
      detail.hidden = false;
      detail.scrollTop = 0;
      document.body.classList.add("has-active-work");
      detail.offsetHeight;
      detail.classList.add("is-switching");

      projectLinks.forEach(function (link) {
        link.classList.toggle("is-active", link.dataset.project === key);
      });

      if (activeLink) {
        const folder = activeLink.closest("details");
        if (folder) folder.open = true;
      }

      if (typeof opts.onOpen === "function") opts.onOpen(key);
      return true;
    }

    projectLinks.forEach(function (link) {
      link.addEventListener("click", function (event) {
        event.preventDefault();
        openProject(link.dataset.project);
      });
    });

    return { openProject: openProject, hasProject: function (key) { return !!projects[key]; } };
  }

  window.WorkPanel = {
    projects: projects,
    init: initWorkPanel
  };
})();
