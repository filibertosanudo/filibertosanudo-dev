import type { Dictionary } from "../dictionary";

const dictionary: Dictionary = {
  meta: {
    title: "Filiberto Sañudo — Desarrollador Full-Stack",
    description:
      "Construyo productos web rápidos, confiables y sin deuda técnica — para negocios que necesitan vender más y equipos que necesitan lanzar antes.",
  },
  hero: {
    eyebrow: "Desarrollador Full-Stack · Freelance & Product",
    valueProp:
      "Hago sitios y sistemas que le consiguen clientes a tu negocio: cotizan, agendan y te mandan cada contacto a WhatsApp. Pruébalos antes de hablar conmigo.",
    ctaLabel: "Trabajemos juntos",
    viewProjectsLabel: "Ver proyectos",
    statusAvailable: "Disponible para proyectos",
    statusBusy: "Agenda completa",
    location: "Basado en LATAM · Trabajo remoto",
    scrollCta: "Desplázate para conocer más",
    industriesLabel: "Ya hay uno funcionando para",
  },
  projectsSection: {
    eyebrow: "01 · Proyectos",
    title: "Casos de estudio",
    problemLabel: "Problema",
    resultLabel: "Resultado",
    tryItLabel: "Qué probar",
    demoLabel: "Probar la demo",
    codeLabel: "Ver código",
    moreTitle: "Otros proyectos",
    howBuiltLabel: "Cómo está hecho",
  },
  projects: [
    {
      index: "01",
      name: "Sobremesa — sistema para restaurantes",
      problem:
        "Comandas en papel, reservaciones por WhatsApp y un corte de caja que no cuadra, mientras el cliente espera a que le tomen la orden.",
      decisions:
        "Next.js 16 y PostgreSQL con seguridad a nivel de fila para aislar a cada restaurante; tablero y pantalla de cocina en tiempo real con LISTEN/NOTIFY; cobros con Stripe Connect a la cuenta de cada negocio; más de 1,600 pruebas automatizadas.",
      result:
        "Sitio web, pedidos por QR desde la mesa, reservaciones, cocina, caja y reportes en un solo sistema, listo para tomar la marca de cada cliente.",
      stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Stripe", "Docker"],
      featured: {
        slug: "marea",
        industry: "Restaurantes",
        tagline: "Se muestra con Marea, una marisquería ficticia de Mazatlán.",
        imageAlt: "Portada del sitio de Marea: una palapa frente al mar y el título «La pesca de esta mañana, en tu mesa al mediodía».",
        tryIt: "Escanea el QR de una mesa, pide desde el celular y mira el pedido llegar a la pantalla de cocina.",
      },
    },
    {
      index: "02",
      name: "Sistema para talleres de reparación",
      problem:
        "El cliente llama para saber si su equipo ya está, discute un precio que nadie dejó por escrito y no hay registro de cómo llegó el equipo.",
      decisions:
        "Next.js 16 y PostgreSQL; cotizaciones que el cliente aprueba desde un enlace privado; máquina de estados con bloqueo de fila; un historial que la base de datos impide reescribir; avisos por correo que no se pierden ni se duplican.",
      result:
        "Recepción con folio y QR, seguimiento en línea, cotizaciones aprobadas por el cliente, cobros y garantías en un solo panel.",
      stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Docker"],
      featured: {
        slug: "voltio",
        industry: "Talleres de reparación",
        tagline: "Se muestra con Voltio, un taller ficticio de Guadalajara.",
        imageAlt: "Portada del sitio de Voltio: un celular muestra una cotización aprobada junto al título «Tu equipo en buenas manos».",
        tryIt: "Abre una orden como cliente, aprueba la cotización desde tu celular y mira el cambio en el panel del taller.",
      },
    },
    {
      index: "03",
      name: "Lindero — sitio para inmobiliarias",
      problem:
        "Los portales de casas enseñan fotos, precio y recámaras, pero no lo que decide una compra en Hermosillo: cómo le pega el sol, cuánto llega de luz en verano y cuánto se paga al mes.",
      decisions:
        "Next.js 16 con Cache Components: todo el inventario se prerenderiza y carga al instante; el asoleamiento sale de la posición real del sol para cada fachada; mapa con agrupación de precios hecha a la medida; transiciones entre páginas con View Transitions; accesibilidad revisada con axe.",
      result:
        "Buscador en una frase, fichas que responden lo que el comprador pregunta, un «¿hasta cuánto te alcanza?» que enseña las casas que entran en su crédito, lo que cuesta vivir en cada casa al mes, un recorrido para ver todas las guardadas en una sola salida, valuador para quien vende y un panel de asesores donde cada visita agendada llega como prospecto y cada casa dice quién busca algo así.",
      stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Leaflet"],
      featured: {
        slug: "lindero",
        industry: "Inmobiliarias",
        tagline: "Se muestra con Lindero, una inmobiliaria ficticia de Hermosillo.",
        imageAlt: "Portada de Lindero: el buscador en una frase, «Busco una casa en venta en cualquier colonia, sin límite de precio», junto a una casa con alberca.",
        tryIt: "Agenda una visita en cualquier casa con tu nombre y mírate llegar al panel de asesores, con tu visita en la agenda.",
      },
    },
    {
      index: "04",
      name: "Mediodía — sitio para instaladores de paneles solares",
      problem:
        "Quien piensa en paneles solares quiere saber una cosa: cuánto va a ahorrar y en cuánto tiempo se pagan. Casi todos los sitios del ramo responden con «cotiza gratis» y un formulario, y la respuesta llega días después.",
      decisions:
        "Next.js 16 con Cache Components; la tarifa 1F y DAC de CFE con sus escalones de verano e invierno, y la medición neta simulada mes por mes; el acomodo de los paneles en la losa calculado con la sombra real del sol en Hermosillo; accesibilidad revisada con axe.",
      result:
        "El visitante escribe lo que pagó de luz y en el momento ve cuántos paneles necesita, cuánto cuestan y en cuántos años se pagan. Agenda la visita técnica por WhatsApp y la solicitud llega al panel del instalador, que la sigue hasta que CFE cambia el medidor. El cliente recibe un enlace para ver en qué va su instalación sin tener que preguntar, compara su primer recibo con lo estimado y recomienda al instalador con su propio enlace.",
      stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      featured: {
        slug: "mediodia",
        industry: "Paneles solares",
        tagline: "Se muestra con Mediodía, un instalador ficticio de Hermosillo.",
        imageAlt: "Portada de Mediodía: la pregunta «¿Cuánto pagaste de luz en julio y agosto?» con $8,400 escritos en grande y los recibos de un año, hoy y con paneles.",
        tryIt: "Escribe lo que pagaste de luz en verano, mueve la cantidad de paneles y agenda una visita: tu solicitud aparece en el panel del instalador.",
      },
    },
    {
      index: "05",
      name: "Quinta Tamarindo — sitio para quintas y salones de eventos",
      problem:
        "Quien organiza una boda o unos XV escribe a varias quintas la misma pregunta: si su fecha está libre y cuánto sale. La respuesta llega horas después por WhatsApp, con un PDF, y gana la quinta que contesta primero.",
      decisions:
        "Next.js 16 con Cache Components; un año de disponibilidad con fechas libres, en espera y apartadas; la puesta de sol de Culiacán calculada para cada fecha; un plano que acomoda las mesas entre los árboles del jardín; accesibilidad revisada con axe.",
      result:
        "El visitante ve qué fechas quedan libres, cotiza su evento al momento y agenda el recorrido por WhatsApp con la fecha detenida tres días. La solicitud llega al panel del dueño, que lleva el calendario, los clientes por etapa y los abonos hasta liquidar. Si la fecha ya está tomada, el cliente queda en lista de espera; la cotización se comparte por WhatsApp con quien decide y enseña el total en abonos mensuales, que el panel cobra y marca cuando se atrasan.",
      stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      featured: {
        slug: "quinta",
        industry: "Quintas y salones de eventos",
        tagline: "Se muestra con Quinta Tamarindo, una quinta ficticia de Culiacán.",
        imageAlt: "Portada de Quinta Tamarindo: un brindis bajo una guirnalda de focos, el título «Bodas y XV años bajo los tamarindos» y los sábados libres que quedan.",
        tryIt: "Elige un sábado libre, cotiza tu evento y agenda un recorrido: la fecha queda en espera en el calendario y tu solicitud llega al panel de la quinta.",
      },
    },
    {
      index: "06",
      name: "Sistema de Punto de Venta (Telefonía)",
      problem: "Gestionar inventario, clientes y ventas sin depender de procesos manuales.",
      decisions:
        "CRUD completo en PHP + MySQL, autenticación con login, interfaz Bootstrap adaptada para uso rápido en punto de venta.",
      result: "Sistema funcional con operación centralizada.",
      stack: ["PHP", "MySQL", "Bootstrap"],
    },
    {
      index: "07",
      name: "Sistema de Gestión Inmobiliaria",
      problem: "Centralizar clientes, propiedades, citas y ventas, sin coordinación manual de agenda.",
      decisions:
        "CRUD en PHP + MySQL, módulo de citas, consulta cruzada entre clientes, propiedades y ventas.",
      result: "Ciclo completo de venta inmobiliaria operado desde un solo sistema.",
      stack: ["PHP", "HTML", "MySQL"],
    },
    {
      index: "08",
      name: "Cotizador de Cortinas a Medida",
      problem: "Cotizaciones manuales, lentas y propensas a error, con muchas variables por producto.",
      decisions:
        "Formulario dinámico que adapta campos según el insumo; cálculos de costos y medidas en tiempo real con JavaScript, sin recargar la página; CRUD completo sobre Laravel + MySQL.",
      result: "Cotizaciones más rápidas y consistentes.",
      stack: ["Laravel", "MySQL", "JavaScript", "Bootstrap"],
    },
  ],
  servicesSection: {
    eyebrow: "02 · Servicios",
    title: "Qué puedo hacer por tu negocio",
    intro:
      "Cada proyecto de arriba es una demo viva de algo que puedo construir para ti, con tu marca, tus datos y tu forma de trabajar.",
    examplesLabel: "Míralo en",
    andWord: "y",
    offers: [
      {
        title: "Un sitio que te trae clientes",
        body: "Para inmobiliarias, restaurantes, consultorios y negocios locales. Rápido en el celular, fácil de encontrar en Google y con cada contacto llegando a tu WhatsApp o a tu panel, con nombre y teléfono.",
        price: "Desde $12,000 MXN",
        priceDetail: "Listo en 2 a 3 semanas. Con cotizador, agenda en línea o panel para ver tus prospectos, desde $35,000 y de 4 a 6 semanas.",
        examples: [
          { slug: "lindero", name: "Lindero" },
          { slug: "mediodia", name: "Mediodía" },
          { slug: "marea", name: "Marea" },
        ],
      },
      {
        title: "Un sistema para operar tu negocio",
        body: "Pedidos, citas, órdenes de trabajo, cobros o inventario: lo que hoy llevas en papel, Excel y WhatsApp, en un solo sistema que tu equipo usa desde el celular.",
        price: "Desde $80,000 MXN",
        priceDetail: "De 8 a 12 semanas, según cuántos módulos necesites. Se paga en tres partes conforme lo vas viendo funcionar.",
        examples: [
          { slug: "marea", name: "Sobremesa" },
          { slug: "voltio", name: "Voltio" },
          { slug: "quinta", name: "Quinta Tamarindo" },
        ],
      },
      {
        title: "Mejorar el sitio que ya tienes",
        body: "Si tu sitio carga lento, no aparece en Google o no te llegan mensajes, lo reviso, te explico qué falla en palabras claras y lo arreglo.",
        price: "Revisión: $2,500 MXN",
        priceDetail: "Te entrego en 3 días qué falla y cuánto cuesta arreglarlo. Si me encargas el arreglo, la revisión se descuenta.",
        examples: [],
      },
    ],
    pricingTitle: "Lo que va en cada precio",
    pricingNotes: [
      "Precio cerrado y por escrito antes de empezar: no cambia a mitad del proyecto.",
      "En un sitio pagas la mitad para empezar y la otra mitad ya publicado; un sistema, en tres partes.",
      "El dominio y la cuenta quedan a tu nombre; el código también es tuyo.",
      "Un mes de ajustes sin costo después de publicar. Después, mantenimiento opcional desde $2,000 al mes.",
      "Precios en pesos mexicanos, más IVA si necesitas factura.",
    ],
    processTitle: "Cómo trabajamos",
    steps: [
      {
        title: "Platicamos",
        body: "Una llamada sobre tu negocio, tus clientes y lo que necesitas. Sin costo y sin compromiso.",
      },
      {
        title: "Propuesta por escrito",
        body: "Qué incluye, cuánto cuesta y cuándo está listo, antes de empezar.",
      },
      {
        title: "Avances cada semana",
        body: "Desde la primera semana ves el sitio funcionando en un enlace que abres en tu celular.",
      },
      {
        title: "Lanzamiento",
        body: "Lo publicamos con tu dominio y te enseño a usarlo y a cambiar lo que necesites.",
      },
    ],
    cta: "Cuéntame de tu negocio",
  },
  caseStudyLabels: {
    readCase: "Ver caso completo",
    back: "Volver a proyectos",
    metaSuffix: "Caso de estudio",
  },
  caseStudies: {
    marea: {
      kicker: "Caso de estudio · Restaurantes",
      title: "Sobremesa, un sistema completo para restaurantes",
      summary:
        "El sitio web, los pedidos desde la mesa, la cocina, la caja y los reportes de un restaurante en un solo sistema. Se muestra con Marea, una marisquería ficticia de Mazatlán; cada cliente real recibe su propio sitio y su marca sobre el mismo sistema.",
      facts: [
        { label: "Para", value: "Restaurantes y cadenas pequeñas" },
        { label: "Mi rol", value: "Diseño, desarrollo full-stack y despliegue" },
        { label: "Pruebas", value: "Más de 1,600, con integración y E2E" },
        { label: "Stack", value: "Next.js 16, PostgreSQL, Prisma, Stripe Connect, Docker" },
      ],
      sections: [
        {
          heading: "El problema",
          body: [
            "En un restaurante pequeño la comanda va en papel, las reservaciones llegan por WhatsApp y el corte de caja no cuadra. El cliente espera a que alguien le tome la orden y el dueño no sabe qué vendió hasta que cuenta el dinero.",
          ],
        },
        {
          heading: "Un sitio que vende",
          body: [
            "El sitio del restaurante sale de sus propios datos: menú, promociones, testimonios y horario se editan desde el panel. Reservar una mesa toma un minuto y la base de datos impide dos reservaciones en la misma mesa y hora.",
          ],
          image: { file: "sitio.jpg", alt: "Portada del sitio de Marea, con una palapa frente al mar.", caption: "La portada del sitio, en español y en inglés." },
        },
        {
          heading: "Pedir desde la mesa",
          body: [
            "El cliente escanea el QR de su mesa, ve el menú con fotos, elige y paga con tarjeta o en caja. Sigue su pedido en vivo sin crear cuenta.",
          ],
          image: { file: "menu-qr.jpg", alt: "Menú en el celular, con fotos de aguachile y coctel de camarón.", caption: "El menú del QR, en el celular del cliente.", phone: true },
        },
        {
          heading: "Tablero y cocina en tiempo real",
          body: [
            "Cada pedido aparece en el tablero del piso y en la pantalla de cocina en menos de un segundo, sin recargar. La cocina lee cada pedido a distancia y lo avanza con un toque; una impresora térmica saca la comanda.",
          ],
          image: { file: "tablero.jpg", alt: "Tablero de pedidos con columnas Pendiente, En preparación, Listo y Entregado.", caption: "El tablero de pedidos del gerente." },
        },
        {
          heading: "La pantalla de cocina",
          body: [
            "Sin precios ni menús: solo lo que hay que preparar, en letra grande, con el tiempo que lleva cada pedido y las notas de alergias resaltadas.",
          ],
          image: { file: "cocina.jpg", alt: "Pantalla de cocina con tres pedidos en columnas.", caption: "La pantalla de cocina, pensada para leerse a distancia." },
        },
        {
          heading: "Caja y reportes",
          body: [
            "Turnos de caja con diferencia al cierre, reembolsos atados al turno y reportes de venta comparados contra el periodo anterior, exportables a Excel.",
          ],
          image: { file: "reportes.jpg", alt: "Reporte de ventas de los últimos 7 días con gráfica por día y platillos más vendidos.", caption: "Ventas de la semana, en pesos." },
        },
      ],
      engineeringTitle: "Lo que hay debajo",
      engineering: [
        "Cada restaurante aislado por la propia base de datos (row level security): una consulta que olvida filtrar no ve nada, en vez de ver todo.",
        "Pagos con Stripe Connect a la cuenta de cada negocio; solo el webhook firmado marca un pago como cobrado, así que nunca se aplica dos veces.",
        "Tiempo real con LISTEN/NOTIFY de Postgres y server-sent events: cinco pantallas en reposo pasaron de 605 consultas por minuto a 2.",
        "Una prueba recorre todas las acciones del servidor y falla si alguna olvida revisar permisos.",
        "Respaldos cifrados cada seis horas y una restauración que se prueba sola cada mes en CI.",
      ],
    },
    voltio: {
      kicker: "Caso de estudio · Talleres de reparación",
      title: "Un sistema para talleres de reparación",
      summary:
        "Recepción con folio, seguimiento en línea, cotizaciones que el cliente aprueba desde su celular, cobros y garantías. Se muestra con Voltio, un taller ficticio de Guadalajara.",
      facts: [
        { label: "Para", value: "Talleres de celulares, laptops y consolas" },
        { label: "Mi rol", value: "Diseño y desarrollo full-stack" },
        { label: "Pruebas", value: "Integración contra Postgres real, incluidas carreras" },
        { label: "Stack", value: "Next.js 16, PostgreSQL, Prisma, Docker" },
      ],
      sections: [
        {
          heading: "El problema",
          body: [
            "Tres cosas fallan cada semana en un taller pequeño: el cliente llama para saber si su equipo ya está, discute un precio que nadie dejó por escrito y nadie anotó cómo llegó el equipo.",
          ],
        },
        {
          heading: "Recepción en un minuto",
          body: [
            "La recepción empieza por el teléfono: si ya es cliente, se llenan sus datos y sus equipos anteriores. Se anota cómo llega el equipo, con fotos, y sale un recibo con folio y un QR para que el cliente lo siga.",
          ],
          image: { file: "recepcion.jpg", alt: "Formulario de recepción con cliente, equipo y estado físico.", caption: "Recibir un equipo." },
        },
        {
          heading: "El cliente aprueba desde su celular",
          body: [
            "El cliente abre su enlace privado, ve el diagnóstico, las fotos y la cotización desglosada, y la aprueba o rechaza ahí mismo. Nada se repara ni se cobra sin esa aprobación, y queda registrada con fecha y hora.",
          ],
          image: { file: "seguimiento.jpg", alt: "Página de seguimiento en el celular con la cotización y el botón para aprobar.", caption: "El seguimiento que abre el cliente.", phone: true },
        },
        {
          heading: "El taller de un vistazo",
          body: [
            "El dueño ve lo que está abierto, lo que espera respuesta del cliente, lo atrasado y lo cobrado en el mes.",
          ],
          image: { file: "panel.jpg", alt: "Resumen del panel con órdenes abiertas, cobrado del mes y órdenes atrasadas.", caption: "El resumen del dueño." },
        },
        {
          heading: "Cada orden, completa",
          body: [
            "Recepción, diagnóstico, cotización, cobros, fotos e historial en una sola pantalla, con un botón para avisar al cliente por WhatsApp.",
          ],
          image: { file: "orden.jpg", alt: "Detalle de una orden esperando aprobación, con recepción, diagnóstico y cobro.", caption: "Una orden esperando la respuesta del cliente." },
        },
      ],
      engineeringTitle: "Lo que hay debajo",
      engineering: [
        "Aprobar es decir sí a un precio específico: la respuesta lleva el id de la cotización que el cliente veía, y un doble toque cuenta una sola vez.",
        "Una máquina de estados validada después de bloquear la fila: dos personas con botones contradictorios obtienen un movimiento y un rechazo.",
        "Un historial que la base de datos impide reescribir, incluso para el dueño de la tabla.",
        "Avisos por correo que no se pierden ni se duplican (outbox transaccional).",
        "Una prueba recorre todas las acciones del servidor y falla si alguna no revisa primero quién la llama.",
      ],
    },
    lindero: {
      kicker: "Caso de estudio · Inmobiliarias",
      title: "Lindero, un sitio inmobiliario que responde lo que el comprador pregunta",
      summary:
        "Buscador, mapa, fichas, comparador y valuador para una inmobiliaria. Se muestra con Lindero, una inmobiliaria ficticia de Hermosillo; cada cliente recibe su marca, su ciudad y su inventario.",
      facts: [
        { label: "Para", value: "Inmobiliarias y asesores independientes" },
        { label: "Mi rol", value: "Diseño, desarrollo y despliegue" },
        { label: "Calidad", value: "Lighthouse 100 en accesibilidad y SEO, sin errores de axe" },
        { label: "Stack", value: "Next.js 16, React 19, Tailwind CSS 4, Leaflet" },
      ],
      sections: [
        {
          heading: "El problema",
          body: [
            "En un portal de casas todas las fichas se ven igual: fotos, precio y recámaras. En Hermosillo lo que decide una compra es otra cosa: si la fachada da al poniente, cuánto llega de luz en julio y cuánto se paga al mes. El comprador lo pregunta por WhatsApp una y otra vez, y el asesor lo responde de memoria.",
          ],
        },
        {
          heading: "Buscar como se habla",
          body: [
            "La búsqueda es una frase que se completa: «Busco una casa en venta en Pitic, hasta 5 millones». Cada parte es un menú y la frase lleva directo a los resultados.",
          ],
          image: { file: "inicio.jpg", alt: "Portada de Lindero con el buscador en una frase junto a una casa con alberca.", caption: "La portada: la búsqueda es la primera frase." },
        },
        {
          heading: "Filtrar sin perderse",
          body: [
            "Recámaras, baños y extras como alberca o paneles solares, en lista o en mapa. Cada filtro queda en la dirección de la página, así que una búsqueda se comparte por WhatsApp tal cual.",
          ],
          image: { file: "buscador.jpg", alt: "Resultados de casas en venta con filtros de recámaras, baños y extras.", caption: "Nueve casas en venta, con sus filtros." },
        },
        {
          heading: "Cómo le pega el sol",
          body: [
            "Cada casa enseña su lote visto desde arriba y la trayectoria del sol en junio, marzo o diciembre. Al mover la hora se marcan las paredes que reciben sol directo, calculado con la posición real del sol en Hermosillo.",
          ],
          image: { file: "sol.jpg", alt: "Diagrama del lote visto desde arriba con la trayectoria del sol y la hora en 5:30 p. m.", caption: "Una tarde de junio en una casa con la fachada al norte." },
        },
        {
          heading: "Cuánto llega de luz",
          body: [
            "El recibo de julio estimado con la tarifa de CFE, según el tamaño de la casa, el sol en sus fachadas, el termostato, la alberca y los paneles. Lo compara con la misma casa en otra orientación, para que el comprador vea en pesos lo que vale una fachada al norte.",
          ],
          image: { file: "luz.jpg", alt: "Estimación del recibo de luz de julio con el consumo desglosado en kWh.", caption: "El recibo de julio, con y sin paneles solares." },
        },
        {
          heading: "Hecho para el celular",
          body: [
            "La mayoría llega desde un enlace de WhatsApp. Las fotos se deslizan con el dedo y se abren a pantalla completa, la foto de la tarjeta se transforma en la de la ficha al abrirla y el encabezado se esconde mientras se lee.",
          ],
          image: { file: "ficha-celular.jpg", alt: "Ficha de una casa en el celular con la galería de fotos, el precio y el botón de WhatsApp.", caption: "La ficha en el celular.", phone: true },
        },
        {
          heading: "Para quien vende",
          body: [
            "«¿Cuánto vale tu casa?» da un rango al momento con precios por colonia y ajustes por tamaño, antigüedad y estado, y termina en un mensaje de WhatsApp con los datos ya puestos: un contacto de alguien que quiere vender.",
          ],
          image: { file: "valuador.jpg", alt: "Valuador con la frase «Tengo una casa en Pitic de 200 m² construidos» y un rango de precio.", caption: "El valuador para quien vende." },
        },
        {
          heading: "Lo que ve la inmobiliaria",
          body: [
            "Cada visita agendada y cada uso del valuador entra al panel como prospecto, con su nombre, su WhatsApp y la casa que le interesa, asignado al asesor con menos pendientes. El asesor lo mueve por etapas, deja notas, confirma visitas y ve qué seguimientos se le vencen.",
            "Lo que cambia en el panel se ve en el sitio: una casa apartada o con precio nuevo lleva su aviso en la ficha y en el buscador.",
          ],
          image: { file: "panel.jpg", alt: "Panel de asesores con los prospectos en columnas: nuevo, contactado, visita y oferta.", caption: "Los prospectos por etapa, en el panel de asesores." },
        },
      ],
      engineeringTitle: "Lo que hay debajo",
      engineering: [
        "Todo el inventario se prerenderiza con Cache Components de Next.js 16: cada ficha carga como página estática y su imagen para compartir se genera al compilar.",
        "Asoleamiento con fórmulas solares (declinación y ecuación del tiempo) para la latitud de Hermosillo; el mismo cálculo alimenta el recibo de luz.",
        "Agrupación de precios en el mapa hecha a la medida: junta las etiquetas que se enciman en pantalla, no por distancia, así nunca se tapa un precio.",
        "La foto pasa de la tarjeta a la ficha con View Transitions de React 19, sin movimiento para quien lo pide en su sistema.",
        "Accesibilidad revisada con axe en celular y escritorio en cada página, incluido el panel.",
        "En la demo, el panel guarda en el navegador de cada visitante: cada quien prueba su propia copia sin romper la de nadie.",
      ],
    },
    mediodia: {
      kicker: "Caso de estudio · Energía solar",
      title: "Mediodía, un sitio que le dice a cada visitante cuánto va a ahorrar",
      summary:
        "Calculadora de ahorro, propuesta con financiamiento, acomodo de los paneles en el techo y panel de seguimiento para un instalador de paneles solares. Se muestra con Mediodía, un instalador ficticio de Hermosillo; cada cliente recibe su marca, sus precios y su ciudad.",
      facts: [
        { label: "Para", value: "Instaladores de paneles solares" },
        { label: "Mi rol", value: "Diseño, desarrollo y cálculos" },
        { label: "Calidad", value: "Sin errores de axe en celular y escritorio" },
        { label: "Stack", value: "Next.js 16, React 19, Tailwind CSS 4" },
      ],
      sections: [
        {
          heading: "El problema",
          body: [
            "Los sitios de paneles solares se parecen: una foto de un techo, «ahorra hasta 95 %» y un botón de «cotiza gratis». Quien llega quiere saber cuánto le toca a él, y para saberlo tiene que dejar sus datos y esperar. La mayoría se va antes.",
          ],
        },
        {
          heading: "Empieza por el recibo",
          body: [
            "La primera pregunta del sitio es la que el instalador le hace a todos: cuánto pagaste de luz en julio y agosto. Con ese número se reconstruye el consumo del año con la tarifa de CFE y se responde al momento: cuántos paneles, cuánto quedaría el recibo y en cuántos años se pagan.",
          ],
          image: { file: "respuesta.jpg", alt: "La respuesta de Mediodía: «Con 16 paneles ese recibo sería de $40», junto a los recibos de un año, hoy y con paneles.", caption: "Con $8,400 de recibo: 16 paneles y un recibo de $40." },
        },
        {
          heading: "Una propuesta que se puede mover",
          body: [
            "La cantidad de paneles se ajusta con el dedo y todo se recalcula: precio, ahorro, años para pagarse y la gráfica de lo ahorrado contra lo que costaron. Abajo vienen las mensualidades a 12, 24, 36, 48 o 60 meses, con lo que se pone de la bolsa mientras se paga el crédito.",
            "Como casi nunca decide una sola persona, el cálculo se manda por WhatsApp: el enlace abre la página con el mismo recibo y los mismos paneles.",
          ],
          image: { file: "propuesta.jpg", alt: "Propuesta de 16 paneles: $192,900 instalados, se pagan en 5 años y una gráfica del ahorro acumulado contra el precio.", caption: "La propuesta, con la gráfica de ahorro a 25 años." },
        },
        {
          heading: "Así quedarían en tu techo",
          body: [
            "La losa vista desde arriba con los paneles acomodados mirando al sur. La separación entre filas sale de la sombra del sol en diciembre, y los lugares que el tinaco tapa en invierno se dejan libres. Se cambian las medidas, la orientación de la fachada, la época del año y la hora.",
          ],
          image: { file: "techo.jpg", alt: "Losa de 10 por 15 metros vista desde arriba con filas de paneles, la sombra del tinaco y controles de medidas, orientación y hora.", caption: "Las sombras de diciembre a las 10 de la mañana." },
        },
        {
          heading: "Hecho para el celular",
          body: [
            "El número del recibo se escribe en grande y la respuesta aparece debajo sin cambiar de página. Al bajar, una barra fija lleva la propuesta y el botón para agendar la visita técnica, que se manda por WhatsApp con el cálculo ya escrito.",
          ],
          image: { file: "celular.jpg", alt: "Mediodía en el celular: la pregunta del recibo, $8,400 y la respuesta de 16 paneles.", caption: "La calculadora en el celular.", phone: true },
        },
        {
          heading: "Lo que ve el instalador",
          body: [
            "Cada visita agendada llega al panel con el recibo, los paneles y el precio que el cliente vio. El instalador la mueve por etapas: visita técnica, propuesta, contrato, instalación, trámite con CFE y generando. En «Hoy» ve lo que toca hacer y las propuestas que llevan días sin respuesta.",
          ],
          image: { file: "panel.jpg", alt: "Panel del instalador: visitas, propuestas por cerrar, lo vendido en 30 días y los pendientes de hoy.", caption: "El resumen del día en el panel del instalador." },
        },
        {
          heading: "El trámite con CFE, a la vista",
          body: [
            "Después de instalar falta lo que más desespera al cliente: que CFE reciba la solicitud, inspeccione y cambie el medidor. Cada paso se marca con su fecha, y si un trámite lleva más de 15 días sin avance, el panel avisa que toca llamar. Con un toque se le manda al cliente por WhatsApp cómo va.",
          ],
          image: { file: "cfe.jpg", alt: "Detalle de una clienta con el trámite de CFE: solicitud ingresada, inspección hecha y medidor bidireccional pendiente.", caption: "Un trámite con CFE paso por paso." },
        },
      ],
      engineeringTitle: "Lo que hay debajo",
      engineering: [
        "La tarifa 1F y la DAC de CFE con sus escalones de verano e invierno, el IVA y el mínimo; el consumo se obtiene del recibo invirtiendo el cálculo por bisección.",
        "La medición neta se simula mes por mes con la generación de Hermosillo: lo que sobra en primavera se guarda para el verano, como lo cuenta CFE.",
        "La posición del sol (declinación y ecuación del tiempo) decide la separación entre filas y los lugares que sombrea el tinaco en invierno.",
        "El enlace para compartir guarda el recibo, la tarifa y los paneles en la dirección de la página; no hace falta cuenta ni servidor.",
        "Accesibilidad revisada con axe en celular y escritorio, incluido el panel; la gráfica trae su tabla para quien no la ve.",
        "En la demo, el panel guarda en el navegador de cada visitante: cada quien prueba su propia copia sin romper la de nadie.",
      ],
    },
    quinta: {
      kicker: "Caso de estudio · Eventos",
      title: "Quinta Tamarindo, un sitio que contesta si tu fecha está libre",
      summary:
        "Calendario de fechas libres, cotizador de bodas y XV años, plano de mesas y un panel con calendario, clientes y abonos para una quinta de eventos. Se muestra con Quinta Tamarindo, una quinta ficticia de Culiacán; cada cliente recibe su marca, sus precios y sus espacios.",
      facts: [
        { label: "Para", value: "Quintas, jardines y salones de eventos" },
        { label: "Mi rol", value: "Diseño, desarrollo y cálculos" },
        { label: "Calidad", value: "Sin errores de axe en celular y escritorio" },
        { label: "Stack", value: "Next.js 16, React 19, Tailwind CSS 4" },
      ],
      sections: [
        {
          heading: "El problema",
          body: [
            "Quien busca dónde hacer su boda o unos XV escribe a cinco quintas la misma pregunta: ¿tienen libre el 13 de febrero y cuánto sale para 200? Las respuestas llegan por WhatsApp horas después, el precio viene en un PDF y la fecha no se detiene mientras tanto. Gana la quinta que contesta primero.",
          ],
        },
        {
          heading: "La fecha primero",
          body: [
            "El sitio abre con la foto de una noche en la quinta y cuántos sábados quedan libres en los próximos tres meses, con dos caminos: ver fechas y precios o agendar el recorrido. Justo abajo está un calendario de un año con las fechas libres encendidas, como los focos de una guirnalda. Si la fecha ya está ocupada, el sitio propone las libres más cercanas en lugar de solo decir que no.",
            "Para cada día dice a qué hora se mete el sol, a qué hora conviene la ceremonia y qué tan fresca será la noche, y en los meses de calor recomienda el salón con clima.",
          ],
          image: { file: "fecha.jpg", alt: "Calendario de febrero con un sábado ocupado elegido y, a la izquierda, las fechas libres más cercanas: viernes 5, domingo 7 y sábado 13.", caption: "Un sábado ocupado y las fechas libres de alrededor." },
        },
        {
          heading: "El precio al momento",
          body: [
            "La cotización sale del día de la semana, el espacio, los invitados, el paquete y los extras, con IVA y sin cargos que aparezcan después. Cada tipo de evento trae sus extras sugeridos, y el recibo dice cuánto es por invitado, con cuánto se aparta la fecha y hasta cuándo se liquida.",
          ],
          image: { file: "cotizacion.jpg", alt: "Cotizador con 200 invitados, el jardín y el paquete todo incluido; a la derecha el recibo: $243,000 con IVA, $1,215 por invitado y $72,900 para apartar.", caption: "Una boda de 200 invitados en el jardín, todo incluido." },
        },
        {
          heading: "Así se acomodan tus invitados",
          body: [
            "El plano del jardín o del salón con las mesas de 10 llenándose desde la pista hacia afuera. En el jardín quedan bajo los tamarindos, con las guirnaldas de árbol a árbol. El sitio dice cuántas mesas son y si sobra o falta lugar, que es la duda de cualquiera con 250 invitados y un salón para 210.",
          ],
          image: { file: "plano.jpg", alt: "Plano del jardín visto desde arriba: la pista al centro, el escenario, la barra, cuatro tamarindos y 20 mesas redondas alrededor.", caption: "200 invitados: 20 mesas, y caben 15 más." },
        },
        {
          heading: "Hecho para el celular",
          body: [
            "Revisado a 320, 360, 390 y 430 px de ancho, sin nada que se salga de la pantalla. El calendario se toca con el pulgar, y al bajar queda una barra con la fecha, el total y el botón para agendar el recorrido. El recorrido se pide por WhatsApp con la cotización ya escrita, y la fecha queda en espera tres días sin pagar nada. Quien todavía no quiere agendar recibe su cotización por WhatsApp, sabe que le contestan en menos de 15 minutos y llega al panel como cliente que cotizó.",
          ],
          image: { file: "celular.jpg", alt: "Quinta Tamarindo en el celular: la foto de la portada, los sábados libres que quedan y los botones para ver fechas y agendar recorrido.", caption: "La portada en el celular.", phone: true },
        },
        {
          heading: "Lo que ve el dueño",
          body: [
            "Cada recorrido agendado llega al panel con la cotización del cliente. En «Hoy» el dueño ve lo cobrado en el mes, lo que falta por cobrar, lo que toca hacer hoy y mañana (las esperas por vencer y los saldos vencidos, primero) y qué sábados siguen libres, para moverlos en redes.",
          ],
          image: { file: "panel.jpg", alt: "Panel de la quinta: cobrado este mes, por cobrar, prospectos y sábados vendidos, con los pendientes de hoy y mañana.", caption: "El resumen del día en el panel de la quinta." },
        },
        {
          heading: "Apartados y abonos",
          body: [
            "Un evento se paga en partes. El panel sugiere el apartado del 30 % y después lo que falta; con el primer pago la fecha queda apartada y con el último el evento pasa solo a liquidado. Cada pago se manda como recibo por WhatsApp, y si un saldo se vence el cliente aparece en rojo.",
          ],
          image: { file: "pagos.jpg", alt: "Ficha de unos XV años con el saldo vencido: pagado $91,100 de $203,600, dos pagos con su botón para mandar el recibo y el abono sugerido de $112,500.", caption: "Unos XV con el saldo vencido." },
        },
      ],
      engineeringTitle: "Lo que hay debajo",
      engineering: [
        "La puesta de sol de Culiacán se calcula para cada fecha con la declinación solar y la ecuación del tiempo; de ahí sale la hora sugerida de la ceremonia.",
        "El plano acomoda las mesas en una cuadrícula escalonada que esquiva la pista, el escenario, la barra y los troncos de los árboles, y las llena de la pista hacia afuera.",
        "La fecha en espera vence sola a los tres días: mientras tanto, el calendario público la muestra punteada a los demás visitantes.",
        "Todo se calcula con la zona horaria de Culiacán, para que «hoy» y «mañana» no cambien según dónde esté el servidor.",
        "Accesibilidad revisada con axe en celular y escritorio, incluido el panel; el calendario es una tabla con el estado de cada día en el nombre de su botón.",
        "En la demo, el panel guarda en el navegador de cada visitante: cada quien prueba su propia copia sin romper la de nadie.",
      ],
    },
  },
  aboutSection: {
    eyebrow: "03 · Sobre mí",
    paragraphs: [
      "Aprendo cada tecnología construyendo con ella — proyectos reales, no solo tutoriales. Así sé de verdad cuándo conviene usarla y qué trade-offs trae.",
      "Combino ese enfoque práctico con experiencia real en producción, en un stack moderno enfocado en negocios y producto. Trabajo remoto, con base en LATAM.",
    ],
    cvLabel: "Descargar CV",
  },
  skillGroups: [
    { label: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
    { label: "Backend", items: ["Node.js", "NestJS", "PHP", "Python"] },
    { label: "Datos", items: ["PostgreSQL", "MySQL", "Prisma"] },
    { label: "Infraestructura", items: ["Docker", "AWS", "CI/CD", "Playwright"] },
  ],
  experienceSection: {
    eyebrow: "04 · Experiencia laboral",
  },
  experience: [
    {
      period: "Oct 2025 — Presente",
      role: "Programador Full-Stack",
      context: "Freelance & Producto",
      description:
        "Desarrollo full-stack (backend, frontend y base de datos) para una plataforma web en producción, dando soporte y construyendo nuevas funcionalidades sobre un stack PHP/CodeIgniter + Vue + MySQL, con un servicio complementario en NestJS.",
      stack: ["PHP / CodeIgniter", "Vue", "MySQL", "NestJS"],
    },
  ],
  educationSection: {
    eyebrow: "05 · Formación",
  },
  education: [
    {
      period: "2025 — Presente",
      title: "Ingeniería en Desarrollo y Gestión de Software",
      institution: "Universidad Tecnológica de Hermosillo",
    },
    {
      period: "2023 — 2025",
      title: "TSU en Tecnologías de la Información",
      institution: "Desarrollo de Software Multiplataforma · Universidad Tecnológica de Hermosillo",
    },
  ],
  contactSection: {
    eyebrow: "06 · Contacto",
    heading: "¿Trabajamos juntos",
    headingMark: "?",
    subtitle:
      "Cuéntame sobre tu proyecto — normalmente respondo en menos de 24 horas.",
    form: {
      nameLabel: "Nombre",
      namePlaceholder: "Tu nombre",
      emailLabel: "Correo",
      emailPlaceholder: "tu@correo.com",
      messageLabel: "Mensaje",
      messagePlaceholder: "Cuéntame de tu negocio y qué te gustaría lograr…",
      needLabel: "¿Qué necesitas?",
      needs: ["Un sitio web", "Un sistema", "Mejorar mi sitio", "Otra cosa"],
      whatsappLabel: "Escríbeme por WhatsApp",
      whatsappNote: "Al {phone}. Por ahí respondo más rápido.",
      whatsappGreeting: "Hola Filiberto, vi tu portafolio y me gustaría platicar de un proyecto.",
      whatsappWithNeed: "Hola Filiberto, vi tu portafolio. Te escribo por: {need}.",
      emailDivider: "O déjame tu correo y te escribo",
      submitLabel: "Enviar mensaje",
      sendingLabel: "Enviando…",
      successMessage: "¡Gracias! Tu mensaje fue enviado — te responderé pronto.",
      errors: {
        validation: "Revisa los campos: nombre, correo y mensaje son obligatorios.",
        notConfigured: "El envío de correo no está configurado todavía.",
        sendFailed: "No se pudo enviar el mensaje. Intenta de nuevo.",
        generic: "No se pudo enviar el mensaje.",
      },
    },
    githubLabel: "GitHub",
    linkedinLabel: "LinkedIn",
  },
};

export default dictionary;
