import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import API from "../api/api.js";

const FieldUpdate = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [stage, setStage] = useState("Growing");
  const [note, setNote] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await API.put(`/fields/${id}`, { stage, note });
      navigate("/agent");
    } catch (error) {
      console.error("Update failed:", error);
      alert("Failed to update field status.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center p-6">
      {/* Header with Back Button */}
      <div className="w-full max-w-lg mb-8">
        <button
          onClick={() => navigate("/agent")}
          className="text-slate-500 hover:text-slate-800 font-medium flex items-center transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 mr-1"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
              clipRule="evenodd"
            />
          </svg>
          Back to List
        </button>
        <h2 className="text-3xl font-extrabold text-slate-800 mt-4 tracking-tight">
          Update Status
        </h2>
        <p className="text-slate-500 mt-1 font-medium italic text-sm italic">
          Field ID: {id}
        </p>
      </div>

      <div className="bg-white w-full max-w-lg rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
        <form onSubmit={handleUpdate} className="p-8 space-y-6">
          {/* Stage Selection */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 ml-1">
              Growth Stage
            </label>
            <div className="relative">
              <select
                value={stage}
                onChange={(e) => setStage(e.target.value)}
                className="w-full appearance-none bg-slate-50 border border-slate-200 text-slate-700 py-4 px-4 pr-10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
              >
                <option value="Growing">🌱 Growing</option>
                <option value="Harvesting">🚜 Harvesting</option>
                <option value="Completed">✅ Completed</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
                <svg
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  ></path>
                </svg>
              </div>
            </div>
          </div>

          {/* Notes Section */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 ml-1">
              Field Notes / Observations
            </label>
            <textarea
              rows="4"
              placeholder="Record soil conditions, pest activity, or any specific observations..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 text-slate-700 py-4 px-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all placeholder:text-slate-400 resize-none"
            />
          </div>

          {/* Action Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full py-4 rounded-2xl font-bold text-white shadow-lg transition-all transform active:scale-95 ${
              isSubmitting
                ? "bg-slate-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700 shadow-blue-200"
            }`}
          >
            {isSubmitting ? "Syncing Data..." : "Submit Update"}
          </button>
        </form>

        {/* Footer Info */}
        <div className="bg-slate-50 px-8 py-4 border-t border-slate-100 flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-blue-500 animate-pulse"></div>
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">
            Live Sync Enabled
          </span>
        </div>
      </div>
    </div>
  );
};

export default FieldUpdate;
