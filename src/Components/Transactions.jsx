import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getAllTransaction } from "../Redux/slice/transactionslice";
import { useNavigate } from "react-router-dom";

export default function Transactions() {

  const dispatch = useDispatch();

  const navigate = useNavigate();

  // ✅ get data from redux
  const { transaction } = useSelector((state) => state.transaction) || {};

  // ✅ fetch data
  useEffect(() => {
    dispatch(getAllTransaction());
  }, [dispatch]);

  // ✅ get recent 5 transactions
  const recentTransactions = Array.isArray(transaction)
    ? transaction.slice(-5).reverse()
    : [];

  return (
    <div className="p-6">

      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Transactions</h2>
        <button onClick={()=> navigate("/dashboard")} className="bg-gray-900 text-white rounded-lg px-4 py-2">
          Add New Transaction
        </button>
      </div>

      {/* Card */}
      <div className="bg-white p-4 rounded-xl shadow">

        <h3 className="text-lg font-medium mb-4">
          Recent Transactions
        </h3>

        {/* Table Header */}
        <div className="grid grid-cols-5 border-b pb-2 text-sm text-gray-500">
          <span>Date</span>
          <span>Description</span>
          <span>Category</span>
          <span>Vendor</span>
          <span className="text-right">Amount</span>
        </div>

        {/* Data Rows */}
        {recentTransactions.length === 0 ? (
          <p className="text-gray-400 mt-4">No transactions found</p>
        ) : (
          recentTransactions.map((tx) => (
            <div
              key={tx.id}
              className="grid grid-cols-5 py-3 border-b text-sm items-center hover:bg-gray-50"
            >
              <span>{tx.date}</span>

              <span className="font-medium text-gray-800">
                {tx.description}
              </span>

              <span className="text-gray-600">
                {tx.category?.name || "N/A"}
              </span>

              <span className="text-gray-600">
                {tx.merchant || "-"}
              </span>

              <span
                className={`text-right font-semibold ${
                  tx.type === "EXPENSE"
                    ? "text-red-500"
                    : "text-green-500"
                }`}
              >
                {tx.type === "EXPENSE" ? "-" : "+"}₹
                {tx.amount}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}