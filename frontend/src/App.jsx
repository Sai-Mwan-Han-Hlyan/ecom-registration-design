import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import GeneralUserRegistration from "./pages/GeneralUserRegistration";
import StudentRegistration from "./pages/StudentRegistration";
import StoreRegistration from "./pages/StoreRegistration";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
        <h1 className="text-3xl font-bold mb-6">E-Commerce Book System</h1>

        {/* Navigation Links */}
        <div className="flex gap-4 mb-6">
          <Link
            to="/general"
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            General User
          </Link>
          <Link
            to="/student"
            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          >
            Student
          </Link>
          <Link
            to="/store"
            className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700"
          >
            Store / Business
          </Link>
        </div>

        {/* Routes */}
        <Routes>
          <Route path="/general" element={<GeneralUserRegistration />} />
          <Route path="/student" element={<StudentRegistration />} />
          <Route path="/store" element={<StoreRegistration />} />
          <Route
            path="/"
            element={
              <div className="text-gray-600 text-center">
                Please select a registration type above.
              </div>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
