import { useDispatch } from "react-redux";
import { addProduct } from "../app/store/productSlice";
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(addProduct(product));
  };
  return (
    <div className="border rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow transition-transform duration-300 hover:scale-105">
      <div className="h-48 bg-gray-100 flex items-center justify-center">
        <Link to={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={product.title}
            className="h-40 object-contain"
          />
        </Link>
      </div>
      <div className="p-4">
        <Link to={`/product/${product.id}`}>
          <h3 className="font-semibold mb-2 line-clamp-1">{product.title}</h3>
        </Link>
        <div className="flex justify-between items-center">
          <span className="text-lg font-bold">${product.price}</span>
          <button
            onClick={handleAddToCart}
            className="bg-primary text-white px-3 py-1 rounded hover:bg-emerald-600 transition-colors"
          >
            Add to Cart
          </button>
          
        </div>
      </div>
    </div>
  );
}
