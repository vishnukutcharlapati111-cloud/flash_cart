import { useState } from "react";
import { FaRegEyeSlash, FaRegEye } from "react-icons/fa6";
import toast from "react-hot-toast";
import Axios from "../utils/Axios";
import SummaryApi from "../common/SummaryApi";
import AxiosToastError from "../utils/AxiosToastError";
import { Link, useNavigate } from "react-router-dom";

const Register = () => {
  const [data, setData] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const valideValue = Object.values(data).every((el) => el);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (data.password !== data.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    try {
      const response = await Axios({ ...SummaryApi.register, data });
      if (response.data.error) {
        toast.error(response.data.message);
      }
      if (response.data.success) {
        toast.success(response.data.message);
        setData({ name: "", email: "", password: "", confirmPassword: "" });
        navigate("/login");
      }
    } catch (error) {
      AxiosToastError(error);
    }
  };

  return (
    <section className="w-full container mx-auto px-4">
      <div className="bg-white my-6 w-full max-w-lg mx-auto rounded-2xl p-8 shadow-xl border border-gray-100">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Create Account</h1>
          <p className="text-gray-400 text-sm mt-1">Join FlashKart and start shopping</p>
        </div>

        <form className="grid gap-4" onSubmit={handleSubmit} id="register-form">
          <div className="grid gap-1.5">
            <label htmlFor="name" className="text-sm font-medium text-gray-600">Name</label>
            <input type="text" id="name" name="name" value={data.name} onChange={handleChange} placeholder="Enter your name"
              className="bg-gray-50 p-3 border border-gray-200 rounded-xl outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100 transition-all text-sm" />
          </div>
          <div className="grid gap-1.5">
            <label htmlFor="email" className="text-sm font-medium text-gray-600">Email</label>
            <input type="email" id="email" name="email" value={data.email} onChange={handleChange} placeholder="Enter your email"
              className="bg-gray-50 p-3 border border-gray-200 rounded-xl outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100 transition-all text-sm" />
          </div>
          <div className="grid gap-1.5">
            <label htmlFor="password" className="text-sm font-medium text-gray-600">Password</label>
            <div className="bg-gray-50 p-3 border border-gray-200 rounded-xl flex items-center focus-within:border-red-400 focus-within:ring-2 focus-within:ring-red-100 transition-all">
              <input type={showPassword ? "text" : "password"} id="password" name="password" value={data.password} onChange={handleChange} placeholder="Enter your password"
                className="w-full outline-none bg-transparent text-sm" />
              <div onClick={() => setShowPassword((prev) => !prev)} className="cursor-pointer text-gray-400 hover:text-gray-600">
                {showPassword ? <FaRegEye /> : <FaRegEyeSlash />}
              </div>
            </div>
          </div>
          <div className="grid gap-1.5">
            <label htmlFor="confirmPassword" className="text-sm font-medium text-gray-600">Confirm Password</label>
            <div className="bg-gray-50 p-3 border border-gray-200 rounded-xl flex items-center focus-within:border-red-400 focus-within:ring-2 focus-within:ring-red-100 transition-all">
              <input type={showConfirmPassword ? "text" : "password"} id="confirmPassword" name="confirmPassword" value={data.confirmPassword} onChange={handleChange} placeholder="Confirm your password"
                className="w-full outline-none bg-transparent text-sm" />
              <div onClick={() => setShowConfirmPassword((prev) => !prev)} className="cursor-pointer text-gray-400 hover:text-gray-600">
                {showConfirmPassword ? <FaRegEye /> : <FaRegEyeSlash />}
              </div>
            </div>
          </div>
          <button
            disabled={!valideValue}
            className={`${valideValue ? "bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 shadow-lg" : "bg-gray-300 cursor-not-allowed"} text-white py-3 rounded-xl font-semibold tracking-wide mt-2 transition-all`}
            id="register-submit-btn"
          >
            Register
          </button>
        </form>
        <p className="text-center mt-6 text-sm text-gray-500">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-red-500 hover:text-red-600 hover:underline">Login</Link>
        </p>
      </div>
    </section>
  );
};

export default Register;
