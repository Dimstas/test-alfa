import Link from 'next/link';
import { useProductStore } from '../store/useProductStore';
import { Product } from '../types';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import { MdDelete } from 'react-icons/md'; 

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { likedIds, toggleLike, removeProduct } = useProductStore();
  const isLiked = likedIds.has(product.id);

  // обрезка описания
  const truncateDescription = (str: string, num: number) => {
    if (str.length <= num) {
      return str;
    }
    return str.slice(0, num) + '...';
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.preventDefault(); // чтобы не переходил на страницу
    removeProduct(product.id);
  };

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleLike(product.id);
  };

  return (
    <Link href={`/products/${product.id}`} className="flex-grow flex flex-col border rounded-lg p-4 shadow-md bg-white flex-col h-full">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="w-full h-40 object-contain mb-2"
        onError={(e) => {
          const target = e.target as HTMLImageElement;
          target.src = 'https://avatars.mds.yandex.net/i?id=cebd5284a8829e139105cfb3b0facd5c_l-9068519-images-thumbs&n=13';
        }}
      />
      <h3 className="font-semibold text-lg">{product.title}</h3>
      <p className="text-gray-600 text-sm flex-grow">
        {truncateDescription(product.description, 100)}
      </p>
      <p className="font-bold mt-1">${product.price}</p>
      <div className="flex justify-between mt-2">
        <button
          onClick={handleLike}
          className={`p-1 ${isLiked ? 'text-red-500' : 'text-gray-500'}`}
          aria-label={isLiked ? "Unlike" : "Like"}
        >
           {isLiked ? <FaHeart /> : <FaRegHeart />}
        </button>
        <button
          onClick={handleRemove}
          className="p-1 text-red-500"
          aria-label="Remove"
        >
           <MdDelete />
        </button>
      </div>
    </Link>
  );
};

export default ProductCard;