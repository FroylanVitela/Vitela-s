// Datos de contacto del negocio. Cambia aquí y se actualiza todo el sitio.
export const SOCIAL = {
  whatsapp: {
    phone: '524491958263',
    message: 'Hola Vitela’s 👋, me gustaría hacer un pedido 😁',
  },
  // Teléfono para llamadas: `tel` es el enlace, `label` lo que se muestra.
  phone: { tel: '+524491958263', label: '449 195 8263' },
  facebook: 'https://www.facebook.com/share/14JHHjhaKUq/',
  instagram: 'https://www.instagram.com/vitelas_gifts_and_clothes?igsh=ZDBtOHVhZjRrcDEy',
};

// Enlace a WhatsApp. Pasa un mensaje para personalizar el texto inicial.
export function waLink(message = SOCIAL.whatsapp.message) {
  const q = new URLSearchParams({ text: message }).toString();
  return `https://wa.me/${SOCIAL.whatsapp.phone}?${q}`;
}
