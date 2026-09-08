import { motion } from "framer-motion";
import { Github, Linkedin, Mail, FileDown, ArrowDown } from "lucide-react";
import profilePhoto from "../assets/profile.jpg";

const HeroSection = () => {
    return (
        <section
            id="home"
            style={{
                minHeight: "100dvh",
                background: "#F5F4F0",
                paddingTop: 100,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                position: "relative",
                overflow: "hidden",
            }}
        >
            {/* Top metadata bar */}
            <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px", width: "100%" }}>

                {/* Status line */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 40 }}
                >
                    <span style={{
                        width: 7, height: 7, borderRadius: "50%", background: "#22c55e",
                        display: "inline-block", flexShrink: 0
                    }} />
                    <span style={{
                        fontFamily: "'DM Mono', monospace", fontSize: 11,
                        color: "#999", letterSpacing: "0.1em", textTransform: "uppercase"
                    }}>
                        Available for work · New Delhi, India
                    </span>
                </motion.div>

                {/* Main grid */}
                <div style={{
                    display: "grid",
                    gridTemplateColumns: "1fr",
                    gap: 48,
                    alignItems: "center",
                }}
                    className="hero-grid"
                >
                    {/* Text content */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.1 }}
                    >
                        <p style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: 13,
                            fontWeight: 500,
                            color: "#999",
                            letterSpacing: "0.12em",
                            textTransform: "uppercase",
                            marginBottom: 16,
                        }}>
                            Full-Stack Developer & AI Integrator
                        </p>

                        <h1 style={{
                            fontFamily: "'DM Serif Display', Georgia, serif",
                            fontSize: "clamp(52px, 8vw, 100px)",
                            lineHeight: 1.0,
                            fontWeight: 400,
                            color: "#111",
                            letterSpacing: "-0.02em",
                            marginBottom: 32,
                        }}>
                            Saurav<br />Anand
                        </h1>

                        <p style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: 16,
                            lineHeight: 1.7,
                            color: "#666",
                            maxWidth: 440,
                            marginBottom: 40,
                        }}>
                            Building scalable applications using React.js, Node.js, and MongoDB.
                            Specialized in real-time systems and AI integrations.
                        </p>

                        {/* CTA Buttons */}
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 48 }}>
                            <a href="#projects" className="btn-primary">
                                View Projects
                            </a>
                            <a href="#contact" className="btn-ghost">
                                Contact Me
                            </a>
                            <a
                                href="https://drive.google.com/file/d/1ZttY9w_HK-0643P2g6EoTbyI_fzYoD69/view?usp=sharing"
                                className="btn-ghost"
                                style={{ gap: 6 }}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <FileDown size={15} />
                                Resume
                            </a>
                        </div>

                        {/* Social links */}
                        <div style={{ display: "flex", gap: 16 }}>
                            {[
                                { Icon: Github,   href: "https://github.com/isauravanand",                         label: "GitHub" },
                                { Icon: Linkedin, href: "https://www.linkedin.com/in/saurav-anand-257037251/",     label: "LinkedIn" },
                                { Icon: Mail,     href: "mailto:Sauravanand1608@gmail.com",                        label: "Email" },
                            ].map(({ Icon, href, label }) => (
                                <a
                                    key={label}
                                    href={href}
                                    aria-label={label}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{
                                        width: 40, height: 40,
                                        border: "1px solid #DEDBD4",
                                        borderRadius: 6,
                                        display: "flex", alignItems: "center", justifyContent: "center",
                                        color: "#555",
                                        transition: "border-color 0.2s, color 0.2s, background 0.2s",
                                        textDecoration: "none",
                                    }}
                                    onMouseEnter={e => { e.currentTarget.style.borderColor = "#111"; e.currentTarget.style.color = "#111"; e.currentTarget.style.background = "#EFEDE8"; }}
                                    onMouseLeave={e => { e.currentTarget.style.borderColor = "#DEDBD4"; e.currentTarget.style.color = "#555"; e.currentTarget.style.background = "transparent"; }}
                                >
                                    <Icon size={17} />
                                </a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Profile photo */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        style={{ display: "flex", justifyContent: "center" }}
                        className="hero-photo-col"
                    >
                        <div style={{
                            width: "min(340px, 80vw)",
                            aspectRatio: "1 / 1",
                            border: "1px solid #DEDBD4",
                            borderRadius: 8,
                            overflow: "hidden",
                            background: "#EFEDE8",
                        }}>
                            <img
                                src={profilePhoto}
                                alt="Saurav Anand"
                                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }}
                            />
                        </div>
                    </motion.div>
                </div>

                {/* Bottom divider + scroll hint */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    style={{
                        marginTop: 64,
                        borderTop: "1px solid #DEDBD4",
                        paddingTop: 24,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                    }}
                >
                    <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: "#999", letterSpacing: "0.1em" }}>
                        MERN · AI · Real-Time Systems
                    </span>
                    <span style={{ display: "flex", alignItems: "center", gap: 6, fontFamily: "'DM Mono', monospace", fontSize: 11, color: "#999", letterSpacing: "0.08em" }}>
                        Scroll <ArrowDown size={12} />
                    </span>
                </motion.div>
            </div>

            {/* Responsive style */}
            <style>{`
                @media (min-width: 768px) {
                    .hero-grid {
                        grid-template-columns: 1fr 1fr !important;
                    }
                    .hero-photo-col {
                        order: 2;
                    }
                }
                @media (max-width: 767px) {
                    .hero-photo-col {
                        order: -1;
                    }
                }
            `}</style>
        </section>
    );
};

export default HeroSection;