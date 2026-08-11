import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { clearCart } from "../features/cart/cartSlice";

const Success = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(clearCart());
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
      <div className="bg-white p-10 rounded-lg shadow-md max-w-md w-full text-center">
        <div className="text-6xl mb-4 text-green-500">✓</div>

        <h1 className="text-3xl font-bold mb-4">
          Payment Successful
        </h1>

        <p className="text-gray-600 mb-6">
          Thank you for your purchase. Your order has been confirmed.
        </p>

        <div className="flex flex-col gap-4">
          <Link
            to="/products"
            className="bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition"
          >
            Continue Shopping
          </Link>

          <Link
            to="/orders"
            className="text-purple-600 font-semibold hover:underline"
          >
            View Orders
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Success;
