import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FaReact, FaHtml5, FaCss3Alt, FaPython, FaNodeJs, FaGitAlt, FaJava, FaGoogle, FaRobot } from "react-icons/fa";
import { DiMysql } from "react-icons/di";
import { TbApi } from "react-icons/tb";
import {
    SiJavascript, SiTailwindcss, SiGreensock, SiFramer, SiC, SiCplusplus,
    SiBootstrap, SiNextdotjs, SiExpress, SiReactrouter, SiNodedotjs,
    SiMongoose, SiMongodb, SiPostman, SiGithub, SiShadcnui, SiOpenai, SiGooglegemini,
} from "react-icons/si";

const skillsData = [
    {
        category: "Frontend",
        skills: [
            { name: "HTML",          icon: FaHtml5,       color: "#E34F26" },
            { name: "CSS",           icon: FaCss3Alt,     color: "#1572B6" },
            { name: "Tailwind CSS",  icon: SiTailwindcss, color: "#06B6D4" },
            { name: "JavaScript",    icon: SiJavascript,  color: "#F7DF1E" },
            { name: "React",         icon: FaReact,       color: "#61DAFB" },
            { name: "GSAP",          icon: SiGreensock,   color: "#88CE02" },
            { name: "Framer Motion", icon: SiFramer,      color: "#0055FF" },
            { name: "Bootstrap",     icon: SiBootstrap,   color: "#7952B3" },
            { name: "Shadcn UI",     icon: SiShadcnui,    color: "#111"    },
        ]
    },
    {
        category: "Backend",
        skills: [
            { name: "Node.js",       icon: FaNodeJs,      color: "#339933" },
            { name: "Express.js",    icon: SiExpress,     color: "#333"    },
            { name: "Next.js",       icon: SiNextdotjs,   color: "#111"    },
            { name: "React Router",  icon: SiReactrouter, color: "#CA4245" },
            { name: "Google Gemini", icon: SiGooglegemini,color: "#4285F4" },
            { name: "OpenAI",        icon: SiOpenai,      color: "#333"    },
            { name: "API Dev",       icon: TbApi,         color: "#333"    },
        ]
    },
    {
        category: "Database",
        skills: [
            { name: "MongoDB",   icon: SiMongodb,   color: "#47A248" },
            { name: "Mongoose",  icon: SiMongoose,  color: "#880000" },
            { name: "MySQL",     icon: DiMysql,     color: "#00758F" },
        ]
    },
    {
        category: "Languages & Tools",
        skills: [
            { name: "Git",           icon: FaGitAlt,  color: "#F05032" },
            { name: "GitHub",        icon: SiGithub,  color: "#333"    },
            { name: "Java",          icon: FaJava,    color: "#007ACC" },
            { name: "Postman",       icon: SiPostman, color: "#FF6C37" },
            { name: "C",             icon: SiC,       color: "#A8B9CC" },
            { name: "Python",        icon: FaPython,  color: "#3776AB" },
            { name: "C++",           icon: SiCplusplus,color: "#00599C"},
        ]
    }
];

const SkillsSection = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <section id="skills" ref={ref} style={{ background: "#EFEDE8", padding: "96px 0" }}>
            <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>

                {/* Section header */}
                <div style={{ borderTop: "1px solid #DEDBD4", paddingTop: 24, marginBottom: 64, display: "flex", justifyContent: "space-between" }}>
                    <span className="section-number">02 — Skills</span>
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
                        Technologies &<br /><em>tooling I use.</em>
                    </h2>

                    {/* Skills rows */}
                    <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                        {skillsData.map((group, catIdx) => (
                            <motion.div
                                key={catIdx}
                                initial={{ opacity: 0, y: 20 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.5, delay: catIdx * 0.12 }}
                                style={{
                                    display: "grid",
                                    gridTemplateColumns: "160px 1fr",
                                    gap: 32,
                                    alignItems: "start",
                                    borderTop: "1px solid #DEDBD4",
                                    padding: "28px 0",
                                }}
                                className="skills-row"
                            >
                                {/* Category label */}
                                <div>
                                    <p style={{
                                        fontFamily: "'DM Mono', monospace",
                                        fontSize: 11,
                                        color: "#999",
                                        letterSpacing: "0.1em",
                                        textTransform: "uppercase",
                                        paddingTop: 4,
                                    }}>
                                        {group.category}
                                    </p>
                                </div>

                                {/* Skill tags */}
                                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                                    {group.skills.map((skill, i) => (
                                        <motion.div
                                            key={i}
                                            className="skill-tag"
                                            whileHover={{ y: -2 }}
                                            transition={{ duration: 0.15 }}
                                        >
                                            <skill.icon size={14} style={{ color: skill.color, flexShrink: 0 }} />
                                            <span>{skill.name}</span>
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                        {/* Bottom rule */}
                        <div style={{ borderTop: "1px solid #DEDBD4" }} />
                    </div>
                </motion.div>
            </div>

            <style>{`
                @media (max-width: 640px) {
                    .skills-row {
                        grid-template-columns: 1fr !important;
                        gap: 12px !important;
                    }
                }
            `}</style>
        </section>
    );
};

export default SkillsSection;