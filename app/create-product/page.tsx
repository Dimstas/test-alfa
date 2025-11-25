import ProductForm from '../../components/ProductForm';
import Link from 'next/link';

const CreateProductPage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Create New Product</h1>
        <Link href="/products" className="text-blue-500 hover:underline">
          &larr; Back to Products
        </Link>
      </div>
      <ProductForm />
    </div>
  );
};

export default CreateProductPage;