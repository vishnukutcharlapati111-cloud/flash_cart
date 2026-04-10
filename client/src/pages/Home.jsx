import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import CategoryWiseProductDisplay from "../components/CategoryWiseProductDisplay";
import valideURLConvert from "../utils/valideURLConvert";

const Home = () => {
  const categoryData = useSelector((state) => state.product.allCategory);
  const subCategoryData = useSelector((state) => state.product.allSubCategory);

  const handleRedirectProductListPage = (id, name) => {
    const subcategory = subCategoryData.find((sub) => {
      return sub.category.some((c) => c?._id === id || c === id);
    });
    const url = `/${valideURLConvert(name)}-${id}/${valideURLConvert(subcategory?.name || "all")}-${subcategory?._id || "all"}`;
    return url;
  };

  return (
    <section className="bg-gray-50">
      {/* Hero Banner */}
      <div className="container mx-auto px-4">
        <div className="w-full rounded-2xl overflow-hidden my-4 bg-gradient-to-r from-red-500 via-red-600 to-orange-500 relative">
          <div className="flex flex-col lg:flex-row items-center justify-between p-8 lg:p-12">
            <div className="text-white max-w-lg text-center lg:text-left mb-6 lg:mb-0">
              <div className="inline-block bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium mb-4">⚡ Delivery in minutes</div>
              <h1 className="text-3xl lg:text-5xl font-extrabold mb-3 leading-tight">Groceries & Essentials<br/>Delivered Fast</h1>
              <p className="text-white/80 text-sm lg:text-base mb-6">Get everything you need delivered to your doorstep in minutes. Fresh produce, daily essentials, and more!</p>
              <Link to="/search" className="inline-block bg-white text-red-600 font-bold px-8 py-3 rounded-xl hover:bg-gray-100 transition-colors shadow-lg">
                Start Shopping →
              </Link>
            </div>
            <div className="text-8xl lg:text-[120px] animate-bounce">🛒</div>
          </div>
        </div>
      </div>

      {/* Category Grid */}
      <div className="container mx-auto px-4 my-6">
        <h2 className="font-bold text-xl text-gray-800 mb-4">Shop by Category</h2>
        <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10 gap-3">
          {categoryData.map((cat) => (
            <Link
              key={cat._id + "homeCategory"}
              to={handleRedirectProductListPage(cat._id, cat.name)}
              className="bg-white rounded-xl p-3 flex flex-col items-center gap-2 hover:shadow-lg transition-all duration-300 border border-gray-100 group cursor-pointer"
            >
              <div className="w-14 h-14 lg:w-20 lg:h-20 rounded-lg overflow-hidden bg-gray-50 group-hover:scale-105 transition-transform">
                {cat.image ? (
                  <img src={cat.image} alt={cat.name} className="w-full h-full object-scale-down" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-3xl">📦</div>
                )}
              </div>
              <p className="text-xs text-center text-gray-600 font-medium line-clamp-1">{cat.name}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* Category-wise Products */}
      <div className="py-4">
        {categoryData.map((c) => (
          <CategoryWiseProductDisplay key={c?._id + "cDisplay"} id={c?._id} name={c?.name} />
        ))}
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link to="/search?q=Fresh" className="bg-white rounded-2xl p-6 text-center border border-gray-100 hover:shadow-xl hover:border-red-200 hover:-translate-y-1 active:scale-95 transition-all cursor-pointer block">
            <div className="text-4xl mb-3">⚡</div>
            <h3 className="font-bold text-gray-800 mb-1">Super Fast Delivery</h3>
            <p className="text-sm text-gray-400">Get your order delivered in minutes</p>
          </Link>
          <Link to="/search?q=Value" className="bg-white rounded-2xl p-6 text-center border border-gray-100 hover:shadow-xl hover:border-red-200 hover:-translate-y-1 active:scale-95 transition-all cursor-pointer block">
            <div className="text-4xl mb-3">🏷️</div>
            <h3 className="font-bold text-gray-800 mb-1">Best Prices & Offers</h3>
            <p className="text-sm text-gray-400">Cheapest prices with amazing discounts</p>
          </Link>
          <Link to="/search" className="bg-white rounded-2xl p-6 text-center border border-gray-100 hover:shadow-xl hover:border-red-200 hover:-translate-y-1 active:scale-95 transition-all cursor-pointer block">
            <div className="text-4xl mb-3">📦</div>
            <h3 className="font-bold text-gray-800 mb-1">Wide Assortment</h3>
            <p className="text-sm text-gray-400">Choose from 5000+ products</p>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Home;
