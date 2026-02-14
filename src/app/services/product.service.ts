import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  fullDescription: string;
  category: string;
  image: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  specifications: { [key: string]: string };
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private products: Product[] = [
    {
      id: 1,
      name: 'Wireless Headphones Pro',
      price: 129.99,
      description: 'Premium noise-cancelling headphones',
      fullDescription: 'Experience crystal clear audio with active noise cancellation technology. Perfect for music lovers and professionals.',
      category: 'Audio',
      image: '/wireless_headphones_pro.jpeg',
      rating: 4.8,
      reviews: 245,
      inStock: true,
      specifications: {
        'Battery Life': '30 hours',
        'Bluetooth': '5.0',
        'Noise Cancellation': 'Active',
        'Weight': '250g'
      }
    },
    {
      id: 2,
      name: 'Smart Watch Ultra',
      price: 299.99,
      description: 'Advanced fitness tracking smartwatch',
      fullDescription: 'Track your health metrics, receive notifications, and stay connected with advanced features throughout the day.',
      category: 'Wearables',
      image: '/smart_watch_ultra.jpeg',
      rating: 4.6,
      reviews: 189,
      inStock: true,
      specifications: {
        'Display': 'AMOLED',
        'Battery': '5 days',
        'Water Resistant': '5ATM',
        'Features': 'Heart Rate, GPS, Sleep'
      }
    },
    {
      id: 3,
      name: '4K Wireless Camera',
      price: 599.99,
      description: 'Professional 4K video camera',
      fullDescription: 'Capture stunning 4K videos with professional stabilization and advanced features for content creators.',
      category: 'Cameras',
      image: '/4k_wireless_camera.jpeg',
      rating: 4.7,
      reviews: 156,
      inStock: false,
      specifications: {
        'Resolution': '4K (3840x2160)',
        'Stabilization': 'Gimbal',
        'Frame Rate': '60fps',
        'Storage': '64GB'
      }
    },
    {
      id: 4,
      name: 'Gaming Laptop RTX',
      price: 1299.99,
      description: 'High-performance gaming laptop',
      fullDescription: 'Powered by RTX 4070, perfect for gaming and professional work. Ultra-fast SSD and 16GB RAM.',
      category: 'Laptops',
      image: '/gaming_laptop_rtx.jpeg',
      rating: 4.9,
      reviews: 324,
      inStock: true,
      specifications: {
        'GPU': 'NVIDIA RTX 4070',
        'CPU': 'Intel i7-13700',
        'RAM': '16GB DDR5',
        'Storage': '1TB SSD'
      }
    },
    {
      id: 5,
      name: 'iPad Pro 12.9"',
      price: 899.99,
      description: 'Premium tablet with M2 chip',
      fullDescription: 'Powerful M2 processor with stunning display. Perfect for creative professionals and media consumption.',
      category: 'Tablets',
      image: '/iPad_pro_12.9.jpeg',
      rating: 4.8,
      reviews: 412,
      inStock: false,
      specifications: {
        'Chip': 'Apple M2',
        'Display': '12.9" Liquid Retina XDR',
        'RAM': '8GB',
        'Storage': '512GB'
      }
    },
    {
      id: 6,
      name: '4K Monitor 32"',
      price: 599.99,
      description: 'Ultra-wide 4K professional monitor',
      fullDescription: 'Perfect for video editing and design work with 99% DCI-P3 color accuracy.',
      category: 'Monitors',
      image: '/4k_monitor_32.jpeg',
      rating: 4.7,
      reviews: 134,
      inStock: true,
      specifications: {
        'Resolution': '4K (3840x2160)',
        'Panel': 'IPS',
        'Refresh Rate': '60Hz',
        'Color Gamut': '99% DCI-P3'
      }
    },
    {
      id: 7,
      name: 'Mechanical Keyboard RGB',
      price: 169.99,
      description: 'Premium RGB mechanical keyboard',
      fullDescription: 'Cherry MX switches with customizable RGB lighting. Perfect for gaming and typing.',
      category: 'Peripherals',
      image: '/mechanical_keyboard_rgb.jpeg',
      rating: 4.6,
      reviews: 267,
      inStock: true,
      specifications: {
        'Switches': 'Cherry MX Blue',
        'Layout': 'Full Size',
        'Lighting': 'RGB',
        'Keys': '104 Keys'
      }
    },
    {
      id: 8,
      name: 'Precision Mouse Pro',
      price: 89.99,
      description: 'Ergonomic gaming mouse',
      fullDescription: 'High precision sensor with adjustable DPI settings. Comfortable for long gaming sessions.',
      category: 'Peripherals',
      image: '/precision_mouse_pro.jpeg',
      rating: 4.5,
      reviews: 198,
      inStock: true,
      specifications: {
        'Sensor': '16000 DPI',
        'Buttons': 'Programmable',
        'Connectivity': 'Wireless',
        'Battery': '70 hours'
      }
    },
    {
      id: 9,
      name: 'Portable Bluetooth Speaker',
      price: 149.99,
      description: 'Waterproof portable speaker',
      fullDescription: 'Exceptional sound quality with 360° audio. Waterproof and great for outdoor activities.',
      category: 'Audio',
      image: '/portable_bluetooth_speaker.jpeg',
      rating: 4.7,
      reviews: 423,
      inStock: true,
      specifications: {
        'Waterproof': 'IPX7',
        'Battery': '12 hours',
        'Output': '60W',
        'Connectivity': 'Bluetooth 5.0'
      }
    },
    {
      id: 10,
      name: '65W Fast Charger',
      price: 49.99,
      description: 'Ultra-fast charging solution',
      fullDescription: 'Charge your devices up to 80% in 30 minutes with GaN technology.',
      category: 'Accessories',
      image: '/65w_fast_charger.jpeg',
      rating: 4.6,
      reviews: 567,
      inStock: true,
      specifications: {
        'Power': '65W',
        'Ports': 'USB-C x2',
        'Tech': 'GaN',
        'Type': 'Universal'
      }
    },
    {
      id: 11,
      name: 'Wireless Charging Pad',
      price: 34.99,
      description: 'Fast 15W wireless charger',
      fullDescription: 'Elegant wireless charging pad compatible with all Qi-enabled devices.',
      category: 'Accessories',
      image: '/wireless_charging_pad.jpeg',
      rating: 4.5,
      reviews: 342,
      inStock: true,
      specifications: {
        'Power': '15W',
        'Compatibility': 'Qi',
        'Color': 'Matte Black',
        'Size': 'Compact'
      }
    },
    {
      id: 12,
      name: 'USB-C Hub Pro',
      price: 79.99,
      description: 'Multi-port USB-C hub with 7 ports',
      fullDescription: 'Connect multiple devices with this versatile USB-C hub featuring video output and power delivery.',
      category: 'Accessories',
      image: '/usb_c_hub_pro.jpeg',
      rating: 4.7,
      reviews: 218,
      inStock: true,
      specifications: {
        'Ports': '7 (USB 3.0, HDMI, SD Card)',
        'Power Delivery': '100W',
        'Max Speed': '5Gbps',
        'Material': 'Aluminum'
      }
    },
    {
      id: 13,
      name: 'Laptop Stand Aluminum',
      price: 44.99,
      description: 'Adjustable ergonomic laptop stand',
      fullDescription: 'Premium aluminum construction for better posture and improved cooling during work.',
      category: 'Accessories',
      image: '/laptop_stand_aluminum.jpeg',
      rating: 4.8,
      reviews: 156,
      inStock: true,
      specifications: {
        'Material': 'Aluminum Alloy',
        'Max Load': '15kg',
        'Height Adjustable': 'Yes',
        'Compatibility': 'Universal'
      }
    }
  ];

  getProducts(): Observable<Product[]> {
    return of(this.products).pipe(delay(300));
  }

  getProductById(id: number): Observable<Product | undefined> {
    return of(this.products.find(p => p.id === id)).pipe(delay(200));
  }

  getProductsByCategory(category: string): Observable<Product[]> {
    return of(this.products.filter(p => p.category === category)).pipe(delay(200));
  }

  searchProducts(query: string): Observable<Product[]> {
    return of(
      this.products.filter(p =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase())
      )
    ).pipe(delay(200));
  }

  getCategories(): string[] {
    return [...new Set(this.products.map(p => p.category))];
  }
}
