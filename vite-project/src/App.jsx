import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import './App.css';
import Hero from "./components/Hero";
import Signup from "./components/Signup";
import SignIn from "./components/SignIn";
import FashionLanding from "./components/FashionLanding";
import ResultsPage from "./components/ResultsPage";
import History from "./components/History";
import Navbar from "./components/Navbar";
import PersonalizeStyle from "./components/PersonalizeStyle";
// Import AuthContext with explicit .jsx extension
import { AuthProvider, useAuth } from "./context/AuthContext.jsx";

// Protected route component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) {
    return <div className="text-white text-center p-10">Loading...</div>;
  }
  
  if (!isAuthenticated) {
    return <Navigate to="/signin" />;
  }
  
  return children;
};

function AppRoutes() {
  const { user } = useAuth();
  const userId = user?.id;
  const location = useLocation();
  
  // Hide navbar on result pages
  const hideNavbar = location.pathname.includes('/result');
  
  return (
    <div className={`relative min-h-screen ${hideNavbar ? '' : 'bg-gradient-to-br from-black via-gray-900 to-orange-100'}`}>
      {/* gradient image - only show when navbar is visible */}
      {!hideNavbar && <img className="absolute top-0 right-0 opacity-60 -z-10 pointer-events-none" src="/gradient.png" alt="gradient-img" />}
      {/* blur effect - only show when navbar is visible */}
      {!hideNavbar && <div className="h-0 w-[40rem] absolute top-[20%] right-[-5%] shadow-[0_0_90px_20px_#e9963a] -rotate-[30deg] -z-10"></div>}
      {!hideNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/signin" element={<SignIn />} />
        
        {/* Public redirection route */}
        <Route path="/dripz" element={userId ? <Navigate to={`/dripz/${userId}`} /> : <Navigate to="/signin" />} />
        
        {/* Protected routes */}
        <Route path="/dripz/:userId" element={
          <ProtectedRoute>
            <FashionLanding />
          </ProtectedRoute>
        } />
        <Route path="/dripz/:userId/result" element={
          <ProtectedRoute>
            <ResultsPage />
          </ProtectedRoute>
        } />
        <Route path="/dripz/:userId/chathistory" element={
          <ProtectedRoute>
            <History />
          </ProtectedRoute>
        } />
        <Route path="/dripz/:userId/chathistory/:chatId" element={
          <ProtectedRoute>
            <ResultsPage />
          </ProtectedRoute>
        } />
        <Route path="/dripz/:userId/personalstyle" element={
          <ProtectedRoute>
            <PersonalizeStyle />
          </ProtectedRoute>
        } />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </Router>
  );
}