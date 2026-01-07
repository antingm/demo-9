import { Users, Sparkles, Heart, ArrowRight } from 'lucide-react';
import { ABOUT_CONTENT } from '../constants';
import { motion } from 'framer-motion';

const iconMap = { Users, Sparkles, Heart };

function About() {
    return (
        <section id="about" className="section-padding bg-primary relative overflow-hidden">
            {/* Geometric Background */}
            <div className="absolute top-0 right-0 w-2/3 h-full"
                style={{
                    background: 'linear-gradient(135deg, #2a2a2a 0%, #1e1e1e 100%)',
                    clipPath: 'polygon(20% 0, 100% 0, 100% 100%, 0 100%)'
                }} />
            <div className="absolute top-10 right-10 w-1/2 h-4/5"
                style={{
                    background: 'linear-gradient(145deg, #3d3d3d 0%, #2d2d2d 100%)',
                    clipPath: 'polygon(25% 0, 100% 0, 75% 100%, 0 100%)'
                }} />

            <div className="max-w-6xl mx-auto relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Content Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                    >
                        <p className="text-copper text-sm tracking-[0.3em] mb-3">
                            關於我們
                        </p>
                        <h2 className="heading-lg text-copper text-glow-copper mb-8">
                            {ABOUT_CONTENT.title.replace('關於 ', '')}
                        </h2>

                        <p className="text-muted leading-relaxed mb-6">
                            {ABOUT_CONTENT.description}
                        </p>

                        {/* Features */}
                        <div className="grid grid-cols-3 gap-4 mb-10">
                            {ABOUT_CONTENT.features.map((feature, index) => {
                                const IconComponent = iconMap[feature.icon];
                                return (
                                    <motion.div
                                        key={feature.id}
                                        className="text-center p-4"
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.2 + index * 0.1 }}
                                    >
                                        <div className="w-12 h-12 mx-auto mb-3 rounded border border-copper/30 flex items-center justify-center">
                                            <IconComponent className="w-5 h-5 text-copper" />
                                        </div>
                                        <h4 className="text-light text-sm font-medium mb-1">{feature.title}</h4>
                                        <p className="text-muted text-xs">{feature.description}</p>
                                    </motion.div>
                                );
                            })}
                        </div>

                        <a href={ABOUT_CONTENT.ctaHref} className="btn-link">
                            了解更多
                            <ArrowRight className="w-4 h-4" />
                        </a>
                    </motion.div>

                    {/* Image Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="relative hidden lg:block"
                    >
                        <div className="relative rounded overflow-hidden border border-copper/20">
                            <img
                                src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600&h=500&fit=crop"
                                alt="環境"
                                className="w-full h-[500px] object-cover"
                                style={{ filter: 'saturate(0.9) brightness(0.9)' }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent" />
                        </div>

                        {/* Floating Badge */}
                        <motion.div
                            className="absolute -bottom-6 -left-6 p-6 rounded"
                            style={{
                                background: 'linear-gradient(135deg, #2a2a2a 0%, #1e1e1e 100%)',
                                border: '1px solid rgba(201, 169, 110, 0.3)',
                            }}
                            initial={{ opacity: 0, scale: 0 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.5, type: "spring" }}
                        >
                            <div className="text-4xl font-light text-copper">10+</div>
                            <div className="text-muted text-sm">年專業經驗</div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

export default About;
