import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const AboutSection = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <section id="about" ref={ref} style={{ background: "#F5F4F0", padding: "96px 0" }}>
            <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>

                {/* Top rule + section number */}
                <div style={{ borderTop: "1px solid #DEDBD4", paddingTop: 24, marginBottom: 64, display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <span className="section-number">01 — About</span>
                </div>

                {/* Editorial two-column layout */}
                <motion.div
                    initial={{ opacity: 0, y: 32 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7 }}
                    style={{
                        display: "grid",
                        gridTemplateColumns: "1fr",
                        gap: 48,
                    }}
                    className="about-grid"
                >
                    {/* Left: Big heading */}
                    <div>
                        <h2 style={{
                            fontFamily: "'DM Serif Display', Georgia, serif",
                            fontSize: "clamp(40px, 5vw, 72px)",
                            fontWeight: 400,
                            lineHeight: 1.1,
                            color: "#111",
                            letterSpacing: "-0.02em",
                            marginBottom: 0,
                        }}>
                            Building things<br />
                            <em>that matter.</em>
                        </h2>
                    </div>

                    {/* Right: bio text */}
                    <div style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
                        <p style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: 16,
                            lineHeight: 1.8,
                            color: "#555",
                            marginBottom: 24,
                        }}>
                            I'm a <strong style={{ color: "#111", fontWeight: 600 }}>Full-Stack MERN Developer</strong> designing intelligent, future-ready web platforms. I don't just ship features — I architect systems built to scale with real users in mind.
                        </p>
                        <p style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: 16,
                            lineHeight: 1.8,
                            color: "#555",
                            marginBottom: 40,
                        }}>
                            Currently a Computer Science student at MAIT, New Delhi, transforming ambitious ideas into production-grade applications — leveraging AI to push the limits of modern SaaS, automation, and performance engineering.
                        </p>

                        {/* Key facts */}
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, borderTop: "1px solid #DEDBD4", paddingTop: 32 }}>
                            {[
                                { label: "Degree",    value: "B.Tech · Computer Science" },
                                { label: "Institute", value: "MAIT, New Delhi" },
                                { label: "Diploma",   value: "DSEU · CGPA 8.23" },
                                { label: "Focus",     value: "MERN + AI Integration" },
                            ].map(({ label, value }) => (
                                <div key={label}>
                                    <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: "#999", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>{label}</p>
                                    <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 500, color: "#111" }}>{value}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>

            <style>{`
                @media (min-width: 768px) {
                    .about-grid {
                        grid-template-columns: 1fr 1fr !important;
                        align-items: end;
                    }
                }
            `}</style>
        </section>
    );
};

export default AboutSection;