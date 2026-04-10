const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto p-6 text-center">
        <div className="flex items-center justify-center gap-2 mb-3">
          <span className="bg-gradient-to-r from-red-500 to-red-600 text-white font-extrabold text-lg px-3 py-1 rounded-lg">⚡ FlashKart</span>
        </div>
        <p className="text-sm text-gray-400 mb-2">Your Quick Commerce Partner — Groceries & essentials delivered in minutes</p>
        <div className="border-t border-gray-700 mt-4 pt-4">
          <p className="text-xs text-gray-500">© {new Date().getFullYear()} FlashKart. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
