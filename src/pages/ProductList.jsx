import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../app/axiosConfig/api";
import ProductCard from "../components/ProductCard";

export default function ProductList() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });
  if (data && data.length === 0) {
    return <div className="text-center py-10">No products found</div>;
  }
  if (isLoading)
    return <div className="text-center py-10">Loading products...</div>;
  if (isError)
    return (
      <div className="text-center py-10 text-red-500">
        Error fetching products
      </div>
    );
  if (!Array.isArray(data)) {
    return (
      <div className="text-center py-10">
        <p className="text-red-500">Unexpected data format received</p>
        <pre className="text-left mt-4 p-4 bg-gray-100 rounded">
          {JSON.stringify(data, null, 2)}
        </pre>
      </div>
    );
  }
  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {data.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
