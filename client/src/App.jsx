import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import AgentDashboard from "./pages/AgentDashboard";
import FieldUpdate from "./pages/FieldUpdate";
import CreateField from "./pages/CreateField";
import Register from "./components/Register";
import FieldCards from "./components/FieldCards";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/agent" element={<AgentDashboard />} />
        <Route path="/update/:id" element={<FieldUpdate />} />
        <Route path="/create-field" element={<CreateField />} />
        <Route path="/field-card" element={<FieldCards />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
