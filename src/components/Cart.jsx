import { useDispatch, useSelector } from "react-redux";
import { removeProduct } from "../app/store/productSlice";
import { Link } from "react-router-dom";

export default function Cart() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart);
  const handleRemove = (id) => {
    dispatch(removeProduct(id));
  };

  const total = cartItems.reduce((sum, item) => sum + item.product.price, 0);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Your Cart</h1>

      {cartItems.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="text-center py-12">
            <h2 className="text-xl font-medium mb-2">Your cart is empty</h2>
            <p className="text-gray-600 mb-6">Add some items to your cart</p>
            <Link to="/">
              <button className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-emerald-600 transition-colors">
                Continue Shopping
              </button>
            </Link>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md p-6">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between border-b py-4"
            >
              <div className="flex items-center">
                <img
                  src={item.product.image}
                  alt={item.product.title}
                  className="h-16 w-16 object-contain mr-4"
                />
                <div>
                  <h3 className="font-medium">{item.product.title}</h3>
                  <p className="text-gray-600">${item.product.price}</p>
                </div>
              </div>
              <button
                onClick={() => handleRemove(item)}
                className="text-red-500 hover:text-red-700 font-medium"
              >
                Remove
              </button>
            </div>
          ))}

          <div className="mt-8 pt-4 border-t">
            <div className="flex justify-between text-xl font-bold mb-6">
              <span>Total:</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <button className="w-full bg-primary text-white py-3 rounded-lg hover:bg-emerald-600 transition-colors">
              Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
