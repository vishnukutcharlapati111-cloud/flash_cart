import { IoClose } from "react-icons/io5";

const ViewImage = ({ url, close }) => {
  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md max-h-[80vh] relative">
        <button onClick={close} className="absolute -top-2 -right-2 bg-white rounded-full p-1 shadow-lg hover:bg-gray-100 z-10">
          <IoClose size={24} />
        </button>
        <img src={url} alt="preview" className="w-full h-full object-scale-down rounded-xl bg-white" />
      </div>
    </div>
  );
};
export default ViewImage;
