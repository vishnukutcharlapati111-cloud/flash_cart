const CardLoading = () => {
  return (
    <div className="border border-gray-100 rounded-xl p-3 grid gap-3 min-w-36 lg:min-w-52 animate-pulse">
      <div className="min-h-24 bg-gray-200 rounded-lg"></div>
      <div className="w-16 h-4 bg-gray-200 rounded-full"></div>
      <div className="w-full h-4 bg-gray-200 rounded"></div>
      <div className="w-20 h-3 bg-gray-200 rounded"></div>
      <div className="flex justify-between items-center">
        <div className="w-16 h-5 bg-gray-200 rounded"></div>
        <div className="w-14 h-7 bg-gray-200 rounded-lg"></div>
      </div>
    </div>
  );
};

export default CardLoading;
