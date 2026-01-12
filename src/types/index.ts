export interface User {
  id: string;
  name: string;
  email: string;
  role: 'staff' | 'manager';
}

export interface Order {
  id: string;
  customerName: string;
  customerPhone?: string;
  orderType: 'Bulk' | 'Itemized';
  status: 'Sorting' | 'Washing' | 'Pressing' | 'Packing' | 'Ready for Pickup';
  items: OrderItem[];
  totalPrice: number;
  tax: number;
  createdAt: Date;
  updatedAt: Date;
  bagQRCode: string;
  assignedLockerId?: string;
  assignedCompartmentId?: string;
}

export interface OrderItem {
  id: string;
  garmentType: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  notes?: string;
}

export interface Locker {
  id: string;
  location: string;
  qrCode: string;
  compartments: Compartment[];
  totalCompartments: number;
  availableCompartments: number;
}

export interface Compartment {
  id: string;
  number: number;
  status: 'available' | 'occupied' | 'reserved';
  orderId?: string;
  customerName?: string;
  assignedAt?: Date;
}

export interface Invoice {
  id: string;
  orderId: string;
  customerName: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  total: number;
  status: 'pending' | 'paid' | 'overdue';
  createdAt: Date;
  dueDate: Date;
}

export const GARMENT_TYPES = [
  'Shirt',
  'Pants',
  'Dress',
  'Jacket',
  'Suit',
  'Blouse',
  'Skirt',
  'T-Shirt',
  'Jeans',
  'Sweater',
  'Coat',
  'Other',
];

export const GARMENT_PRICES: Record<string, number> = {
  Shirt: 5.00,
  Pants: 6.00,
  Dress: 8.00,
  Jacket: 10.00,
  Suit: 15.00,
  Blouse: 5.00,
  Skirt: 5.00,
  'T-Shirt': 4.00,
  Jeans: 6.00,
  Sweater: 7.00,
  Coat: 12.00,
  Other: 5.00,
};

export const STATUS_FLOW = [
  'Sorting',
  'Washing',
  'Pressing',
  'Packing',
  'Ready for Pickup',
];

