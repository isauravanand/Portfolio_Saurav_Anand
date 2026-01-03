import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Globe, Layers, Palette, Server, Sparkles, Database, ArrowUpRight } from "lucide-react";

const services = [
    {
        icon: Globe,
        title: "Web Development",
        description: "High-performance, responsive websites built with Next.js and Tailwind CSS for optimal SEO and user experience.",
        color: "text-blue-400",
        bg: "bg-blue-500/10",
        border: "group-hover:border-blue-500/50",
        shadow: "group-hover:shadow-[0_0_20px_rgba(59,130,246,0.15)]"
    },
    {
        icon: Layers,
        title: "Full-Stack Apps",
        description: "End-to-end MERN stack solutions with robust architectures, secure authentication, and real-time capabilities.",
        color: "text-violet-400",
        bg: "bg-violet-500/10",
        border: "group-hover:border-violet-500/50",
        shadow: "group-hover:shadow-[0_0_20px_rgba(139,92,246,0.15)]"
    },
    {
        icon: Sparkles,
        title: "AI Integration",
        description: "Embedding intelligent features using OpenAI & Gemini APIs to create smart, context-aware web applications.",
        color: "text-fuchsia-400",
        bg: "bg-fuchsia-500/10",
        border: "group-hover:border-fuchsia-500/50",
        shadow: "group-hover:shadow-[0_0_20px_rgba(217,70,239,0.15)]"
    },
    {
        icon: Server,
        title: "API Development",
        description: "Designing secure, scalable RESTful & GraphQL APIs with comprehensive documentation and automated testing.",
        color: "text-emerald-400",
        bg: "bg-emerald-500/10",
        border: "group-hover:border-emerald-500/50",
        shadow: "group-hover:shadow-[0_0_20px_rgba(16,185,129,0.15)]"
    },
    {
        icon: Palette,
        title: "UI/UX Engineering",
        description: "Translating complex Figma designs into pixel-perfect, interactive code using Framer Motion and GSAP.",
        color: "text-orange-400",
        bg: "bg-orange-500/10",
        border: "group-hover:border-orange-500/50",
        shadow: "group-hover:shadow-[0_0_20px_rgba(249,115,22,0.15)]"
    },
    {
        icon: Database,
        title: "Database Design",
        description: "Optimized schema design for MongoDB and SQL databases ensuring data integrity and fast query performance.",
        color: "text-cyan-400",
        bg: "bg-cyan-500/10",
        border: "group-hover:border-cyan-500/50",
        shadow: "group-hover:shadow-[0_0_20px_rgba(6,182,212,0.15)]"
    },
];

const ServicesSection = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section id="services" className="py-16 md:py-24 relative overflow-hidden" ref={ref}>
            {/* Background Ambient Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] md:w-[800px] md:h-[800px] bg-violet-600/5 blur-[80px] md:blur-[120px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-4 md:px-6 relative z-10">

                {/* --- HEADER --- */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col items-center mb-12 md:mb-20"
                >
                    <h2 className="text-3xl md:text-6xl font-black text-white tracking-tighter mb-4 text-center">
                        MY <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">SERVICES</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-full shadow-[0_0_20px_rgba(139,92,246,0.6)]" />
                    <p className="text-gray-400 mt-6 text-base md:text-lg max-w-2xl text-center font-light px-2">
                        Transforming concepts into high-quality digital reality with a focus on performance and scalability.
                    </p>
                </motion.div>

                {/* --- GRID --- */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={`group relative bg-[#0a0a0a] border border-white/10 p-6 md:p-8 rounded-3xl transition-all duration-500 hover:-translate-y-2 ${service.border} ${service.shadow}`}
                        >
                            {/* Hover Gradient Overlay */}
                            <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 bg-gradient-to-br ${service.bg.replace('bg-', 'from-').replace('/10', '')} to-transparent rounded-3xl`} />

                            {/* Top Row: Icon & Arrow */}
                            <div className="flex justify-between items-start mb-6">
                                <div className={`p-4 rounded-2xl ${service.bg} border border-white/5 transition-all duration-300 group-hover:scale-110`}>
                                    <service.icon className={`${service.color}`} size={28} />
                                </div>
                                <ArrowUpRight className="text-gray-600 group-hover:text-white transition-colors" size={20} />
                            </div>

                            {/* Content */}
                            <h3 className="text-xl md:text-2xl font-bold text-white mb-3 group-hover:text-white transition-colors">
                                {service.title}
                            </h3>
                            <p className="text-gray-400 text-sm leading-relaxed font-light">
                                {service.description}
                            </p>

                            {/* Bottom Decoration */}
                            <div className={`absolute bottom-0 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent ${service.bg.replace('bg-', 'via-').replace('/10', '')} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServicesSection;