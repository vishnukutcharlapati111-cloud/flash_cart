import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { FaMinus, FaPlus } from "react-icons/fa6";
import addToCartProduct from "../utils/addToCartProduct";
import { useGlobalContext } from "../provider/GlobalProvider";

const AddToCartButton = ({ data }) => {
  const { fetchCartItem, updateCartItem, deleteCartItem } = useGlobalContext();
  const cartItem = useSelector((state) => state.cartItem.cart);
  const [isAvailableCart, setIsAvailableCart] = useState(false);
  const [qty, setQty] = useState(0);
  const [cartItemDetails, setCartItemDetails] = useState();

  useEffect(() => {
    const checkingItem = cartItem.some(
      (item) => item.productId?._id === data?._id
    );
    setIsAvailableCart(checkingItem);

    const product = cartItem.find(
      (item) => item.productId?._id === data?._id
    );
    setQty(product?.quantity);
    setCartItemDetails(product);
  }, [data, cartItem]);

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    const response = await addToCartProduct(e, data?._id);
    if (response?.success) {
      fetchCartItem();
    }
  };

  const increaseQty = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    const response = await updateCartItem(cartItemDetails?._id, qty + 1);
  };

  const decreaseQty = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (qty === 1) {
      deleteCartItem(cartItemDetails?._id);
    } else {
      const response = await updateCartItem(cartItemDetails?._id, qty - 1);
    }
  };

  return (
    <div>
      {isAvailableCart ? (
        <div className="flex items-center gap-2" onClick={(e) => e.preventDefault()}>
          <button
            onClick={decreaseQty}
            className="w-7 h-7 flex items-center justify-center bg-red-50 hover:bg-red-100 text-red-500 rounded-full transition-colors"
          >
            <FaMinus size={10} />
          </button>
          <span className="text-sm font-bold w-5 text-center">{qty}</span>
          <button
            onClick={increaseQty}
            className="w-7 h-7 flex items-center justify-center bg-red-500 hover:bg-red-600 text-white rounded-full transition-colors"
          >
            <FaPlus size={10} />
          </button>
        </div>
      ) : (
        <button
          onClick={handleAddToCart}
          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors shadow-sm"
        >
          Add
        </button>
      )}
    </div>
  );
};

export default AddToCartButton;
