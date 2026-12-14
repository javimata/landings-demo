// Datos de Dental AD (consultorio dental). Para otro dentista, copia este archivo con otro nombre y cambia los datos.
// Fuente: ficha pública de Google Maps, consultada el 14 de diciembre de 2026.
// `ejemplo: true` = dato que no está confirmado y hay que validar con la clínica.

export const negocio = {
  slug: 'dental-ad',
  plantilla: 'dentista',
  nombre: 'Dental AD',
  giro: 'Consultorio dental',
  titular: 'Te explicamos todo antes de empezar.',
  lema: 'Valoración, endodoncia, resinas y atención de urgencias, con explicaciones claras en cada paso.',
  telefono: '33 1312 5871',
  telefonoIntl: '+523313125871',
  // No sabemos si este número tiene WhatsApp: confirmarlo con la clínica.
  whatsapp: '523313125871',
  whatsappConfirmado: false,
  direccion: 'Av. Cuauhtémoc 1192, Cd del Sol, 45050 Zapopan, Jal.',
  zona: 'Ciudad del Sol, Zapopan',
  calle: 'Av. Cuauhtémoc',
  lat: 20.6576625,
  lng: -103.4088531,
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Dental+AD&query_place_id=ChIJV7YqYX-tKIQRS4Xtrca7AFg',
  calificacion: '5.0',
  resenas: 324,
  // Google dice "Abierto 24 horas". Hay que confirmar con la clínica cómo atienden de noche.
  horario24Confirmado: false,
  horario: [
    { dias: 'Todos los días', horas: '24 horas, según Google' },
  ],
  accesibilidad: ['Entrada y estacionamiento accesibles en silla de ruedas'],
  // Cómo es la visita, según lo que cuentan sus reseñas de Google.
  proceso: [
    { titulo: 'Agenda tu cita', texto: 'Escríbenos o llama y te damos un horario. Si tienes dolor, avísanos para buscarte espacio lo antes posible.' },
    { titulo: 'Revisión a detalle', texto: 'Revisamos tu caso y te explicamos con calma qué encontramos.' },
    { titulo: 'Solo lo que necesitas', texto: 'Te decimos qué tratamiento hace falta y qué no, antes de empezar.' },
  ],
  servicios: [
    { nombre: 'Valoración', texto: 'Revisión completa para saber qué tienes y qué opciones hay, explicadas con claridad.', icono: 'revision', ejemplo: false },
    { nombre: 'Endodoncia', texto: 'Tratamiento de conducto cuando el nervio del diente está dañado.', icono: 'diente', ejemplo: false },
    { nombre: 'Resinas y empastes', texto: 'Reparamos caries y empastes desgastados con resina del color de tu diente.', icono: 'resina', ejemplo: false },
    { nombre: 'Urgencias dentales', texto: 'Si tienes dolor, llama primero y te decimos cuándo te podemos atender.', icono: 'urgencia', ejemplo: false },
    { nombre: 'Limpieza dental', texto: 'Limpieza profesional para quitar sarro y manchas.', icono: 'limpieza', ejemplo: true },
    { nombre: 'Extracciones', texto: 'Extracción de piezas dañadas o de muelas del juicio.', icono: 'extraccion', ejemplo: true },
  ],
  // Reseñas públicas de Google, citadas tal cual (las de Karla M. y Marlene A. van recortadas, marcadas con …).
  // Falta confirmar con la clínica que está bien usarlas, y el nombre de la doctora.
  testimonios: [
    {
      autor: 'Karla M.',
      texto: '… Yo iba pensando que necesitaba una endodoncia, pero la Dra. Aída Hurtado Chiñas me revisó a detalle, vio que no era necesaria y, en lugar de hacer un procedimiento de más, se tomó el tiempo de explicarme todo con mucha claridad. Al final se resolvió con un empaste nuevo, mucho más sencillo y menos invasivo. …',
    },
    {
      autor: 'Marlene A.',
      texto: '… Tenía muchísimo dolor y necesitaba un tratamiento de conducto (endodoncia) de emergencia. La doctora tuvo la amabilidad de atenderme de inmediato un domingo a las 10 de la mañana.',
    },
    {
      autor: 'Juan Carlos',
      texto: 'La Dra Aída es muy profesional y honesta en sus tratamientos, sus explicaciones muy claras al igual que la del resto de médicos, muy conscientes todos de evitar el dolor a el paciente, los precios bastante conscientes con gusto la recomiendo mucho.',
    },
    {
      autor: 'Reseña en Google',
      texto: 'Excelente atención mil gracias a la doctora y gracias por atender mi emergencia',
    },
  ],
};
