import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Axios from "../utils/Axios";
import SummaryApi from "../common/SummaryApi";
import CardProduct from "../components/CardProduct";
import CardLoading from "../components/CardLoading";
import NoData from "../components/NoData";
import InfiniteScroll from "react-infinite-scroll-component";
import { FiSearch } from "react-icons/fi";
import { IoClose } from "react-icons/io5";

const SearchPage = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const [search, setSearch] = useState(() => {
    const params = new URLSearchParams(location.search);
    return params.get("q") || "";
  });
  const [page, setPage] = useState(1);
  const [totalPage, setTotalPage] = useState(1);
  const loadingArray = new Array(10).fill(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await Axios({ ...SummaryApi.searchProduct, data: { search, page, limit: 12 } });
      const { data: responseData } = response;
      if (responseData.success) {
        if (page === 1) { setData(responseData.data); } else { setData((prev) => [...prev, ...responseData.data]); }
        setTotalPage(responseData.totalPage);
      }
    } catch (error) {
      console.log(error);
    } finally { setLoading(false); }
  };

  useEffect(() => {
    const debounce = setTimeout(() => { setPage(1); fetchData(); }, 300);
    return () => clearTimeout(debounce);
  }, [search]);

  useEffect(() => { if (page > 1) fetchData(); }, [page]);

  const fetchMoreData = () => { if (totalPage > page) setPage((prev) => prev + 1); };

  return (
    <section className="bg-gray-50 min-h-[78vh]">
      <div className="container mx-auto px-4 py-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 flex items-center gap-2 px-4 py-3 mb-6" id="search-input-container">
          <FiSearch size={20} className="text-gray-400" />
          <input type="text" placeholder="Search for atta, dal, milk..." className="flex-1 outline-none text-sm" value={search} onChange={(e) => setSearch(e.target.value)} autoFocus id="search-input" />
          {search && <button onClick={() => setSearch("")} className="text-gray-400 hover:text-gray-600"><IoClose size={20} /></button>}
        </div>

        {search && !loading && data.length === 0 && <NoData />}

        <InfiniteScroll dataLength={data.length} hasMore={totalPage > page} next={fetchMoreData}>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
            {data.map((p, index) => <CardProduct data={p} key={p?._id + "searchProduct" + index} />)}
            {loading && loadingArray.map((_, i) => <CardLoading key={"searchLoading" + i} />)}
          </div>
        </InfiniteScroll>
      </div>
    </section>
  );
};

export default SearchPage;
