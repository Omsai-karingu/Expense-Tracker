"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  weeklyReport,
  monthlyReport,
  yearlyReport,
} from "../Redux/slice/reportslice";
import { getDashboard } from "../Redux/slice/transactionslice";
import { useNavigate } from "react-router-dom";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  LineChart,
  Line,
  XAxis,
  CartesianGrid,
  BarChart,
  Bar,
} from "recharts";

const COLORS = [
  "#3b82f6",
  "#22c55e",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
  "#06b6d4",
];

export default function Report() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { weekly, monthly, yearly, loading, error } = useSelector(
    (state) => state.report
  );

  const { dashboard } = useSelector((state) => state.transaction);

  const [type, setType] = useState("monthly");

  // =============================
  // ✅ FETCH DATA
  // =============================
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    dispatch(getDashboard()); // ✅ for category pie

    if (type === "weekly") dispatch(weeklyReport());
    else if (type === "yearly") dispatch(yearlyReport());
    else dispatch(monthlyReport());

  }, [type, dispatch, navigate]);

  // =============================
  // ✅ HANDLE UNAUTHORIZED
  // =============================
  useEffect(() => {
if (error?.message === "Unauthorized" || error === "Unauthorized") {
      localStorage.removeItem("token");
      navigate("/login");
    }
  }, [error, navigate]);

  // =============================
  // ✅ GRAPH DATA (TIME BASED)
  // =============================
  const graphData =
    type === "weekly"
      ? weekly
      : type === "yearly"
      ? yearly
      : monthly;

  // =============================
  // ✅ PIE DATA (CATEGORY BASED) 🔥
  // =============================
  const pieData =
    dashboard?.categories?.map((item) => ({
      name: item.name,
      value: Number(item.expense || 0),
    })) || [];

  // =============================
  // ✅ LABEL FORMAT
  // =============================
  const renderLabel = ({ name, percent }) =>
    `${name}: ${(percent * 100).toFixed(0)}%`;

  return (
    <div className="p-6">

      {/* HEADER */}
      <h2 className="text-xl font-semibold mb-4">
        Expense Analytics
      </h2>

      {/* FILTER */}
      <div className="flex gap-2 mb-6">
        {["weekly", "monthly", "yearly"].map((item) => (
          <button
            key={item}
            onClick={() => setType(item)}
            className={`px-4 py-1 rounded-md text-sm ${
              type === item
                ? "bg-gray-900 text-white"
                : "bg-gray-200"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {loading && <p>Loading...</p>}

      {!loading && (
        <div className="grid md:grid-cols-2 gap-6">

          {/* ================= PIE ================= */}
          <div className="bg-white p-4 rounded-xl shadow-md">
            <h3 className="text-lg font-semibold mb-4">
              Expense by Category
            </h3>

            {pieData.length === 0 ? (
              <p className="text-gray-400">No data</p>
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Tooltip />
                  <Legend />

                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={100}
                    label={renderLabel}
                  >
                    {pieData.map((entry, index) => (
                      <Cell
                        key={index}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>

          {/* ================= GRAPH ================= */}
          <div className="bg-white p-4 rounded-xl shadow-md">
            <h3 className="text-lg font-semibold mb-4">
              Income vs Expenses Trend
            </h3>

            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={graphData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <Tooltip />
                <Legend />

                <Bar dataKey="income" fill="#22c55e" />
                <Bar dataKey="expense" fill="#ef4444" />
              </BarChart>
            </ResponsiveContainer>
          </div>

        </div>
      )}
    </div>
  );
}