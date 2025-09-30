export interface Order {
  id: string;
  customer_id?: string; 
  order_number: string;
  status: 'pending' | 'confirmed' | 'shipping' | 'delivered' | 'cancelled';
  total_amount: number;
  shipping_fee?: number;
  discount_amount?: number;
  payment_method?: string;
  payment_status: 'unpaid' | 'paid' | 'refunded';
  shipping_address?: string;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface OrderDetail extends Order {
  order_items: OrderItem[];
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  quantity: number;
  unit_price: number;
  total_price: number;
  created_at: string;
  products?: {
    id: string;
    name: string;
    image_url?: string;
    sku?: string;
  };
}

export interface OrderInput {
  customer_id?: string; // Optional, không xử lý
  items: { product_id: string; quantity: number; unit_price: number }[];
  shipping_fee?: number;
  discount_amount?: number;
  payment_method?: string;
  shipping_address?: string;
  notes?: string;
}

export interface OrderUpdate {
  status?: 'pending' | 'confirmed' | 'shipping' | 'delivered' | 'cancelled';
  payment_status?: 'unpaid' | 'paid' | 'refunded';
  payment_method?: string;
  shipping_address?: string;
  notes?: string;
}

export interface OrderListResponse {
  orders: Order[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}