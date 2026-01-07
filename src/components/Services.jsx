import { Hand, Droplets, Leaf, ArrowRight, Clock } from 'lucide-react';
import { SERVICES } from '../constants';
import { motion } from 'framer-motion';

const iconMap = { Hand, Droplets, Leaf };

function Services() {
    return (
        <section id="services" className="section-padding bg-charcoal relative overflow-hidden">
            {/* Subtle geometric accent */}
            <div className="absolute bottom-0 left-0 w-1/3 h-1/2"
                style={{
                    background: 'linear-gradient(45deg, rgba(201,169,110,0.05) 0%, transparent 100%)',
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
                        尊爵課程 / TREATMENTS
                    </p>
                    <h2 className="heading-lg text-copper text-glow-copper">
                        {SERVICES.title}
                    </h2>
                </motion.div>

                {/* Services Grid */}
                <div className="grid md:grid-cols-3 gap-8">
                    {SERVICES.items.map((service, index) => {
                        const IconComponent = iconMap[service.icon];
                        return (
                            <motion.div
                                key={service.id}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.15 }}
                                className="service-card group"
                            >
                                {/* Image */}
                                <div className="relative h-56 overflow-hidden">
                                    <img
                                        src={service.image}
                                        alt={service.title}
                                        className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                                        style={{ filter: 'saturate(0.8) brightness(0.8)' }}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/50 to-transparent" />

                                    {/* Icon */}
                                    <div className="absolute bottom-4 left-4 w-12 h-12 rounded border border-copper/50 bg-charcoal/80 flex items-center justify-center">
                                        <IconComponent className="w-5 h-5 text-copper" />
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-6">
                                    <h3 className="heading-md text-light mb-3">{service.title}</h3>
                                    <p className="text-muted text-sm leading-relaxed mb-4">
                                        {service.description}
                                    </p>

                                    {/* Features */}
                                    <ul className="space-y-2 mb-4">
                                        {service.features.map((feature, i) => (
                                            <li key={i} className="flex items-center gap-2 text-sm text-gray">
                                                <span className="w-1 h-1 rounded-full bg-copper" />
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>

                                    <a href="#pricing" className="btn-link text-sm">
                                        查看價格
                                        <ArrowRight className="w-4 h-4" />
                                    </a>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export default Services;
