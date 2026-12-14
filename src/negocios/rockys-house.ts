// Datos de Rocky's House. Para otro prospecto, copia este archivo con otro nombre y cambia los datos.
// Fuente: ficha pública de Google Maps, consultada el 14 de diciembre de 2026.
// `ejemplo: true` = dato que no está confirmado y hay que validar con el dueño.

export const negocio = {
  slug: 'rockys-house',
  plantilla: 'veterinaria',
  nombre: "Rocky's House",
  giro: 'Veterinaria y estética canina',
  lema: 'Consulta, vacunas y estética para tu perro, con paciencia y mucho cariño.',
  telefono: '33 3105 3142',
  telefonoIntl: '+523331053142',
  // No sabemos si este número tiene WhatsApp: confirmarlo con el dueño.
  whatsapp: '523331053142',
  whatsappConfirmado: false,
  direccion: 'Av. Rafael Sanzio 384-1, La Estancia, 45030 Zapopan, Jal.',
  zona: 'La Estancia, Zapopan',
  lat: 20.6693244,
  lng: -103.4316099,
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Rocky%27s+House&query_place_id=ChIJBRmNh9evKIQR00RO_FGVJIs',
  calificacion: '4.9',
  resenas: 351,
  horario: [
    { dias: 'Lunes a viernes', horas: '10:00 a 19:00' },
    { dias: 'Sábado', horas: '10:00 a 16:00' },
    { dias: 'Domingo', horas: 'Cerrado' },
  ],
  servicios: [
    { nombre: 'Consulta general', texto: 'Revisión completa y te explicamos todo sobre la salud de tu perro.', icono: 'consulta', ejemplo: false },
    { nombre: 'Vacunación', texto: 'Esquema de vacunas para cachorros y refuerzos anuales.', icono: 'vacuna', ejemplo: false },
    { nombre: 'Estética canina', texto: 'Baño, corte y arreglo para que salga feliz e impecable.', icono: 'tijeras', ejemplo: false },
    { nombre: 'Desenredado', texto: 'Tratamiento con paciencia para razas de pelo largo como Shih Tzu.', icono: 'cepillo', ejemplo: false },
    { nombre: 'Desparasitación', texto: 'Interna y externa, con recordatorio para la siguiente dosis.', icono: 'escudo', ejemplo: true },
    { nombre: 'Esterilización', texto: 'Cirugía programada con valoración previa y seguimiento.', icono: 'corazon', ejemplo: true },
  ],
  // Reseñas públicas de Google, citadas tal cual.
  testimonios: [
    {
      autor: 'Alexis R.',
      texto: 'Excelente servicio. Llevamos a nuestros Shih Tzu y a Carlota, nuestra bulldog francés, y siempre salen felices y súper bien arreglados. Me encanta el trabajo que hacen con el tratamiento de desenredado de los Shih Tzu; tienen mucha paciencia y los dejan con un pelaje increíble.',
    },
    {
      autor: 'Mariana D.',
      texto: 'Traigo a Juanito cada mes a baño y corte y queda super bonito! Lo recomiendo totalmente',
    },
    {
      autor: 'Cesar D.',
      texto: 'Me encantó el servicio, excelente atención, te explican todo a detalle relacionado con tu perrito, 100% recomendado, regresaremos seguro! 😃',
    },
  ],
};
