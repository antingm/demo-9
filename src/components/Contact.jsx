import { Phone, MessageCircle, MapPin, Clock, Mail } from 'lucide-react';
import { CONTACT_INFO, COMPANY_INFO } from '../constants';
import { motion } from 'framer-motion';

function Contact() {
    return (
        <section id="contact" className="section-padding bg-primary relative overflow-hidden">
            {/* Geometric accent */}
            <div className="absolute bottom-0 right-0 w-1/2 h-2/3"
                style={{
                    background: 'linear-gradient(135deg, #2a2a2a 0%, #1e1e1e 100%)',
                    clipPath: 'polygon(30% 0, 100% 20%, 100% 100%, 0 100%)'
                }} />

            <div className="max-w-6xl mx-auto relative z-10">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <p className="text-copper text-sm tracking-[0.3em] mb-3">
                        LINE 預約 / BOOKING
                    </p>
                    <h2 className="heading-lg text-copper text-glow-copper">
                        預約諮詢
                    </h2>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="space-y-4"
                    >
                        {/* Phone */}
                        <a
                            href={`tel:${CONTACT_INFO.phone}`}
                            className="flex items-center gap-4 p-5 rounded border border-copper/20 bg-charcoal/50 transition-all duration-300 hover:border-copper/50 hover:bg-charcoal group"
                        >
                            <div className="w-12 h-12 rounded border border-copper/50 flex items-center justify-center group-hover:bg-copper group-hover:border-copper transition-all">
                                <Phone className="w-5 h-5 text-copper group-hover:text-primary" />
                            </div>
                            <div>
                                <div className="text-muted text-sm mb-1">電話預約</div>
                                <div className="text-light text-lg">{CONTACT_INFO.phoneDisplay}</div>
                            </div>
                        </a>

                        {/* LINE */}
                        <a
                            href={CONTACT_INFO.lineUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-4 p-5 rounded border border-copper/20 bg-charcoal/50 transition-all duration-300 hover:border-copper/50 hover:bg-charcoal group"
                        >
                            <div className="w-12 h-12 rounded border border-copper/50 flex items-center justify-center group-hover:bg-copper group-hover:border-copper transition-all">
                                <MessageCircle className="w-5 h-5 text-copper group-hover:text-primary" />
                            </div>
                            <div>
                                <div className="text-muted text-sm mb-1">LINE 預約</div>
                                <div className="text-light text-lg">{CONTACT_INFO.lineId}</div>
                            </div>
                        </a>

                        {/* Address */}
                        <a
                            href={CONTACT_INFO.mapUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-4 p-5 rounded border border-copper/20 bg-charcoal/50 transition-all duration-300 hover:border-copper/50 hover:bg-charcoal group"
                        >
                            <div className="w-12 h-12 rounded border border-copper/50 flex items-center justify-center group-hover:bg-copper group-hover:border-copper transition-all">
                                <MapPin className="w-5 h-5 text-copper group-hover:text-primary" />
                            </div>
                            <div>
                                <div className="text-muted text-sm mb-1">地址</div>
                                <div className="text-light">{CONTACT_INFO.address}</div>
                            </div>
                        </a>

                        {/* Hours */}
                        <div className="flex items-center gap-4 p-5 rounded border border-copper/20 bg-charcoal/50">
                            <div className="w-12 h-12 rounded border border-copper/50 flex items-center justify-center">
                                <Clock className="w-5 h-5 text-copper" />
                            </div>
                            <div>
                                <div className="text-muted text-sm mb-1">營業時間</div>
                                <div className="text-light">{CONTACT_INFO.serviceHours}</div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Map */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <div className="rounded overflow-hidden border border-copper/20 h-full min-h-[400px]">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3614.7!2d121.5!3d25.04!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDAyJzI0LjAiTiAxMjHCsDMwJzAwLjAiRQ!5e0!3m2!1szh-TW!2stw!4v1704067200000!5m2!1szh-TW!2stw"
                                width="100%"
                                height="100%"
                                style={{ border: 0, minHeight: '400px', filter: 'saturate(0.5) brightness(0.8)' }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="地圖"
                            ></iframe>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

export default Contact;
