import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { getProduct } from "../app/axiosConfig/api";
import { useDispatch } from "react-redux";
import { addProduct } from "../app/store/productSlice";

export default function ProductDetail() {
  const dispatch = useDispatch();
  const addTocardHandler = () => {
    dispatch(addProduct(data));
  };

  const { id } = useParams();
  const { data, isLoading, isError } = useQuery({
    queryKey: ["product", id],
    queryFn: () => getProduct(id),
  });

  if (isLoading) return <div>Loading product...</div>;
  if (isError) return <div>Error loading product</div>;
  return (
    <div className="max-w-4xl mx-auto">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-gray-100 rounded-lg p-8 flex items-center justify-center">
          <img
            src={data.image}
            alt={data.title}
            className="h-64 object-contain"
          />
        </div>
        <div>
          <h1 className="text-2xl font-bold mb-2">{data.title}</h1>
          <div className="text-3xl font-bold mb-4">${data.price}</div>
          <p className="text-gray-600 mb-6">{data.description}</p>
          <div className="flex items-center gap-4">
            <button
              onClick={addTocardHandler}
              className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-emerald-600 transition-colors"
            >
              Add to Cart
            </button>
            <button className="border border-gray-300 px-6 py-2 rounded-lg hover:bg-gray-50">
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
