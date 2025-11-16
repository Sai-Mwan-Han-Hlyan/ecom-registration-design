import React from "react";

export default function SubmitButton({ children, color = "blue" }) {
  const colors = {
    blue: "bg-blue-600 hover:bg-blue-700 focus:ring-blue-300",
    green: "bg-green-600 hover:bg-green-700 focus:ring-green-300",
    purple: "bg-purple-600 hover:bg-purple-700 focus:ring-purple-300",
  };

  return (
    <button
      type="submit"
      className={`${colors[color]} w-full py-3 text-white font-semibold rounded-xl 
                  shadow-md hover:shadow-lg transition-all duration-200
                  focus:outline-none focus:ring-4`}
    >
      {children}
    </button>
  );
}
