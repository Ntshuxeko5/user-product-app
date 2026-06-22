export interface Product {
  id: number;
  name: string;
  description?: string;
  price: number;
  userId: number;
  createdAt: string;
}

export interface CreateProductDto {
  name: string;
  description?: string;
  price: number;
  userId: number;
}

export interface UpdateProductDto {
  name: string;
  description?: string;
  price: number;
  userId: number;
}