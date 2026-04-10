import DisplayPriceInRupees from "../utils/DisplayPriceInRupees";
import PriceWithDiscount from "../utils/PriceWithDiscount";
import { Link } from "react-router-dom";
import { useState } from "react";
import valideURLConvert from "../utils/valideURLConvert";
import AddToCartButton from "./AddToCartButton";

const CardProduct = ({ data }) => {
  const [imgError, setImgError] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  const defaultImage = "https://cdn-icons-png.flaticon.com/512/1174/1174305.png";
  const imageSrc = !imgError && data?.image?.[0] ? data?.image?.[0] : defaultImage;

  const url = `/product/${valideURLConvert(data?.name)}-${data?._id}`;
  
  const handleImgError = () => {
    console.error(`Broken Image URL for product "${data?.name}": ${data?.image?.[0]}`);
    setImgError(true);
    setImgLoaded(true); // Treat as loaded so skeleton hides
  };

  return (
    <Link
      to={url}
      className="border border-gray-100 rounded-xl bg-white p-3 grid gap-2 min-w-36 lg:min-w-52 hover:shadow-lg transition-all duration-300 group cursor-pointer h-full"
      id={`product-card-${data?._id}`}
    >
      <div className="h-24 lg:h-32 min-h-24 rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center relative">
        {!imgLoaded && (
            <div className="absolute inset-0 bg-gray-200 animate-pulse rounded-lg"></div>
        )}
        <img
          src={imageSrc}
          alt={data?.name}
          loading="lazy"
          onLoad={() => setImgLoaded(true)}
          onError={handleImgError}
          className={`w-full h-full object-cover group-hover:scale-105 transition-all duration-300 ${!imgLoaded ? 'opacity-0' : 'opacity-100'}`}
        />
      </div>
      <div className="flex items-center gap-1">
        {data?.discount > 0 && (
          <div className="bg-green-100 text-green-700 px-2 py-0.5 rounded-full text-[10px] font-semibold w-fit">
            {data?.discount}% OFF
          </div>
        )}
      </div>
      <div className="text-xs lg:text-sm font-medium text-gray-700 line-clamp-2 min-h-[2.5rem]">
        {data?.name}
      </div>
      <div className="text-xs text-gray-400">{data?.unit}</div>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1">
          <div className="font-bold text-sm lg:text-base text-gray-800">
            {DisplayPriceInRupees(PriceWithDiscount(data?.price, data?.discount))}
          </div>
          {data?.discount > 0 && (
            <p className="line-through text-xs text-gray-400">
              {DisplayPriceInRupees(data?.price)}
            </p>
          )}
        </div>
        <div>
          {data?.stock > 0 ? (
            <AddToCartButton data={data} />
          ) : (
            <p className="text-red-400 text-xs font-medium bg-red-50 px-2 py-1 rounded-lg">Out of stock</p>
          )}
        </div>
      </div>
    </Link>
  );
};

export default CardProduct;
