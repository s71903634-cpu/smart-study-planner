import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Auth from './pages/Auth.jsx';
import Dashboard from './pages/Dashboard.jsx';
import SessionForm from './pages/SessionForm.jsx';
import './style.css';

const Protected = ({ children }) => localStorage.getItem('token') ? children : <Navigate to="/login" />;

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/login" element={<Auth key="login" />} />
      <Route path="/register" element={<Auth key="register" register />} />
      <Route path="/" element={<Protected><Dashboard /></Protected>} />
      <Route path="/add" element={<Protected><SessionForm /></Protected>} />
      <Route path="/edit/:id" element={<Protected><SessionForm /></Protected>} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  </BrowserRouter>
);
