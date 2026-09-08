import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Globe, Layers, Sparkles, Server, Palette, Database } from "lucide-react";

const services = [
    {
        icon: Globe,
        title: "Web Development",
        description: "High-performance, responsive websites built with Next.js and Tailwind CSS for optimal SEO and user experience.",
    },
    {
        icon: Layers,
        title: "Full-Stack Apps",
        description: "End-to-end MERN stack solutions with robust architectures, secure authentication, and real-time capabilities.",
    },
    {
        icon: Sparkles,
        title: "AI Integration",
        description: "Embedding intelligent features using OpenAI & Gemini APIs to create smart, context-aware web applications.",
    },
    {
        icon: Server,
        title: "API Development",
        description: "Designing secure, scalable RESTful APIs with comprehensive documentation and automated testing.",
    },
    {
        icon: Palette,
        title: "UI/UX Engineering",
        description: "Translating complex designs into pixel-perfect, interactive code using Framer Motion and GSAP.",
    },
    {
        icon: Database,
        title: "Database Design",
        description: "Optimized schema design for MongoDB and SQL databases ensuring data integrity and fast query performance.",
    },
];

const ServicesSection = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <section id="services" ref={ref} style={{ background: "#F5F4F0", padding: "96px 0" }}>
            <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>

                {/* Section header */}
                <div style={{ borderTop: "1px solid #DEDBD4", paddingTop: 24, marginBottom: 64 }}>
                    <span className="section-number">05 — Services</span>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 64, flexWrap: "wrap", gap: 24 }}>
                        <h2 style={{
                            fontFamily: "'DM Serif Display', Georgia, serif",
                            fontSize: "clamp(36px, 4vw, 60px)",
                            fontWeight: 400,
                            color: "#111",
                            letterSpacing: "-0.02em",
                            lineHeight: 1.1,
                        }}>
                            What I<br /><em>offer.</em>
                        </h2>
                        <p style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: 14,
                            color: "#777",
                            maxWidth: 320,
                            lineHeight: 1.7,
                        }}>
                            Transforming concepts into high-quality digital products with a focus on performance and scalability.
                        </p>
                    </div>

                    {/* Services grid */}
                    <div style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                        gap: 1,
                        border: "1px solid #DEDBD4",
                        borderRadius: 8,
                        overflow: "hidden",
                    }}>
                        {services.map((service, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0 }}
                                animate={isInView ? { opacity: 1 } : {}}
                                transition={{ duration: 0.4, delay: idx * 0.08 }}
                                style={{
                                    padding: "32px",
                                    background: "#F5F4F0",
                                    borderRight: "1px solid #DEDBD4",
                                    borderBottom: "1px solid #DEDBD4",
                                    transition: "background 0.2s",
                                    cursor: "default",
                                    position: "relative",
                                }}
                                onMouseEnter={e => e.currentTarget.style.background = "#EFEDE8"}
                                onMouseLeave={e => e.currentTarget.style.background = "#F5F4F0"}
                            >
                                {/* Top: icon + arrow */}
                                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
                                    <div style={{
                                        width: 40, height: 40,
                                        border: "1px solid #DEDBD4",
                                        borderRadius: 6,
                                        display: "flex", alignItems: "center", justifyContent: "center",
                                        color: "#555",
                                    }}>
                                        <service.icon size={18} />
                                    </div>
                                    <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 18, color: "#999", lineHeight: 1 }}>↗</span>
                                </div>

                                <h3 style={{
                                    fontFamily: "'Inter', sans-serif",
                                    fontSize: 15,
                                    fontWeight: 600,
                                    color: "#111",
                                    marginBottom: 8,
                                    letterSpacing: "-0.01em",
                                }}>
                                    {service.title}
                                </h3>
                                <p style={{
                                    fontFamily: "'Inter', sans-serif",
                                    fontSize: 13,
                                    lineHeight: 1.7,
                                    color: "#777",
                                }}>
                                    {service.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ServicesSection;