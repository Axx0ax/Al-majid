export interface Car {
  id: string;
  name: string;
  brand: string;
  price: number;
  monthlyPayment: number;
  type: 'Sedan' | 'SUV' | 'Sports' | 'Luxury';
  image: string;
  gallery: string[];
  specs: {
    engine: string;
    power: string;
    acceleration: string;
    topSpeed: string;
  };
  colors: { name: string; hex: string }[];
}

export const CARS: Car[] = [
  {
    id: '1',
    name: 'Phantom GT',
    brand: 'Al-Majid',
    price: 450000,
    monthlyPayment: 4500,
    type: 'Sports',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800',
    gallery: ['https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800'],
    specs: { engine: '4.0L V8 Twin-Turbo', power: '650 HP', acceleration: '3.2s 0-100 km/h', topSpeed: '325 km/h' },
    colors: [{ name: 'Midnight Black', hex: '#000000' }, { name: 'Titanium Silver', hex: '#C0C0C0' }]
  },
  {
    id: '2',
    name: 'Apex SUV',
    brand: 'Al-Majid',
    price: 280000,
    monthlyPayment: 2800,
    type: 'SUV',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800',
    gallery: ['https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800'],
    specs: { engine: '3.0L V6 Hybrid', power: '450 HP', acceleration: '4.8s 0-100 km/h', topSpeed: '250 km/h' },
    colors: [{ name: 'Forest Green', hex: '#228B22' }, { name: 'Pearl White', hex: '#FFFFFF' }]
  },
  {
    id: '3',
    name: 'Lumina Luxury',
    brand: 'Al-Majid',
    price: 520000,
    monthlyPayment: 5200,
    type: 'Luxury',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=800',
    gallery: ['https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=800'],
    specs: { engine: '6.0L V12', power: '720 HP', acceleration: '3.5s 0-100 km/h', topSpeed: '340 km/h' },
    colors: [{ name: 'Royal Gold', hex: '#D4AF37' }, { name: 'Obsidian', hex: '#1A1A1A' }]
  },
  {
    id: '4',
    name: 'Vanguard Sedan',
    brand: 'Al-Majid',
    price: 195000,
    monthlyPayment: 1950,
    type: 'Sedan',
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800',
    gallery: ['https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800'],
    specs: { engine: '2.0L Turbo Inline-4', power: '255 HP', acceleration: '5.9s 0-100 km/h', topSpeed: '240 km/h' },
    colors: [{ name: 'Alpine White', hex: '#FFFFFF' }, { name: 'Graphite', hex: '#383838' }]
  },
  {
    id: '5',
    name: 'Zenith SUV',
    brand: 'Al-Majid',
    price: 340000,
    monthlyPayment: 3400,
    type: 'SUV',
    image: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&q=80&w=800',
    gallery: ['https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&q=80&w=800'],
    specs: { engine: '3.5L V6 Twin-Turbo', power: '400 HP', acceleration: '5.2s 0-100 km/h', topSpeed: '260 km/h' },
    colors: [{ name: 'Sandstone', hex: '#C2B280' }, { name: 'Onyx', hex: '#000000' }]
  },
  {
    id: '6',
    name: 'Spectre Sports',
    brand: 'Al-Majid',
    price: 680000,
    monthlyPayment: 6800,
    type: 'Sports',
    image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&q=80&w=800',
    gallery: ['https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&q=80&w=800'],
    specs: { engine: '5.2L V10', power: '610 HP', acceleration: '2.9s 0-100 km/h', topSpeed: '330 km/h' },
    colors: [{ name: 'Electric Blue', hex: '#00FFFF' }, { name: 'Matte Black', hex: '#1A1A1A' }]
  },
  {
    id: '7',
    name: 'Elite Sedan',
    brand: 'Al-Majid',
    price: 245000,
    monthlyPayment: 2450,
    type: 'Sedan',
    image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=800',
    gallery: ['https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=800'],
    specs: { engine: '3.0L V6 Turbo', power: '335 HP', acceleration: '5.1s 0-100 km/h', topSpeed: '250 km/h' },
    colors: [{ name: 'Silver Metallic', hex: '#C0C0C0' }, { name: 'Deep Black', hex: '#000000' }]
  },
  {
    id: '8',
    name: 'Velocity Sports',
    brand: 'Al-Majid',
    price: 580000,
    monthlyPayment: 5800,
    type: 'Sports',
    image: 'https://images.unsplash.com/photo-1567818735868-e71b99932e29?auto=format&fit=crop&q=80&w=800',
    gallery: ['https://images.unsplash.com/photo-1567818735868-e71b99932e29?auto=format&fit=crop&q=80&w=800'],
    specs: { engine: '3.0L Inline-6 Turbo', power: '382 HP', acceleration: '3.9s 0-100 km/h', topSpeed: '250 km/h' },
    colors: [{ name: 'Nitro Yellow', hex: '#FFFF00' }, { name: 'Renaissance Red', hex: '#FF0000' }]
  },
  {
    id: '9',
    name: 'Titan SUV',
    brand: 'Al-Majid',
    price: 420000,
    monthlyPayment: 4200,
    type: 'SUV',
    image: 'https://images.unsplash.com/photo-1519245659620-e859806a8d3b?auto=format&fit=crop&q=80&w=800',
    gallery: ['https://images.unsplash.com/photo-1519245659620-e859806a8d3b?auto=format&fit=crop&q=80&w=800'],
    specs: { engine: '4.4L V8 Twin-Turbo', power: '523 HP', acceleration: '4.3s 0-100 km/h', topSpeed: '250 km/h' },
    colors: [{ name: 'Carbon Black', hex: '#000000' }, { name: 'Mineral White', hex: '#F5F5F5' }]
  },
  {
    id: '10',
    name: 'Shadow Luxury',
    brand: 'Al-Majid',
    price: 950000,
    monthlyPayment: 9500,
    type: 'Luxury',
    image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=800',
    gallery: ['https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=800'],
    specs: { engine: '6.0L W12', power: '626 HP', acceleration: '3.7s 0-100 km/h', topSpeed: '333 km/h' },
    colors: [{ name: 'Shadow Black', hex: '#0A0A0A' }, { name: 'Gunmetal', hex: '#2C3539' }]
  }
];
