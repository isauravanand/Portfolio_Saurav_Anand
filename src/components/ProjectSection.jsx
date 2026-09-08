import { motion } from "framer-motion";
import { Github, ExternalLink, ArrowRight } from "lucide-react";

const projects = [
    {
        title: "Nexfolio — AI Resume Builder",
        description: "An AI-powered platform that generates professional resumes instantly. Features real-time previews, PDF export, and AI content suggestions powered by Gemini.",
        image: "https://res.cloudinary.com/doy1a2ods/image/upload/v1767374711/676c4e38-e95d-4c2b-9c2d-c96d10e62aac.png",
        tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Gemini API", "Vercel"],
        github: "https://github.com/isauravanand/NexFolio",
        demo: null,
    },
    {
        title: "SnapText — Real-Time Chat",
        description: "Real-time chat application enabling seamless one-to-one and group messaging using WebSockets, with user authentication and presence indicators.",
        image: "https://res.cloudinary.com/doy1a2ods/image/upload/v1767375618/ecc9de1d-b2d4-46ce-b08f-39c2e4aa857a.png",
        tags: ["React.js", "Node.js", "Express.js", "Socket.io", "MongoDB"],
        github: "https://github.com/isauravanand/snap-text",
        demo: null,
    },
    {
        title: "Wanderlust — Hotel Listings",
        description: "Full-stack hotel listing and rental platform. Users can browse, list, and manage properties with per-night pricing, image uploads, and reviews.",
        image: "https://res.cloudinary.com/doy1a2ods/image/upload/v1767375870/3b9a9faa-b44a-4854-8a41-dad06adeae74.png",
        tags: ["EJS", "Bootstrap", "Node.js", "Express.js", "Passport.js", "Cloudinary"],
        github: "https://github.com/isauravanand/Wanderlust",
        demo: null,
    },
];

const ProjectsSection = () => {
    return (
        <section id="projects" style={{ background: "#EFEDE8", padding: "96px 0" }}>
            <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>

                {/* Section header */}
                <div style={{ borderTop: "1px solid #DEDBD4", paddingTop: 24, marginBottom: 64 }}>
                    <span className="section-number">04 — Projects</span>
                </div>

                <div style={{ marginBottom: 64 }}>
                    <h2 style={{
                        fontFamily: "'DM Serif Display', Georgia, serif",
                        fontSize: "clamp(36px, 4vw, 60px)",
                        fontWeight: 400,
                        color: "#111",
                        letterSpacing: "-0.02em",
                        lineHeight: 1.1,
                    }}>
                        Selected<br /><em>work.</em>
                    </h2>
                </div>

                {/* Projects grid */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                        gap: 24,
                        marginBottom: 48,
                    }}
                >
                    {projects.map((project, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            style={{
                                background: "#F5F4F0",
                                border: "1px solid #DEDBD4",
                                borderRadius: 8,
                                overflow: "hidden",
                                display: "flex",
                                flexDirection: "column",
                                transition: "box-shadow 0.25s, border-color 0.25s, transform 0.25s",
                                cursor: "default",
                            }}
                            whileHover={{ y: -4, boxShadow: "0 8px 32px rgba(0,0,0,0.08)", borderColor: "#aaa" }}
                        >
                            {/* Image */}
                            <div style={{ width: "100%", height: 200, overflow: "hidden", flexShrink: 0 }}>
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.4s" }}
                                    onMouseEnter={e => e.target.style.transform = "scale(1.04)"}
                                    onMouseLeave={e => e.target.style.transform = "scale(1)"}
                                />
                            </div>

                            {/* Content */}
                            <div style={{ padding: "24px", display: "flex", flexDirection: "column", flex: 1 }}>
                                <h3 style={{
                                    fontFamily: "'Inter', sans-serif",
                                    fontSize: 17,
                                    fontWeight: 600,
                                    color: "#111",
                                    letterSpacing: "-0.01em",
                                    marginBottom: 8,
                                }}>
                                    {project.title}
                                </h3>

                                <p style={{
                                    fontFamily: "'Inter', sans-serif",
                                    fontSize: 13,
                                    lineHeight: 1.7,
                                    color: "#666",
                                    marginBottom: 16,
                                    flex: 1,
                                }}>
                                    {project.description}
                                </p>

                                {/* Tags */}
                                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 20 }}>
                                    {project.tags.map((tag, i) => (
                                        <span key={i} style={{
                                            fontFamily: "'DM Mono', monospace",
                                            fontSize: 10,
                                            color: "#888",
                                            border: "1px solid #DEDBD4",
                                            borderRadius: 2,
                                            padding: "2px 8px",
                                            letterSpacing: "0.04em",
                                        }}>
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                {/* Actions */}
                                <div style={{ display: "flex", gap: 12, borderTop: "1px solid #DEDBD4", paddingTop: 16 }}>
                                    {project.demo && (
                                        <a
                                            href={project.demo}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            style={{ display: "flex", alignItems: "center", gap: 5, fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#555", textDecoration: "none", fontWeight: 500, transition: "color 0.2s" }}
                                            onMouseEnter={e => e.currentTarget.style.color = "#111"}
                                            onMouseLeave={e => e.currentTarget.style.color = "#555"}
                                        >
                                            <ExternalLink size={14} /> Live Demo
                                        </a>
                                    )}
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={{ display: "flex", alignItems: "center", gap: 5, fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#555", textDecoration: "none", fontWeight: 500, transition: "color 0.2s", marginLeft: project.demo ? "auto" : 0 }}
                                        onMouseEnter={e => e.currentTarget.style.color = "#111"}
                                        onMouseLeave={e => e.currentTarget.style.color = "#555"}
                                    >
                                        <Github size={14} /> GitHub
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* See More */}
                <div style={{ display: "flex", justifyContent: "center" }}>
                    <a
                        href="https://github.com/isauravanand?tab=repositories"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-ghost"
                        style={{ display: "flex", alignItems: "center", gap: 8 }}
                    >
                        See all projects on GitHub <ArrowRight size={15} />
                    </a>
                </div>

            </div>
        </section>
    );
};

export default ProjectsSection;