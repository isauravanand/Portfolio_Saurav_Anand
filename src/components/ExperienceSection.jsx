import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const experiences = [
    {
        title: "Frontend Developer Intern",
        company: "Internpluss",
        location: "Remote, New Delhi",
        period: "Jul 2024 – Sep 2024",
        type: "Internship",
        highlights: [
            "Built and deployed the company's message module using React.js",
            "Improved engagement and internal communication efficiency",
            "Conducted QA testing and identified 15+ critical bugs",
            "Automated web data extraction using ChatGPT (60% time reduction)",
            "Collaborated with cross-functional teams on responsive UI components",
        ],
    },
];

const ExperienceSection = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <section id="experience" ref={ref} style={{ background: "#F5F4F0", padding: "96px 0" }}>
            <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>

                {/* Section header */}
                <div style={{ borderTop: "1px solid #DEDBD4", paddingTop: 24, marginBottom: 64 }}>
                    <span className="section-number">03 — Experience</span>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <h2 style={{
                        fontFamily: "'DM Serif Display', Georgia, serif",
                        fontSize: "clamp(36px, 4vw, 60px)",
                        fontWeight: 400,
                        color: "#111",
                        letterSpacing: "-0.02em",
                        marginBottom: 64,
                        lineHeight: 1.1,
                    }}>
                        Where I've<br /><em>worked.</em>
                    </h2>

                    {/* Experience entries */}
                    <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                        {experiences.map((exp, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.5, delay: idx * 0.15 }}
                                style={{
                                    borderTop: "1px solid #DEDBD4",
                                    padding: "40px 0",
                                }}
                            >
                                <div
                                    style={{
                                        display: "grid",
                                        gridTemplateColumns: "220px 1fr",
                                        gap: 48,
                                    }}
                                    className="exp-grid"
                                >
                                    {/* Left: meta */}
                                    <div>
                                        <p style={{
                                            fontFamily: "'DM Mono', monospace",
                                            fontSize: 11,
                                            color: "#999",
                                            letterSpacing: "0.08em",
                                            textTransform: "uppercase",
                                            marginBottom: 12,
                                        }}>
                                            {exp.period}
                                        </p>
                                        <p style={{
                                            fontFamily: "'Inter', sans-serif",
                                            fontSize: 13,
                                            color: "#999",
                                            marginBottom: 4,
                                        }}>
                                            {exp.company}
                                        </p>
                                        <span style={{
                                            fontFamily: "'Inter', sans-serif",
                                            fontSize: 11,
                                            fontWeight: 600,
                                            color: "#999",
                                            textTransform: "uppercase",
                                            letterSpacing: "0.1em",
                                            border: "1px solid #DEDBD4",
                                            padding: "2px 8px",
                                            borderRadius: 2,
                                        }}>
                                            {exp.type}
                                        </span>
                                    </div>

                                    {/* Right: role + highlights */}
                                    <div>
                                        <h3 style={{
                                            fontFamily: "'Inter', sans-serif",
                                            fontSize: 20,
                                            fontWeight: 600,
                                            color: "#111",
                                            marginBottom: 8,
                                            letterSpacing: "-0.01em",
                                        }}>
                                            {exp.title}
                                        </h3>
                                        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#999", marginBottom: 24 }}>
                                            {exp.location}
                                        </p>

                                        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 12 }}>
                                            {exp.highlights.map((h, i) => (
                                                <li key={i} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                                                    <span style={{
                                                        flexShrink: 0,
                                                        marginTop: 8,
                                                        width: 4, height: 4,
                                                        borderRadius: "50%",
                                                        background: "#999",
                                                        display: "block",
                                                    }} />
                                                    <p style={{
                                                        fontFamily: "'Inter', sans-serif",
                                                        fontSize: 14,
                                                        lineHeight: 1.7,
                                                        color: "#555",
                                                    }}>
                                                        {h}
                                                    </p>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                        <div style={{ borderTop: "1px solid #DEDBD4" }} />
                    </div>
                </motion.div>
            </div>

            <style>{`
                @media (max-width: 640px) {
                    .exp-grid {
                        grid-template-columns: 1fr !important;
                        gap: 16px !important;
                    }
                }
            `}</style>
        </section>
    );
};

export default ExperienceSection;