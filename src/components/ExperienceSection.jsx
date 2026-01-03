import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, Calendar, MapPin, Building2, Terminal } from "lucide-react";

const experiences = [
    {
        title: "Frontend Developer Intern",
        company: "Internpluss",
        location: "Remote, New Delhi",
        period: "July 2024 – September 2024",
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
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section id="experience" className="py-16 md:py-24 relative overflow-hidden" ref={ref}>

            {/* Ambient Background Glows - Scaled down for mobile */}
            <div className="absolute top-1/3 right-0 w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-violet-600/5 blur-[80px] md:blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[200px] h-[200px] md:w-[400px] md:h-[400px] bg-fuchsia-600/5 blur-[80px] md:blur-[120px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-4 md:px-6 relative z-10">

                {/* --- HEADER --- */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col items-center mb-12 md:mb-24"
                >
                    <h2 className="text-3xl md:text-6xl font-black text-white tracking-tighter mb-4 text-center">
                        WORK <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">EXPERIENCE</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-full shadow-[0_0_20px_rgba(139,92,246,0.6)]" />
                </motion.div>

                <div className="max-w-5xl mx-auto relative">
                    {/* Vertical Tech Line (Hidden on mobile, visible on md+) */}
                    <div className="absolute left-[27px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-violet-500/30 to-transparent hidden md:block" />

                    {experiences.map((exp, index) => (
                        <motion.div
                            key={exp.company}
                            initial={{ opacity: 0, y: 40 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            className="relative mb-12 md:mb-16 last:mb-0"
                        >
                            {/* Central Connection Node (Desktop Only) */}
                            <div className="hidden md:flex absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 items-center justify-center w-12 h-12 bg-[#030014] border border-violet-500/30 rounded-full z-20 shadow-[0_0_15px_rgba(139,92,246,0.2)]">
                                <div className="w-3 h-3 bg-violet-500 rounded-full animate-pulse" />
                            </div>

                            {/* --- CARD DESIGN --- */}
                            <div className="group relative bg-[#0a0a0a] border border-white/10 rounded-[24px] overflow-hidden hover:border-violet-500/40 transition-all duration-500 hover:shadow-[0_0_40px_rgba(124,58,237,0.05)]">

                                {/* 1. Tech Header Bar */}
                                <div className="h-10 border-b border-white/5 bg-white/[0.02] flex items-center justify-between px-4 md:px-6">
                                    <div className="flex gap-1.5">
                                        <div className="w-2.5 h-2.5 rounded-full bg-red-500/20" />
                                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20" />
                                        <div className="w-2.5 h-2.5 rounded-full bg-green-500/20" />
                                    </div>
                                    <div className="text-[10px] font-mono text-gray-600 uppercase tracking-widest flex items-center gap-2">
                                        <Terminal size={10} />
                                        SYSTEM.LOG.{2024 + index}
                                    </div>
                                </div>

                                <div className="p-6 md:p-10 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 relative">
                                    {/* Hover Glow Gradient */}
                                    <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-violet-600/10 blur-[80px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                                    <div className="md:col-span-4 flex flex-col relative z-10 border-b md:border-b-0 md:border-r border-white/5 pb-6 md:pb-0 md:pr-6">
                                        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-violet-600/20 to-fuchsia-600/20 border border-violet-500/20 flex items-center justify-center mb-5 text-violet-300">
                                            <Briefcase size={24} />
                                        </div>

                                        <h3 className="text-xl font-bold text-white mb-2">{exp.title}</h3>
                                        <div className="flex items-center gap-2 text-fuchsia-400 font-medium text-sm mb-6">
                                            <Building2 size={14} />
                                            {exp.company}
                                        </div>

                                        <div className="mt-auto space-y-3">
                                            <div className="flex items-center gap-3 text-xs text-gray-400 bg-white/5 p-2 rounded-lg border border-white/5">
                                                <Calendar size={14} className="text-violet-400" />
                                                {exp.period}
                                            </div>
                                            <div className="flex items-center gap-3 text-xs text-gray-400 bg-white/5 p-2 rounded-lg border border-white/5">
                                                <MapPin size={14} className="text-violet-400" />
                                                {exp.location}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Right: Achievements */}
                                    <div className="md:col-span-8 relative z-10">
                                        <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-6 flex items-center gap-2">
                                            <span className="w-1.5 h-1.5 bg-fuchsia-500 rounded-sm" />
                                            Impact & Contributions
                                        </h4>

                                        <div className="space-y-4">
                                            {exp.highlights.map((highlight, i) => (
                                                <div key={i} className="flex gap-4 group/item">
                                                    <div className="mt-1.5 w-1.5 h-1.5 shrink-0 rounded-full bg-violet-500/30 group-hover/item:bg-fuchsia-500 group-hover/item:shadow-[0_0_8px_#d946ef] transition-all" />
                                                    <p className="text-gray-400 text-sm leading-relaxed group-hover/item:text-gray-200 transition-colors">
                                                        {highlight}
                                                    </p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ExperienceSection;