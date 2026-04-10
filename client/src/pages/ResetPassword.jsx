import { useEffect, useState } from "react";
import { FaRegEyeSlash, FaRegEye } from "react-icons/fa6";
import toast from "react-hot-toast";
import Axios from "../utils/Axios";
import SummaryApi from "../common/SummaryApi";
import AxiosToastError from "../utils/AxiosToastError";
import { Link, useLocation, useNavigate } from "react-router-dom";

const ResetPassword = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [data, setData] = useState({ email: "", newPassword: "", confirmPassword: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    if (!location?.state?.email) navigate("/forgot-password");
    if (location?.state?.email) setData((prev) => ({ ...prev, email: location?.state?.email }));
  }, []);

  const handleChange = (e) => setData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (data.newPassword !== data.confirmPassword) { toast.error("Passwords do not match"); return; }
    try {
      const response = await Axios({ ...SummaryApi.resetPassword, data });
      if (response.data.error) toast.error(response.data.message);
      if (response.data.success) {
        toast.success(response.data.message);
        navigate("/login");
      }
    } catch (error) { AxiosToastError(error); }
  };

  return (
    <section className="w-full container mx-auto px-4">
      <div className="bg-white my-6 w-full max-w-lg mx-auto rounded-2xl p-8 shadow-xl border border-gray-100">
        <div className="text-center mb-6">
          <div className="text-4xl mb-3">🔑</div>
          <h1 className="text-2xl font-bold text-gray-800">Reset Password</h1>
          <p className="text-gray-400 text-sm mt-1">Enter your new password</p>
        </div>
        <form className="grid gap-4" onSubmit={handleSubmit}>
          <div className="grid gap-1.5">
            <label className="text-sm font-medium text-gray-600">New Password</label>
            <div className="bg-gray-50 p-3 border border-gray-200 rounded-xl flex items-center focus-within:border-red-400 transition-all">
              <input type={showPassword ? "text" : "password"} name="newPassword" value={data.newPassword} onChange={handleChange} placeholder="New password"
                className="w-full outline-none bg-transparent text-sm" />
              <div onClick={() => setShowPassword((prev) => !prev)} className="cursor-pointer text-gray-400">{showPassword ? <FaRegEye /> : <FaRegEyeSlash />}</div>
            </div>
          </div>
          <div className="grid gap-1.5">
            <label className="text-sm font-medium text-gray-600">Confirm Password</label>
            <div className="bg-gray-50 p-3 border border-gray-200 rounded-xl flex items-center focus-within:border-red-400 transition-all">
              <input type={showConfirmPassword ? "text" : "password"} name="confirmPassword" value={data.confirmPassword} onChange={handleChange} placeholder="Confirm password"
                className="w-full outline-none bg-transparent text-sm" />
              <div onClick={() => setShowConfirmPassword((prev) => !prev)} className="cursor-pointer text-gray-400">{showConfirmPassword ? <FaRegEye /> : <FaRegEyeSlash />}</div>
            </div>
          </div>
          <button disabled={!data.newPassword || !data.confirmPassword}
            className={`${data.newPassword && data.confirmPassword ? "bg-gradient-to-r from-red-500 to-red-600 shadow-lg" : "bg-gray-300 cursor-not-allowed"} text-white py-3 rounded-xl font-semibold mt-2 transition-all`}>
            Reset Password
          </button>
        </form>
        <p className="text-center mt-4 text-sm text-gray-500">
          <Link to="/login" className="font-semibold text-red-500 hover:underline">← Back to Login</Link>
        </p>
      </div>
    </section>
  );
};

export default ResetPassword;
