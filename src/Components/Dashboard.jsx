"use client";

import { TrendingUp } from "lucide-react";
import {
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useSelector, useDispatch } from "react-redux";
import { useEffect, useState } from "react";

import {
  getDashboard,
  addTransaction,
  getAllTransaction,
} from "../Redux/slice/transactionslice";

import { getAllCategory } from "../Redux/slice/categoryslice";
import { monthlyReport } from "../Redux/slice/reportslice";

export default function Dashboard() {
  const dispatch = useDispatch();

  // ✅ SAFE SELECTORS
  const dashboard = useSelector((state) => state.transaction.dashboard) || {};

  const { monthly, loading, error } = useSelector((state) => state.report);

  const categories = useSelector((state) => state.category.categories) || [];
  console.log("Redux categories =", categories);
  const [form, setForm] = useState({
    type: "Expense",
    category: "",
    amount: "",
    date: "",
    notes: "",
    merchant: "",
  });

  // =============================
  // ✅ HANDLE INPUT
  // =============================
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // =============================
  // ✅ SUBMIT
  // =============================
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.category) {
      alert("Please select category");
      return;
    }

    const payload = {
      type: form.type.toUpperCase(),
      amount: Number(form.amount),
      date: form.date,
      notes: form.notes,
      description: form.notes,
      categoryId: Number(form.category),
      merchant: form.merchant,
    };

    dispatch(addTransaction(payload)).then(() => {
      dispatch(getDashboard());
      dispatch(getAllTransaction());
    });

    setForm({
      type: "Expense",
      category: "",
      amount: "",
      date: "",
      notes: "",
      merchant: "",
    });
  };

  // =============================
  // ✅ LOAD DATA
  // =============================
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    dispatch(monthlyReport());
    dispatch(getAllCategory());
    dispatch(getAllTransaction());
    dispatch(getDashboard());
  }, [dispatch]);

  const chartData = monthly || [];

  // =============================
  // ✅ TOTALS
  // =============================
  const totalSpent = Number(dashboard?.totalExpense || 0);
  const totalIncome = Number(dashboard?.totalIncome || 0);
  const balance = Number(dashboard?.balance || 0);

  // =============================
  return (
    <>
      {/* ================= DASHBOARD ================= */}
      <div className="p-6">
        <div className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-xl font-bold">Dashboard</h2>
          <p className="text-sm text-gray-500 mb-4">
            Expense & Income Overview
          </p>

          {loading && <p>Loading...</p>}
          {error && <p className="text-red-500">{error}</p>}

          <div className="w-full h-[300px]">
            <ResponsiveContainer>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <Tooltip />

                <Bar dataKey="expense" fill="#ef4444" />
                <Bar dataKey="income" fill="#22c55e" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 flex items-center gap-2 text-sm font-medium">
            Trending up by 5.2%
            <TrendingUp size={16} />
          </div>
        </div>
      </div>

      {/* ================= ADD TRANSACTION ================= */}
      <div className="p-6">
        <div className="bg-[#f8f8f8] p-6 rounded-2xl shadow-md">
          <h2 className="text-xl font-semibold mb-6">Add New Transaction</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-4 gap-4">
              {/* TYPE */}
              <div>
                <label className="text-sm font-medium">Transaction Type</label>
                <select
                  name="type"
                  value={form.type}
                  onChange={handleChange}
                  className="w-full mt-1 p-2 border rounded-lg"
                >
                  <option>Expense</option>
                  <option>Income</option>
                </select>
              </div>

              {/* 🔥 CATEGORY DROPDOWN (FIXED) */}
              <div>
                <label className="text-sm font-medium">Category</label>

                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className="w-full mt-1 p-2 border rounded-lg"
                >
                  <option value="">Select Category</option>

                  {/* {categories.length === 0 ? (
                    <option disabled>Loading categories...</option>
                  ) : ( */}
                  {categories.length === 0 ? (
                    <option disabled>DEBUG: EMPTY</option>
                  ) : (
                    categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))
                  )}
                </select>
              </div>

              {/* AMOUNT */}
              <div>
                <label className="text-sm font-medium">Amount</label>
                <input
                  type="number"
                  name="amount"
                  value={form.amount}
                  onChange={handleChange}
                  className="w-full mt-1 p-2 border rounded-lg"
                />
              </div>

              {/* DATE */}
              <div>
                <label className="text-sm font-medium">Date</label>
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  className="w-full mt-1 p-2 border rounded-lg"
                />
              </div>
            </div>

            {/* NOTES */}
            <input
              type="text"
              name="notes"
              placeholder="Notes"
              value={form.notes}
              onChange={handleChange}
              className="w-full p-2 border rounded-lg"
            />

            {/* MERCHANT */}
            <input
              type="text"
              name="merchant"
              placeholder="Merchant"
              value={form.merchant}
              onChange={handleChange}
              className="w-full p-2 border rounded-lg"
            />

            {/* BUTTON */}
            <button
              type="submit"
              disabled={!form.category}
              className={`px-4 py-2 rounded-lg text-white ${
                form.category
                  ? "bg-purple-500 hover:bg-purple-600"
                  : "bg-gray-400 cursor-not-allowed"
              }`}
            >
              + Add Transaction
            </button>
          </form>
        </div>
      </div>

      {/* ================= BUDGET ================= */}
    {/* ================= BUDGET ================= */}
<div className="bg-white p-6 rounded-xl shadow-md mt-6">
  <h2 className="text-lg font-semibold mb-4">Budget Overview</h2>

  {/* ===== OVERALL BUDGET ===== */}
  {(() => {
    const totalIncome = Number(dashboard?.totalIncome || 0);
    const totalSpent = Number(dashboard?.totalExpense || 0);

    const overallPercent = totalIncome
      ? Math.min((totalSpent / totalIncome) * 100, 100)
      : 0;

    return (
      <div className="mb-6">
        <div className="flex justify-between text-sm mb-1 font-medium">
          <span>Total Budget</span>
          <span>
            ₹{totalSpent} / ₹{totalIncome}
          </span>
        </div>

        <div className="w-full bg-gray-200 h-3 rounded-full">
          <div
            className={`h-3 rounded-full transition-all ${
              overallPercent > 80
                ? "bg-red-500"
                : overallPercent > 50
                ? "bg-yellow-500"
                : "bg-green-500"
            }`}
            style={{ width: `${overallPercent}%` }}
          />
        </div>

        <p className="text-xs text-gray-500 mt-1">
          {overallPercent.toFixed(1)}% of your salary spent
        </p>
      </div>
    );
  })()}

  {/* ===== CATEGORY BUDGET ===== */}
  {(dashboard?.categories || []).length === 0 ? (
    <p className="text-gray-400">No data found</p>
  ) : (
    <div className="space-y-4">
      {dashboard.categories.map((item, index) => {
        const spent = Number(item.expense || 0);
        const totalIncome = Number(dashboard?.totalIncome || 0);

        const percent = totalIncome
          ? Math.min((spent / totalIncome) * 100, 100)
          : 0;

        return (
          <div key={index}>
            <div className="flex justify-between text-sm mb-1">
              <span>{item.name}</span>
              <span>
                ₹{spent} / ₹{totalIncome}
              </span>
            </div>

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
          </div>
        );
      })}
    </div>
  )}
</div>
    </>
  );
}
