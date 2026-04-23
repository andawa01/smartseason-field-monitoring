import React, { useEffect, useState } from "react";
import API from "../api/api.js";
import { useNavigate } from "react-router-dom";

const AgentDashboard = () => {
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
        console.error("Fetch error:", err);
        setLoading(false);
      });
  }, [navigate]);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col pb-10">
      {/* App Header */}
      <header className="bg-white px-6 py-5 border-b border-slate-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-3xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-xl font-extrabold text-slate-800">
              My Assignment
            </h1>
            <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider">
              Agent Dashboard
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="text-slate-400 hover:text-red-500 transition-colors p-2"
            title="Logout"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
              />
            </svg>
          </button>
        </div>
      </header>

      <main className="p-6 max-w-3xl mx-auto w-full">
        {/* Welcome Section */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">
            Active Fields
          </h2>
          <p className="text-slate-500">
            You have {fields.length} areas requiring monitoring.
          </p>
        </section>

        {loading ? (
          <div className="flex justify-center py-10">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        ) : fields.length > 0 ? (
          <div className="grid gap-5">
            {fields.map((field) => (
              <FieldItem
                key={field.id}
                field={field}
                onUpdate={() => navigate(`/update/${field.id}`)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-slate-200">
            <p className="text-slate-400">No fields assigned to you yet.</p>
          </div>
        )}
      </main>
    </div>
  );
};

// UI Component for the Field Card
const FieldItem = ({ field, onUpdate }) => {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 flex items-center justify-between group hover:shadow-md transition-all">
      <div className="flex items-center gap-4">
        {/* Visual Indicator of field type or stage */}
        <div className="h-12 w-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 002 2h1.5a2.5 2.5 0 012.5 2.5V17m-5 1h3a5 5 0 005-5v-2a5 5 0 00-5-5h-3a5 5 0 00-5 5v2a5 5 0 005 5z"
            />
          </svg>
        </div>

        <div>
          <h3 className="font-bold text-slate-800 group-hover:text-blue-600 transition-colors">
            {field.name}
          </h3>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-500 uppercase tracking-tight">
              {field.stage || "Growth"}
            </span>
            <span className="text-slate-300">•</span>
            <p className="text-sm text-slate-500 font-medium">
              {field.crop_type || "Unknown Crop"}
            </p>
          </div>
        </div>
      </div>

      <button
        onClick={onUpdate}
        className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-5 py-2.5 rounded-xl transition-all active:scale-95 shadow-lg shadow-blue-100"
      >
        Update
      </button>
    </div>
  );
};

export default AgentDashboard;
