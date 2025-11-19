import { useState } from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/Anonym/LandingPage";
import LoginPage from "./pages/Anonym/LoginPage";
import RegisterPage from "./pages/Anonym/RegisterPage";
import ClientDashboard from './pages/Client/ClientDashboard';
import AdminDashboard from './pages/Admin/AdminDashboard';
import PTDashboard from './pages/PT/PTDashboard';

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="*" element={<h1>404 Not Found</h1>} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/client" element={<ClientDashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/pt" element={<PTDashboard />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
