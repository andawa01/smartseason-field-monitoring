import React, { useEffect, useState } from "react";
import API from "../api/api.js";
import { useNavigate } from "react-router-dom";

// Simple icon components (mimicking Lucide/HeroIcons)
const PlusIcon = () => <span className="mr-2">+</span>;
const LogoutIcon = () => <span className="mr-2"> logout </span>;

const AdminDashboard = () => {
  const [fields, setFields] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
      return;
    }

    API.get("/fields")
      .then((response) => {
        setFields(response.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [navigate]);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  const stats = [
    { label: "Total Fields", value: fields.length, color: "bg-blue-500" },
    {
      label: "Active",
      value: fields.filter((f) => f.status === "Active").length,
      color: "bg-emerald-500",
    },
    {
      label: "At Risk",
      value: fields.filter((f) => f.status === "At Risk").length,
      color: "bg-amber-500",
    },
    {
      label: "Completed",
      value: fields.filter((f) => f.status === "Completed").length,
      color: "bg-purple-500",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Navigation Bar */}
      <nav className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center sticky top-0 z-10">
        <div>
          <h1 className="text-xl font-extrabold text-slate-800 tracking-tight">
            SmartSeason
          </h1>
          <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">
            Admin Control Center
          </p>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate("/create-field")}
            className="flex items-center bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-medium transition shadow-sm"
          >
            <PlusIcon /> Add New Field
          </button>
          <button
            onClick={handleLogout}
            className="text-slate-500 hover:text-red-600 font-medium px-3 py-2 transition"
          >
            Logout
          </button>
        </div>
      </nav>

      <main className="p-8 max-w-7xl mx-auto w-full">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100"
            >
              <p className="text-slate-500 text-sm font-medium mb-1">
                {stat.label}
              </p>
              <div className="flex items-center gap-3">
                <span className={`h-2 w-2 rounded-full ${stat.color}`}></span>
                <h3 className="text-3xl font-bold text-slate-800">
                  {stat.value}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Content Section */}
        <div className="mb-6 flex justify-between items-end">
          <h2 className="text-lg font-bold text-slate-700">Field Inventory</h2>
          <span className="text-sm text-slate-500">
            {fields.length} items total
          </span>
        </div>

        {loading ? (
          <div className="flex justify-center py-20 text-slate-400">
            Loading data...
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {fields.map((field) => (
              <FieldCard key={field.id} field={field} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

// Extracted Field Card for better maintenance
const FieldCard = ({ field }) => {
  const getStatusStyles = (status) => {
    switch (status) {
      case "Active":
        return "bg-emerald-50 text-emerald-700 border-emerald-100";
      case "At Risk":
        return "bg-amber-50 text-amber-700 border-amber-100";
      case "Completed":
        return "bg-slate-100 text-slate-700 border-slate-200";
      default:
        return "bg-gray-50 text-gray-600 border-gray-100";
    }
  };

  return (
    <div className="group bg-white p-5 rounded-2xl shadow-sm border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all cursor-pointer">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="font-bold text-slate-800 group-hover:text-blue-600 transition-colors">
            {field.name}
          </h3>
          <p className="text-sm text-slate-500 italic">{field.crop_type}</p>
        </div>
        <span
          className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${getStatusStyles(field.status)}`}
        >
          {field.status}
        </span>
      </div>

      <div className="pt-4 border-t border-slate-50 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-400">
            {field.agent_name ? field.agent_name[0] : "?"}
          </div>
          <p className="text-xs font-medium text-slate-600">
            {field.agent_name || "Unassigned"}
          </p>
        </div>
        <button className="text-xs text-blue-500 font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
          Details →
        </button>
      </div>
    </div>
  );
};

export default AdminDashboard;
