import { Outlet } from "react-router-dom";
import UserMenu from "../components/UserMenu";
import { useSelector } from "react-redux";

const Dashboard = () => {
  const user = useSelector((state) => state.user);

  return (
    <section className="bg-white">
      <div className="container mx-auto p-3 grid lg:grid-cols-[250px,1fr] gap-4">
        {/* Left sidebar - hidden on mobile */}
        <div className="py-4 sticky top-24 max-h-[calc(100vh-96px)] overflow-y-auto hidden lg:block border-r">
          <UserMenu />
        </div>

        {/* Right content */}
        <div className="bg-white min-h-[75vh] p-4">
          <Outlet />
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
