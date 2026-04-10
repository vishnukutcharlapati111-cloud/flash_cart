import { useEffect, useState } from "react";
import Axios from "../utils/Axios"; import SummaryApi from "../common/SummaryApi";
import toast from "react-hot-toast"; import AxiosToastError from "../utils/AxiosToastError";
import { useDispatch, useSelector } from "react-redux"; import { setAllCategory } from "../store/productSlice";
import UploadImage from "../utils/UploadImage"; import { IoClose } from "react-icons/io5"; import { MdDelete, MdEdit } from "react-icons/md";
import Loading from "../components/Loading"; import NoData from "../components/NoData"; import ConfirmBox from "../components/ConfirmBox";

const CategoryPage = () => {
  const allCategory = useSelector((s) => s.product.allCategory); const dispatch = useDispatch();
  const [openAddCategory, setOpenAddCategory] = useState(false);
  const [categoryData, setCategoryData] = useState({ name: "", image: "" });
  const [uploading, setUploading] = useState(false); const [loading, setLoading] = useState(false);
  const [editCategory, setEditCategory] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(false); const [deleteCategory, setDeleteCategory] = useState(null);

  const fetchCategory = async () => { try { const r = await Axios({ ...SummaryApi.getCategory }); if (r.data.success) dispatch(setAllCategory(r.data.data)); } catch (e) {} };

  const handleUploadImage = async (e) => {
    const file = e.target.files[0]; if (!file) return;
    setUploading(true);
    try { const r = await UploadImage(file); setCategoryData((p) => ({ ...p, image: r.data.data.url })); } catch (e) { AxiosToastError(e); } finally { setUploading(false); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const api = editCategory ? { ...SummaryApi.updateCategory, data: { _id: editCategory._id, ...categoryData } } : { ...SummaryApi.addCategory, data: categoryData };
      const r = await Axios(api);
      if (r.data.success) { toast.success(r.data.message); fetchCategory(); setOpenAddCategory(false); setCategoryData({ name: "", image: "" }); setEditCategory(null); }
    } catch (e) { AxiosToastError(e); } finally { setLoading(false); }
  };

  const handleDelete = async () => {
    try { const r = await Axios({ ...SummaryApi.deleteCategory, data: { _id: deleteCategory._id } }); if (r.data.success) { toast.success(r.data.message); fetchCategory(); } } catch (e) { AxiosToastError(e); }
    setConfirmDelete(false); setDeleteCategory(null);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-800">Categories</h2>
        <button onClick={() => { setCategoryData({ name: "", image: "" }); setEditCategory(null); setOpenAddCategory(true); }} className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl text-sm font-medium">+ Add Category</button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {allCategory.map((cat) => (
          <div key={cat._id} className="bg-gray-50 rounded-xl p-3 border border-gray-100 flex flex-col items-center gap-2 group">
            <div className="w-16 h-16 rounded-lg overflow-hidden bg-white">{cat.image && <img src={cat.image} alt={cat.name} className="w-full h-full object-scale-down" />}</div>
            <p className="text-xs font-medium text-center text-gray-700">{cat.name}</p>
            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button onClick={() => { setEditCategory(cat); setCategoryData({ name: cat.name, image: cat.image }); setOpenAddCategory(true); }} className="text-blue-500 hover:bg-blue-50 p-1 rounded"><MdEdit size={16} /></button>
              <button onClick={() => { setDeleteCategory(cat); setConfirmDelete(true); }} className="text-red-500 hover:bg-red-50 p-1 rounded"><MdDelete size={16} /></button>
            </div>
          </div>
        ))}
      </div>
      {allCategory.length === 0 && <NoData />}

      {/* Add/Edit Modal */}
      {openAddCategory && (
        <section className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md animate-fade-in shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-lg">{editCategory ? "Edit" : "Add"} Category</h3>
              <button onClick={() => setOpenAddCategory(false)} className="hover:bg-gray-100 p-1 rounded-full"><IoClose size={24} /></button>
            </div>
            <form onSubmit={handleSubmit} className="grid gap-4">
              <div className="grid gap-1"><label className="text-sm font-medium text-gray-600">Name</label><input value={categoryData.name} onChange={(e) => setCategoryData((p) => ({ ...p, name: e.target.value }))} className="bg-gray-50 p-3 border border-gray-200 rounded-xl outline-none focus:border-red-400 text-sm" required /></div>
              <div className="grid gap-1">
                <label className="text-sm font-medium text-gray-600">Image</label>
                <div className="h-36 bg-gray-50 border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center overflow-hidden">
                  {categoryData.image ? <img src={categoryData.image} alt="preview" className="w-full h-full object-scale-down" /> : <p className="text-sm text-gray-400">{uploading ? "Uploading..." : "Click to upload"}</p>}
                  <input type="file" accept="image/*" onChange={handleUploadImage} className="w-full h-full absolute opacity-0 cursor-pointer" style={{ position: "relative" }} />
                </div>
              </div>
              <button disabled={loading} className="bg-gradient-to-r from-red-500 to-red-600 text-white py-3 rounded-xl font-semibold disabled:opacity-50">{editCategory ? "Update" : "Add"} Category</button>
            </form>
          </div>
        </section>
      )}

      {confirmDelete && <ConfirmBox cancel={() => setConfirmDelete(false)} confirm={handleDelete} close={() => setConfirmDelete(false)} />}
    </div>
  );
};

export default CategoryPage;
