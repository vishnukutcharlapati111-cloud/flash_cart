import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Axios from "../utils/Axios";
import SummaryApi from "../common/SummaryApi";
import DisplayPriceInRupees from "../utils/DisplayPriceInRupees";
import PriceWithDiscount from "../utils/PriceWithDiscount";
import Divider from "../components/Divider";
import AddToCartButton from "../components/AddToCartButton";
import Loading from "../components/Loading";

const ProductDisplayPage = () => {
  const params = useParams();
  const productId = params?.product?.split("-").slice(-1)[0];
  const [data, setData] = useState({ name: "", image: [], price: 0, discount: 0, unit: "", stock: 0, description: "", more_details: {} });
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState(0);

  const fetchProductDetails = async () => {
    try {
      setLoading(true);
      const response = await Axios({ ...SummaryApi.getProductDetails, data: { productId } });
      const { data: responseData } = response;
      if (responseData.success) setData(responseData.data);
    } catch (error) { console.log(error); } finally { setLoading(false); }
  };

  useEffect(() => { fetchProductDetails(); }, [params]);

  if (loading) return <Loading />;

  return (
    <section className="container mx-auto px-4 py-6">
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Image gallery */}
        <div className="flex flex-col-reverse lg:flex-row gap-3">
          <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-y-auto no-scrollbar">
            {data.image.map((img, index) => {
              const defaultImage = "https://cdn-icons-png.flaticon.com/512/1174/1174305.png";
              return (
                <div key={img + index} onClick={() => setImage(index)}
                  className={`w-16 h-16 min-w-[4rem] rounded-lg border-2 overflow-hidden cursor-pointer transition-all ${index === image ? "border-red-500 shadow-md" : "border-gray-200 hover:border-gray-300"}`}>
                  <img 
                    src={img} 
                    onError={(e) => {
                      console.error(`Broken thumbnail URL: ${img}`);
                      e.target.src = defaultImage;
                      e.target.onerror = null;
                    }}
                    alt={`${data.name}-${index}`} 
                    className="w-full h-full object-cover" 
                    loading="lazy"
                  />
                </div>
              );
            })}
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center justify-center min-h-[300px] lg:min-h-[400px] flex-1 shadow-sm relative">
            {data.image.length === 0 && (
                <div className="w-full h-full flex items-center justify-center text-gray-400">No Image Available</div>
            )}
            {data.image[image] && (
               <img 
                 src={data.image[image]} 
                 onError={(e) => {
                   console.error(`Broken main image URL: ${data.image[image]}`);
                   e.target.src = "https://cdn-icons-png.flaticon.com/512/1174/1174305.png";
                 }}
                 alt={data.name} 
                 className="w-full h-full object-cover max-h-[400px] rounded-xl" 
                 loading="lazy"
               />
            )}
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col gap-4">
          {data.discount > 0 && (
            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold w-fit">{data.discount}% Discount</span>
          )}
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-800">{data.name}</h1>
          <p className="text-sm text-gray-400">{data.unit}</p>
          <Divider />

          <div>
            <p className="text-sm font-medium text-gray-500 mb-1">Price</p>
            <div className="flex items-center gap-3">
              <span className="text-3xl font-bold text-gray-800">
                {DisplayPriceInRupees(PriceWithDiscount(data.price, data.discount))}
              </span>
              {data.discount > 0 && (
                <span className="text-lg text-gray-400 line-through">{DisplayPriceInRupees(data.price)}</span>
              )}
            </div>
          </div>

          {data.stock === 0 ? (
            <p className="text-red-500 font-semibold bg-red-50 p-3 rounded-xl text-sm">Out of Stock</p>
          ) : (
            <div className="my-2">
              <AddToCartButton data={data} />
            </div>
          )}

          <Divider />

          {/* Description */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-2">Description</h3>
            <p className="text-sm text-gray-500 leading-relaxed">{data.description}</p>
          </div>

          {/* More Details */}
          {data?.more_details && Object.keys(data.more_details).length > 0 && (
            <div>
              {Object.keys(data.more_details).map((el) => (
                <div key={el} className="grid grid-cols-2 gap-2 py-1 border-b border-gray-50">
                  <p className="text-sm font-medium text-gray-600">{el}</p>
                  <p className="text-sm text-gray-500">{data.more_details[el]}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProductDisplayPage;
