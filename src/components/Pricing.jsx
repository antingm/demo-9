import { Check, Phone, Star, Clock } from 'lucide-react';
import { PRICING, CONTACT_INFO } from '../constants';
import { motion } from 'framer-motion';

function Pricing() {
    return (
        <section id="pricing" className="section-padding bg-primary relative overflow-hidden">
            {/* Geometric accent */}
            <div className="absolute top-0 right-0 w-1/2 h-full"
                style={{
                    background: 'linear-gradient(135deg, #2a2a2a 0%, #1e1e1e 100%)',
                    clipPath: 'polygon(40% 0, 100% 0, 100% 100%, 20% 100%)'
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
                        價格方案 / PRICING
                    </p>
                    <h2 className="heading-lg text-copper text-glow-copper">
                        選擇您的療程
                    </h2>
                </motion.div>

                {/* Pricing Cards */}
                <div className="grid md:grid-cols-3 gap-8 items-start">
                    {PRICING.plans.map((plan, index) => (
                        <motion.div
                            key={plan.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.15 }}
                            className={plan.popular ? 'price-card-featured' : 'price-card'}
                        >
                            {/* Popular Badge */}
                            {plan.popular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-copper text-primary text-xs font-medium tracking-wider rounded">
                                    ★ 推薦方案
                                </div>
                            )}

                            {/* Duration */}
                            <div className="flex items-center gap-2 mb-4">
                                <Clock className="w-5 h-5 text-copper" />
                                <span className="text-copper tracking-wider">{plan.durationLabel}</span>
                            </div>

                            {/* Price */}
                            <div className="mb-6">
                                <span className="text-5xl font-light text-light">{plan.priceLabel}</span>
                            </div>

                            {/* Description */}
                            <p className="text-muted text-sm mb-6">
                                {plan.description}
                            </p>

                            {/* Features */}
                            <ul className="space-y-3 mb-8">
                                {plan.features.map((feature, i) => (
                                    <li key={i} className="flex items-start gap-3 text-sm text-gray">
                                        <Check className="w-4 h-4 text-copper flex-shrink-0 mt-0.5" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            {/* CTA */}
                            <a
                                href={`tel:${CONTACT_INFO.phone}`}
                                className={plan.popular ? 'btn-copper w-full' : 'btn-primary w-full'}
                            >
                                <Phone className="w-5 h-5" />
                                立即預約
                            </a>
                        </motion.div>
                    ))}
                </div>

                {/* Note */}
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                    className="text-center text-muted text-sm mt-12"
                >
                    ✦ 外出服務 100 分鐘另計 ✦ 歡迎電話或 LINE 預約諮詢
                </motion.p>
            </div>
        </section>
    );
}

export default Pricing;
