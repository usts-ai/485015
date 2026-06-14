export interface Gym {
  id: number;
  name: string;
  address: string;
  distance: string;
  rating: number;
  price: string;
  image: string;
  tags: string[];
  open: boolean;
  lat: number;
  lng: number;
}

export interface StatMetric {
  label: string;
  value: number;
  unit: string;
  change: number;
  color: string;
}

export interface ChartPoint {
  month: string;
  visits: number;
  revenue: number;
}

export const gyms: Gym[] = [
  {
    id: 1,
    name: "Iron Temple Paris",
    address: "12 Rue de Rivoli, Paris 4e",
    distance: "0,4 km",
    rating: 4.9,
    price: "29€/mois",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80",
    tags: ["Musculation", "CrossFit"],
    open: true,
    lat: 48.856,
    lng: 2.352,
  },
  {
    id: 2,
    name: "Zen Fitness Studio",
    address: "45 Boulevard Haussmann, Paris 9e",
    distance: "0,8 km",
    rating: 4.7,
    price: "35€/mois",
    image: "https://images.unsplash.com/photo-1571902943202-507ec2618ae8?w=600&q=80",
    tags: ["Yoga", "Pilates"],
    open: true,
    lat: 48.873,
    lng: 2.331,
  },
  {
    id: 3,
    name: "Power Zone Lyon",
    address: "8 Place Bellecour, Lyon",
    distance: "1,2 km",
    rating: 4.8,
    price: "25€/mois",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=80",
    tags: ["HIIT", "Boxing"],
    open: false,
    lat: 48.857,
    lng: 2.362,
  },
  {
    id: 4,
    name: "Aqua Sport Club",
    address: "22 Quai des Chartrons, Bordeaux",
    distance: "2,1 km",
    rating: 4.6,
    price: "32€/mois",
    image: "https://images.unsplash.com/photo-1540497077202-7cf8a299021d?w=600&q=80",
    tags: ["Natation", "Aquagym"],
    open: true,
    lat: 48.845,
    lng: 2.375,
  },
  {
    id: 5,
    name: "CrossFit Nation",
    address: "5 Avenue Montaigne, Paris 8e",
    distance: "1,5 km",
    rating: 4.9,
    price: "40€/mois",
    image: "https://images.unsplash.com/photo-1593079831268-3381b9631770?w=600&q=80",
    tags: ["CrossFit", "Functional"],
    open: true,
    lat: 48.868,
    lng: 2.304,
  },
];

export const stats: StatMetric[] = [
  { label: "Visites ce mois", value: 847, unit: "", change: 12.4, color: "#007BFF" },
  { label: "Salles actives", value: 156, unit: "", change: 8.2, color: "#40E0D0" },
  { label: "Revenus", value: 24.8, unit: "k€", change: 15.7, color: "#7B1FA2" },
  { label: "Membres", value: 3420, unit: "", change: 6.1, color: "#00C9FF" },
];

export const chartData: ChartPoint[] = [
  { month: "Jan", visits: 420, revenue: 12 },
  { month: "Fev", visits: 510, revenue: 15 },
  { month: "Mar", visits: 580, revenue: 17 },
  { month: "Avr", visits: 620, revenue: 19 },
  { month: "Mai", visits: 710, revenue: 21 },
  { month: "Juin", visits: 847, revenue: 25 },
];

export const navLinks = [
  { id: "accueil", label: "Accueil" },
  { id: "carte", label: "Carte" },
  { id: "salles", label: "Salles" },
  { id: "stats", label: "Statistiques" },
];
