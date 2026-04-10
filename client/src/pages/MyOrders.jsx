import { useEffect, useState } from "react";
import Axios from "../utils/Axios";
import SummaryApi from "../common/SummaryApi";
import NoData from "../components/NoData";
import DisplayPriceInRupees from "../utils/DisplayPriceInRupees";

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchOrders = async () => {
    try { setLoading(true); const response = await Axios({ ...SummaryApi.getOrderItems }); if (response.data.success) setOrders(response.data.data); } catch (err) { console.log(err); } finally { setLoading(false); }
  };

  useEffect(() => { fetchOrders(); }, []);

  return (
    <div>
      <h2 className="text-xl font-bold text-gray-800 mb-6">My Orders</h2>
      {!orders.length && !loading && <NoData />}
      <div className="grid gap-4">
        {orders.map((order) => (
          <div key={order._id + "order"} className="bg-gray-50 rounded-xl p-4 border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <div className="flex flex-col">
                <p className="text-xs text-gray-400 font-mono">{order.orderId}</p>
                {order.payment_method && <p className="text-[10px] items-center flex gap-1 font-semibold text-gray-500 uppercase mt-0.5"><span className="opacity-50">Method:</span> {order.payment_method}</p>}
              </div>
              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                order.order_status === "Delivered" 
                  ? "bg-green-100 text-green-600" 
                  : order.order_status === "Out for Delivery"
                  ? "bg-blue-100 text-blue-600"
                  : "bg-yellow-100 text-yellow-600"
              }`}>{order.order_status}</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-lg overflow-hidden bg-white border flex-shrink-0">
                <img src={order?.product_details?.image?.[0]} alt={order?.product_details?.name} className="w-full h-full object-scale-down" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-800">{order?.product_details?.name}</p>
                <p className="text-sm font-bold text-red-500">{DisplayPriceInRupees(order.totalAmt)}</p>
                {order.order_status !== "Delivered" && order.estimated_delivery && (
                  <p className="text-[10px] text-green-600 font-bold mt-1 flex items-center gap-1">
                    <span>⚡</span> Arriving by {order.estimated_delivery}
                  </p>
                )}
                {order.order_status === "Delivered" && (
                  <p className="text-[10px] text-gray-400 font-medium mt-1">
                    Delivered on {new Date(order.updatedAt).toLocaleDateString()}
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyOrders;
