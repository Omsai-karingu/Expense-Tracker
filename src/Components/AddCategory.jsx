// import React, { useState } from "react";
// import { useDispatch } from "react-redux";
// import { createCategory } from "../Redux/slice/categoryslice";

// const AddCategory = () => {
//   const dispatch = useDispatch();

//   const [form, setForm] = useState({
//     name: "",
//     type: "",
//   });

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     dispatch(createCategory(form));
//   };

//   return (
//     <form onSubmit={handleSubmit} className="space-y-4 p-6">

//       <input
//         name="name"
//         placeholder="Category Name (Food, Rent...)"
//         onChange={handleChange}
//         className="p-2 border rounded w-full"
//       />

//       <select
//         name="type"
//         onChange={handleChange}
//         className="p-2 border rounded w-full"
//       >
//         <option className="hover:bg-gray-900" value="">Select Type</option>
//         <option className="text-gray-900" value="ESSENTIAL">Essential</option>
//         <option className="text-gray-900" value="DISCRETIONARY">Discretionary</option>
//       </select>

//       <button className="bg-gray-900 text-white px-4 py-2 rounded">
//         Add Category
//       </button>

//     </form>
//   );
// };

// export default AddCategory;