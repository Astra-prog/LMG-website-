
export interface Service {
  id: string;
  title: string;
  description: string;
  priceStart: number;
  imageBefore: string;
  imageAfter: string;
  category: 'Portrait' | 'Restoration' | 'Product' | 'Creative' | 'Documents';
  turnaround: string;
}

export interface Hub {
  id: string;
  name: string;
  location: string;
  distance: string;
  rating: number;
  reviewCount: number;
  capacity: 'Low' | 'Medium' | 'High';
  eta: string;
  badges: string[];
  coordinates: { lat: number; lng: number };
  description?: string;
  images?: string[];
  services?: string[];
}

export interface Review {
  id: string;
  user: string;
  rating: number;
  text: string;
  service: string;
  location: string;
}

export interface OrderItem {
  file: File | null;
  previewUrl: string;
  instructions: string;
  serviceId: string;
}

export enum OrderStatus {
  UPLOADED = 'Uploaded',
  IN_QUEUE = 'In Queue',
  ENHANCING = 'Enhancing',
  QC = 'Quality Check',
  READY = 'Ready',
  DELIVERED = 'Delivered'
}

export type PaymentMethod = 'UPI' | 'CARD' | 'RAZORPAY';

export type PaymentStatus = 'PENDING' | 'PROCESSING' | 'SUCCESS' | 'FAILED';

export interface Transaction {
  orderId: string;
  amount: number;
  currency: string;
  status: PaymentStatus;
  method?: PaymentMethod;
  timestamp: number;
  transactionId?: string;
  failureReason?: string;
}
