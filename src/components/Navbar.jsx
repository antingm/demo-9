import { useState, useEffect } from 'react';
import { Phone } from 'lucide-react';
import { NAV_LINKS, COMPANY_INFO, CONTACT_INFO } from '../constants';
import { motion, AnimatePresence } from 'framer-motion';

function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = (e, href) => {
        if (href.startsWith('#')) {
            e.preventDefault();
            const element = document.querySelector(href);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }
    };

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'nav-bar shadow-lg' : 'bg-transparent'
            }`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16 sm:h-20">
                    {/* Logo */}
                    <a href="/" className="flex items-center gap-2">
                        <span className="text-copper text-xl tracking-[0.2em]" style={{ fontFamily: 'serif' }}>
                            AK
                        </span>
                        <span className="text-gray text-xs tracking-[0.3em] hidden sm:inline">
                            MAN SPA
                        </span>
                    </a>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-8">
                        {NAV_LINKS.map((link) => (
                            <a
                                key={link.id}
                                href={link.href}
                                onClick={(e) => handleNavClick(e, link.href)}
                                className="text-muted hover:text-copper text-sm tracking-wider transition-colors"
                            >
                                {link.title}
                            </a>
                        ))}
                        <a
                            href={`tel:${CONTACT_INFO.phone}`}
                            className="btn-primary py-2.5 px-5 text-sm"
                        >
                            <Phone className="w-4 h-4" />
                            預約
                        </a>
                    </div>

                    {/* Mobile CTA */}
                    <a
                        href={`tel:${CONTACT_INFO.phone}`}
                        className="lg:hidden btn-primary py-2 px-4 text-sm"
                    >
                        <Phone className="w-4 h-4" />
                        預約
                    </a>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
