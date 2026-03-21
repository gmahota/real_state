export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  status: "active" | "inactive" | "lead";
  createdAt: string;
  totalOrders: number;
}

export interface Order {
  id: string;
  title: string;
  customerId: string;
  customerName: string;
  type: "sale" | "rent";
  propertyType: "apartment" | "house" | "commercial" | "land";
  location: string;
  price: number;
  currency: string;
  status: "pending" | "active" | "closed" | "cancelled";
  createdAt: string;
  bedrooms?: number;
  bathrooms?: number;
  area?: number;
}

export interface FeaturedProperty {
  id: string;
  title: string;
  location: string;
  price: number;
  priceLabel: string;
  type: "sale" | "rent";
  propertyType: "apartment" | "house" | "villa" | "commercial";
  bedrooms: number;
  bathrooms: number;
  area: number;
  badge?: string;
  imageColor: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  quote: string;
}

export const featuredProperties: FeaturedProperty[] = [
  {
    id: "fp1",
    title: "Modern Penthouse – Talatona",
    location: "Talatona, Luanda",
    price: 450000,
    priceLabel: "$450,000",
    type: "sale",
    propertyType: "apartment",
    bedrooms: 4,
    bathrooms: 3,
    area: 280,
    badge: "Featured",
    imageColor: "from-blue-900 to-zinc-900",
  },
  {
    id: "fp2",
    title: "Luxury Villa – Condomínio Atlântico",
    location: "Luanda Sul, Luanda",
    price: 890000,
    priceLabel: "$890,000",
    type: "sale",
    propertyType: "villa",
    bedrooms: 5,
    bathrooms: 4,
    area: 480,
    badge: "New",
    imageColor: "from-violet-900 to-zinc-900",
  },
  {
    id: "fp3",
    title: "Executive Apartment – Miramar",
    location: "Miramar, Luanda",
    price: 3200,
    priceLabel: "$3,200/mo",
    type: "rent",
    propertyType: "apartment",
    bedrooms: 3,
    bathrooms: 2,
    area: 150,
    badge: "Hot",
    imageColor: "from-emerald-900 to-zinc-900",
  },
  {
    id: "fp4",
    title: "Family House – Alvalade",
    location: "Alvalade, Luanda",
    price: 320000,
    priceLabel: "$320,000",
    type: "sale",
    propertyType: "house",
    bedrooms: 4,
    bathrooms: 3,
    area: 220,
    imageColor: "from-amber-900 to-zinc-900",
  },
  {
    id: "fp5",
    title: "Studio Suite – Ingombotas",
    location: "Ingombotas, Luanda",
    price: 1100,
    priceLabel: "$1,100/mo",
    type: "rent",
    propertyType: "apartment",
    bedrooms: 1,
    bathrooms: 1,
    area: 55,
    imageColor: "from-rose-900 to-zinc-900",
  },
  {
    id: "fp6",
    title: "Seafront Apartment – Ilha de Luanda",
    location: "Ilha de Luanda",
    price: 580000,
    priceLabel: "$580,000",
    type: "sale",
    propertyType: "apartment",
    bedrooms: 3,
    bathrooms: 2,
    area: 195,
    badge: "Sea View",
    imageColor: "from-cyan-900 to-zinc-900",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Maria Silva",
    role: "Property Buyer",
    avatar: "M",
    rating: 5,
    quote:
      "RealState made finding our dream home effortless. The team guided us through every step and we closed in record time. Couldn't be happier!",
  },
  {
    id: "t2",
    name: "João Santos",
    role: "Property Investor",
    avatar: "J",
    rating: 5,
    quote:
      "I've bought three investment properties through RealState. The market insights and professional service are unmatched in Luanda.",
  },
  {
    id: "t3",
    name: "Ana Ferreira",
    role: "Tenant",
    avatar: "A",
    rating: 5,
    quote:
      "Found a beautiful apartment in Miramar within a week. The rental process was transparent and the support team was always available.",
  },
  {
    id: "t4",
    name: "Carlos Mendes",
    role: "Property Owner",
    avatar: "C",
    rating: 5,
    quote:
      "Listed my property and had qualified buyers within days. RealState's reach and marketing are simply outstanding.",
  },
];

export const customerStats = {
  propertiesListed: 240,
  happyClients: 1800,
  citiesCovered: 12,
  averageDaysToSell: 18,
};

export const customers: Customer[] = [
  {
    id: "c1",
    name: "Maria Silva",
    email: "maria.silva@email.com",
    phone: "+244 923 456 789",
    company: "Tech Solutions Lda",
    status: "active",
    createdAt: "2024-01-15",
    totalOrders: 3,
  },
  {
    id: "c2",
    name: "João Santos",
    email: "joao.santos@email.com",
    phone: "+244 912 345 678",
    company: "Grupo Meridian",
    status: "active",
    createdAt: "2024-02-20",
    totalOrders: 1,
  },
  {
    id: "c3",
    name: "Ana Ferreira",
    email: "ana.ferreira@email.com",
    phone: "+244 934 567 890",
    company: "Investimentos Angola",
    status: "lead",
    createdAt: "2024-03-10",
    totalOrders: 0,
  },
  {
    id: "c4",
    name: "Carlos Mendes",
    email: "carlos.mendes@email.com",
    phone: "+244 945 678 901",
    company: "Construtora Luanda",
    status: "active",
    createdAt: "2024-01-05",
    totalOrders: 5,
  },
  {
    id: "c5",
    name: "Sofia Costa",
    email: "sofia.costa@email.com",
    phone: "+244 956 789 012",
    company: "Imóveis Premium",
    status: "inactive",
    createdAt: "2023-11-20",
    totalOrders: 2,
  },
  {
    id: "c6",
    name: "Rui Tavares",
    email: "rui.tavares@email.com",
    phone: "+244 967 890 123",
    company: "Construções REC",
    status: "lead",
    createdAt: "2024-03-15",
    totalOrders: 0,
  },
  {
    id: "c7",
    name: "Beatriz Lima",
    email: "beatriz.lima@email.com",
    phone: "+244 978 901 234",
    company: "Grupo ACCSYS",
    status: "active",
    createdAt: "2024-02-01",
    totalOrders: 2,
  },
  {
    id: "c8",
    name: "Pedro Gomes",
    email: "pedro.gomes@email.com",
    phone: "+244 989 012 345",
    company: "AMBIQUAL Angola",
    status: "active",
    createdAt: "2023-12-10",
    totalOrders: 4,
  },
];

export const orders: Order[] = [
  {
    id: "o1",
    title: "T3 Apartment – Talatona",
    customerId: "c1",
    customerName: "Maria Silva",
    type: "sale",
    propertyType: "apartment",
    location: "Talatona, Luanda",
    price: 185000,
    currency: "USD",
    status: "active",
    createdAt: "2024-03-01",
    bedrooms: 3,
    bathrooms: 2,
    area: 120,
  },
  {
    id: "o2",
    title: "Commercial Space – Miramar",
    customerId: "c4",
    customerName: "Carlos Mendes",
    type: "rent",
    propertyType: "commercial",
    location: "Miramar, Luanda",
    price: 4500,
    currency: "USD",
    status: "active",
    createdAt: "2024-02-15",
    area: 250,
  },
  {
    id: "o3",
    title: "T4 House – Alvalade",
    customerId: "c2",
    customerName: "João Santos",
    type: "sale",
    propertyType: "house",
    location: "Alvalade, Luanda",
    price: 320000,
    currency: "USD",
    status: "pending",
    createdAt: "2024-03-10",
    bedrooms: 4,
    bathrooms: 3,
    area: 220,
  },
  {
    id: "o4",
    title: "Land Plot – Viana",
    customerId: "c4",
    customerName: "Carlos Mendes",
    type: "sale",
    propertyType: "land",
    location: "Viana, Luanda",
    price: 95000,
    currency: "USD",
    status: "closed",
    createdAt: "2024-01-20",
    area: 1500,
  },
  {
    id: "o5",
    title: "T2 Apartment – Ingombotas",
    customerId: "c7",
    customerName: "Beatriz Lima",
    type: "rent",
    propertyType: "apartment",
    location: "Ingombotas, Luanda",
    price: 1800,
    currency: "USD",
    status: "active",
    createdAt: "2024-02-28",
    bedrooms: 2,
    bathrooms: 1,
    area: 85,
  },
  {
    id: "o6",
    title: "T5 Villa – Condomínio Atlântico",
    customerId: "c8",
    customerName: "Pedro Gomes",
    type: "sale",
    propertyType: "house",
    location: "Luanda Sul",
    price: 650000,
    currency: "USD",
    status: "pending",
    createdAt: "2024-03-12",
    bedrooms: 5,
    bathrooms: 4,
    area: 380,
  },
  {
    id: "o7",
    title: "Studio – Maianga",
    customerId: "c5",
    customerName: "Sofia Costa",
    type: "rent",
    propertyType: "apartment",
    location: "Maianga, Luanda",
    price: 900,
    currency: "USD",
    status: "cancelled",
    createdAt: "2024-01-30",
    bedrooms: 1,
    bathrooms: 1,
    area: 45,
  },
  {
    id: "o8",
    title: "Office Building – Sambizanga",
    customerId: "c8",
    customerName: "Pedro Gomes",
    type: "sale",
    propertyType: "commercial",
    location: "Sambizanga, Luanda",
    price: 420000,
    currency: "USD",
    status: "active",
    createdAt: "2024-03-05",
    area: 800,
  },
];

export const stats = {
  totalProperties: 48,
  activeListings: 31,
  closedDeals: 12,
  totalRevenue: 2_840_000,
  newCustomers: 8,
  pendingOrders: 5,
};
