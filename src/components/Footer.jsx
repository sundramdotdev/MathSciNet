import React from 'react';
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react';
import logo from '../assets/logo.svg';

const Footer = () => {
    return (
        <footer id="contact" className="bg-white dark:bg-math-blue border-t border-slate-200 dark:border-white/10 pt-16 pb-8 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand Info */}
                    <div>
                        <div className="flex items-center space-x-2 text-math-blue dark:text-white font-bold text-xl mb-6">
                            <img src={logo} alt="MathSciNet" className="h-10 w-10 object-contain" />
                            <span>MathSciNet</span>
                        </div>
                        <p className="text-slate-600 dark:text-gray-400 mb-6">
                            Empowering students to achieve their academic goals through simplified learning and expert guidance.
                        </p>
                        <div className="flex space-x-4">
                            {[Instagram, Facebook, Twitter].map((Icon, idx) => (
                                <a key={idx} href="#" className="text-slate-400 dark:text-gray-400 hover:text-accent-gold transition-colors">
                                    <Icon className="h-5 w-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-slate-900 dark:text-white font-semibold mb-6">Quick Links</h3>
                        <ul className="space-y-3">
                            {['Home', 'Courses', 'About Us', 'Results', 'Contact'].map((item) => (
                                <li key={item}>
                                    <a href="#" className="text-slate-600 dark:text-gray-400 hover:text-math-teal transition-colors text-sm">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-slate-900 dark:text-white font-semibold mb-6">Contact Us</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3 text-slate-600 dark:text-gray-400">
                                <MapPin className="h-5 w-5 text-math-teal flex-shrink-0 mt-0.5" />
                                <span className="text-sm">
                                    123 Knowledge Park, Near City Center,<br />
                                    Education Hub, New Delhi - 110001
                                </span>
                            </li>
                            <li className="flex items-center gap-3 text-slate-600 dark:text-gray-400">
                                <Phone className="h-5 w-5 text-math-teal flex-shrink-0" />
                                <span className="text-sm">+91 98765 43210</span>
                            </li>
                            <li className="flex items-center gap-3 text-slate-600 dark:text-gray-400">
                                <Mail className="h-5 w-5 text-math-teal flex-shrink-0" />
                                <span className="text-sm">info@mathscinet.com</span>
                            </li>
                        </ul>
                    </div>

                    {/* Map Placeholder */}
                    <div>
                        <h3 className="text-slate-900 dark:text-white font-semibold mb-6">Visit Center</h3>
                        <div className="aspect-video bg-slate-200 dark:bg-gray-800 rounded-lg overflow-hidden relative group">
                            {/* This simulates a Google Map embed */}
                            <div className="absolute inset-0 flex items-center justify-center text-slate-500 dark:text-gray-500 text-xs">
                                Google Map Placeholder
                            </div>
                            <div className="absolute inset-0 bg-black/0 hover:bg-black/10 transition-colors pointer-events-none" />
                            <div className="absolute bottom-2 left-2 bg-white text-black text-[10px] px-2 py-1 rounded shadow">
                                View on Google Maps
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-slate-200 dark:border-white/10 pt-8 text-center text-slate-500 dark:text-gray-500 text-sm">
                    <p>© {new Date().getFullYear()} MathSciNet. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
