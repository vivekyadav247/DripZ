import React from 'react';
import Spline from '@splinetool/react-spline';
import { Link } from "react-router-dom";

const Hero = () => {
    // Typing animation for heading
    const [typed, setTyped] = React.useState("");
    const fullText = "Personalize your Style with DripZ!!!";
    React.useEffect(() => {
        let i = 0;
        const interval = setInterval(() => {
            setTyped(fullText.slice(0, i));
            i++;
            if (i > fullText.length) i = 0;
        }, 120);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="flex flex-col lg:flex-row items-center justify-between min-h-screen pt-32 px-6 lg:px-20 relative bg-gradient-to-br from-black via-gray-900 to-orange-100">
            <div className="flex-1 flex flex-col items-start justify-center z-10">
                {/* tag box with gradient border */}
                <div className="relative w-72 h-14 mb-8 bg-gradient-to-r from-gray-700 to-orange-400 rounded-full shadow-lg flex items-center justify-center">
                    <span className="font-black text-2xl tracking-wider text-white uppercase px-4 text-gradient">
                        Fashion Search Engine
                    </span>
                </div>
                {/* animated main heading */}
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6 min-h-[3.5em]">
                    <span className="bg-gradient-to-r from-fashion-accent to-white bg-clip-text text-transparent font-black tracking-wide">{typed}</span>
                    <span className="blinking-cursor text-fashion-accent font-black">|</span>
                </h1>
                {/* description */}
                <p className="text-lg sm:text-xl text-gray-300 max-w-md mb-8">
                    Discover, personalize, and shop the latest fashion trends. Search by style, color, body type, and more. Your fashion journey starts here!
                </p>
                {/* buttons */}
                <div className="flex gap-4">
                    <Link
                        to="/signup"
                        className="border border-orange-400 py-2 px-8 rounded-full text-lg font-semibold tracking-wide transition-all duration-300 hover:bg-white hover:text-orange-400 bg-orange-400 text-black"
                    >
                        GET STARTED
                    </Link>
                    <Link
                        to="/signin"
                        className="border border-orange-400 py-2 px-8 rounded-full text-lg font-semibold tracking-wide transition-all duration-300 hover:bg-orange-400 hover:text-white text-orange-400 bg-transparent"
                    >
                        Sign In
                    </Link>
                </div>
            </div>
            {/* 3D robot */}
            <div className="flex-1 flex items-center justify-center relative w-full h-[400px] lg:h-[600px]">
                <Spline scene="https://prod.spline.design/y1M0of7si1-yH4mW/scene.splinecode" />
            </div>
        </section>
    );
};

export default Hero;