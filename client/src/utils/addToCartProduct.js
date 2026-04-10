import SummaryApi from "../common/SummaryApi";
import Axios from "./Axios";
import toast from "react-hot-toast";
import AxiosToastError from "./AxiosToastError";

const addToCartProduct = async (e, productId) => {
  try {
    e?.preventDefault();
    e?.stopPropagation();

    const response = await Axios({
      ...SummaryApi.addTocart,
      data: { productId: productId },
    });

    const { data: responseData } = response;

    if (responseData.success) {
      toast.success(responseData.message);
      return responseData;
    }
  } catch (error) {
    AxiosToastError(error);
    return error;
  }
};

export default addToCartProduct;
