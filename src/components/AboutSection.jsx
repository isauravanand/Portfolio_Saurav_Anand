import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Sparkles, Terminal, Code2, Cpu } from "lucide-react";

const education = [
    {
        degree: "B.Tech in Computer Science",
        institution: "Maharaja Agrasen Institute of Technology",
        location: "New Delhi",
        period: "2025 – 2028",
        details: "Currently Pursuing",
        icon: <Cpu size={20} />
    },
    {
        degree: "Diploma in Computer Engineering",
        institution: "DSEU",
        location: "New Delhi",
        period: "2022 – 2025",
        details: "CGPA: 8.23 / 10",
        icon: <Terminal size={20} />
    },
    {
        degree: "Class X (CBSE)",
        institution: "Secondary Education",
        location: "New Delhi",
        period: "2022",
        details: "Score: 77.6%",
        icon: <Code2 size={20} />
    },
];

const AboutSection = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    };

    return (
        <section id="about" className="py-10 md:py-24 relative overflow-hidden" ref={ref}>
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[400px] rounded-full opacity-40 pointer-events-none" />

            <div className="container mx-auto px-4 md:px-6 relative z-10">

                {/* --- HEADER --- */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col items-center mb-8 md:mb-20"
                >
                    <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-4 text-center">
                        ABOUT <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">ME</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-full shadow-[0_0_20px_rgba(139,92,246,0.6)]" />
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    className="flex flex-col gap-6 md:gap-8"
                >
                    {/* --- MAIN BIO CARD --- */}
                    <motion.div
                        variants={itemVariants}
                        className="w-full bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-[2rem] p-6 md:p-12 relative overflow-hidden group hover:border-violet-500/30 transition-colors duration-500"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-violet-600/5 via-transparent to-fuchsia-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                        <div className="absolute top-4 left-4 md:top-6 md:left-6 w-6 h-6 md:w-8 md:h-8 border-t-2 border-l-2 border-violet-500/30 rounded-tl-lg" />
                        <div className="absolute bottom-4 right-4 md:bottom-6 md:right-6 w-6 h-6 md:w-8 md:h-8 border-b-2 border-r-2 border-fuchsia-500/30 rounded-br-lg" />

                        <div className="relative z-10 flex flex-col md:flex-row gap-6 md:gap-10 items-start">
                            <div className="flex flex-col items-center justify-center w-16 h-16 md:w-32 md:h-32 rounded-2xl bg-[#0a0a0a] border border-white/10 shadow-2xl shrink-0">
                                <Terminal className="text-violet-400 mb-1 md:mb-2 w-6 h-6 md:w-10 md:h-10" />
                                <span className="text-[8px] md:text-[10px] uppercase tracking-widest text-gray-500 font-bold">Dev.01</span>
                            </div>

                            <div className="flex-1 space-y-4 md:space-y-6">
                                <h3 className="text-2xl md:text-3xl font-bold text-white flex items-center gap-3">
                                    Who I Am <Sparkles className="text-fuchsia-400 animate-pulse" size={20} />
                                </h3>
                                <p className="text-base md:text-lg text-gray-400 font-light leading-relaxed">
                                    I'm a <span className="text-white font-medium">Full-Stack MERN Developer</span> designing intelligent, future-ready web platforms.
                                    I don’t just ship features; I architect <span className="text-violet-300">AI-driven digital ecosystems</span> built to scale.
                                </p>
                                <p className="text-base md:text-lg text-gray-400 font-light leading-relaxed">
                                    Currently transforming ambitious ideas into production-grade systems as a Computer Science student,
                                    leveraging <span className="text-violet-300">artificial intelligence</span> to push the limits of modern SaaS, automation, and performance.
                                </p>


                            </div>
                        </div>
                    </motion.div>

                    {/* --- EDUCATION GRID --- */}
                    {/* <motion.div
                        variants={containerVariants}
                        className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6"
                    >
                        <div className="md:col-span-3 flex items-center gap-3 mb-1">
                            <div className="p-2 bg-violet-500/10 rounded-lg">
                                <GraduationCap className="text-violet-400" size={24} />
                            </div>
                            <h3 className="text-2xl font-bold text-white tracking-tight">Academic Journey</h3>
                        </div>

                        {education.map((edu, index) => (
                            <motion.div
                                key={index}
                                variants={itemVariants}
                                className="h-full"
                            >
                                <div className="h-full bg-[#0a0a0a]/50 backdrop-blur-xl border border-white/5 p-5 md:p-6 rounded-3xl relative overflow-hidden group hover:border-violet-500/30 transition-all duration-300">
                                    <div className="absolute inset-0 bg-gradient-to-br from-violet-600/5 via-transparent to-fuchsia-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                    <div className="flex justify-between items-start mb-4 relative z-10">
                                        <div className="p-2.5 bg-white/5 rounded-2xl border border-white/5 text-gray-400 group-hover:text-violet-300 transition-colors">
                                            {edu.icon}
                                        </div>
                                        <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500 border border-white/5 px-3 py-1.5 rounded-full bg-black/40">
                                            {edu.period}
                                        </span>
                                    </div>

                                    <div className="relative z-10">
                                        <h4 className="text-lg font-bold text-white mb-1 group-hover:text-violet-200 transition-colors">
                                            {edu.degree}
                                        </h4>
                                        <p className="text-sm text-gray-400 font-light mb-4">
                                            {edu.institution}
                                        </p>
                                        <div className="inline-block text-[10px] font-bold text-fuchsia-400 bg-fuchsia-400/5 px-3 py-1 rounded-full border border-fuchsia-500/10">
                                            {edu.details}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div> */}

                </motion.div>
            </div>
        </section>
    );
};

export default AboutSection;