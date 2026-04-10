import { useState } from "react";
import { useSelector } from "react-redux";
import Axios from "../utils/Axios";
import SummaryApi from "../common/SummaryApi";
import toast from "react-hot-toast";
import AxiosToastError from "../utils/AxiosToastError";
import UploadImage from "../utils/UploadImage";
import { IoClose } from "react-icons/io5";
import ViewImage from "../components/ViewImage";
import { useNavigate } from "react-router-dom";
import { FaCloudUploadAlt } from "react-icons/fa";

const UploadProduct = () => {
  const allCategory = useSelector((s) => s.product.allCategory);
  const allSubCategory = useSelector((s) => s.product.allSubCategory);
  const navigate = useNavigate();
  const [data, setData] = useState({ name: "", image: [], category: [], subCategory: [], unit: "", stock: "", price: "", discount: "", description: "", more_details: {} });
  const [imageLoading, setImageLoading] = useState(false);
  const [viewImageURL, setViewImageURL] = useState("");
  const [fieldName, setFieldName] = useState("");
  const [fieldValue, setFieldValue] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setData((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleUploadImage = async (e) => {
    const file = e.target.files[0]; if (!file) return; setImageLoading(true);
    try { const r = await UploadImage(file); setData((p) => ({ ...p, image: [...p.image, r.data.data.url] })); } catch (e) { AxiosToastError(e); } finally { setImageLoading(false); }
  };

  const handleDeleteImage = (index) => setData((p) => { const newImages = [...p.image]; newImages.splice(index, 1); return { ...p, image: newImages }; });

  const handleAddField = () => { setData((p) => ({ ...p, more_details: { ...p.more_details, [fieldName]: fieldValue } })); setFieldName(""); setFieldValue(""); };

  const handleSubmit = async (e) => {
    e.preventDefault(); setLoading(true);
    try {
      const r = await Axios({ ...SummaryApi.createProduct, data });
      if (r.data.success) { toast.success(r.data.message); setData({ name: "", image: [], category: [], subCategory: [], unit: "", stock: "", price: "", discount: "", description: "", more_details: {} }); }
    } catch (e) { AxiosToastError(e); } finally { setLoading(false); }
  };

  return (
    <div>
      <h2 className="text-xl font-bold text-gray-800 mb-6">Upload Product</h2>
      <form onSubmit={handleSubmit} className="grid gap-4 max-w-2xl" id="upload-product-form">
        <div className="grid gap-1"><label className="text-sm font-medium text-gray-600">Product Name</label><input name="name" value={data.name} onChange={handleChange} className="bg-gray-50 p-3 border border-gray-200 rounded-xl outline-none focus:border-red-400 text-sm" required /></div>
        <div className="grid gap-1"><label className="text-sm font-medium text-gray-600">Description</label><textarea name="description" value={data.description} onChange={handleChange} rows={3} className="bg-gray-50 p-3 border border-gray-200 rounded-xl outline-none focus:border-red-400 text-sm resize-none" required /></div>

        {/* Images */}
        <div className="grid gap-1">
          <label className="text-sm font-medium text-gray-600">Product Images</label>
          <div className="flex flex-wrap gap-2">
            {data.image.map((img, i) => (
              <div key={img + i} className="w-20 h-20 rounded-lg overflow-hidden bg-gray-50 border relative group cursor-pointer" onClick={() => setViewImageURL(img)}>
                <img src={img} alt="product" className="w-full h-full object-scale-down" />
                <button type="button" onClick={(e) => { e.stopPropagation(); handleDeleteImage(i); }} className="absolute top-0 right-0 bg-red-500 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100"><IoClose size={14} /></button>
              </div>
            ))}
            <label className="w-20 h-20 rounded-lg border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-400 hover:border-red-300 cursor-pointer">
              <FaCloudUploadAlt size={20} /><span className="text-[10px]">{imageLoading ? "..." : "Upload"}</span>
              <input type="file" accept="image/*" onChange={handleUploadImage} className="hidden" />
            </label>
          </div>
        </div>

        {/* Category & SubCategory */}
        <div className="grid grid-cols-2 gap-3">
          <div className="grid gap-1">
            <label className="text-sm font-medium text-gray-600">Category</label>
            <select multiple value={data.category} onChange={(e) => setData((p) => ({ ...p, category: Array.from(e.target.selectedOptions, (o) => o.value) }))} className="bg-gray-50 p-3 border border-gray-200 rounded-xl outline-none text-sm h-24">
              {allCategory.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
            </select>
          </div>
          <div className="grid gap-1">
            <label className="text-sm font-medium text-gray-600">Sub Category</label>
            <select multiple value={data.subCategory} onChange={(e) => setData((p) => ({ ...p, subCategory: Array.from(e.target.selectedOptions, (o) => o.value) }))} className="bg-gray-50 p-3 border border-gray-200 rounded-xl outline-none text-sm h-24">
              {allSubCategory.filter((s) => data.category.length === 0 || s.category.some((c) => data.category.includes(c?._id || c))).map((s) => <option key={s._id} value={s._id}>{s.name}</option>)}
            </select>
          </div>
        </div>

        {/* Unit, Stock, Price, Discount */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="grid gap-1"><label className="text-sm font-medium text-gray-600">Unit</label><input name="unit" value={data.unit} onChange={handleChange} placeholder="e.g. 1kg" className="bg-gray-50 p-3 border border-gray-200 rounded-xl outline-none text-sm" /></div>
          <div className="grid gap-1"><label className="text-sm font-medium text-gray-600">Stock</label><input name="stock" type="number" value={data.stock} onChange={handleChange} className="bg-gray-50 p-3 border border-gray-200 rounded-xl outline-none text-sm" /></div>
          <div className="grid gap-1"><label className="text-sm font-medium text-gray-600">Price (₹)</label><input name="price" type="number" value={data.price} onChange={handleChange} className="bg-gray-50 p-3 border border-gray-200 rounded-xl outline-none text-sm" required /></div>
          <div className="grid gap-1"><label className="text-sm font-medium text-gray-600">Discount %</label><input name="discount" type="number" value={data.discount} onChange={handleChange} className="bg-gray-50 p-3 border border-gray-200 rounded-xl outline-none text-sm" /></div>
        </div>

        {/* More Details */}
        <div className="grid gap-2">
          <label className="text-sm font-medium text-gray-600">Additional Details</label>
          {Object.keys(data.more_details).map((k) => (<div key={k} className="flex items-center gap-2 text-sm bg-gray-50 p-2 rounded-lg"><span className="font-medium">{k}:</span><span>{data.more_details[k]}</span></div>))}
          <div className="flex gap-2">
            <input placeholder="Field name" value={fieldName} onChange={(e) => setFieldName(e.target.value)} className="flex-1 bg-gray-50 p-2 border rounded-lg text-sm outline-none" />
            <input placeholder="Field value" value={fieldValue} onChange={(e) => setFieldValue(e.target.value)} className="flex-1 bg-gray-50 p-2 border rounded-lg text-sm outline-none" />
            <button type="button" onClick={handleAddField} disabled={!fieldName || !fieldValue} className="bg-gray-800 text-white px-3 rounded-lg text-sm disabled:opacity-50">Add</button>
          </div>
        </div>

        <button disabled={loading} className="bg-gradient-to-r from-red-500 to-red-600 text-white py-3 rounded-xl font-semibold mt-2 disabled:opacity-50 shadow-lg">{loading ? "Creating..." : "Create Product"}</button>
      </form>
      {viewImageURL && <ViewImage url={viewImageURL} close={() => setViewImageURL("")} />}
    </div>
  );
};

export default UploadProduct;
