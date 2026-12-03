export type FaqItem = { q: string; a: string }

export const servicesFaqs: FaqItem[] = [
  {
    q: '¿Cómo empieza un proyecto con SparkTree?',
    a: 'Agendamos una conversación de diagnóstico sin costo. Revisamos tu necesidad, alcance y presupuesto, y en pocos días recibes una propuesta con etapas, entregables y costos.',
  },
  {
    q: '¿Puedo contratar soporte sin comprar equipos?',
    a: 'Sí. Los planes de soporte son independientes de la compra de hardware. Podemos gestionar los equipos que ya tienes, incluso si fueron adquiridos en otro proveedor.',
  },
  {
    q: '¿Trabajan con empresas fuera de Lima?',
    a: 'Sí. El soporte remoto cubre todo el Perú y coordinamos visitas en sitio para proyectos de implementación, redes y mantenimiento según el alcance acordado.',
  },
  {
    q: '¿Qué incluye el mantenimiento preventivo?',
    a: 'Incluye revisión de hardware, limpieza, actualizaciones, verificación de respaldos y un reporte del estado de cada equipo, con recomendaciones de mejora.',
  },
  {
    q: '¿En cuánto tiempo implementan una red o un servidor?',
    a: 'Depende del tamaño y la complejidad. Una red de oficina pequeña puede tomar entre 2 y 5 días; servidores o proyectos multisitio se planifican por etapas con fechas claras.',
  },
  {
    q: '¿Ofrecen facturación electrónica y crédito corporativo?',
    a: 'Sí. Emitimos facturas electrónicas y evaluamos condiciones de pago para empresas con historial comercial. Las condiciones se detallan en la propuesta.',
  },
]

export type FaqCategory = 'todas' | 'general' | 'soporte' | 'software' | 'hardware' | 'facturacion'

export type CategorizedFaq = {
  id: string
  category: Exclude<FaqCategory, 'todas'>
  categoryLabel: string
  q: string
  a: string
}

export const faqPageItems: CategorizedFaq[] = [
  {
    id: 'gen-1',
    category: 'general',
    categoryLabel: 'General y Empresa',
    q: '¿Cómo empieza un proyecto con SparkTree Systems?',
    a: 'Iniciamos con una conversación de diagnóstico sin costo. Escuchamos tus necesidades operativas, evaluamos tu infraestructura actual y preparamos una propuesta técnica y comercial con alcance, cronograma y presupuesto cerrado.',
  },
  {
    id: 'gen-2',
    category: 'general',
    categoryLabel: 'General y Empresa',
    q: '¿Atienden a empresas fuera de Lima o en provincias?',
    a: 'Sí. Brindamos soporte remoto a nivel nacional en todo el Perú. Para proyectos de cableado, servidores, redes y despliegues masivos de hardware coordinamos visitas técnicas presenciales en provincias según el cronograma acordado.',
  },
  {
    id: 'gen-3',
    category: 'general',
    categoryLabel: 'General y Empresa',
    q: '¿Tienen oficina o local de atención comercial?',
    a: 'Sí, nuestras oficinas centrales están ubicadas en Calle Los Claveles 404, San Juan de Miraflores, Lima. Coordinamos reuniones presenciales o virtuales previas para revisar proyectos corporativos.',
  },
  {
    id: 'sop-1',
    category: 'soporte',
    categoryLabel: 'Soporte TI y Redes',
    q: '¿Pueden dar soporte a computadoras que no fueron compradas con ustedes?',
    a: 'Por supuesto. Nuestro servicio de mesa de ayuda y soporte técnico es totalmente independiente del proveedor donde compraste tus equipos. Inventariamos tu parque tecnológico actual y le damos mantenimiento preventivo y correctivo.',
  },
  {
    id: 'sop-2',
    category: 'soporte',
    categoryLabel: 'Soporte TI y Redes',
    q: '¿Cuáles son los tiempos de respuesta (SLA) para incidencias urgentes?',
    a: 'Para incidencias críticas que paralizan la operación (por ejemplo: caída del servidor central, fallo en router o cajas de cobro), nuestro SLA de atención remota es inferior a 35 minutos y coordinamos visita de emergencia en menos de 2 a 4 horas en Lima Metropolitana.',
  },
  {
    id: 'sop-3',
    category: 'soporte',
    categoryLabel: 'Soporte TI y Redes',
    q: '¿Qué incluye el mantenimiento preventivo de equipos y redes?',
    a: 'Incluye limpieza física interna (eliminación de polvo, cambio de pasta térmica), diagnóstico de salud de discos y memorias, depuración de software malicioso, actualización de parches de seguridad, verificación de respaldos y reporte técnico de vida útil.',
  },
  {
    id: 'soft-1',
    category: 'software',
    categoryLabel: 'Desarrollo de Software',
    q: '¿Desarrollan sistemas a medida o adaptan plataformas existentes?',
    a: 'Ambas opciones según tu necesidad y presupuesto. Desarrollamos aplicaciones web a medida desde cero para flujos específicos, o integramos herramientas open-source y APIs corporativas para acelerar tiempos de salida.',
  },
  {
    id: 'soft-2',
    category: 'software',
    categoryLabel: 'Desarrollo de Software',
    q: '¿Quién es dueño del código fuente y de la base de datos al terminar?',
    a: 'Tu empresa es 100% propietaria del código fuente, arquitectura y bases de datos una vez culminado el proyecto y liquidado el pago. No generamos dependencias cautivas ni penalidades de salida.',
  },
  {
    id: 'soft-3',
    category: 'software',
    categoryLabel: 'Desarrollo de Software',
    q: '¿Pueden integrar nuestro sistema con la facturación electrónica de SUNAT?',
    a: 'Sí. Contamos con amplia experiencia conectando sistemas de ventas, ERPs y plataformas de pedidos directamente con proveedores autorizados (PSE/OSE) o los web services oficiales de SUNAT para emisión automática de boletas, facturas y guías.',
  },
  {
    id: 'hard-1',
    category: 'hardware',
    categoryLabel: 'Suministro y Hardware',
    q: '¿Los equipos y componentes cuentan con garantía oficial?',
    a: 'Todos nuestros productos nuevos cuentan con garantía oficial de marca (HP, Lenovo, Dell, ASUS, Kingston, Epson, etc.) que va desde 12 hasta 36 meses. Nosotros canalizamos directamente la garantía para que no pierdas tiempo en trámites complejos.',
  },
  {
    id: 'hard-2',
    category: 'hardware',
    categoryLabel: 'Suministro y Hardware',
    q: '¿Los computadores se entregan configurados y listos para trabajar?',
    a: 'Sí. Nuestro servicio corporativo incluye preconfiguración básica: sistema operativo activado, paquetería de oficina, antivirus, configuración de usuario y conexión al dominio si tu empresa lo requiere.',
  },
  {
    id: 'hard-3',
    category: 'hardware',
    categoryLabel: 'Suministro y Hardware',
    q: '¿Realizan cotizaciones por volumen para equipar oficinas completas?',
    a: 'Sí. Preparamos cotizaciones corporativas con precios diferenciados por volumen para licitaciones, aperturas de sede o renovación total de parque informático.',
  },
  {
    id: 'fact-1',
    category: 'facturacion',
    categoryLabel: 'Facturación y Pagos',
    q: '¿Emiten factura comercial con RUC y crédito corporativo?',
    a: 'Emitimos Factura o Boleta Electrónica formal con RUC (incluye IGV detallado). Para clientes corporativos recurrentes evaluamos líneas de crédito a 15, 30 o 45 días previa aprobación de nuestro departamento financiero.',
  },
  {
    id: 'fact-2',
    category: 'facturacion',
    categoryLabel: 'Facturación y Pagos',
    q: '¿Cuánto tiempo de vigencia tiene una cotización recibida?',
    a: 'Las cotizaciones de servicios y proyectos tienen una vigencia estándar de 15 días calendario. Para componentes de hardware con precios en dólares o stock limitado, la vigencia puede ser de 3 a 7 días.',
  },
  {
    id: 'fact-3',
    category: 'facturacion',
    categoryLabel: 'Facturación y Pagos',
    q: '¿Cuáles son las formas de pago aceptadas?',
    a: 'Aceptamos transferencias bancarias directas (BCP, BBVA, Interbank en soles y dólares), cheques corporativos, tarjetas de crédito/débito y transferencias interbancarias (CCI).',
  },
]
