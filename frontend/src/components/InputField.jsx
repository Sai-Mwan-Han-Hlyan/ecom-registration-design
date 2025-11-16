import React from "react";

export default function InputField({ label, type = "text" }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-semibold text-gray-700">{label}</label>

      <input
        type={type}
        className="w-full px-3 py-2 rounded-xl border border-gray-300 text-gray-800 shadow-sm
                   focus:border-blue-500 focus:ring-4 focus:ring-blue-200 transition-all duration-200
                   bg-white/70 backdrop-blur-sm"
      />
    </div>
  );
}
