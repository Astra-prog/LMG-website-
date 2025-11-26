
import { Service, Hub, Review } from './types';

export const SERVICES: Service[] = [
  {
    id: 's1',
    title: 'Portrait Retouch',
    description: 'Skin smoothing, blemish removal, and professional color grading.',
    priceStart: 199,
    imageBefore: 'https://picsum.photos/id/64/600/600',
    imageAfter: 'https://picsum.photos/id/65/600/600',
    category: 'Portrait',
    turnaround: '2-4 hours'
  },
  {
    id: 's2',
    title: 'Old Photo Restoration',
    description: 'Repair scratches, tears, and restore faded colors to their original glory.',
    priceStart: 499,
    imageBefore: 'https://picsum.photos/id/1005/600/600?grayscale',
    imageAfter: 'https://picsum.photos/id/1005/600/600',
    category: 'Restoration',
    turnaround: '24 hours'
  },
  {
    id: 's3',
    title: 'E-Commerce Product',
    description: 'Pure white background, shadow creation, and crisp sharpening.',
    priceStart: 99,
    imageBefore: 'https://picsum.photos/id/250/600/600',
    imageAfter: 'https://picsum.photos/id/250/600/600?blur=2', // Mocking differnece
    category: 'Product',
    turnaround: '1-2 hours'
  },
  {
    id: 's4',
    title: 'Wedding Batch Edit',
    description: 'Consistent color grading and culling for large wedding albums.',
    priceStart: 2999,
    imageBefore: 'https://picsum.photos/id/331/600/600',
    imageAfter: 'https://picsum.photos/id/331/600/600',
    category: 'Creative',
    turnaround: '48 hours'
  }
];

export const HUBS: Hub[] = [
  {
    id: 'h1',
    name: 'Lakshmi Graphics Indiranagar Hub',
    location: 'Indiranagar, Bangalore',
    distance: '1.2 km',
    rating: 4.9,
    reviewCount: 320,
    capacity: 'Low',
    eta: '2 hours',
    badges: ['Verified', 'Top Rated'],
    coordinates: { lat: 12.9716, lng: 77.5946 },
    description: 'Our flagship center in Indiranagar specializes in high-end portrait retouching and urgent commercial projects. Equipped with calibrated EIZO monitors and a team of 5 senior editors.',
    images: [
      'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&q=80&w=800'
    ],
    services: ['Portrait Retouching', 'Product Photography', 'Rush Orders', 'Printing Services']
  },
  {
    id: 'h2',
    name: 'PixelPerfect Koramangala',
    location: 'Koramangala, Bangalore',
    distance: '3.5 km',
    rating: 4.7,
    reviewCount: 150,
    capacity: 'Medium',
    eta: '4 hours',
    badges: ['Verified'],
    coordinates: { lat: 12.9352, lng: 77.6245 },
    description: 'Located in the heart of the startup hub, PixelPerfect focuses on e-commerce and bulk editing needs for small businesses. Fast, reliable, and consistent.',
    images: [
      'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=800'
    ],
    services: ['E-Commerce Product', 'Background Removal', 'Batch Editing']
  },
  {
    id: 'h3',
    name: 'Studio 56 Bandra',
    location: 'Bandra West, Mumbai',
    distance: '850 km', // Mock distance
    rating: 4.8,
    reviewCount: 89,
    capacity: 'High',
    eta: '24 hours',
    badges: ['Premium Partner'],
    coordinates: { lat: 19.0596, lng: 72.8295 },
    description: 'Experts in restoration and creative compositing. Studio 56 has been serving the Bandra community for over 10 years with a focus on preserving memories.',
    images: [
       'https://images.unsplash.com/photo-1531973576160-7125cd663d86?auto=format&fit=crop&q=80&w=800'
    ],
    services: ['Old Photo Restoration', 'Album Design', 'Fine Art Printing']
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    user: 'Aisha K.',
    rating: 5,
    text: 'Restored my grandmother’s only photo from 1960. The detailing is unbelievable. Delivered in just 6 hours!',
    service: 'Restoration',
    location: 'Mumbai'
  },
  {
    id: 'r2',
    user: 'Rahul M.',
    rating: 5,
    text: 'Needed product shots for my Amazon listing urgently. The local hub in Indiranagar did it same-day.',
    service: 'Product',
    location: 'Bangalore'
  },
  {
    id: 'r3',
    user: 'Sneha P.',
    rating: 4,
    text: 'Good quality. Slightly delayed but they informed me via WhatsApp. Will use again.',
    service: 'Portrait',
    location: 'Delhi'
  }
];