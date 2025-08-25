import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Hide navbar on login/signup/home page
  if (["/signin", "/signup", "/"].includes(location.pathname)) return null;

  return (
    <nav className={`w-full flex justify-between items-center p-5 fixed top-0 left-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-slate-900/90 backdrop-blur-md shadow-lg' : 'bg-transparent'
    }`}>
      <div className="flex items-center">
        <span className="text-2xl font-black text-fashion-accent mr-2">Dripz</span>
      </div>
      <div className="flex space-x-4">
        <button 
          onClick={() => navigate(-1)} 
          className="px-4 py-2 rounded-full bg-gray-800 hover:bg-gray-700 text-white transition-all duration-300"
        >
          Back
        </button>
        <button 
          onClick={() => navigate(`/dripz/${user?._id || 'landing'}`)} 
          className="px-4 py-2 rounded-full bg-fashion-accent hover:bg-amber-600 text-white transition-all duration-300"
        >
          Home
        </button>
        <button 
          onClick={logout} 
          className="px-4 py-2 rounded-full bg-red-600 hover:bg-red-700 text-white transition-all duration-300"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
