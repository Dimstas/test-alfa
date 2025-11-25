export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string; 
}

export interface CreateProductData {
  title: string;
  description: string;
  price: string;  
  thumbnail: string; 
}