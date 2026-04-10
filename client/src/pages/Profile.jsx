import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import Axios from "../utils/Axios";
import SummaryApi from "../common/SummaryApi";
import toast from "react-hot-toast";
import AxiosToastError from "../utils/AxiosToastError";
import { setUserDetails } from "../store/userSlice";
import fetchUserDetails from "../utils/fetchUserDetails";
import { FaRegUserCircle } from "react-icons/fa";

const Profile = () => {
  const user = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [userData, setUserData] = useState({ name: user.name, email: user.email, mobile: user.mobile || "" });

  const handleOnChange = (e) => setUserData({ ...userData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const response = await Axios({ ...SummaryApi.updateUserDetails, data: userData });
      const { data: responseData } = response;
      if (responseData.success) {
        toast.success(responseData.message);
        const updatedUser = await fetchUserDetails();
        dispatch(setUserDetails(updatedUser.data));
      }
    } catch (error) { AxiosToastError(error); } finally { setLoading(false); }
  };

  const handleUploadAvatar = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append("avatar", file);
    try {
      const response = await Axios({ ...SummaryApi.uploadAvatar, data: formData });
      const { data: responseData } = response;
      toast.success("Avatar updated");
      const updatedUser = await fetchUserDetails();
      dispatch(setUserDetails(updatedUser.data));
    } catch (error) { AxiosToastError(error); }
  };

  return (
    <div className="max-w-lg">
      <h2 className="text-xl font-bold text-gray-800 mb-6">My Profile</h2>
      {/* Avatar */}
      <div className="flex items-center gap-4 mb-8">
        <label htmlFor="avatar-upload" className="cursor-pointer">
          <div className="w-20 h-20 rounded-2xl overflow-hidden bg-gray-100 border-2 border-gray-200 hover:border-red-400 transition-colors flex items-center justify-center">
            {user.avatar ? <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" /> : <FaRegUserCircle size={40} className="text-gray-300" />}
          </div>
          <input id="avatar-upload" type="file" className="hidden" accept="image/*" onChange={handleUploadAvatar} />
        </label>
        <div>
          <p className="font-semibold text-gray-800">{user.name}</p>
          <p className="text-xs text-gray-400">{user.email}</p>
          <p className="text-xs text-red-400 mt-1 cursor-pointer hover:underline">Change photo</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-4" id="profile-form">
        <div className="grid gap-1.5"><label className="text-sm font-medium text-gray-600">Name</label><input type="text" name="name" value={userData.name} onChange={handleOnChange} className="bg-gray-50 p-3 border border-gray-200 rounded-xl outline-none focus:border-red-400 text-sm" /></div>
        <div className="grid gap-1.5"><label className="text-sm font-medium text-gray-600">Email</label><input type="email" name="email" value={userData.email} onChange={handleOnChange} className="bg-gray-50 p-3 border border-gray-200 rounded-xl outline-none focus:border-red-400 text-sm" /></div>
        <div className="grid gap-1.5"><label className="text-sm font-medium text-gray-600">Mobile</label><input type="text" name="mobile" value={userData.mobile} onChange={handleOnChange} className="bg-gray-50 p-3 border border-gray-200 rounded-xl outline-none focus:border-red-400 text-sm" /></div>
        <button disabled={loading} className="bg-gradient-to-r from-red-500 to-red-600 text-white py-3 rounded-xl font-semibold mt-2 transition-all shadow-lg hover:shadow-xl disabled:opacity-50">
          {loading ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
};

export default Profile;
