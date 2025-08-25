import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Spline from '@splinetool/react-spline';
import { register } from "../api";

const Signup = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Validation
        if (!formData.name || !formData.email || !formData.password) {
            setError("All fields are required");
            return;
        }
        
        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match");
            return;
        }
        
        try {
            setLoading(true);
            setError("");
            
            const response = await register({
                name: formData.name,
                email: formData.email,
                password: formData.password
            });
            
            // Save token and user info to local storage
            localStorage.setItem("token", response.data.token);
            localStorage.setItem("user", JSON.stringify(response.data.user));
            
            // Navigate to personalize style page
            navigate(`/dripz/${response.data.user.id}/personalstyle`);
        } catch (err) {
            setError(err.response?.data?.message || "Registration failed. Please try again.");
            console.error("Registration error:", err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="flex flex-col md:flex-row items-center justify-center min-h-screen bg-gradient-to-br from-black via-gray-900 to-orange-100 px-4 gap-8">
            {/* Spline 3D visual */}
            <div className="flex-1 flex items-center justify-center w-full h-[320px] md:h-[480px] lg:h-[600px] mb-8 md:mb-0">
                <Spline scene="https://prod.spline.design/y1M0of7si1-yH4mW/scene.splinecode" />
            </div>
            {/* Sign Up Form */}
            <div className="flex-1 bg-black bg-opacity-80 backdrop-blur-md rounded-xl shadow-lg p-8 w-full max-w-md">
                <h2 className="text-3xl font-bold text-orange-400 mb-6 text-center">Sign Up</h2>
                {error && <div className="bg-red-500 bg-opacity-20 text-red-500 p-3 rounded mb-4">{error}</div>}
                <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Full Name"
                        className="bg-gray-900 border border-gray-800 rounded p-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400"
                    />
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Email Address"
                        className="bg-gray-900 border border-gray-800 rounded p-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400"
                    />
                    <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Password"
                        className="bg-gray-900 border border-gray-800 rounded p-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400"
                    />
                    <input
                        type="password"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        placeholder="Confirm Password"
                        className="bg-gray-900 border border-gray-800 rounded p-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400"
                    />
                    <button
                        type="submit"
                        disabled={loading}
                        className="bg-gradient-to-r from-orange-400 to-orange-600 text-white font-bold py-3 rounded transition hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-orange-300"
                    >
                        {loading ? "Creating Account..." : "Create Account"}
                    </button>
                </form>
                <div className="mt-4 text-center text-gray-400">
                    Already have an account?{" "}
                    <button 
                        onClick={() => navigate("/signin")}
                        className="text-orange-400 hover:underline"
                    >
                        Sign In
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Signup;