"use client";

import Link from 'next/link';
import { useState, useEffect } from 'react';

export function Navigation() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const navLinks = [
        { href: '/', label: 'Home' },
        { href: '/about', label: 'About' },
        { href: '/work', label: 'Work' },
        { href: '/contact', label: 'Contact' },
        { href: '/blog', label: 'Blog' },
    ];

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header
            className={`sticky top-0 z-[1100] transition-all duration-200 ${isScrolled
                    ? 'bg-[rgba(26,27,38,0.95)] backdrop-blur-sm border-b border-[#414868]'
                    : 'bg-transparent'
                }`}
        >
            <nav className="max-w-[1024px] mx-auto flex items-center justify-between h-[60px] px-6">
                {/* Logo */}
                <Link
                    href="/"
                    className="font-bold text-2xl text-[#c0caf5] hover:text-[#7aa2f7] transition-colors"
                >
                    wphoto
                </Link>

                {/* Desktop Navigation */}
                <ul className="hidden md:flex items-center gap-6 list-none">
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <Link
                                href={link.href}
                                className="text-[#9aa5ce] hover:text-[#c0caf5] font-medium transition-colors relative group"
                            >
                                {link.label}
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#7aa2f7] transition-all group-hover:w-full"></span>
                            </Link>
                        </li>
                    ))}
                </ul>

                {/* Mobile Menu Button - Hamburger Animation */}
                <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="md:hidden text-[#9aa5ce] hover:text-[#c0caf5] p-2 relative z-50"
                    aria-label="Toggle menu"
                >
                    <div className="w-6 h-5 flex flex-col justify-between">
                        <span
                            className={`w-full h-0.5 bg-current transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''
                                }`}
                        ></span>
                        <span
                            className={`w-full h-0.5 bg-current transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''
                                }`}
                        ></span>
                        <span
                            className={`w-full h-0.5 bg-current transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
                                }`}
                        ></span>
                    </div>
                </button>

                {/* Mobile Menu Drawer */}
                {isMobileMenuOpen && (
                    <>
                        {/* Backdrop */}
                        <div
                            className="fixed inset-0 bg-black/50 z-40 md:hidden animate-[fadeIn_0.2s_ease]"
                            onClick={() => setIsMobileMenuOpen(false)}
                        ></div>

                        {/* Drawer */}
                        <div className="fixed top-0 right-0 bottom-0 w-64 bg-[#1a1b26] border-l border-[#414868] z-40 md:hidden animate-[slideIn_0.3s_ease-out]">
                            <div className="pt-20 px-6">
                                <ul className="space-y-4">
                                    {navLinks.map((link) => (
                                        <li key={link.href}>
                                            <Link
                                                href={link.href}
                                                onClick={() => setIsMobileMenuOpen(false)}
                                                className="block text-lg text-[#9aa5ce] hover:text-[#7aa2f7] transition-colors py-2"
                                            >
                                                {link.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </>
                )}
            </nav>
        </header>
    );
}
