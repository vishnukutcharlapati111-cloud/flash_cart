import { useEffect, useState } from "react";
import Axios from "../utils/Axios"; import SummaryApi from "../common/SummaryApi";
import toast from "react-hot-toast"; import AxiosToastError from "../utils/AxiosToastError";
import { useDispatch, useSelector } from "react-redux"; import { setAllSubCategory } from "../store/productSlice";
import UploadImage from "../utils/UploadImage"; import { IoClose } from "react-icons/io5";
import { MdDelete, MdEdit } from "react-icons/md"; import NoData from "../components/NoData"; import ConfirmBox from "../components/ConfirmBox";

const SubCategoryPage = () => {
  const allCategory = useSelector((s) => s.product.allCategory);
  const allSubCategory = useSelector((s) => s.product.allSubCategory);
  const dispatch = useDispatch();
  const [openAdd, setOpenAdd] = useState(false); const [data, setData] = useState({ name: "", image: "", category: [] });
  const [uploading, setUploading] = useState(false); const [loading, setLoading] = useState(false);
  const [editData, setEditData] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(false); const [delData, setDelData] = useState(null);

  const fetchSubCategory = async () => { try { const r = await Axios({ ...SummaryApi.getSubCategory }); if (r.data.success) dispatch(setAllSubCategory(r.data.data)); } catch (e) {} };

  const handleUploadImage = async (e) => {
    const file = e.target.files[0]; if (!file) return; setUploading(true);
    try { const r = await UploadImage(file); setData((p) => ({ ...p, image: r.data.data.url })); } catch (e) { AxiosToastError(e); } finally { setUploading(false); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); setLoading(true);
    try {
      const api = editData ? { ...SummaryApi.updateSubCategory, data: { _id: editData._id, ...data } } : { ...SummaryApi.createSubCategory, data };
      const r = await Axios(api);
      if (r.data.success) { toast.success(r.data.message); fetchSubCategory(); setOpenAdd(false); setData({ name: "", image: "", category: [] }); setEditData(null); }
    } catch (e) { AxiosToastError(e); } finally { setLoading(false); }
  };

  const handleDelete = async () => {
    try { const r = await Axios({ ...SummaryApi.deleteSubCategory, data: { _id: delData._id } }); if (r.data.success) { toast.success(r.data.message); fetchSubCategory(); } } catch (e) { AxiosToastError(e); }
    setConfirmDelete(false); setDelData(null);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-800">Sub Categories</h2>
        <button onClick={() => { setData({ name: "", image: "", category: [] }); setEditData(null); setOpenAdd(true); }} className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl text-sm font-medium">+ Add Sub Category</button>
      </div>
      <div className="grid gap-3">
        {allSubCategory.map((sub) => (
          <div key={sub._id} className="bg-gray-50 rounded-xl p-3 border border-gray-100 flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-lg overflow-hidden bg-white flex-shrink-0">{sub.image && <img src={sub.image} alt={sub.name} className="w-full h-full object-scale-down" />}</div>
            <div className="flex-1"><p className="text-sm font-medium text-gray-800">{sub.name}</p><p className="text-xs text-gray-400">{sub.category?.map((c) => c?.name).join(", ")}</p></div>
            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <button onClick={() => { setEditData(sub); setData({ name: sub.name, image: sub.image, category: sub.category.map((c) => c._id) }); setOpenAdd(true); }} className="text-blue-500 hover:bg-blue-50 p-1.5 rounded"><MdEdit size={16} /></button>
              <button onClick={() => { setDelData(sub); setConfirmDelete(true); }} className="text-red-500 hover:bg-red-50 p-1.5 rounded"><MdDelete size={16} /></button>
            </div>
          </div>
        ))}
      </div>
      {allSubCategory.length === 0 && <NoData />}

      {openAdd && (
        <section className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md animate-fade-in shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4"><h3 className="font-bold text-lg">{editData ? "Edit" : "Add"} Sub Category</h3><button onClick={() => setOpenAdd(false)}><IoClose size={24} /></button></div>
            <form onSubmit={handleSubmit} className="grid gap-4">
              <div className="grid gap-1"><label className="text-sm font-medium text-gray-600">Name</label><input value={data.name} onChange={(e) => setData((p) => ({ ...p, name: e.target.value }))} className="bg-gray-50 p-3 border border-gray-200 rounded-xl outline-none focus:border-red-400 text-sm" required /></div>
              <div className="grid gap-1">
                <label className="text-sm font-medium text-gray-600">Image</label>
                <div className="h-36 bg-gray-50 border-2 border-dashed border-gray-200 rounded-xl flex items-center justify-center overflow-hidden relative">
                  {data.image ? <img src={data.image} alt="preview" className="w-full h-full object-scale-down" /> : <p className="text-sm text-gray-400">{uploading ? "Uploading..." : "Click to upload"}</p>}
                  <input type="file" accept="image/*" onChange={handleUploadImage} className="absolute inset-0 opacity-0 cursor-pointer" />
                </div>
              </div>
              <div className="grid gap-1">
                <label className="text-sm font-medium text-gray-600">Category</label>
                <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto border border-gray-200 rounded-xl p-3">
                  {allCategory.map((c) => (
                    <label key={c._id} className="flex items-center gap-2 text-sm cursor-pointer">
                      <input type="checkbox" checked={data.category.includes(c._id)} onChange={(e) => { if (e.target.checked) setData((p) => ({ ...p, category: [...p.category, c._id] })); else setData((p) => ({ ...p, category: p.category.filter((id) => id !== c._id) })); }} className="accent-red-500" />
                      {c.name}
                    </label>
                  ))}
                </div>
              </div>
              <button disabled={loading} className="bg-gradient-to-r from-red-500 to-red-600 text-white py-3 rounded-xl font-semibold disabled:opacity-50">{editData ? "Update" : "Add"}</button>
            </form>
          </div>
        </section>
      )}
      {confirmDelete && <ConfirmBox cancel={() => setConfirmDelete(false)} confirm={handleDelete} />}
    </div>
  );
};

export default SubCategoryPage;
