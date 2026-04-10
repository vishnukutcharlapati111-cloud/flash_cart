import { Link } from "react-router-dom";
const Cancel = () => (
  <div className="flex flex-col items-center justify-center min-h-[60vh] animate-fade-in">
    <div className="bg-white rounded-2xl shadow-xl p-10 text-center max-w-md">
      <div className="w-20 h-20 mx-auto bg-red-100 rounded-full flex items-center justify-center text-4xl mb-4">❌</div>
      <h1 className="text-2xl font-bold text-gray-800 mb-2">Order Cancelled</h1>
      <p className="text-gray-400 mb-6">Your order has been cancelled. If you believe this is an error, please try again.</p>
      <Link to="/" className="bg-gradient-to-r from-red-500 to-red-600 text-white px-8 py-3 rounded-xl font-semibold inline-block">Go Home</Link>
    </div>
  </div>
);
export default Cancel;
