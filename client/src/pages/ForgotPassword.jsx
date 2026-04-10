import { useState } from "react";
import toast from "react-hot-toast";
import Axios from "../utils/Axios";
import SummaryApi from "../common/SummaryApi";
import AxiosToastError from "../utils/AxiosToastError";
import { Link, useNavigate } from "react-router-dom";

const ForgotPassword = () => {
  const [data, setData] = useState({ email: "" });
  const navigate = useNavigate();

  const handleChange = (e) => setData({ ...data, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await Axios({ ...SummaryApi.forgot_password, data });
      if (response.data.error) toast.error(response.data.message);
      if (response.data.success) {
        toast.success(response.data.message);
        navigate("/verification-otp", { state: data });
      }
    } catch (error) {
      AxiosToastError(error);
    }
  };

  return (
    <section className="w-full container mx-auto px-4">
      <div className="bg-white my-6 w-full max-w-lg mx-auto rounded-2xl p-8 shadow-xl border border-gray-100">
        <div className="text-center mb-6">
          <div className="text-4xl mb-3">🔐</div>
          <h1 className="text-2xl font-bold text-gray-800">Forgot Password</h1>
          <p className="text-gray-400 text-sm mt-1">Enter your email to receive an OTP</p>
        </div>
        <form className="grid gap-4" onSubmit={handleSubmit} id="forgot-password-form">
          <div className="grid gap-1.5">
            <label htmlFor="email" className="text-sm font-medium text-gray-600">Email</label>
            <input type="email" id="email" name="email" value={data.email} onChange={handleChange} placeholder="Enter your email"
              className="bg-gray-50 p-3 border border-gray-200 rounded-xl outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100 transition-all text-sm" />
          </div>
          <button disabled={!data.email}
            className={`${data.email ? "bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 shadow-lg" : "bg-gray-300 cursor-not-allowed"} text-white py-3 rounded-xl font-semibold tracking-wide mt-2 transition-all`}>
            Send OTP
          </button>
        </form>
        <p className="text-center mt-6 text-sm text-gray-500">
          <Link to="/login" className="font-semibold text-red-500 hover:underline">← Back to Login</Link>
        </p>
      </div>
    </section>
  );
};

export default ForgotPassword;
