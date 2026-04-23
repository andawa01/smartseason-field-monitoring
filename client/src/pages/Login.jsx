import React, { useState } from "react";
import API from "../api/api.js";
import { useNavigate, Link } from "react-router-dom"; // Added Link

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const res = await API.post("/login", formData);

      if (res.data.success) {
        const { token, role } = res.data;
        localStorage.setItem("token", token);
        localStorage.setItem("role", role);

        const redirectPath = role === "admin" ? "/admin" : "/agent";
        navigate(redirectPath);
      } else {
        setError(res.data.message || "Invalid credentials. Please try again.");
      }
    } catch (err) {
      const serverMessage = err.response?.data?.message || "";

      // If the backend specifically says the user doesn't exist
      if (
        serverMessage.toLowerCase().includes("not found") ||
        serverMessage.toLowerCase().includes("exist")
      ) {
        setError("Account not found. Please register below.");
      } else {
        setError(
          serverMessage || "Something went wrong. Check your connection.",
        );
      }

      console.error("Login Error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-10 rounded-3xl shadow-xl w-full max-w-sm border border-gray-100">
        <form onSubmit={handleSubmit} className="space-y-5">
          <header className="text-center">
            <h2 className="text-3xl font-extrabold text-gray-800">
              SmartSeason
            </h2>
            <p className="text-gray-500 mt-2">Welcome back! Please login.</p>
          </header>

          {error && (
            <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg border border-red-100 animate-pulse">
              {error}
            </div>
          )}

          <div className="space-y-4">
            <input
              required
              type="email"
              name="email"
              placeholder="Email address"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />

            <input
              required
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-3 rounded-xl font-semibold text-white transition duration-300 shadow-md ${
              isLoading
                ? "bg-blue-300 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700 active:transform active:scale-[0.98]"
            }`}
          >
            {isLoading ? "Signing in..." : "Login"}
          </button>

          {/* New Navigation Link to Register */}
          <p className="text-center text-sm text-gray-600 mt-4">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="text-blue-600 font-bold hover:underline"
            >
              Register here
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
