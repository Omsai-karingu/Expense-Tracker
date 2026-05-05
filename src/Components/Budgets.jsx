import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getDashboard } from "../Redux/slice/transactionslice";

const Budgets = () => {
  const dispatch = useDispatch();

  const { dashboard = {}, loading } = useSelector(
    (state) => state.transaction
  );

  const [filter, setFilter] = useState("ALL");

  useEffect(() => {
    dispatch(getDashboard());
  }, [dispatch]);

  // =============================
  // ✅ TOTALS
  // =============================
  const totalSpent = Number(dashboard?.totalExpense || 0);
  const totalIncome = Number(dashboard?.totalIncome || 0);
  const balance = Number(dashboard?.balance || 0);
  const totalRemaining = totalIncome - totalSpent;

  // =============================
  // ✅ CATEGORY SOURCE (FIXED)
  // =============================
  const categories = dashboard?.categories || [];

  // =============================
  // ✅ FILTER
  // =============================
  const filteredData =
    filter === "ALL"
      ? categories
      : categories.filter(
          (c) => c.type?.toUpperCase() === filter
        );

  // =============================
  // ✅ RENDER ITEM (FIXED LOGIC)
  // =============================
  const renderItem = (item, index) => {
    const spent = Number(item.expense || 0);

    // ✅ Use TOTAL INCOME as budget
    const total = totalIncome;

    const percent = total
      ? Math.min((spent / total) * 100, 100)
      : 0;

    return (
      <div key={index}>
        {/* TITLE */}
        <div className="flex justify-between text-sm mb-1">
          <span className="font-medium">{item.name}</span>

          <span className="text-gray-600">
            ₹{spent.toFixed(2)} / ₹{total.toFixed(2)}
          </span>
        </div>

        {/* PROGRESS */}
        <div className="w-full bg-gray-200 h-2 rounded-full">
          <div
            className={`h-2 rounded-full transition-all ${
              percent > 80
                ? "bg-red-500"
                : percent > 50
                ? "bg-yellow-500"
                : "bg-gray-900"
            }`}
            style={{ width: `${percent}%` }}
          />
        </div>

        {/* FOOTER */}
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>{Math.round(percent)}% spent</span>
          <span>
            {/* ₹{(total - spent).toFixed(2)} remaining */}
          </span>
        </div>
      </div>
    );
  };

  return (
    <div className="p-6">

      {/* ================= SUMMARY ================= */}
      <div className="grid grid-cols-3 gap-4 mb-6">

        <div className="bg-red-100 p-4 rounded-xl">
          <p className="text-sm text-gray-600">Total Spent</p>
          <h2 className="text-xl font-bold text-red-600">
            ₹{totalSpent.toFixed(2)}
          </h2>
        </div>

        <div className="bg-green-100 p-4 rounded-xl">
          <p className="text-sm text-gray-600">Total Remaining</p>
          <h2 className="text-xl font-bold text-green-600">
            ₹{totalRemaining.toFixed(2)}
          </h2>
        </div>

        <div className="bg-blue-100 p-4 rounded-xl">
          <p className="text-sm text-gray-600">Total Savings</p>
          <h2 className="text-xl font-bold text-blue-600">
            ₹{balance.toFixed(2)}
          </h2>
        </div>

      </div>

      {/* ================= HEADER ================= */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Budgets</h2>

        {/* <button className="bg-gray-900 text-white px-4 py-2 rounded-lg">
          + New Budget
        </button> */}
      </div>

      {/* ================= MAIN ================= */}
      <div className="bg-white p-6 rounded-xl shadow-md">

        <h3 className="text-lg font-medium mb-4">
          Monthly Budget Overview
        </h3>

        {/* FILTER */}
        <div className="flex gap-2 mb-6">
          {["ALL", "ESSENTIAL", "DISCRETIONARY"].map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-3 py-1 rounded-full text-sm ${
                filter === type
                  ? "bg-gray-900 text-white"
                  : "bg-gray-200"
              }`}
            >
              {type === "ALL"
                ? "All Categories"
                : type.charAt(0) + type.slice(1).toLowerCase()}
            </button>
          ))}
        </div>

        {/* LOADING */}
        {loading && (
          <p className="text-gray-400">Loading...</p>
        )}

        {/* EMPTY */}
        {!loading && filteredData.length === 0 ? (
          <p className="text-gray-400">No data found</p>
        ) : (
          <div className="space-y-5">
            {filteredData.map(renderItem)}
          </div>
        )}
      </div>
    </div>
  );
};

export default Budgets;