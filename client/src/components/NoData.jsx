const NoData = () => {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-gray-400">
      <div className="text-6xl mb-4">📦</div>
      <p className="text-lg font-medium text-gray-500">No data found</p>
      <p className="text-sm">Try adjusting your search or filters</p>
    </div>
  );
};
export default NoData;
