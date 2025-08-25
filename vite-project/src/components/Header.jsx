
import 'boxicons/css/boxicons.min.css';
import { Link, useLocation } from "react-router-dom";

const Header = () => {
    const toggleMobileMenu = () => {
        const mobileMenu = document.getElementById('mobileMenu');
        if (mobileMenu.classList.contains('hidden')) {
            mobileMenu.classList.remove('hidden');
        } else {
            mobileMenu.classList.add('hidden');
        }
    };

    const location = useLocation();
    const isSignIn = location.pathname === "/signin";
    const isSignUp = location.pathname === "/signup";

    // Hide navigation on SignIn and Signup pages
    if (isSignIn) {
        return (
            <header className="flex justify-between items-center py-6 px-6 lg:px-20 bg-black bg-opacity-80 backdrop-blur-md fixed w-full top-0 left-0 z-50">
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-light text-white">DripZ</h1>
                <Link
                    to="/signup"
                    className="hidden md:block bg-orange-400 text-black py-2 px-6 rounded-full font-medium transition-all duration-300 hover:bg-white hover:text-orange-400"
                >
                    SIGN UP
                </Link>
            </header>
        );
    }
    if (isSignUp) {
        return (
            <header className="flex justify-between items-center py-6 px-6 lg:px-20 bg-black bg-opacity-80 backdrop-blur-md fixed w-full top-0 left-0 z-50">
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-light text-white">DripZ</h1>
                <Link
                    to="/signin"
                    className="hidden md:block bg-orange-400 text-black py-2 px-6 rounded-full font-medium transition-all duration-300 hover:bg-white hover:text-orange-400"
                >
                    SIGN IN
                </Link>
            </header>
        );
    }

    // Default header with navigation
    return (
        <header className="flex justify-between items-center py-6 px-6 lg:px-20 bg-black bg-opacity-80 backdrop-blur-md fixed w-full top-0 left-0 z-50">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-light text-white">DripZ</h1>
            {/* desktop navigation */}
            <nav className="hidden md:flex items-center gap-12">
                <a className="text-base tracking-wider transition-colors hover:text-orange-400 text-white" href="#">
                    COMPANY
                </a>
                <a className="text-base tracking-wider transition-colors hover:text-orange-400 text-white" href="#">
                    FEATURES
                </a>
                <a className="text-base tracking-wider transition-colors hover:text-orange-400 text-white" href="#">
                    RESOURCES
                </a>
            </nav>
            <Link
                to="/signin"
                className="hidden md:block bg-orange-400 text-black py-2 px-6 rounded-full font-medium transition-all duration-300 hover:bg-white hover:text-orange-400"
            >
                SIGN IN
            </Link>
            {/* mobile menu button */}
            <button onClick={toggleMobileMenu} className="md:hidden p-2 text-white">
                <i className='bx bx-menu text-2xl'></i>
            </button>
            {/* mobile menu hidden */}
            <div id="mobileMenu" className="hidden fixed top-16 left-0 right-0 bottom-0 p-5 md:hidden z-40 bg-black bg-opacity-90 backdrop-blur-md">
                <nav className="flex flex-col gap-8 items-center mt-10">
                    <a className="text-lg tracking-wider transition-colors hover:text-orange-400 text-white" href="#">
                        COMPANY
                    </a>
                    <a className="text-lg tracking-wider transition-colors hover:text-orange-400 text-white" href="#">
                        FEATURES
                    </a>
                    <a className="text-lg tracking-wider transition-colors hover:text-orange-400 text-white" href="#">
                        RESOURCES
                    </a>
                </nav>
            </div>
        </header>
    );
};

export default Header;