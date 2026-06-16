export type Module = 'dashboard' | 'inventory' | 'sales' | 'evaluation' | 'finance' | 'crm' | 'hr' | 'shop' | 'client-portal' | 'website';

export interface Vehicle {
  id: string;
  plate: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  status: 'available' | 'sold' | 'maintenance' | 'consignment';
  imageUrl: string;
}

export interface Lead {
  id: string;
  name: string;
  phone: string;
  vehicleOfInterest: string;
  status: 'new' | 'contacted' | 'negotiating' | 'won' | 'lost';
  date: string;
}

export interface ServiceOrder {
  id: string;
  client: string;
  vehicle: string;
  status: 'pending' | 'in_progress' | 'completed';
  total: number;
  date: string;
}

export interface Employee {
  id: string;
  name: string;
  role: string;
  salary: number;
  commissions: number;
  status: 'active' | 'vacation' | 'dismissed';
}
