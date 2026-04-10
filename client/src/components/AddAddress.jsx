import { useState } from "react";
import { IoClose } from "react-icons/io5";
import Axios from "../utils/Axios";
import SummaryApi from "../common/SummaryApi";
import toast from "react-hot-toast";
import AxiosToastError from "../utils/AxiosToastError";

const AddAddress = ({ close }) => {
  const [data, setData] = useState({ address_line: "", city: "", state: "", pincode: "", country: "", mobile: "" });

  const handleChange = (e) => setData({ ...data, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await Axios({ ...SummaryApi.createAddress, data });
      if (response.data.success) { toast.success(response.data.message); close(); }
    } catch (error) { AxiosToastError(error); }
  };

  return (
    <section className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl p-6 w-full max-w-lg animate-fade-in shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-lg">Add Address</h3>
          <button onClick={close} className="hover:bg-gray-100 p-1 rounded-full"><IoClose size={24} /></button>
        </div>
        <form onSubmit={handleSubmit} className="grid gap-3">
          <div className="grid gap-1"><label className="text-sm font-medium text-gray-600">Address Line</label><input name="address_line" value={data.address_line} onChange={handleChange} className="bg-gray-50 p-3 border border-gray-200 rounded-xl outline-none focus:border-red-400 text-sm" required /></div>
          <div className="grid grid-cols-2 gap-3">
            <div className="grid gap-1"><label className="text-sm font-medium text-gray-600">City</label><input name="city" value={data.city} onChange={handleChange} className="bg-gray-50 p-3 border border-gray-200 rounded-xl outline-none focus:border-red-400 text-sm" required /></div>
            <div className="grid gap-1"><label className="text-sm font-medium text-gray-600">State</label><input name="state" value={data.state} onChange={handleChange} className="bg-gray-50 p-3 border border-gray-200 rounded-xl outline-none focus:border-red-400 text-sm" required /></div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="grid gap-1"><label className="text-sm font-medium text-gray-600">Pincode</label><input name="pincode" value={data.pincode} onChange={handleChange} className="bg-gray-50 p-3 border border-gray-200 rounded-xl outline-none focus:border-red-400 text-sm" required /></div>
            <div className="grid gap-1"><label className="text-sm font-medium text-gray-600">Country</label><input name="country" value={data.country} onChange={handleChange} className="bg-gray-50 p-3 border border-gray-200 rounded-xl outline-none focus:border-red-400 text-sm" required /></div>
          </div>
          <div className="grid gap-1"><label className="text-sm font-medium text-gray-600">Mobile</label><input name="mobile" value={data.mobile} onChange={handleChange} className="bg-gray-50 p-3 border border-gray-200 rounded-xl outline-none focus:border-red-400 text-sm" required /></div>
          <button className="bg-gradient-to-r from-red-500 to-red-600 text-white py-3 rounded-xl font-semibold mt-2">Save Address</button>
        </form>
      </div>
    </section>
  );
};

export default AddAddress;
