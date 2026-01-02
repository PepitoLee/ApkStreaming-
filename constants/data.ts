import { Show, MenuItem, UserProfile } from '../types';

export const CURRENT_USER: UserProfile = {
  username: "CEO_Founder",
  uid: "ID: 8839201",
  avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200",
  coins: 450,
  bonuses: 120
};

export const MENU_ITEMS: MenuItem[] = [
  { id: 'rewards', label: 'Centro de Recompensas', icon: 'gift', badge: '+1015 Monedas' },
  { id: 'coupons', label: 'Mis Cupones', icon: 'credit-card' },
  { id: 'language', label: 'Idioma', icon: 'globe' },
  { id: 'help', label: 'Ayuda & Soporte', icon: 'help-circle' },
  { id: 'settings', label: 'Configuración', icon: 'settings' },
];

// URLs de video verticales para pruebas
const VIDEO_URLS = [
  "https://assets.mixkit.co/videos/preview/mixkit-business-man-working-on-laptop-at-night-4549-large.mp4",
  "https://assets.mixkit.co/videos/preview/mixkit-skyscraper-in-the-city-at-night-4433-large.mp4",
  "https://assets.mixkit.co/videos/preview/mixkit-man-under-multicolored-lights-1237-large.mp4",
  "https://assets.mixkit.co/videos/preview/mixkit-woman-running-above-the-camera-on-a-running-track-32863-large.mp4"
];

export const HERO_SHOW: Show = {
  id: 'hero-1',
  title: "El Origen de Netflix: La Venganza",
  thumbnail: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800",
  videoUrl: VIDEO_URLS[0],
  episodes: 1,
  totalEpisodes: 3,
  tags: ["Basado en Hechos Reales", "Negocios", "Drama"],
  views: "5.4M",
  likes: "240k",
  description: "El CEO de Blockbuster se rió en su cara por una multa de $40. Reed Hastings juró destruir su imperio. Esta es la historia de cómo nació el gigante rojo.",
  isNew: true
};

export const RANKING_SHOWS: Show[] = [
  {
    id: 'r-1',
    title: "La Caída del Gigante Azul",
    thumbnail: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=400",
    videoUrl: VIDEO_URLS[1],
    episodes: 2,
    totalEpisodes: 3,
    tags: ["Documental", "Suspenso"],
    views: "3.1M",
    likes: "180k",
    rank: 1,
    isNew: true,
    description: "Nadie creía que una empresa de correos pudiera vencer a 9,000 tiendas. El error de 50 millones de dólares."
  },
  {
    id: 'r-2',
    title: "Mi Esposa es la CEO Billonaria",
    thumbnail: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
    videoUrl: VIDEO_URLS[2],
    episodes: 45,
    totalEpisodes: 100,
    tags: ["Romance", "Negocios"],
    views: "2.5M",
    likes: "120k",
    rank: 2
  },
  {
    id: 'r-3',
    title: "Traición en la Junta Directiva",
    thumbnail: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=400",
    videoUrl: VIDEO_URLS[3],
    episodes: 89,
    totalEpisodes: 90,
    tags: ["Drama", "Suspenso"],
    views: "900k",
    likes: "45k",
    rank: 3
  },
  {
    id: 'r-4',
    title: "El Becario Prodigio",
    thumbnail: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=400",
    videoUrl: VIDEO_URLS[0],
    episodes: 5,
    totalEpisodes: 50,
    tags: ["Comedia", "Oficina"],
    views: "750k",
    likes: "30k",
    rank: 4
  }
];

export const DISCOVERY_SHOWS: Show[] = [
  {
    id: 'd-1',
    title: "Contrato Matrimonial con el Jefe",
    thumbnail: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400",
    videoUrl: VIDEO_URLS[1],
    episodes: 10,
    totalEpisodes: 60,
    tags: ["Romance"],
    views: "500k",
    likes: "12k",
    isNew: true
  },
  {
    id: 'd-2',
    title: "La Venganza del Fundador",
    thumbnail: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=400",
    videoUrl: VIDEO_URLS[2],
    episodes: 22,
    totalEpisodes: 80,
    tags: ["Drama"],
    views: "420k",
    likes: "10k"
  },
  {
    id: 'd-3',
    title: "Mercados Bajistas",
    thumbnail: "https://images.unsplash.com/photo-1611974765270-ca12586343bb?auto=format&fit=crop&q=80&w=400",
    videoUrl: VIDEO_URLS[3],
    episodes: 30,
    totalEpisodes: 30,
    tags: ["Thriller"],
    views: "300k",
    likes: "8k",
    isDubbed: true
  },
  {
    id: 'd-4',
    title: "Crypto Reina",
    thumbnail: "https://images.unsplash.com/photo-1621416894569-0f39ed31d247?auto=format&fit=crop&q=80&w=400",
    videoUrl: VIDEO_URLS[0],
    episodes: 15,
    totalEpisodes: 45,
    tags: ["Crimen"],
    views: "200k",
    likes: "5k"
  }
];

export const ALL_SHOWS = [...RANKING_SHOWS, ...DISCOVERY_SHOWS];

export const FILTER_CHIPS = [
  "Todo", "Masculino", "Femenino", "Moderno", "Venganza", "CEO", "Fantasía"
];
