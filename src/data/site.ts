// Single source of truth for public business info. Edit here, not in pages.
export const site = {
  name: 'JM Sport Therapy',
  url: 'https://jmsporttherapy.com',
  description:
    'Sport massage dan terapi cedera olahraga di Driyorejo, Gresik. Booking sesi lewat WhatsApp.',
  whatsapp: '6285113509029',
  whatsappDisplay: '0851-1350-9029',
  whatsappText: 'Halo JM Sport Therapy, saya ingin booking sesi terapi.',
  address: 'Jl. Raya Aquamarin No.H22-23, Paras, Mulung, Kec. Driyorejo, Kabupaten Gresik, Jawa Timur 61177',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Jl.+Raya+Aquamarin+H22-23+Driyorejo+Gresik',
  hours: [
    { days: 'Senin – Jumat', time: '15.00 – 20.00' },
    { days: 'Sabtu – Minggu', time: 'Tutup' },
  ],
  instagram: 'https://instagram.com/jmsporttherapy',
  instagramHandle: '@jmsporttherapy',
  youtube: 'https://www.youtube.com/@jmsportmassage',
  // Instagram posts/reels shown in the "Dari Instagram" section. Paste full
  // permalinks (https://www.instagram.com/p/... or /reel/...). Order = display order.
  instagramPosts: [
    'https://www.instagram.com/reel/Dgck3zdTGRu/',
  ],
};

export const waLink = (text = site.whatsappText) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
