import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 p-5">
        <Outlet />   {/* 👈 pages render here */}
      </div>
    </div>
  );
};

export default Layout;