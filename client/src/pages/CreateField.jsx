import React, { useEffect, useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

export default function CreateField() {
  const [formData, setFormData] = useState({
    name: "",
    cropType: "",
    plantingDate: "",
    assignedTo: "",
  });
  const [agents, setAgents] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    API.get("/users")
      .then((res) => {
        const onlyAgents = res.data.filter((u) => u.role === "agent");
        setAgents(onlyAgents);
      })
      .catch(() => setError("Could not load agents. Please refresh."));
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      await API.post("/fields", formData);
      navigate("/admin");
    } catch (err) {
      setError("Failed to create field. Please try again.");
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12 flex flex-col items-center">
      {/* Header Area */}
      <div className="w-full max-w-2xl flex justify-between items-center mb-8">
        <div>
          <button
            onClick={() => navigate("/admin")}
            className="text-slate-500 hover:text-slate-800 text-sm font-medium transition flex items-center gap-1"
          >
            ← Back to Dashboard
          </button>
          <h2 className="text-3xl font-bold text-slate-800 mt-2">
            New Field Entry
          </h2>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 w-full max-w-2xl overflow-hidden">
        <div className="p-8 md:p-10">
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Field Name */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-slate-600 ml-1">
                  Field Identification
                </label>
                <input
                  required
                  name="name"
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                  placeholder="e.g. North Sector A"
                  onChange={handleChange}
                />
              </div>

              {/* Crop Type */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-slate-600 ml-1">
                  Crop Variety
                </label>
                <input
                  required
                  name="cropType"
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                  placeholder="e.g. Organic Corn"
                  onChange={handleChange}
                />
              </div>

              {/* Date */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-slate-600 ml-1">
                  Planting Date
                </label>
                <input
                  required
                  type="date"
                  name="plantingDate"
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all text-slate-600"
                  onChange={handleChange}
                />
              </div>

              {/* Agent Selection */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-slate-600 ml-1">
                  Assign Responsible Agent
                </label>
                <select
                  required
                  name="assignedTo"
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white transition-all appearance-none"
                  onChange={handleChange}
                >
                  <option value="">Choose an Agent...</option>
                  {agents.map((agent) => (
                    <option key={agent.id} value={agent.id}>
                      {agent.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-4 rounded-2xl font-bold text-white shadow-lg transition-all transform active:scale-[0.98] ${
                  isSubmitting
                    ? "bg-slate-400 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700 hover:shadow-blue-200"
                }`}
              >
                {isSubmitting ? "Saving Field..." : "Register Field"}
              </button>
            </div>
          </form>
        </div>

        {/* Subtle Footer Note */}
        <div className="bg-slate-50 px-8 py-4 border-t border-slate-100">
          <p className="text-xs text-slate-400 text-center">
            New fields will immediately appear on the assigned agent's mobile
            dashboard.
          </p>
        </div>
      </div>
    </div>
  );
}
