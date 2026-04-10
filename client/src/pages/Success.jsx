import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useGlobalContext } from "../provider/GlobalProvider";

const Success = () => {
  const { fetchCartItem } = useGlobalContext();

  useEffect(() => {
    fetchCartItem();
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] animate-fade-in">
      <div className="bg-white rounded-2xl shadow-xl p-10 text-center max-w-md">
        <div className="w-20 h-20 mx-auto bg-green-100 rounded-full flex items-center justify-center text-4xl mb-4">
          ✅
        </div>
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Order Placed!</h1>
        <p className="text-gray-400 mb-6">
          Your order has been placed successfully. You can track it from your order history.
        </p>
        <Link
          to="/"
          className="bg-gradient-to-r from-red-500 to-red-600 text-white px-8 py-3 rounded-xl font-semibold inline-block"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
};

export default Success;
