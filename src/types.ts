export interface Order {
  orderNumber: string;
  product: string;
  price: number;
  date: string;
  paymentMethod: 'Credit Card' | 'Debit Card' | 'eWallet' | 'Cash';
}

export interface DashboardStats {
  totalRevenue: number;
  totalOrders: number;
  averageOrderValue: number;
  popularProduct: string;
}
