// Single source of truth for public business info. Edit here, not in pages.
export const site = {
  name: 'JM Sport Therapy',
  url: 'https://jmsporttherapy.com',
  description:
    'Sport massage dan terapi cedera olahraga di Driyorejo, Gresik: keseleo, nyeri otot, saraf terjepit. Buka Senin–Jumat, booking lewat WhatsApp.',
  whatsapp: '6285113509029',
  whatsappDisplay: '0851-1350-9029',
  whatsappText: 'Halo JM Sport Therapy, saya baru lihat website jmsporttherapy.com dan ingin bertanya soal terapinya.',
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
  // Instagram section. Preferred: an automatic Behold feed (behold.so):
  // connect @jmsporttherapy there, create a feed, paste its feed ID here.
  // While it is empty, the posts listed in instagramPosts are embedded instead.
  beholdFeedId: '',
  // Use /p/ for feed posts and carousels (shown 4:5), /reel/ for reels (shown 9:16).
  instagramPosts: [
    'https://www.instagram.com/p/Dgt1bx9DaJN/',
    'https://www.instagram.com/reel/DgwXnQ4T7B7/',
    'https://www.instagram.com/reel/DB0dwV-y7Qq/',
    'https://www.instagram.com/reel/DCrIyOQyRtK/',
    'https://www.instagram.com/reel/DCTv-AOvRq4/',
    'https://www.instagram.com/p/DhAPCbcDdpI/',
    'https://www.instagram.com/reel/DByNbraymZP/',
    'https://www.instagram.com/reel/CrF05zwBUPF/',
    'https://www.instagram.com/reel/Cqr-4-qhYUN/',
    'https://www.instagram.com/reel/CpcPU-uBycX/',
  ],
};

export const waLink = (text = site.whatsappText) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
