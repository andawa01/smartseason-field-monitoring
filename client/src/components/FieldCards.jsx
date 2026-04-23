import React from "react";

// Pass "field" and "onAction" as props
const FieldCards = ({ field, onAction, actionLabel = "View Details" }) => {
  // Helper to get status colors dynamically
  const getStatusColor = (status) => {
    switch (status) {
      case "Active":
        return "bg-emerald-100 text-emerald-700";
      case "At Risk":
        return "bg-amber-100 text-amber-700";
      case "Completed":
        return "bg-slate-100 text-slate-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-bold text-slate-800">{field.name}</h3>
          <p className="text-sm text-slate-500 font-medium">{field.cropType}</p>
        </div>
        <span
          className={`px-2.5 py-1 rounded-lg text-xs font-bold ${getStatusColor(field.status)}`}
        >
          {field.status}
        </span>
      </div>

      <div className="space-y-2 mb-5">
        <div className="flex items-center text-sm text-slate-600">
          <span className="w-20 font-semibold">Agent:</span>
          <span>{field.agentName || "Unassigned"}</span>
        </div>
        <div className="flex items-center text-sm text-slate-600">
          <span className="w-20 font-semibold">Stage:</span>
          <span>{field.stage || "N/A"}</span>
        </div>
      </div>

      <button
        onClick={() => onAction(field.id)}
        className="w-full py-2 bg-slate-50 hover:bg-blue-50 text-slate-700 hover:text-blue-600 font-semibold rounded-xl border border-slate-200 hover:border-blue-200 transition-all text-sm"
      >
        {actionLabel}
      </button>
    </div>
  );
};

export default FieldCards;
