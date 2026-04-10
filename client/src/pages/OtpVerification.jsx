import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import Axios from "../utils/Axios";
import SummaryApi from "../common/SummaryApi";
import AxiosToastError from "../utils/AxiosToastError";
import { Link, useLocation, useNavigate } from "react-router-dom";

const OtpVerification = () => {
  const [data, setData] = useState(["", "", "", "", "", ""]);
  const navigate = useNavigate();
  const inputRef = useRef([]);
  const location = useLocation();

  useEffect(() => {
    if (!location?.state?.email) navigate("/forgot-password");
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await Axios({
        ...SummaryApi.forgot_password_otp_verification,
        data: { email: location?.state?.email, otp: data.join("") },
      });
      if (response.data.error) toast.error(response.data.message);
      if (response.data.success) {
        toast.success(response.data.message);
        navigate("/reset-password", { state: { data: location?.state, email: location?.state?.email } });
      }
    } catch (error) { AxiosToastError(error); }
  };

  return (
    <section className="w-full container mx-auto px-4">
      <div className="bg-white my-6 w-full max-w-lg mx-auto rounded-2xl p-8 shadow-xl border border-gray-100">
        <div className="text-center mb-6">
          <div className="text-4xl mb-3">📧</div>
          <h1 className="text-2xl font-bold text-gray-800">Enter OTP</h1>
          <p className="text-gray-400 text-sm mt-1">We sent a 6-digit code to your email</p>
        </div>
        <form className="grid gap-6" onSubmit={handleSubmit} id="otp-form">
          <div className="flex items-center gap-2 justify-center">
            {data.map((el, index) => (
              <input key={"otp" + index} type="text" maxLength={1} ref={(ref) => (inputRef.current[index] = ref)} value={data[index]}
                onChange={(e) => {
                  const value = e.target.value;
                  const newData = [...data];
                  newData[index] = value;
                  setData(newData);
                  if (value && index < 5) inputRef.current[index + 1].focus();
                }}
                className="bg-gray-50 w-12 h-14 border-2 border-gray-200 rounded-xl text-center font-bold text-xl outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100 transition-all" />
            ))}
          </div>
          <button disabled={data.some((el) => !el)}
            className={`${data.every((el) => el) ? "bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 shadow-lg" : "bg-gray-300 cursor-not-allowed"} text-white py-3 rounded-xl font-semibold tracking-wide transition-all`}>
            Verify OTP
          </button>
        </form>
        <p className="text-center mt-4 text-sm text-gray-500">
          <Link to="/login" className="font-semibold text-red-500 hover:underline">← Back to Login</Link>
        </p>
      </div>
    </section>
  );
};

export default OtpVerification;
