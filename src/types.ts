export interface Product {
  id: string;
  name: string;
  category: 
    | 'Wooden Photo Engraving'
    | 'Personalised Wooden Products'
    | 'Logo & Corporate Engraving'
    | 'Slate Stone Engraving'
    | 'MDF Engraving'
    | 'Leather Engraving'
    | 'Coated Metal Engraving';
  price: number;
  originalPrice?: number;
  description: string;
  image: string;
  sizes: string[];
  materials: string[];
  rating: number;
  reviewsCount: number;
  bestseller?: boolean;
  expressEligible?: boolean;
}

export interface CartItem {
  product: Product;
  selectedSize: string;
  selectedMaterial: string;
  quantity: number;
  customText?: string;
  customImage?: string;
}

export interface CustomEnquiry {
  id: string;
  customerName: string;
  mobile: string;
  email: string;
  category: string;
  material: string;
  size: string;
  customText: string;
  specialInstructions: string;
  deliveryLocation: string;
  photoUrl: string;
  status: 'Pending Quote' | 'Quote Sent' | 'Design Approved' | 'In Production' | 'Dispatched' | 'Delivered';
  quotedPrice?: number;
  createdAt: string;
}

export interface Order {
  id: string;
  customerName: string;
  mobile: string;
  email: string;
  items: CartItem[];
  totalAmount: number;
  paymentMethod: string;
  paymentStatus: 'Paid' | 'Pending COD';
  deliveryAddress: string;
  status: 'Order Confirmed' | 'Processing' | 'Engraving in Progress' | 'Dispatched' | 'Delivered';
  createdAt: string;
}

export interface Review {
  id: string;
  author: string;
  location: string;
  rating: number;
  comment: string;
  date: string;
  productName: string;
}
