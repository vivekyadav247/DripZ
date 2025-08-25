
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Spline from '@splinetool/react-spline';
import { login } from "../api";

const SignIn = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        // Validation
        if (!email || !password) {
            setError("Please enter both email and password.");
            return;
        }
        
        try {
            setLoading(true);
            setError("");
            
            const response = await login({ email, password });
            
            // Save token and user info to local storage
            localStorage.setItem("token", response.data.token);
            localStorage.setItem("user", JSON.stringify(response.data.user));
            
            // On successful sign in, redirect to user's dashboard
            navigate(`/dripz/${response.data.user.id}`);
        } catch (err) {
            setError(err.response?.data?.message || "Failed to sign in. Please check your credentials.");
            console.error("Login error:", err);
        } finally {
            setLoading(false);
        }
    };


    return (
        <section className="flex flex-col md:flex-row items-center justify-center min-h-screen bg-gradient-to-br from-black via-gray-900 to-orange-100 px-4 gap-8">
            {/* Sign In Form (left) */}
            <div className="flex-1 bg-black bg-opacity-80 backdrop-blur-md rounded-xl shadow-lg p-8 w-full max-w-md order-2 md:order-1">
                <h2 className="text-3xl font-bold text-orange-400 mb-6 text-center">Sign In</h2>
                <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                    <input
                        type="email"
                        placeholder="Email"
                        className="py-2 px-4 rounded bg-gray-800 text-white border border-orange-400 focus:outline-none focus:border-orange-500"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        className="py-2 px-4 rounded bg-gray-800 text-white border border-orange-400 focus:outline-none focus:border-orange-500"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        required
                    />
                    {error && <div className="text-red-400 text-sm text-center">{error}</div>}
                    <button
                        type="submit"
                        className="bg-orange-400 text-black font-semibold py-2 rounded-full hover:bg-white hover:text-orange-400 transition-all"
                    >
                        Sign In
                    </button>
                </form>
            </div>
            {/* Spline 3D visual (right) */}
            <div className="flex-1 flex items-center justify-center w-full h-[320px] md:h-[480px] lg:h-[600px] mb-8 md:mb-0 order-1 md:order-2">
                <Spline scene="https://prod.spline.design/y1M0of7si1-yH4mW/scene.splinecode" />
            </div>
        </section>
    );
};

export default SignIn;
