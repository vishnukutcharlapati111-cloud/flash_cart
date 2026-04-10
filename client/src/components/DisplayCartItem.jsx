import { IoClose } from "react-icons/io5";
import { useGlobalContext } from "../provider/GlobalProvider";
import { useSelector } from "react-redux";
import DisplayPriceInRupees from "../utils/DisplayPriceInRupees";
import PriceWithDiscount from "../utils/PriceWithDiscount";
import { FaMinus, FaPlus } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import { FiShoppingBag } from "react-icons/fi";

const DisplayCartItem = ({ close }) => {
  const { updateCartItem, deleteCartItem, totalPrice, totalQty, notDiscountTotalPrice } = useGlobalContext();
  const cartItem = useSelector((state) => state.cartItem.cart);
  const navigate = useNavigate();

  const handleProceedCheckout = () => {
    close();
    navigate("/checkout");
  };

  return (
    <section className="fixed inset-0 bg-black/50 z-50">
      <div className="bg-white w-full max-w-sm min-h-screen max-h-screen ml-auto animate-slide-in-right flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b shadow-sm bg-gradient-to-r from-red-500 to-red-600 text-white">
          <h2 className="font-semibold text-lg flex items-center gap-2">
            <FiShoppingBag size={20}/>
            Cart
          </h2>
          <button onClick={close} className="hover:bg-white/20 p-1 rounded-full transition-colors">
            <IoClose size={24} />
          </button>
        </div>

        {/* Cart items */}
        <div className="flex-1 overflow-y-auto bg-gray-50 py-2">
          {cartItem.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-400">
              <FiShoppingBag size={60} className="mb-4 text-gray-300" />
              <p className="text-lg font-medium">Your cart is empty</p>
              <p className="text-sm">Add items to get started</p>
            </div>
          ) : (
            cartItem.map((item) => {
              const discountedPrice = PriceWithDiscount(item?.productId?.price, item?.productId?.discount);
              return (
                <div key={item._id + "cartItem"} className="mx-3 my-2 bg-white rounded-xl p-3 shadow-sm flex gap-3 items-center">
                  <div className="w-16 h-16 min-w-16 rounded-lg overflow-hidden bg-gray-50 border">
                    <img
                      src={item?.productId?.image?.[0]}
                      alt={item?.productId?.name}
                      className="w-full h-full object-scale-down"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800 line-clamp-1">{item?.productId?.name}</p>
                    <p className="text-xs text-gray-400">{item?.productId?.unit}</p>
                    <p className="text-sm font-semibold text-red-500">{DisplayPriceInRupees(discountedPrice)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        if (item.quantity === 1) {
                          deleteCartItem(item._id);
                        } else {
                          updateCartItem(item._id, item.quantity - 1);
                        }
                      }}
                      className="w-7 h-7 flex items-center justify-center bg-red-50 hover:bg-red-100 text-red-500 rounded-full transition-colors"
                    >
                      <FaMinus size={10} />
                    </button>
                    <span className="text-sm font-semibold w-5 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateCartItem(item._id, item.quantity + 1)}
                      className="w-7 h-7 flex items-center justify-center bg-red-500 hover:bg-red-600 text-white rounded-full transition-colors"
                    >
                      <FaPlus size={10} />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer with totals */}
        {cartItem.length > 0 && (
          <div className="border-t bg-white p-4 space-y-3">
            <div className="space-y-1 text-sm">
              <div className="flex justify-between text-gray-500">
                <span>Items total</span>
                <span className="line-through">{DisplayPriceInRupees(notDiscountTotalPrice)}</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>Discount</span>
                <span className="text-green-600">-{DisplayPriceInRupees(notDiscountTotalPrice - totalPrice)}</span>
              </div>
              <div className="flex justify-between font-semibold text-gray-800 text-base pt-2 border-t">
                <span>Grand total</span>
                <span>{DisplayPriceInRupees(totalPrice)}</span>
              </div>
            </div>
            <button
              onClick={handleProceedCheckout}
              className="w-full bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white py-3 rounded-xl font-semibold shadow-lg transition-all"
              id="proceed-checkout-btn"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default DisplayCartItem;
