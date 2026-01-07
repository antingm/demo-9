import { useState, useEffect } from 'react';
import { Phone, ArrowRight, ChevronDown } from 'lucide-react';
import { HERO_CONTENT, CONTACT_INFO, NAV_LINKS, COMPANY_INFO } from '../constants';
import { motion, AnimatePresence } from 'framer-motion';
import SocialSidebar from './SocialSidebar';

function Hero() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [menuOpen, setMenuOpen] = useState(false);

    const slides = [
        {
            id: 1,
            image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1920&q=80'
        },
        {
            id: 2,
            image: 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=1920&q=80'
        },
        {
            id: 3,
            image: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=1920&q=80'
        }
    ];

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 6000);
        return () => clearInterval(timer);
    }, [slides.length]);

    return (
        <section id="hero" className="min-h-screen relative overflow-hidden bg-primary">
            {/* Social Sidebar */}
            <SocialSidebar />

            {/* Background Image */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 2 }}
                    className="absolute inset-0"
                >
                    <img
                        src={slides[currentSlide].image}
                        alt=""
                        className="w-full h-full object-cover"
                        style={{ filter: 'brightness(0.4) saturate(0.8)' }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-transparent" />
                </motion.div>
            </AnimatePresence>

            {/* Geometric Overlay */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-charcoal-light/50 to-transparent"
                style={{ clipPath: 'polygon(30% 0, 100% 0, 100% 100%, 0 100%)' }} />

            {/* Logo */}
            <motion.div
                className="absolute top-8 left-1/2 -translate-x-1/2 z-20 text-center"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.5 }}
            >
                <div className="text-copper text-4xl font-light tracking-[0.3em]" style={{ fontFamily: 'serif' }}>
                    AK
                </div>
                <div className="text-gray text-xs tracking-[0.5em] mt-1">MAN ✦ SPA</div>
            </motion.div>

            {/* Menu Button */}
            <motion.button
                className="absolute top-8 right-8 z-30 p-2"
                onClick={() => setMenuOpen(!menuOpen)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
            >
                <div className="flex flex-col gap-1.5">
                    <span className={`w-8 h-0.5 bg-copper transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
                    <span className={`w-8 h-0.5 bg-copper transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
                    <span className={`w-8 h-0.5 bg-copper transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
                </div>
            </motion.button>

            {/* Slide-out Menu */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        className="absolute top-20 right-8 z-20 flex flex-col gap-3"
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 50 }}
                    >
                        {NAV_LINKS.map((link, index) => (
                            <motion.a
                                key={link.id}
                                href={link.href}
                                className="menu-item text-right"
                                initial={{ opacity: 0, x: 30 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                onClick={() => setMenuOpen(false)}
                            >
                                {link.title} / {link.id === 'about' ? 'About' :
                                    link.id === 'services' ? 'Treatments' :
                                        link.id === 'pricing' ? 'Pricing' :
                                            link.id === 'team' ? 'Team' : 'Booking'}
                            </motion.a>
                        ))}
                        <motion.a
                            href="#about"
                            className="menu-item text-right"
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.5 }}
                        >
                            AK Man Spa 簡介
                        </motion.a>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Main Content */}
            <div className="relative z-10 min-h-screen flex items-center">
                <div className="max-w-4xl mx-auto px-6 lg:px-20">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.3 }}
                    >
                        {/* Subtitle */}
                        <p className="text-copper text-sm tracking-[0.3em] mb-4">
                            通往
                        </p>

                        {/* Main Title */}
                        <h1 className="heading-xl text-copper text-glow-copper mb-8">
                            歡樂的旅程
                        </h1>

                        {/* Description */}
                        <div className="max-w-xl space-y-4 text-muted leading-relaxed">
                            <p>
                                AK Man Spa 提供專為男士量身打造的按摩服務，包括深層指壓、按摩油壓和泰式放鬆，提供60、90和120分鐘的選擇以滿足您的需要。
                            </p>
                            <p>
                                我們的帥氣肌肉猛男按摩師以專業技巧，細心呵護您的身體，舒緩壓力，讓您重新找回身心平衡。
                            </p>
                            <p>
                                對於喜歡在熟悉環境中體驗的客人，我們的100分鐘「外出服務」，可以將同樣的幸福帶到您的門前。
                            </p>
                            <p className="text-copper">
                                歡迎您來 AK Man Spa，體驗我們熱情的服務，放鬆身心，重燃活力。
                            </p>
                        </div>

                        {/* CTA */}
                        <motion.div
                            className="flex flex-wrap gap-4 mt-10"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1 }}
                        >
                            <a href={`tel:${CONTACT_INFO.phone}`} className="btn-copper">
                                <Phone className="w-5 h-5" />
                                立即預約
                            </a>
                            <a href="#services" className="btn-outline">
                                探索服務
                                <ArrowRight className="w-5 h-5" />
                            </a>
                        </motion.div>
                    </motion.div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
            >
                <ChevronDown className="w-8 h-8 text-copper/50" />
            </motion.div>
        </section>
    );
}

export default Hero;
