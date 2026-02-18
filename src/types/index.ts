export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role: 'admin' | 'customer';
  phone: string;
  avatar: string;
  balance?: number;
}

export interface Plant {
  id: number;
  name: string;
  category: 'indoor' | 'outdoor' | 'succulent' | 'herb' | 'flower';
  price: number;
  careLevel: 'easy' | 'moderate' | 'expert';
  light: 'low' | 'medium' | 'bright' | 'direct';
  water: 'low' | 'moderate' | 'high';
  description: string;
  popular: boolean;
  color: string;
  image?: string;
}

export interface Transaction {
  id: number;
  userId: number;
  plantId: number;
  plantName: string;
  amount: number;
  status: 'success' | 'pending' | 'failed';
  paymentMethod: string;
  phone: string;
  address: string;
  createdAt: string;
  transactionCode: string;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateUser: (user: User) => void;
}