import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  NavLink,
} from "react-router-dom";
import GeneralUserRegistration from "./pages/GeneralUserRegistration";
import StudentRegistration from "./pages/StudentRegistration";
import StoreRegistration from "./pages/StoreRegistration";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
        {/* Navbar */}
        <nav className="bg-white shadow-md py-4 px-8 flex justify-between items-center sticky top-0 z-50">
          <h1 className="text-2xl font-bold text-gray-800">
            E-Commerce Book System
          </h1>
          <div className="flex space-x-4">
            <NavLink
              to="/general"
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg font-medium transition ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`
              }
            >
              General User
            </NavLink>
            <NavLink
              to="/student"
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg font-medium transition ${
                  isActive
                    ? "bg-green-600 text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`
              }
            >
              Student
            </NavLink>
            <NavLink
              to="/store"
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg font-medium transition ${
                  isActive
                    ? "bg-purple-600 text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`
              }
            >
              Store / Business
            </NavLink>
          </div>
        </nav>

        {/* Routes */}
        <Routes>
          <Route path="/general" element={<GeneralUserRegistration />} />
          <Route path="/student" element={<StudentRegistration />} />
          <Route path="/store" element={<StoreRegistration />} />
          <Route
            path="/"
            element={
              <div className="flex items-center justify-center h-[80vh] text-gray-500 text-lg">
                Select a registration type from the navbar above.
              </div>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}
