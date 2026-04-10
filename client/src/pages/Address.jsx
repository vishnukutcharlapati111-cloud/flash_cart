import { useEffect, useState } from "react";
import Axios from "../utils/Axios";
import SummaryApi from "../common/SummaryApi";
import toast from "react-hot-toast";
import AxiosToastError from "../utils/AxiosToastError";
import AddAddress from "../components/AddAddress";
import { useDispatch, useSelector } from "react-redux";
import { setAddresses } from "../store/addressSlice";
import { MdDelete, MdEdit } from "react-icons/md";

const Address = () => {
  const addressList = useSelector((state) => state.addresses.addressList);
  const [openAddress, setOpenAddress] = useState(false);
  const dispatch = useDispatch();
  const { fetchAddress } = useGlobalContext();

  useEffect(() => { fetchAddress(); }, []);

  const handleDisableAddress = async (id) => {
    try {
      const response = await Axios({ ...SummaryApi.disableAddress, data: { _id: id } });
      if (response.data.success) { toast.success("Address removed"); fetchAddress(); }
    } catch (error) { AxiosToastError(error); }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-800">Saved Addresses</h2>
        <button onClick={() => setOpenAddress(true)} className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors">+ Add Address</button>
      </div>
      <div className="grid gap-3">
        {addressList.map((addr) => (
          <div key={addr._id + "addr"} className="bg-gray-50 rounded-xl p-4 border border-gray-100 flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-gray-800">{addr.address_line}</p>
              <p className="text-xs text-gray-400">{addr.city}, {addr.state} - {addr.pincode}</p>
              <p className="text-xs text-gray-400">{addr.country} | {addr.mobile}</p>
            </div>
            <button onClick={() => handleDisableAddress(addr._id)} className="text-red-400 hover:text-red-600 p-1"><MdDelete size={20} /></button>
          </div>
        ))}
        {addressList.length === 0 && <p className="text-center text-gray-400 py-8">No addresses saved</p>}
      </div>
      {openAddress && <AddAddress close={() => { setOpenAddress(false); fetchAddress(); }} />}
    </div>
  );
};

export default Address;
