import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaRegUserCircle } from "react-icons/fa";
import { BsCart4 } from "react-icons/bs";
import { GoTriangleDown, GoTriangleUp } from "react-icons/go";
import { useSelector } from "react-redux";
import { useState } from "react";
import { FiSearch } from "react-icons/fi";
import useMobile from "../hooks/useMobile";
import UserMenu from "./UserMenu";
import DisplayCartItem from "./DisplayCartItem";
import { useGlobalContext } from "../provider/GlobalProvider";
import DisplayPriceInRupees from "../utils/DisplayPriceInRupees";

const Header = () => {
  const [isMobile] = useMobile();
  const location = useLocation();
  const navigate = useNavigate();
  const user = useSelector((state) => state.user);
  const cartItem = useSelector((state) => state.cartItem.cart);
  const [openUserMenu, setOpenUserMenu] = useState(false);
  const [openCartSection, setOpenCartSection] = useState(false);
  const { totalPrice, totalQty } = useGlobalContext();

  const isSearchPage = location.pathname === "/search";
  const hideSearchRoutes = [
    "/login", 
    "/register", 
    "/forgot-password", 
    "/reset-password", 
    "/verification-otp", 
    "/user", 
    "/dashboard",
    "/cart",
    "/checkout"
  ];
  
  const shouldHideSearch = isSearchPage || hideSearchRoutes.some((path) => location.pathname.startsWith(path));

  const redirectToLoginPage = () => navigate("/login");

  const handleMobileUser = () => {
    if (!user._id) {
      navigate("/login");
      return;
    }
    navigate("/user");
  };

  return (
    <header className="h-24 lg:h-20 lg:shadow-md sticky top-0 z-40 flex flex-col justify-center gap-1 bg-white">
      {/* Desktop & Mobile Header */}
      {!(isSearchPage && isMobile) && (
        <div className="container mx-auto flex items-center px-4 justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2" id="header-logo">
            <div className="bg-gradient-to-r from-red-500 to-red-600 text-white font-extrabold text-xl px-3 py-1 rounded-lg shadow-md">
              ⚡ FlashKart
            </div>
          </Link>

          {/* Search - Desktop */}
          {!shouldHideSearch && (
            <div className="hidden lg:flex items-center w-full max-w-lg min-w-[300px] ml-6 mr-4 border border-gray-200 rounded-lg overflow-hidden focus-within:border-red-400 focus-within:shadow-md transition-all" id="desktop-search">
              <button className="flex justify-center items-center h-full p-3 text-gray-500">
                <FiSearch size={20} />
              </button>
              <input
                type="text"
                placeholder="Search for products..."
                className="w-full h-full py-2.5 outline-none text-sm"
                onClick={() => navigate("/search")}
                readOnly
              />
            </div>
          )}

          {/* User & Cart */}
          <div className="flex items-center gap-6">
            {/* Mobile user icon */}
            <button
              className="text-gray-600 lg:hidden"
              onClick={handleMobileUser}
              id="mobile-user-btn"
            >
              <FaRegUserCircle size={26} />
            </button>

            {/* Desktop user menu */}
            <div className="hidden lg:flex items-center gap-6">
              {user?._id ? (
                <div className="relative">
                  <div
                    onClick={() => setOpenUserMenu((prev) => !prev)}
                    className="flex select-none items-center gap-2 cursor-pointer bg-white/50 border border-gray-100 shadow-sm rounded-xl px-4 py-2 hover:bg-white transition-all hover:shadow-md text-gray-700"
                    id="user-menu-trigger"
                  >
                    <p className="text-sm font-semibold">Account</p>
                    {openUserMenu ? (
                      <GoTriangleUp size={18} />
                    ) : (
                      <GoTriangleDown size={18} />
                    )}
                  </div>
                  {openUserMenu && (
                    <div className="absolute right-0 top-12 animate-fade-in">
                      <div className="bg-white rounded-xl shadow-2xl p-4 min-w-[200px] border border-gray-100">
                        <UserMenu close={() => setOpenUserMenu(false)} />
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={redirectToLoginPage}
                  className="text-sm font-medium px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition-colors shadow-sm"
                  id="login-btn"
                >
                  Login
                </button>
              )}

              {/* Cart button */}
              <button
                onClick={() => setOpenCartSection(true)}
                className="flex items-center gap-2 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-5 py-2.5 rounded-lg transition-all shadow-md hover:shadow-lg"
                id="cart-btn"
              >
                <BsCart4 size={20} />
                <div className="text-sm font-medium">
                  {cartItem.length > 0 ? (
                    <div>
                      <p>{totalQty} items</p>
                      <p className="text-xs">{DisplayPriceInRupees(totalPrice)}</p>
                    </div>
                  ) : (
                    <p>My Cart</p>
                  )}
                </div>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Search Bar */}
      <div className="container mx-auto px-4 lg:hidden">
        <div
          onClick={() => navigate("/search")}
          className="px-4 py-2.5 flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg text-gray-400 text-sm cursor-pointer"
        >
          <FiSearch size={18} />
          <span>Search for products...</span>
        </div>
      </div>

      {/* Cart Drawer */}
      {openCartSection && (
        <DisplayCartItem close={() => setOpenCartSection(false)} />
      )}
    </header>
  );
};

export default Header;
