import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';
import logo from '../assets/logo.svg';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Courses', path: '#courses' },
        { name: 'Roadmap', path: '#roadmap' },
        { name: 'Contact', path: '#contact' },
    ];

    return (
        <nav className="fixed w-full z-50 top-8 bg-white/80 dark:bg-math-blue/90 backdrop-blur-md border-b border-slate-200 dark:border-white/10 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2 text-math-blue dark:text-white font-bold text-xl">
                        <img src={logo} alt="MathSciNet" className="h-10 w-10 object-contain" />
                        <span>MathSciNet</span>
                    </Link>

                    {/* Desktop Links */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.path}
                                className="text-slate-600 dark:text-gray-300 hover:text-math-teal dark:hover:text-math-teal transition-colors duration-200 text-sm font-medium"
                            >
                                {link.name}
                            </a>
                        ))}
                        <ThemeToggle />
                        <button className="bg-math-teal hover:bg-teal-600 text-white px-5 py-2 rounded-lg font-medium transition-colors duration-200 shadow-lg shadow-math-teal/20">
                            Student Login
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center gap-4">
                        <ThemeToggle />
                        <button
                            onClick={toggleMenu}
                            className="text-slate-600 dark:text-gray-300 hover:text-math-teal dark:hover:text-white p-2"
                        >
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Dropdown */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white dark:bg-math-blue border-b border-slate-200 dark:border-white/10 shadow-xl"
                    >
                        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.path}
                                    onClick={() => setIsOpen(false)}
                                    className="block px-3 py-2 text-base font-medium text-slate-700 dark:text-gray-300 hover:text-math-teal dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 rounded-md"
                                >
                                    {link.name}
                                </a>
                            ))}
                            <div className="pt-4 pb-2">
                                <button className="w-full bg-math-teal text-white px-5 py-3 rounded-lg font-medium shadow-md">
                                    Student Login
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
