import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaHome } from "react-icons/fa";
import { IoTimeOutline } from "react-icons/io5";
import { FaDollarSign } from "react-icons/fa";
import { BsGraphUp } from "react-icons/bs";
const Sidebar = () => {
  const [open, setOpen] = useState(true);
  const location = useLocation();

  const menu = [
    {icon: FaHome ,name: "Dashboard", path: "/dashboard" },
    {icon: IoTimeOutline , name: "Reports", path: "/reports" },
    {icon: FaDollarSign, name: "Transactions", path: "/transaction" },
    {icon: BsGraphUp, name: "budget", path: "/budget" },
  ];

  return (
    <div className="flex">
      {/* Sidebar */}
      <div
        className={`h-screen bg-white text-black p-5 pt-8 relative duration-300 ${
          open ? "w-64" : "w-20"
        }`}
      >
        {/* Toggle Button */}
        <button
          onClick={() => setOpen(!open)}
          className="absolute -right-3 top-9 w-7 h-7 bg-white text-black rounded-full"
        >
          {open ? "<" : ">"}
        </button>

        {/* Logo */}
        <h1 className={`text-xl text-purple-500 font-bold mb-6 ${!open && "hidden"}`}>
          ExpenseTracker
        </h1>

        {/* Menu */}
        <ul>
  {menu.map((item, index) => {
    const Icon = item.icon;   // ✅ important

    return (
      <li key={index} className="mb-2">
        <Link
          to={item.path}
          className={`flex items-center gap-3 p-2 rounded-md hover:bg-purple-500 ${
            location.pathname === item.path && "bg-purple-500"
          }`}
        >
          {/* ✅ render icon */}
          <span className="text-xl">
            <Icon />
          </span>

          <span className={`${!open && "hidden"}`}>
            {item.name}
          </span>
        </Link>
      </li>
    );
  })}
</ul>
      </div>

      {/* Main Content */}
     
    </div>
  );
};

export default Sidebar;