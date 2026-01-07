import { Phone, MessageCircle, MapPin } from 'lucide-react';
import { FOOTER_CONTENT, COMPANY_INFO, CONTACT_INFO } from '../constants';

function Footer() {
    return (
        <footer className="bg-dark relative">
            {/* Copper accent line */}
            <div className="h-px w-full bg-gradient-to-r from-transparent via-copper to-transparent" />

            <div className="max-w-6xl mx-auto px-6 py-12 sm:py-16">
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
                    {/* Brand */}
                    <div className="sm:col-span-2 lg:col-span-1">
                        <div className="mb-4">
                            <span className="text-copper text-2xl tracking-[0.2em]" style={{ fontFamily: 'serif' }}>AK</span>
                            <span className="text-gray text-xs tracking-[0.3em] ml-2">MAN SPA</span>
                        </div>
                        <p className="text-muted text-sm leading-relaxed mb-6">
                            {FOOTER_CONTENT.description}
                        </p>
                        <div className="flex gap-3">
                            <a href={`tel:${CONTACT_INFO.phone}`} className="social-icon w-9 h-9">
                                <Phone className="w-4 h-4" />
                            </a>
                            <a href={CONTACT_INFO.lineUrl} target="_blank" rel="noopener noreferrer" className="social-icon w-9 h-9">
                                <MessageCircle className="w-4 h-4" />
                            </a>
                            <a href={CONTACT_INFO.mapUrl} target="_blank" rel="noopener noreferrer" className="social-icon w-9 h-9">
                                <MapPin className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-copper text-sm tracking-wider mb-4">快速連結</h4>
                        <ul className="space-y-2">
                            {FOOTER_CONTENT.links.slice(0, 4).map((link, index) => (
                                <li key={index}>
                                    <a href={link.href} className="text-muted hover:text-copper text-sm transition-colors">
                                        {link.title}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-copper text-sm tracking-wider mb-4">服務項目</h4>
                        <ul className="space-y-2">
                            <li><a href="#services" className="text-muted hover:text-copper text-sm transition-colors">深層指壓</a></li>
                            <li><a href="#services" className="text-muted hover:text-copper text-sm transition-colors">按摩油壓</a></li>
                            <li><a href="#services" className="text-muted hover:text-copper text-sm transition-colors">泰式放鬆</a></li>
                            <li><a href="#services" className="text-muted hover:text-copper text-sm transition-colors">外出服務</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-copper text-sm tracking-wider mb-4">聯絡資訊</h4>
                        <ul className="space-y-3 text-sm text-muted">
                            <li className="flex gap-2 items-start">
                                <Phone className="w-4 h-4 text-copper flex-shrink-0 mt-0.5" />
                                <span>{CONTACT_INFO.phoneDisplay}</span>
                            </li>
                            <li className="flex gap-2 items-start">
                                <MessageCircle className="w-4 h-4 text-copper flex-shrink-0 mt-0.5" />
                                <span>{CONTACT_INFO.lineId}</span>
                            </li>
                            <li className="flex gap-2 items-start">
                                <MapPin className="w-4 h-4 text-copper flex-shrink-0 mt-0.5" />
                                <span>{CONTACT_INFO.address}</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom */}
                <div className="border-t border-copper/10 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p className="text-muted/60 text-sm text-center sm:text-left">
                        {FOOTER_CONTENT.copyright}
                    </p>
                    <a href="/privacy" className="text-muted/60 hover:text-copper text-sm transition-colors">
                        隱私權政策
                    </a>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
