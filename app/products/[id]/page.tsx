'use client'

import { use } from 'react';
import { useProductStore } from '../../../store/useProductStore';
import Link from 'next/link';

 
interface ProductDetailPageProps {
  params: Promise<{ id: string }>; 
}

const ProductDetailPage = ({ params }: ProductDetailPageProps) => {
   const { id } = use(params); 
  const numericId = parseInt(id, 10);
  const store = useProductStore.getState();
  const product = store.getProductById(numericId);

   if (isNaN(numericId) || !product) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <Link href="/products" className="mb-4 inline-block text-blue-500 hover:underline">
          &larr; Back to Products
        </Link>
        <div className="border rounded-lg p-6 shadow-lg bg-white">
          <p className="text-2xl text-center">Product not found</p>
        </div>
      </div>
    );
  }

   return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <Link href="/products" className="mb-4 inline-block text-blue-500 hover:underline">
        &larr; Back to Products
      </Link>
      <div className="border rounded-lg p-6 shadow-lg bg-white">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-64 object-contain mb-4"
        />
        <h1 className="text-3xl font-bold mb-2">{product.title}</h1>
        <p className="text-xl font-semibold text-gray-700 mb-2">${product.price}</p>
        <p className="text-gray-600">{product.description}</p>
      </div>
    </div>
  );
};

export default ProductDetailPage;