import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import Axios from "../utils/Axios";
import SummaryApi from "../common/SummaryApi";
import { logout } from "../store/userSlice";
import toast from "react-hot-toast";
import { HiOutlineExternalLink } from "react-icons/hi";
import isAdmin from "../utils/isAdmin";

const UserMenu = ({ close }) => {
  const user = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      const response = await Axios({
        ...SummaryApi.logout,
      });
      if (response.data.success) {
        if (close) close();
        dispatch(logout());
        localStorage.clear();
        toast.success("Logged out successfully");
        navigate("/");
      }
    } catch (error) {
      toast.error("Logout failed");
    }
  };

  const handleClose = () => {
    if (close) close();
  };

  return (
    <div className="text-sm">
      <div className="font-semibold text-gray-800 mb-1">{user.name || user.mobile}</div>
      <div className="text-xs text-gray-400 flex items-center gap-1 pb-3 border-b border-gray-100">
        {user.role === "ADMIN" ? (
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-600">Admin</span>
        ) : (
          <span className="text-gray-500">{user.email}</span>
        )}
      </div>

      <nav className="grid gap-1 py-3" id="user-menu-nav">
        {isAdmin(user.role) && (
          <>
            <Link
              onClick={handleClose}
              to="/dashboard/category"
              className="px-3 py-2 rounded-lg hover:bg-red-50 hover:text-red-600 transition-colors flex items-center gap-2"
            >
              Categories
            </Link>
            <Link
              onClick={handleClose}
              to="/dashboard/subcategory"
              className="px-3 py-2 rounded-lg hover:bg-red-50 hover:text-red-600 transition-colors flex items-center gap-2"
            >
              Sub Categories
            </Link>
            <Link
              onClick={handleClose}
              to="/dashboard/upload-product"
              className="px-3 py-2 rounded-lg hover:bg-red-50 hover:text-red-600 transition-colors flex items-center gap-2"
            >
              Upload Product
            </Link>
            <Link
              onClick={handleClose}
              to="/dashboard/product"
              className="px-3 py-2 rounded-lg hover:bg-red-50 hover:text-red-600 transition-colors flex items-center gap-2"
            >
              Products
            </Link>
            <div className="border-b border-gray-100 my-1"></div>
          </>
        )}

        <Link
          onClick={handleClose}
          to="/dashboard/profile"
          className="px-3 py-2 rounded-lg hover:bg-red-50 hover:text-red-600 transition-colors"
        >
          My Profile
        </Link>
        <Link
          onClick={handleClose}
          to="/dashboard/myorders"
          className="px-3 py-2 rounded-lg hover:bg-red-50 hover:text-red-600 transition-colors"
        >
          My Orders
        </Link>
        <Link
          onClick={handleClose}
          to="/dashboard/address"
          className="px-3 py-2 rounded-lg hover:bg-red-50 hover:text-red-600 transition-colors"
        >
          Saved Addresses
        </Link>

        <button
          onClick={handleLogout}
          className="text-left px-3 py-2 rounded-lg hover:bg-red-50 text-red-500 font-medium transition-colors mt-1"
          id="logout-btn"
        >
          Log Out
        </button>
      </nav>
    </div>
  );
};

export default UserMenu;
