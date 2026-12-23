export const showcaseProducts = [
  {
    slug: 'sparkbots',
    name: 'SparkBots',
    category: 'CRM con IA',
    description: 'Un CRM con un módulo RAG para consultar información de la empresa y apoyar el seguimiento comercial.',
    features: ['Gestión de contactos', 'Oportunidades comerciales', 'Consultas sobre documentos con RAG'],
    imageAlt: 'Vista conceptual de un CRM con oportunidades y asistente de consulta documental',
    icon: 'crm',
  },
  {
    slug: 'edsumi',
    name: 'EDSUMI',
    category: 'Academia online',
    description: 'Una academia virtual para impartir cursos, organizar contenidos y seguir el avance de estudiantes.',
    features: ['Cursos y lecciones', 'Aulas virtuales', 'Seguimiento del aprendizaje'],
    imageAlt: 'Vista conceptual de una academia virtual con cursos y progreso de aprendizaje',
    icon: 'academy',
  },
  {
    slug: 'sistema-restaurantes',
    name: 'Sistema para restaurantes',
    category: 'Gastronomía',
    description: 'Una solución para coordinar mesas, pedidos y la operación diaria de un restaurante.',
    features: ['Gestión de mesas', 'Pedidos y cocina', 'Resumen de ventas'],
    imageAlt: 'Vista conceptual de un panel de restaurante con mesas y pedidos',
    icon: 'restaurant',
  },
  {
    slug: 'sistema-colegios',
    name: 'Sistema para colegios',
    category: 'Educación',
    description: 'Una plataforma para centralizar estudiantes, asistencia y seguimiento académico del colegio.',
    features: ['Matrículas y estudiantes', 'Registro de asistencia', 'Seguimiento académico'],
    imageAlt: 'Vista conceptual de un panel escolar con asistencia y cursos',
    icon: 'school',
  },
  {
    slug: 'gestion-inventarios',
    name: 'Gestión de inventarios',
    category: 'Operaciones',
    description: 'Controla entradas, salidas y existencias desde un panel para mantener tus almacenes al día.',
    features: ['Movimientos de stock', 'Alertas de existencias', 'Reportes por almacén'],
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
