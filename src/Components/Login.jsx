// import React, { useState } from "react";
// import { useDispatch } from "react-redux";
// import { loginuser } from "../Redux/slice/authslice";
// import { useNavigate } from "react-router-dom";

// const Login = () => {
//   const dispath = useDispatch();

//   const [form, setForm] = useState({
//     email: "",
//     password: "",
//   });

//   const navigate = useNavigate();

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     dispath(loginuser(form));
//     navigate("/dashboard");
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-500 to-cyan-500">
//       <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
//         <h2 className="text-2xl font-bold text-center mb-6">Login</h2>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <input
//             type="email"
//             name="email"
//             placeholder="Email Address"
//             onChange={(e)=>setForm({...form,email:e.target.value})}
//             className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
//             required
//           />

//           <input
//             type="password"
//             name="password"
//             placeholder="Password"
//             onChange={(e)=>setForm({...form,password:e.target.value})}
//             className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
//             required
//           />

//           <button
//             type="submit"
//             className="w-full bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600 transition"
//           >
//             Login
//           </button>
//            <p className="text-center ">Not Registered yet?
//             <button onClick={()=>navigate("/register")} className="text-blue-700 ml-2"> Register</button>
//              </p>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Login;

import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { loginuser } from "../Redux/slice/authslice";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [focused, setFocused] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(loginuser(form));
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex bg-slate-950">
      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-3 mb-10">
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center">
              <svg
                className="w-5 h-5 text-white"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M10 2a8 8 0 100 16A8 8 0 0010 2zm0 3a1 1 0 110 2 1 1 0 010-2zm0 3a3 3 0 012.83 4H7.17A3 3 0 0110 8z" />
              </svg>
            </div>
            <span className="text-white font-semibold text-lg">YourApp</span>
          </div>

          <div className="mb-8">
            <h2 className="text-3xl font-bold text-white tracking-tight">
              Sign in
            </h2>
            <p className="text-slate-400 mt-2 text-sm">
              Enter your credentials to access your account
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-widest">
                Email address
              </label>
              <div
                className={`relative flex items-center rounded-2xl border transition-all duration-200 ${
                  focused === "email"
                    ? "border-blue-500 bg-slate-900 shadow-[0_0_0_4px_rgba(59,130,246,0.12)]"
                    : "border-slate-800 bg-slate-900 hover:border-slate-700"
                }`}
              >
                <svg
                  className={`absolute left-4 w-4 h-4 transition-colors ${
                    focused === "email" ? "text-blue-400" : "text-slate-600"
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onFocus={() => setFocused("email")}
                  onBlur={() => setFocused("")}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-transparent pl-11 pr-4 py-3.5 text-white placeholder-slate-600 text-sm focus:outline-none rounded-2xl"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-widest">
                Password
              </label>
              <div
                className={`relative flex items-center rounded-2xl border transition-all duration-200 ${
                  focused === "password"
                    ? "border-blue-500 bg-slate-900 shadow-[0_0_0_4px_rgba(59,130,246,0.12)]"
                    : "border-slate-800 bg-slate-900 hover:border-slate-700"
                }`}
              >
                <svg
                  className={`absolute left-4 w-4 h-4 transition-colors ${
                    focused === "password" ? "text-blue-400" : "text-slate-600"
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={form.password}
                  onFocus={() => setFocused("password")}
                  onBlur={() => setFocused("")}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                  className="w-full bg-transparent pl-11 pr-4 py-3.5 text-white placeholder-slate-600 text-sm focus:outline-none rounded-2xl"
                  required
                />
              </div>
              <div className="flex justify-end">
                <button
                  type="button"
                  className="text-xs text-blue-400 hover:text-blue-300 transition-colors mt-1"
                >
                  Forgot password?
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="group w-full mt-2 relative overflow-hidden bg-blue-600 hover:bg-blue-500 active:scale-[0.98] text-white font-semibold py-3.5 rounded-2xl transition-all duration-200 text-sm flex items-center justify-center gap-2 shadow-lg shadow-blue-900/40"
            >
              Sign in
              <svg
                className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </button>

            <div className="relative flex items-center gap-3 py-2">
              <div className="flex-1 h-px bg-slate-800" />
              <span className="text-slate-600 text-xs font-medium">or</span>
              <div className="flex-1 h-px bg-slate-800" />
            </div>

            <p className="text-center text-slate-500 text-sm">
              Don't have an account?{" "}
              <button
                type="button"
                onClick={() => navigate("/register")}
                className="text-blue-400 hover:text-blue-300 font-semibold transition-colors"
              >
                Create one
              </button>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
