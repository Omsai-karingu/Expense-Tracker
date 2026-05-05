import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { registeredUser } from "../Redux/slice/authslice";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [focused, setFocused] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(registeredUser(form));
    navigate("/login");
  };

  const strength = (() => {
    const p = form.password;
    if (!p) return 0;
    let s = 0;
    if (p.length >= 8) s++;
    if (/[A-Z]/.test(p)) s++;
    if (/[0-9]/.test(p)) s++;
    if (/[^A-Za-z0-9]/.test(p)) s++;
    return s;
  })();

  const strengthLabel = ["", "Weak", "Fair", "Good", "Strong"][strength];
  const strengthColor = ["", "bg-red-500", "bg-amber-500", "bg-blue-500", "bg-emerald-500"][strength];
  const strengthText = ["", "text-red-400", "text-amber-400", "text-blue-400", "text-emerald-400"][strength];

  return (
    <div className="min-h-screen flex bg-slate-950">
      {/* Left form panel */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          {/* <div className="lg:hidden flex items-center gap-3 mb-10">
            <div className="w-9 h-9 rounded-xl bg-violet-600 flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 2a8 8 0 100 16A8 8 0 0010 2zm0 3a1 1 0 110 2 1 1 0 010-2zm0 3a3 3 0 012.83 4H7.17A3 3 0 0110 8z" />
              </svg>
            </div>
            <span className="text-white font-semibold text-lg">YourApp</span>
          </div> */}

          <div className="mb-8">
            <h2 className="text-3xl font-bold text-white tracking-tight">Create account</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-widest">
                Enter name
              </label>
              <div
                className={`relative flex items-center rounded-2xl border transition-all duration-200 ${
                  focused === "name"
                    ? "border-violet-500 bg-slate-900 shadow-[0_0_0_4px_rgba(139,92,246,0.12)]"
                    : "border-slate-800 bg-slate-900 hover:border-slate-700"
                }`}
              >
                <svg
                  className={`absolute left-4 w-4 h-4 transition-colors ${
                    focused === "name" ? "text-violet-400" : "text-slate-600"
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <input
                  type="text"
                  placeholder="Name"
                  value={form.name}
                  onFocus={() => setFocused("name")}
                  onBlur={() => setFocused("")}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-transparent pl-11 pr-4 py-3.5 text-white placeholder-slate-600 text-sm focus:outline-none rounded-2xl"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-widest">
                Email address
              </label>
              <div
                className={`relative flex items-center rounded-2xl border transition-all duration-200 ${
                  focused === "email"
                    ? "border-violet-500 bg-slate-900 shadow-[0_0_0_4px_rgba(139,92,246,0.12)]"
                    : "border-slate-800 bg-slate-900 hover:border-slate-700"
                }`}
              >
                <svg
                  className={`absolute left-4 w-4 h-4 transition-colors ${
                    focused === "email" ? "text-violet-400" : "text-slate-600"
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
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
                    ? "border-violet-500 bg-slate-900 shadow-[0_0_0_4px_rgba(139,92,246,0.12)]"
                    : "border-slate-800 bg-slate-900 hover:border-slate-700"
                }`}
              >
                <svg
                  className={`absolute left-4 w-4 h-4 transition-colors ${
                    focused === "password" ? "text-violet-400" : "text-slate-600"
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={form.password}
                  onFocus={() => setFocused("password")}
                  onBlur={() => setFocused("")}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="w-full bg-transparent pl-11 pr-4 py-3.5 text-white placeholder-slate-600 text-sm focus:outline-none rounded-2xl"
                  required
                />
              </div>

              {/* Password strength bar */}
              {form.password && (
                <div className="space-y-1.5 pt-1">
                  <div className="flex gap-1.5">
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className={`flex-1 h-1 rounded-full transition-all duration-300 ${
                          i <= strength ? strengthColor : "bg-slate-800"
                        }`}
                      />
                    ))}
                  </div>
                  <p className={`text-xs font-medium ${strengthText}`}>{strengthLabel} password</p>
                </div>
              )}
            </div>

            {/* Terms */}
            <div className="flex items-start gap-3 pt-1">
             
            
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="group w-full mt-2 relative overflow-hidden bg-violet-600 hover:bg-violet-500 active:scale-[0.98] text-white font-semibold py-3.5 rounded-2xl transition-all duration-200 text-sm flex items-center justify-center gap-2 shadow-lg shadow-violet-900/40"
            >
              Create account
              <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>

            <div className="relative flex items-center gap-3 py-2">
              <div className="flex-1 h-px bg-slate-800" />
              <span className="text-slate-600 text-xs font-medium">or</span>
              <div className="flex-1 h-px bg-slate-800" />
            </div>

            <p className="text-center text-slate-500 text-sm">
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => navigate("/login")}
                className="text-violet-400 hover:text-violet-300 font-semibold transition-colors"
              >
                Sign in
              </button>
            </p>
          </form>
        </div>
      </div>      
    </div>
  );
};

export default Register;