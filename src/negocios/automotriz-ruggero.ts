// Datos de Automotriz Ruggero (taller mecánico). Para otro taller, copia este archivo con otro nombre y cambia los datos.
// Fuente: ficha pública de Google Maps, consultada el 14 de diciembre de 2026.
// `ejemplo: true` = dato que no está confirmado y hay que validar con el dueño.

export const negocio = {
  slug: 'automotriz-ruggero',
  plantilla: 'taller',
  nombre: 'Automotriz Ruggero',
  giro: 'Taller mecánico',
  titular: 'Sabes qué tiene tu auto antes de pagar un peso.',
  lema: 'Mecánica general y diagnóstico de fallas. Te mandamos video de lo que encontramos y te explicamos cada reparación.',
  telefono: '33 3404 3206',
  telefonoIntl: '+523334043206',
  // No sabemos si este número tiene WhatsApp: confirmarlo con el dueño.
  whatsapp: '523334043206',
  whatsappConfirmado: false,
  direccion: 'Av. Niños Héroes 2440, Arcos, 44130 Guadalajara, Jal.',
  zona: 'Arcos, Guadalajara',
  calle: 'Av. Niños Héroes',
  lat: 20.6669075,
  lng: -103.3781005,
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Automotriz+Ruggero&query_place_id=ChIJAQAAAG-uKIQRKSBFJuiD7qk',
  calificacion: '4.9',
  resenas: 179,
  // [día (0 = domingo), abre en minutos, cierra en minutos]
  horasJs: [[1, 540, 1110], [2, 540, 1110], [3, 540, 1110], [4, 540, 1110], [5, 540, 1110], [6, 540, 840]],
  horario: [
    { dias: 'Lunes a viernes', horas: '9:00 a 18:30' },
    { dias: 'Sábado', horas: '9:00 a 14:00' },
    { dias: 'Domingo', horas: 'Cerrado' },
  ],
  // Cómo trabajan, según lo que cuentan sus reseñas de Google.
  proceso: [
    { titulo: 'Agenda tu cita', texto: 'Te damos fecha para dejar el auto y te decimos cuándo podemos empezar a trabajarlo.' },
    { titulo: 'Diagnóstico con video', texto: 'Revisamos el auto y te mandamos video explicando la falla y lo que hace falta.' },
    { titulo: 'Costo claro', texto: 'Te damos el costo estimado y el tiempo de reparación antes de empezar.' },
    { titulo: 'Avances por mensaje', texto: 'Te mandamos audios y videos del avance, y la factura con piezas y mano de obra desglosadas.' },
  ],
  servicios: [
    { nombre: 'Diagnóstico de fallas', texto: 'Revisamos a fondo cuando el auto no enciende, se apaga o falla de vez en cuando, y te explicamos qué tiene.', icono: 'diagnostico', ejemplo: false },
    { nombre: 'Reparación de motor', texto: 'Desde una falla menor hasta un trabajo mayor, con el costo y el tiempo explicados antes de empezar.', icono: 'motor', ejemplo: false },
    { nombre: 'Frenos', texto: 'Balatas, discos, tambores y líquido de frenos para que frenes seguro.', icono: 'freno', ejemplo: true },
    { nombre: 'Suspensión', texto: 'Amortiguadores, rótulas y bujes para quitar ruidos y vibraciones.', icono: 'suspension', ejemplo: true },
    { nombre: 'Afinación y mantenimiento', texto: 'Cambio de aceite, filtros y bujías según el kilometraje de tu auto.', icono: 'aceite', ejemplo: true },
    { nombre: 'Revisión antes de un viaje', texto: 'Checamos frenos, llantas, niveles y luces para que salgas tranquilo a carretera.', icono: 'llave', ejemplo: true },
  ],
  // Reseñas públicas de Google, citadas tal cual (la de Moisés E. va recortada, marcada con …).
  testimonios: [
    {
      autor: 'Guillermo V.',
      texto: 'Después de visitar varios mecánicos sin éxito, aquí lograron diagnosticar y reparar mi Renault Scala que aleatoriamente fallaba al encender. Servicio muy eficiente, rápido y honesto. Súper recomendable.',
    },
    {
      autor: 'Marks',
      texto: 'Deje mi carro el día de la cita y para mi sorpresa me mandaron video con explicaciones de lo que tenia mi carro y de lo que se necesitaba para repararlo.... Creo es de los mejores talleres que eh visitado en toda mi vida.',
    },
    {
      autor: 'Moisés E.',
      texto: 'Excelente taller mecánico: honesto, justo y claro. … Marco envía audios y videos del avance de manera proactiva, sin necesidad de tener que estar preguntando. El precio final fue justo y quedé muy satisfecho con la calidad de su trabajo. Definitivamente es mi taller preferido en Guadalajara.',
    },
  ],
};
