import { Routes, Route } from "react-router-dom";
import Register from "./Components/Register";
import Login from "./Components/Login";
import Dashboard from "./Components/Dashboard";
import Transactions from "./Components/Transactions";
import Budgets from "./Components/Budgets";
import Report from "./Components/Report";
import Layout from "./Components/Layout";
// import AddCategory from "./Components/AddCategory";

const App = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Register />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />

      {/* Protected Layout Routes */}
      <Route element={<Layout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/reports" element={<Report />} />
        <Route path="/transaction" element={<Transactions />} />
        <Route path="/budget" element={<Budgets />} />
        {/* <Route path="/addcategory" element={<AddCategory/>} /> */}
      </Route>
    </Routes>
  );
};

export default App;