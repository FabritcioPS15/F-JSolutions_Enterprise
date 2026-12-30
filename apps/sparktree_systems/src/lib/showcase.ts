export const showcaseProducts = [
  {
    slug: 'sparkbots',
    name: 'SparkBots',
    category: 'CRM con IA',
    description: 'Un CRM con un módulo RAG para consultar información de la empresa y apoyar el seguimiento comercial.',
    intro:
      'SparkBots centraliza tus contactos y oportunidades en un solo lugar y le suma una capa de inteligencia artificial: tu equipo puede consultar documentos internos, contratos y presentaciones en lenguaje natural, sin perder tiempo buscando información.',
    features: [
      'Gestión de contactos y empresas',
      'Pipeline de oportunidades comerciales',
      'Consultas sobre documentos con RAG',
      'Registro de actividades y llamadas',
      'Reportes de ventas y embudo',
      'Recordatorios y seguimiento automático',
    ],
    idealFor: [
      'Equipos comerciales y de ventas',
      'Agencias y consultoras',
      'Empresas con ciclo de ventas consultivo',
      'Organizaciones que manejan muchos documentos',
    ],
    useCases: [
      {
        title: 'Consulta documental inteligente',
        copy: 'El vendedor pregunta "¿qué le prometimos al cliente X?" y el asistente responde citando el documento real, sin abrir carpetas ni PDFs uno por uno.',
      },
      {
        title: 'Seguimiento comercial ordenado',
        copy: 'Cada contacto, oportunidad y actividad queda registrada con responsable y fecha, así ningún seguimiento se pierde entre chats y notas sueltas.',
      },
      {
        title: 'Decisiones con datos',
        copy: 'Los reportes del embudo muestran en qué etapa se estancan las oportunidades y qué vendedor necesita apoyo.',
      },
    ],
    faq: [
      {
        question: '¿Qué es el módulo RAG de SparkBots?',
        answer:
          'Es un asistente que responde preguntas usando tus propios documentos. Indexa contratos, propuestas y manuales internos para que el equipo consulte la información sin depender de una sola persona.',
      },
      {
        question: '¿Necesito saber programar para usarlo?',
        answer:
          'No. SparkBots está pensado para uso diario del equipo comercial: se configura con tu catálogo de contactos y documentos, y se usa desde una interfaz simple.',
      },
      {
        question: '¿Se puede integrar con WhatsApp o correo?',
        answer:
          'Depende de la configuración del proyecto. En la implementación definimos qué integraciones necesita tu operación y las habilitamos por etapas.',
      },
    ],
    imageAlt: 'Vista conceptual de un CRM con oportunidades y asistente de consulta documental',
    icon: 'crm',
  },
  {
    slug: 'edsumi',
    name: 'EDSUMI',
    category: 'Academia online',
    description: 'Una academia virtual para impartir cursos, organizar contenidos y seguir el avance de estudiantes.',
    intro:
      'EDSUMI te permite crear y vender cursos en línea con aulas virtuales, lecciones organizadas por módulos y un seguimiento detallado del progreso de cada estudiante, desde el primer login hasta la certificación.',
    features: [
      'Creación de cursos y módulos',
      'Aulas virtuales con lecciones',
      'Seguimiento del progreso del estudiante',
      'Evaluaciones y tareas',
      'Certificados de finalización',
      'Panel para instructores',
    ],
    idealFor: [
      'Academias y centros de formación',
      'Consultoras que venden capacitación',
      'Creadores de cursos y membresías',
      'Recursos humanos con formación interna',
    ],
    useCases: [
      {
        title: 'Curso autogestionado',
        copy: 'Subes tus lecciones una vez y el estudiante avanza a su ritmo; tú ves quién va atrasado y quién ya terminó.',
      },
      {
        title: 'Aula en vivo y grabada',
        copy: 'Combina sesiones en vivo con contenido grabado para que nadie se pierda una clase por un conflicto de horario.',
      },
      {
        title: 'Reportes de aprendizaje',
        copy: 'Sabe qué lección tiene más abandono y en qué punto se traban los estudiantes para mejorar tu contenido.',
      },
    ],
    faq: [
      {
        question: '¿Puedo subir videos y materiales propios?',
        answer:
          'Sí. Las lecciones admiten video, documentos y enlaces; organizas todo por módulos y capítulos dentro de cada curso.',
      },
      {
        question: '¿El estudiante recibe certificado?',
        answer:
          'Sí, el sistema genera certificados de finalización que puedes personalizar con tu marca y los datos del curso.',
      },
      {
        question: '¿Sirve para cursos presenciales también?',
        answer:
          'EDSUMI está pensado para formación en línea, pero puedes usarlo como complemento de tus clases presenciales publicando materiales y evaluaciones.',
      },
    ],
    imageAlt: 'Vista conceptual de una academia virtual con cursos y progreso de aprendizaje',
    icon: 'academy',
  },
  {
    slug: 'sistema-restaurantes',
    name: 'Sistema para restaurantes',
    category: 'Gastronomía',
    description: 'Una solución para coordinar mesas, pedidos y la operación diaria de un restaurante.',
    intro:
      'Coordina salón y cocina en tiempo real: las mesas, los pedidos y su estado se actualizan al instante, y el resumen de ventas te muestra cómo va el negocio sin hacer cuentas a mano.',
    features: [
      'Mapa de mesas y estados',
      'Toma de pedidos en salón',
      'Comandas hacia cocina',
      'Resumen de ventas del día',
      'Control de insumos básicos',
      'Reportes por turno y producto',
    ],
    idealFor: [
      'Restaurantes y cafés',
      'Bares y cervecerías',
      'Locales de comida rápida',
      'Servicios de catering',
    ],
    useCases: [
      {
        title: 'Pedido directo a cocina',
        copy: 'El mozo registra el pedido desde la mesa y aparece al instante en pantalla de cocina, sin gritos ni papelitos.',
      },
      {
        title: 'Control de mesas en tiempo real',
        copy: 'Sabes qué mesa está ocupada, esperando cuenta o libre, y asignas atención donde más se necesita.',
      },
      {
        title: 'Ventas del día al cerrar',
        copy: 'El cierre muestra ventas por producto, por turno y por mozo, listo para cuadrar caja.',
      },
    ],
    faq: [
      {
        question: '¿Funciona sin internet?',
        answer:
          'El sistema requiere conexión para sincronizar; en la implementación definimos la mejor opción según la conectividad de tu local.',
      },
      {
        question: '¿Incluye control de inventario?',
        answer:
          'Incluye control básico de insumos. Si necesitas inventario completo con alertas y multi-almacén, lo resolvemos con Gestión de inventarios.',
      },
      {
        question: '¿Puedo usarlo en varios locales?',
        answer:
          'Sí, la configuración multi-sede permite consolidar la operación de cada local y comparar resultados.',
      },
    ],
    imageAlt: 'Vista conceptual de un panel de restaurante con mesas y pedidos',
    icon: 'restaurant',
  },
  {
    slug: 'sistema-colegios',
    name: 'Sistema para colegios',
    category: 'Educación',
    description: 'Una plataforma para centralizar estudiantes, asistencia y seguimiento académico del colegio.',
    intro:
      'Centraliza la vida académica del colegio: matrículas, estudiantes, asistencia diaria, notas y comunicación con las familias en una sola plataforma que reemplaza los cuadernos y hojas sueltas.',
    features: [
      'Matrícula y expedientes de estudiantes',
      'Registro de asistencia diario',
      'Calificaciones y seguimiento académico',
      'Horarios y secciones',
      'Reportes para dirección',
      'Portal para apoderados',
    ],
    idealFor: [
      'Colegios privados',
      'Institutos y academias presenciales',
      'Guarderías y nidos',
      'Centros de educación complementaria',
    ],
    useCases: [
      {
        title: 'Asistencia sin papel',
        copy: 'El docente pasa lista desde el celular o la tablet y dirección ve la asistencia consolidada al instante.',
      },
      {
        title: 'Expediente siempre ordenado',
        copy: 'Datos del estudiante, apoderados, historial de notas y asistencia en un solo lugar, disponible cuando se necesita.',
      },
      {
        title: 'Información para familias',
        copy: 'Los apoderados consultan notas, asistencia e información del colegio sin tener que llamar a secretaría.',
      },
    ],
    faq: [
      {
        question: '¿Los apoderados pueden entrar al sistema?',
        answer:
          'Sí, el portal para familias permite consultar notas, asistencia y comunicados del colegio con su propia clave.',
      },
      {
        question: '¿Sirve para inicial, primaria y secundaria?',
        answer:
          'Sí, el sistema maneja grados y secciones configurables según la estructura de tu institución.',
      },
      {
        question: '¿Puedo importar los datos actuales?',
        answer:
          'En la implementación migramos la información existente (estudiantes, apoderados, secciones) desde Excel o el sistema anterior que uses.',
      },
    ],
    imageAlt: 'Vista conceptual de un panel escolar con asistencia y cursos',
    icon: 'school',
  },
  {
    slug: 'gestion-inventarios',
    name: 'Gestión de inventarios',
    category: 'Operaciones',
    description: 'Controla entradas, salidas y existencias desde un panel para mantener tus almacenes al día.',
    intro:
      'Ten el control total de tu stock: registra entradas y salidas, recibe alertas antes de quedarte sin producto y consulta reportes por almacén o por producto desde un solo panel.',
    features: [
      'Control de existencias por producto',
      'Registro de entradas y salidas',
      'Alertas de stock bajo',
      'Multi-almacén y sedes',
      'Reportes de movimientos',
      'Códigos de barra y etiquetas',
    ],
    idealFor: [
      'Distribuidoras y mayoristas',
      'Tiendas y minimarkets',
      'Farmacias y bodegas',
      'Cualquier negocio con almacén',
    ],
    useCases: [
      {
        title: 'Nunca más sin stock',
        copy: 'El sistema avisa cuando un producto está por debajo del mínimo, antes de que un cliente lo pida y no lo tengas.',
      },
      {
        title: 'Inventario físico rápido',
        copy: 'Con códigos de barra registras productos escaneando, y el sistema cruza existencias teóricas vs. reales.',
      },
      {
        title: 'Sabes qué se mueve y qué no',
        copy: 'Los reportes muestran productos más vendidos, más devueltos y los que llevan meses quietos en almacén.',
      },
    ],
    faq: [
      {
        question: '¿Maneja varios almacenes?',
        answer:
          'Sí, puedes tener varios almacenes o sedes y transferir stock entre ellos con trazabilidad completa.',
      },
      {
        question: '¿Se conecta con mi caja registradora o facturación?',
        answer:
          'Depende del sistema que uses. En la implementación evaluamos tu facturador actual y definimos la mejor forma de integrar las salidas de inventario.',
      },
      {
        question: '¿Puedo importar mi inventario actual?',
        answer:
          'Sí, cargamos tu catálogo y existencias iniciales desde Excel o CSV antes de la salida en producción.',
      },
    ],
    imageAlt: 'Vista conceptual de un inventario con existencias y movimientos de almacén',
    icon: 'inventory',
  },
] as const

// Escenarios ilustrativos asociados a cada producto.
export const showcaseProjects = [
  {
    title: 'Seguimiento comercial con asistencia documental',
    sector: 'Ventas',
    description: 'Un equipo comercial consulta documentos internos y da seguimiento a sus oportunidades con SparkBots.',
    productSlug: 'sparkbots',
  },
  {
    title: 'Academia de capacitación online',
    sector: 'Formación',
    description: 'Una academia organiza cursos, lecciones y avances de estudiantes en EDSUMI.',
    productSlug: 'edsumi',
  },
  {
    title: 'Gestión de pedidos en un restaurante',
    sector: 'Gastronomía',
    description: 'Un restaurante coordina mesas y pedidos entre el salón y la cocina.',
    productSlug: 'sistema-restaurantes',
  },
  {
    title: 'Seguimiento académico de un colegio',
    sector: 'Educación',
    description: 'Un colegio reúne matrículas, asistencia y seguimiento de sus estudiantes.',
    productSlug: 'sistema-colegios',
  },
  {
    title: 'Control de almacenes para una distribuidora',
    sector: 'Distribución',
    description: 'Una distribuidora centraliza existencias y consulta movimientos de stock entre sedes.',
    productSlug: 'gestion-inventarios',
  },
] as const
