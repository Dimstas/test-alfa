'use client'
import { useState } from 'react';
import { ProductFormValues, FormErrors, validateForm } from '../utils/validation';
import { useProductStore } from '../store/useProductStore';
import { CreateProductData } from '../types';
import { useRouter } from 'next/navigation';

const ProductForm: React.FC = () => {
  const router = useRouter();
  const createProduct = useProductStore(state => state.createProduct);

  const [formData, setFormData] = useState<ProductFormValues>({
    title: '',
    description: '',
    price: '',
    thumbnail: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});

   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));

    // только изменённое поле
    const fieldError = validateForm({ ...formData, [name]: value })[name as keyof ProductFormValues];
    setErrors(prev => ({
      ...prev,
      [name]: fieldError,
    }));
  };

  // отправка формы
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

     const formErrors = validateForm(formData);

     if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      console.error("Validation failed:", formErrors);
      return;
    }

    setErrors({});

    const finalData: CreateProductData = {
      ...formData,
      price: formData.price,
      thumbnail: formData.thumbnail || 'https://avatars.mds.yandex.net/i?id=cebd5284a8829e139105cfb3b0facd5c_l-9068519-images-thumbs&n=13',
    };

    createProduct(finalData);
    router.push('/products');// возвращаемся к продуктам после создания
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-lg mx-auto p-6 bg-white rounded-lg shadow-md">
      <div className="mb-4">
        <label htmlFor="title" className="block text-sm font-medium text-gray-700">
          Title *
        </label>
        <input
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          className={`mt-1 block w-full rounded-md border ${errors.title ? 'border-red-500' : 'border-gray-300'} py-2 px-3 shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
        />
        {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title}</p>}
      </div>

      <div className="mb-4">
        <label htmlFor="description" className="block text-sm font-medium text-gray-700">
          Description *
        </label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          className={`mt-1 block w-full rounded-md border ${errors.description ? 'border-red-500' : 'border-gray-300'} py-2 px-3 shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
          rows={4}
        />
        {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description}</p>}
      </div>

      <div className="mb-4">
        <label htmlFor="price" className="block text-sm font-medium text-gray-700">
          Price * (e.g., 99.99)
        </label>
        <input
          id="price"
          name="price"
          type="number"
          step="0.01"
          value={formData.price}
          onChange={handleChange}
          className={`mt-1 block w-full rounded-md border ${errors.price ? 'border-red-500' : 'border-gray-300'} py-2 px-3 shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
        />
        {errors.price && <p className="mt-1 text-sm text-red-600">{errors.price}</p>}
      </div>

      <div className="mb-4">
        <label htmlFor="thumbnail" className="block text-sm font-medium text-gray-700">
          Image URL
        </label>
        <input
          id="thumbnail"
          name="thumbnail"
          type="url"
          value={formData.thumbnail}
          onChange={handleChange}
          className={`mt-1 block w-full rounded-md border ${errors.thumbnail ? 'border-red-500' : 'border-gray-300'} py-2 px-3 shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
         />
        {errors.thumbnail && <p className="mt-1 text-sm text-red-600">{errors.thumbnail}</p>}
      </div>

      <button
        type="submit"
        className="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
      >
        Create Product
      </button>
    </form>
  );
};

export default ProductForm;