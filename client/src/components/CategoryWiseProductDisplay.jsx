import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import Axios from "../utils/Axios";
import SummaryApi from "../common/SummaryApi";
import CardProduct from "./CardProduct";
import CardLoading from "./CardLoading";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa6";
import { Link } from "react-router-dom";
import valideURLConvert from "../utils/valideURLConvert";

const CategoryWiseProductDisplay = ({ id, name }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const containerRef = useRef();
  const subCategoryData = useSelector((state) => state.product.allSubCategory);
  const loadingCardNumber = new Array(6).fill(null);

  const fetchCategoryWiseProduct = async () => {
    try {
      setLoading(true);
      const response = await Axios({
        ...SummaryApi.getProductByCategory,
        data: { id: id },
      });
      const { data: responseData } = response;
      if (responseData.success) {
        setData(responseData.data);
      }
    } catch (error) {
      // Silently fail for optional category display
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategoryWiseProduct();
  }, []);

  const handleScrollRight = () => {
    containerRef.current.scrollLeft += 200;
  };

  const handleScrollLeft = () => {
    containerRef.current.scrollLeft -= 200;
  };

  const handleRedirectProductListPage = () => {
    const subcategory = subCategoryData.find((sub) => {
      const filterData = sub.category.some((c) => c?._id === id);
      return filterData;
    });
    const url = `/${valideURLConvert(name)}-${id}/${valideURLConvert(subcategory?.name)}-${subcategory?._id}`;
    return url;
  };

  if (data.length === 0 && !loading) return null;

  return (
    <div className="mb-6">
      <div className="container mx-auto px-4 flex items-center justify-between mb-3">
        <h3 className="font-bold text-lg text-gray-800">{name}</h3>
        <Link to={handleRedirectProductListPage()} className="text-red-500 hover:text-red-600 text-sm font-medium">
          See All →
        </Link>
      </div>
      <div className="relative container mx-auto px-4">
        <div
          className="flex gap-3 overflow-x-auto no-scrollbar scroll-smooth"
          ref={containerRef}
        >
          {loading &&
            loadingCardNumber.map((_, index) => <CardLoading key={"loading" + index} />)}
          {data.map((p, index) => (
            <CardProduct data={p} key={p._id + "categoryProduct" + index} />
          ))}
        </div>

        {/* Scroll buttons */}
        <div className="hidden lg:flex absolute top-1/2 -translate-y-1/2 left-0 right-0 justify-between pointer-events-none px-1">
          <button
            onClick={handleScrollLeft}
            className="pointer-events-auto z-10 w-9 h-9 flex items-center justify-center bg-white shadow-lg rounded-full text-gray-600 hover:text-red-500 hover:shadow-xl transition-all"
          >
            <FaAngleLeft />
          </button>
          <button
            onClick={handleScrollRight}
            className="pointer-events-auto z-10 w-9 h-9 flex items-center justify-center bg-white shadow-lg rounded-full text-gray-600 hover:text-red-500 hover:shadow-xl transition-all"
          >
            <FaAngleRight />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CategoryWiseProductDisplay;
