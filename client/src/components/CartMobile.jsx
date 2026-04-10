import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { BsCart4 } from "react-icons/bs";
import { useGlobalContext } from "../provider/GlobalProvider";
import DisplayPriceInRupees from "../utils/DisplayPriceInRupees";
import useMobile from "../hooks/useMobile";

const CartMobileBtn = () => {
  const [isMobile] = useMobile();
  const cartItem = useSelector((state) => state.cartItem.cart);
  const navigate = useNavigate();
  const { totalPrice, totalQty } = useGlobalContext();

  if (!isMobile || cartItem.length === 0) return null;

  return (
    <div className="sticky bottom-4 px-4 z-30 lg:hidden animate-slide-up">
      <div
        onClick={() => navigate("/cart")}
        className="bg-gradient-to-r from-red-500 to-red-600 text-white flex items-center justify-between px-5 py-3.5 rounded-xl shadow-xl cursor-pointer"
      >
        <div className="flex items-center gap-2">
          <BsCart4 size={22} />
          <span className="text-sm font-medium">{totalQty} items</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-semibold">{DisplayPriceInRupees(totalPrice)}</span>
          <span className="text-xs bg-white/20 px-2 py-0.5 rounded">View Cart →</span>
        </div>
      </div>
    </div>
  );
};

export default CartMobileBtn;
