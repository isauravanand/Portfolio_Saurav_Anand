import React, { useRef } from "react";
import { color, motion, useInView } from "framer-motion";
import { FaReact, FaHtml5, FaCss3Alt, FaPython, FaNodeJs, FaGitAlt, FaJava, FaGoogle, FaRobot } from "react-icons/fa";
import { DiMysql } from "react-icons/di"
import { TbApi } from "react-icons/tb";
import {
    SiJavascript,
    SiTailwindcss,
    SiGreensock,
    SiFramer,
    SiC,
    SiCplusplus,
    SiBootstrap,
    SiNextdotjs,
    SiExpress,
    SiReactrouter,
    SiNodedotjs,
    SiMongoose,
    SiMongodb,
    SiOracle,
    SiPostman,
    SiGithub,
    SiShadcnui,
    SiOpenai,
    SiGooglegemini,

} from "react-icons/si";

const skillsData = [
    {
        category: "FRONTEND",
        skills: [
            { name: "HTML", icon: FaHtml5, color: "#E34F26" },
            { name: "CSS", icon: FaCss3Alt, color: "#1572B6" },
            { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
            { name: "Javascript", icon: SiJavascript, color: "#F7DF1E" },
            { name: "React", icon: FaReact, color: "#61DAFB" },
            { name: "GSAP", icon: SiGreensock, color: "#88CE02" },
            { name: "Framer Motion", icon: SiFramer, color: "#0055FF" },
            { name: "Bootstrap", icon: SiBootstrap, color: "#7952B3" },
            { name: "ShadCn UI", icon: SiShadcnui, color: "#fff" }
        ]
    },
    {
        category: "BACKEND",
        skills: [
            { name: "Node.js", icon: FaNodeJs, color: "#339933" },
            { name: "Express.js", icon: SiExpress, color: "#ffffff" },
            { name: "Next.js", icon: SiNextdotjs, color: "#000000" },
            { name: "React Router", icon: SiReactrouter, color: "#CA4245" },
            { name: "Nodemon", icon: SiNodedotjs, color: "#76D04B" },
            { name: "Google Gemini", icon: FaGoogle, color: "orange" },
            { name: "Open AI ", icon: SiOpenai, color: "White" },
            { name: "API Development", icon: TbApi, color: "orange" },
            { name: "Gen AI", icon: SiGooglegemini, color: "yellow" },
        ]
    },
    {
        category: "DATABASE",
        skills: [
            { name: "Mongoose", icon: SiMongoose, color: "#880000" },
            { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
            { name: "MySQL", icon: DiMysql, color: "#fff" },
        ]
    },
    {
        category: "Language & Tools",
        skills: [
            { name: "Git", icon: FaGitAlt, color: "#F05032" },
            { name: "GitHub", icon: SiGithub, color: "#ffffff" },
            { name: "Java", icon: FaJava, color: "#007ACC" },
            { name: "Postman", icon: SiPostman, color: "#FF6C37" },
            { name: "C", icon: SiC, color: "#A8B9CC" },
            { name: "Python", icon: FaPython, color: "#3776AB" },
            { name: "C++", icon: SiCplusplus, color: "#00599C" },
            { name: "AI Integration", icon: FaRobot, color: "#FF69B4" },
        ]
    }
];

const SkillItem = ({ skill, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            viewport={{ once: true }}
            whileHover={{ y: -5, scale: 1.02 }}
            className="flex items-center gap-3 md:gap-4 p-3 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 hover:bg-white/[0.08] transition-all group"
        >
            <div className="p-2 rounded-lg bg-white/5 group-hover:bg-white/10 transition-colors">
                <skill.icon size={24} style={{ color: skill.color }} />
            </div>
            <span className="text-gray-300 font-medium text-sm md:text-base group-hover:text-white transition-colors">
                {skill.name}
            </span>
        </motion.div>
    );
};

const SkillsSection = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section id="skills" className="py-16 md:py-24 relative overflow-hidden" ref={ref}>
            <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-violet-600/10 blur-[120px] rounded-full opacity-30 pointer-events-none" />

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                {/* HEADER */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col items-center mb-10 md:mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-black text-white tracking-tighter mb-4 text-center">
                        MY <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">SKILLS</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-full shadow-[0_0_20px_rgba(139,92,246,0.6)]" />
                </motion.div>

                {/* SKILLS GRID STRUCTURE */}
                {/* Reduced gap from gap-16 to gap-10 on mobile */}
                <div className="flex flex-col gap-10 md:gap-16 max-w-6xl mx-auto">
                    {skillsData.map((categoryGroup, catIndex) => (
                        <div key={catIndex} className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start border-b border-white/5 pb-8 md:pb-12 last:border-0">

                            {/* Category Label */}
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: catIndex * 0.1 }}
                                className="md:col-span-3"
                            >
                                {/* Adjusted text size and sticky behavior */}
                                <h3 className="text-lg md:text-xl font-bold tracking-wider text-gray-400 uppercase sticky top-24">
                                    {categoryGroup.category}
                                </h3>
                            </motion.div>

                            {/* Skills Items */}
                            <div className="md:col-span-9 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                                {categoryGroup.skills.map((skill, index) => (
                                    <SkillItem key={index} skill={skill} index={index} />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SkillsSection;