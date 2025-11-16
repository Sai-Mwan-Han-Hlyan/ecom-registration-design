import React from "react";

export default function SubmitButton({ children, color = "blue" }) {
  const colors = {
    blue: "bg-blue-600 hover:bg-blue-700",
    green: "bg-green-600 hover:bg-green-700",
    purple: "bg-purple-600 hover:bg-purple-700",
  };

  return (
    <button
      type="submit"
      className={`${colors[color]} w-full text-white p-2 rounded font-medium`}
    >
      {children}
    </button>
  );
}
