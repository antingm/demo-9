import { TEAM } from '../constants';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

function Team() {
    return (
        <section id="team" className="section-padding bg-charcoal relative overflow-hidden">
            {/* Subtle accent */}
            <div className="absolute top-0 left-0 w-1/4 h-full"
                style={{
                    background: 'linear-gradient(180deg, rgba(201,169,110,0.03) 0%, transparent 100%)',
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
                        優質團隊 / TEAM
                    </p>
                    <h2 className="heading-lg text-copper text-glow-copper">
                        專業按摩師
                    </h2>
                </motion.div>

                {/* Team Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {TEAM.members.map((member, index) => (
                        <motion.div
                            key={member.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.15 }}
                            className="team-card group"
                        >
                            {/* Image */}
                            <div className="relative overflow-hidden">
                                <img
                                    src={member.image}
                                    alt={member.name}
                                    className="w-full h-80 object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent" />

                                {/* Rating overlay */}
                                <div className="absolute bottom-4 left-4 flex items-center gap-1">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="w-3 h-3 text-copper fill-copper" />
                                    ))}
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6 text-center">
                                <h3 className="text-xl font-medium text-light mb-1">{member.name}</h3>
                                <p className="text-copper text-sm mb-2">{member.title}</p>
                                <p className="text-muted text-sm mb-3">{member.specialty}</p>
                                <span className="badge badge-copper text-xs">
                                    {member.experience}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Team;
