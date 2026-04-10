import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Axios from "../utils/Axios";
import SummaryApi from "../common/SummaryApi";
import CardProduct from "../components/CardProduct";
import Loading from "../components/Loading";
import { useSelector } from "react-redux";

const ProductListPage = () => {
  const params = useParams();
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [totalPage, setTotalPage] = useState(1);
  const allSubCategory = useSelector((state) => state.product.allSubCategory);
  const [displaySubCat, setDisplaySubCat] = useState([]);

  const subCategory = params?.subCategory?.split("-");
  const subCategoryName = subCategory?.slice(0, subCategory.length - 1)?.join(" ");

  const categoryId = params.category?.split("-").slice(-1)[0];
  const subCategoryId = params.subCategory?.split("-").slice(-1)[0];

  const fetchProductData = async () => {
    try {
      setLoading(true);
      const response = await Axios({
        ...SummaryApi.getProductByCategoryAndSubCategory,
        data: { categoryId, subCategoryId, page, limit: 10 },
      });
      const { data: responseData } = response;
      if (responseData.success) {
        if (page === 1) setData(responseData.data);
        else setData((prev) => [...prev, ...responseData.data]);
        setTotalPage(Math.ceil(responseData.totalCount / 10));
      }
    } catch (error) { console.log(error); } finally { setLoading(false); }
  };

  useEffect(() => { fetchProductData(); }, [params]);

  useEffect(() => {
    const sub = allSubCategory.filter((s) => s.category.some((el) => el?._id === categoryId || el === categoryId));
    setDisplaySubCat(sub);
  }, [params, allSubCategory]);

  return (
    <section className="bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 grid grid-cols-[90px_1fr] md:grid-cols-[200px_1fr] lg:grid-cols-[280px_1fr] gap-4 py-4">
        {/* Sidebar */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-3 overflow-y-auto max-h-[calc(100vh-120px)] sticky top-24 no-scrollbar">
          <h3 className="font-bold text-sm text-gray-800 mb-3 hidden md:block">Subcategories</h3>
          {displaySubCat.map((s) => {
            const link = `/${params.category}/${s.name.replaceAll(" ", "-")}-${s._id}`;
            const isActive = subCategoryId === s._id;
            return (
              <a key={s._id} href={link}
                className={`flex flex-col md:flex-row items-center gap-2 p-2 rounded-xl mb-1 transition-all text-xs ${isActive ? "bg-red-50 text-red-600 font-semibold border border-red-200" : "hover:bg-gray-50"}`}>
                <div className="w-10 h-10 md:w-8 md:h-8 rounded-lg overflow-hidden bg-gray-50 flex-shrink-0">
                  {s.image && <img src={s.image} alt={s.name} className="w-full h-full object-scale-down" />}
                </div>
                <span className="text-center md:text-left line-clamp-2">{s.name}</span>
              </a>
            );
          })}
        </div>

        {/* Products */}
        <div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-3">
            <h2 className="font-bold text-lg text-gray-800">{subCategoryName}</h2>
            <p className="text-xs text-gray-400">{data.length} products</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {data.map((p, index) => <CardProduct data={p} key={p._id + "productList" + index} />)}
          </div>
          {loading && <Loading />}
          {!loading && data.length === 0 && (
            <div className="text-center py-10 text-gray-400">
              <p className="text-lg font-medium">No products found</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProductListPage;
