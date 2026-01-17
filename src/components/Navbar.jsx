import { Link, useLocation } from 'react-router-dom';
import { Home, BookOpen, Briefcase, User, Menu, Globe, Map } from 'lucide-react';
import { useState } from 'react';
import Button from './Button';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();
    const { user, logout } = useAuth();
    const [lang, setLang] = useState('EN');

    const isActive = (path) => location.pathname === path;

    const toggleLang = () => {
        setLang(prev => prev === 'EN' ? 'TA' : 'EN');
    };

    const navLinks = [
        { name: 'Home', path: '/', icon: Home },
        { name: 'Courses', path: '/courses', icon: BookOpen },
        { name: 'Career MAP', path: '/career-roadmap', icon: Map },
        { name: 'Jobs', path: '/jobs', icon: Briefcase },
    ];

    return (
        <nav className="bg-white shadow-sm sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center gap-8">
                        <Link to="/" className="flex items-center text-primary font-bold text-xl">
                            SkillBridge
                        </Link>
                    </div>

                    <div className="hidden md:flex items-center space-x-6">
                        <button onClick={toggleLang} className="flex items-center gap-1 text-gray-600 hover:text-primary transition font-medium">
                            <Globe className="w-4 h-4" />
                            {lang === 'EN' ? 'English' : 'தமிழ்'}
                        </button>

                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={`flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium transition ${isActive(link.path)
                                    ? 'text-primary bg-indigo-50'
                                    : 'text-gray-600 hover:text-primary hover:bg-gray-50'
                                    }`}
                            >
                                <link.icon className="w-4 h-4" />
                                {link.name}
                            </Link>
                        ))}

                        {user ? (
                            <div className="flex items-center gap-3 ml-4 pl-4 border-l">
                                <Link to="/dashboard" className="text-sm font-medium text-gray-700 hover:text-primary transition">
                                    {user.name}
                                </Link>
                                {/* <Button variant="outline" onClick={logout} className="py-1 px-3 text-xs">Logout</Button> */}
                            </div>
                        ) : (
                            <Link to="/login">
                                <Button variant="primary" className="py-1.5 px-4 text-sm">
                                    Login
                                </Button>
                            </Link>
                        )}
                    </div>

                    <div className="flex items-center md:hidden gap-4">
                        <button onClick={toggleLang} className="text-gray-600 hover:text-primary font-medium">
                            {lang}
                        </button>
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-gray-600 hover:text-gray-900 p-2 rounded-md focus:outline-none"
                        >
                            <Menu className="w-6 h-6" />
                        </button>
                    </div>
                </div>
            </div>

            {isOpen && (
                <div className="md:hidden border-t border-gray-100">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                onClick={() => setIsOpen(false)}
                                className={`block px-3 py-2 rounded-md text-base font-medium flex items-center gap-2 ${isActive(link.path)
                                    ? 'text-primary bg-indigo-50'
                                    : 'text-gray-600 hover:text-primary hover:bg-gray-50'
                                    }`}
                            >
                                <link.icon className="w-5 h-5" />
                                {link.name}
                            </Link>
                        ))}
                        <div className="pt-2">
                            <Link to="/login" onClick={() => setIsOpen(false)}>
                                <Button variant="primary" className="w-full justify-center">
                                    Login
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
}
