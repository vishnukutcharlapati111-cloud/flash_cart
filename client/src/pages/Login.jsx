import { useState } from "react";
import { FaRegEyeSlash, FaRegEye } from "react-icons/fa6";
import toast from "react-hot-toast";
import Axios from "../utils/Axios";
import SummaryApi from "../common/SummaryApi";
import AxiosToastError from "../utils/AxiosToastError";
import { Link, useNavigate } from "react-router-dom";
import fetchUserDetails from "../utils/fetchUserDetails";
import { useDispatch } from "react-redux";
import { setUserDetails } from "../store/userSlice";

const Login = () => {
  const [data, setData] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const valideValue = Object.values(data).every((el) => el);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await Axios({ ...SummaryApi.login, data });
      if (response.data.error) {
        toast.error(response.data.message);
      }
      if (response.data.success) {
        toast.success(response.data.message);
        localStorage.setItem("accesstoken", response.data.data.accesstoken);
        localStorage.setItem("refreshToken", response.data.data.refreshToken);
        const userDetails = await fetchUserDetails();
        dispatch(setUserDetails(userDetails.data));
        setData({ email: "", password: "" });
        navigate("/");
      }
    } catch (error) {
      AxiosToastError(error);
    }
  };

  return (
    <section className="w-full container mx-auto px-4">
      <div className="bg-white my-6 w-full max-w-lg mx-auto rounded-2xl p-8 shadow-xl border border-gray-100">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Welcome Back</h1>
          <p className="text-gray-400 text-sm mt-1">Login to your FlashKart account</p>
        </div>

        <form className="grid gap-4" onSubmit={handleSubmit} id="login-form">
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
            <Link to="/forgot-password" className="block text-right text-red-500 text-xs hover:text-red-600 hover:underline font-medium">Forgot password?</Link>
          </div>
          <button
            disabled={!valideValue}
            className={`${valideValue ? "bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 shadow-lg" : "bg-gray-300 cursor-not-allowed"} text-white py-3 rounded-xl font-semibold tracking-wide mt-2 transition-all`}
            id="login-submit-btn"
          >
            Login
          </button>
        </form>
        <p className="text-center mt-6 text-sm text-gray-500">
          Don't have an account?{" "}
          <Link to="/register" className="font-semibold text-red-500 hover:text-red-600 hover:underline">Register</Link>
        </p>
      </div>
    </section>
  );
};

export default Login;
