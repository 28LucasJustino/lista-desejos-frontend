export type Priority = 'LOW' | 'MEDIUM' | 'HIGH';
export type ItemStatus = 'PENDING' | 'PURCHASED' | 'RESERVED';

export interface WishItem {
  id: string;
  userId: string;
  title: string;
  description?: string;
  url?: string;
  imageUrl?: string;
  estimatedPrice?: number;
  priority: Priority;
  status: ItemStatus;
  store?: string;
  shippingInfo?: string;
  category?: string;
  createdAt: string;
  updatedAt: string;
}

export interface WishItemRequest {
  title: string;
  description?: string;
  url?: string;
  imageUrl?: string;
  estimatedPrice?: number;
  priority: Priority;
  status: ItemStatus;
  store?: string;
  shippingInfo?: string;
  category?: string;
}

export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
  first: boolean;
  last: boolean;
  empty: boolean;
}

export interface ItemFilters {
  search?: string;
  priority?: Priority | '';
  status?: ItemStatus | '';
  category?: string;
  page?: number;
  size?: number;
  sort?: string;
}
