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
