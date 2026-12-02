export type StoreCategory =
  | 'ทั้งหมด'
  | 'เซ็ตคอมประกอบ'
  | 'การ์ดจอ (GPU)'
  | 'ซีพียู (CPU)'
  | 'โน้ตบุ๊กมือสอง'
  | 'แรม & SSD'
  | 'จอมอนิเตอร์'
  | 'เมาส์ & เกมมิ่งเกียร์';

export interface StoreProduct {
  id: string;
  sku: string;
  name: string;
  brand: string;
  category: Exclude<StoreCategory, 'ทั้งหมด'>;
  condition: string;
  badge?: string;
  specs: string;
  fullSpecs: string[];
  warranty: string;
  accessories: string;
  normalPrice: number;
  salePrice: number;
  inStock: boolean;
  featured?: boolean;
}

export interface CartItem {
  product: StoreProduct;
  qty: number;
}
