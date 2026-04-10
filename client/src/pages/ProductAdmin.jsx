import { useEffect, useState } from "react";
import Axios from "../utils/Axios"; import SummaryApi from "../common/SummaryApi";
import toast from "react-hot-toast"; import AxiosToastError from "../utils/AxiosToastError";
import { MdDelete, MdEdit } from "react-icons/md"; import ConfirmBox from "../components/ConfirmBox";
import Loading from "../components/Loading"; import NoData from "../components/NoData";
import DisplayPriceInRupees from "../utils/DisplayPriceInRupees";

const ProductAdmin = () => {
  const [products, setProducts] = useState([]); const [page, setPage] = useState(1); const [totalPage, setTotalPage] = useState(1);
  const [loading, setLoading] = useState(false); const [search, setSearch] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false); const [delProduct, setDelProduct] = useState(null);

  const fetchProducts = async () => {
    setLoading(true);
    try { const r = await Axios({ ...SummaryApi.getProduct, data: { page, limit: 12, search } }); if (r.data.success) { setProducts(r.data.data); setTotalPage(r.data.totalPage); } } catch (e) { AxiosToastError(e); } finally { setLoading(false); }
  };

  useEffect(() => { fetchProducts(); }, [page]);
  useEffect(() => { const d = setTimeout(fetchProducts, 300); return () => clearTimeout(d); }, [search]);

  const handleDelete = async () => {
    try { const r = await Axios({ ...SummaryApi.deleteProduct, data: { _id: delProduct._id } }); if (r.data.success) { toast.success(r.data.message); fetchProducts(); } } catch (e) { AxiosToastError(e); }
    setConfirmDelete(false); setDelProduct(null);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-800">Products</h2>
        <input type="text" placeholder="Search products..." value={search} onChange={(e) => setSearch(e.target.value)} className="bg-gray-50 px-4 py-2 border border-gray-200 rounded-xl outline-none focus:border-red-400 text-sm w-64" id="admin-product-search" />
      </div>
      {loading && <Loading />}
      {!loading && products.length === 0 && <NoData />}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {products.map((p) => (
          <div key={p._id} className="bg-gray-50 rounded-xl p-3 border border-gray-100 group">
            <div className="w-full h-28 rounded-lg overflow-hidden bg-white mb-2">{p.image?.[0] && <img src={p.image[0]} alt={p.name} className="w-full h-full object-scale-down" />}</div>
            <p className="text-xs font-medium text-gray-800 line-clamp-2 mb-1">{p.name}</p>
            <p className="text-sm font-bold text-red-500">{DisplayPriceInRupees(p.price)}</p>
            <div className="flex gap-2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button onClick={() => toast("Edit feature - use Upload Product page")} className="flex-1 text-xs bg-blue-50 text-blue-600 py-1.5 rounded-lg font-medium hover:bg-blue-100">Edit</button>
              <button onClick={() => { setDelProduct(p); setConfirmDelete(true); }} className="flex-1 text-xs bg-red-50 text-red-600 py-1.5 rounded-lg font-medium hover:bg-red-100">Delete</button>
            </div>
          </div>
        ))}
      </div>
      {/* Pagination */}
      {totalPage > 1 && (
        <div className="flex items-center justify-center gap-2 mt-6">
          {Array.from({ length: totalPage }, (_, i) => (
            <button key={i} onClick={() => setPage(i + 1)} className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors ${page === i + 1 ? "bg-red-500 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>{i + 1}</button>
          ))}
        </div>
      )}
      {confirmDelete && <ConfirmBox cancel={() => setConfirmDelete(false)} confirm={handleDelete} />}
    </div>
  );
};

export default ProductAdmin;
