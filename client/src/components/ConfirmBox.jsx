const ConfirmBox = ({ cancel, confirm, close }) => {
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl p-6 w-full max-w-sm animate-fade-in shadow-2xl">
        <h3 className="font-bold text-lg text-gray-800 mb-2">Are you sure?</h3>
        <p className="text-gray-500 text-sm mb-6">This action cannot be undone.</p>
        <div className="flex gap-3 justify-end">
          <button onClick={cancel} className="px-5 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 font-medium text-sm transition-colors">
            Cancel
          </button>
          <button onClick={confirm} className="px-5 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium text-sm transition-colors shadow-sm">
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};
export default ConfirmBox;
