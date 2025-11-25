'use client'
import React from 'react';
import { useEffect } from 'react';
import { useProductStore } from '../../store/useProductStore';
import ProductCard from '../../components/ProductCard';
import Link from 'next/link';

const ProductsPage = () => {
  const { products, likedIds, loading, error, fetchProducts } = useProductStore();

  useEffect(() => {
    fetchProducts();
}, [fetchProducts]);

  const [filter, setFilter] = React.useState<'all' | 'liked'>('all');

  const filteredProducts = filter === 'all' ? products : products.filter(p => likedIds.has(p.id));

  if (loading) return <div className="text-center py-10">Loading...</div>;
  if (error) return <div className="text-center py-10 text-red-500">Error: {error}</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Products</h1>
        <Link href="/create-product" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
        Create Product
        </Link>
      </div>

      <div className="mb-4">
        <button
          onClick={() => setFilter('all')}
          className={`mr-2 px-4 py-2 rounded ${filter === 'all' ? 'bg-green-500 text-white' : 'bg-gray-200'}`}
        >
          All
        </button>
        <button
          onClick={() => setFilter('liked')}
          className={`px-4 py-2 rounded ${filter === 'liked' ? 'bg-green-500 text-white' : 'bg-gray-200'}`}
        >
          Liked ({likedIds.size})
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};


export default ProductsPage;