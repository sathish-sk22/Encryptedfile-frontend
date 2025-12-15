import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Menubar() {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");
    const username = localStorage.getItem("username");
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const logout = () => {
        localStorage.clear();
        navigate("/login");
    };

    return (
        <nav className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-sm shadow-md transition-all duration-300 ease-in-out">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link 
                        to="/" 
                        className="text-2xl font-bold text-indigo-600 hover:text-indigo-700 transition-all duration-300 ease-in-out transform hover:scale-105 active:scale-95"
                    >
                        <span className="inline-block transition-transform duration-300 hover:rotate-3">
                            🔒
                        </span>
                        <span className="ml-2">EncryptedShare</span>
                    </Link>
        
                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-6">
                        {!token ? (
                            <>
                                <Link
                                    to="/login"
                                    className="relative text-gray-700 hover:text-indigo-600 font-medium transition-all duration-300 ease-in-out group"
                                >
                                    Login
                                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-indigo-600 transition-all duration-300 ease-in-out group-hover:w-full"></span>
                                </Link>

                                <Link
                                    to="/signup"
                                    className="px-6 py-2.5 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 active:bg-indigo-800 transition-all duration-300 ease-in-out transform hover:scale-105 hover:shadow-lg active:scale-95 shadow-md"
                                >
                                    Sign Up
                                </Link>
                            </>
                        ) : (
                            <>
                                <div className="flex items-center gap-3 px-4 py-2 rounded-lg bg-gray-50 transition-all duration-300 ease-in-out hover:bg-gray-100">
                                    <span className="text-gray-700 font-medium">
                                        Hi, <span className="font-semibold text-indigo-600 transition-colors duration-300">{username}</span>
                                    </span>
                                </div>

                                <button
                                    onClick={logout}
                                    className="px-6 py-2.5 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 active:bg-red-700 transition-all duration-300 ease-in-out transform hover:scale-105 hover:shadow-lg active:scale-95 shadow-md"
                                >
                                    Logout
                                </button>
                            </>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-all duration-300 ease-in-out active:scale-95"
                        aria-label="Toggle menu"
                    >
                        <svg
                            className={`w-6 h-6 transition-transform duration-300 ${isMenuOpen ? 'rotate-90' : ''}`}
                            fill="none"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            {isMenuOpen ? (
                                <path d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>

                {/* Mobile Menu */}
                <div
                    className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
                        isMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                >
                    <div className="py-4 space-y-3 border-t border-gray-200">
                        {!token ? (
                            <>
                                <Link
                                    to="/login"
                                    onClick={() => setIsMenuOpen(false)}
                                    className="block px-4 py-3 text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg font-medium transition-all duration-300 ease-in-out transform hover:translate-x-2"
                                >
                                    Login
                                </Link>
                                <Link
                                    to="/signup"
                                    onClick={() => setIsMenuOpen(false)}
                                    className="block px-4 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-all duration-300 ease-in-out transform hover:scale-105 active:scale-95 text-center"
                                >
                                    Sign Up
                                </Link>
                            </>
                        ) : (
                            <>
                                <div className="px-4 py-3 rounded-lg bg-gray-50">
                                    <span className="text-gray-700 font-medium">
                                        Hi, <span className="font-semibold text-indigo-600">{username}</span>
                                    </span>
                                </div>
                                <button
                                    onClick={() => {
                                        setIsMenuOpen(false);
                                        logout();
                                    }}
                                    className="w-full px-4 py-3 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition-all duration-300 ease-in-out transform hover:scale-105 active:scale-95"
                                >
                                    Logout
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
