import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import AdminPanel from "../src/pages/AdminPanel";
// import other pages here if needed in future

function App() {
  return (
    <Router>
      <Routes>
        {/* Default route redirects to /admin */}
        <Route path="/" element={<Navigate to="/admin" />} />

        {/* Admin Panel Route */}
        <Route path="/admin" element={<AdminPanel />} />

        {/* Example: 404 Page */}
        <Route path="*" element={<h1>404 - Page Not Found</h1>} />
      </Routes>
    </Router>
  );
}

export default App;
