import React from "react";
import { CardBody, CardContainer, CardItem } from "../components/ui/3d-card";
import { motion } from "framer-motion";
import { Github, ExternalLink, ArrowRight } from "lucide-react";

const projects = [
    {
        title: "Nexfolio - AI Resume Builder",
        description: "An AI-powered platform that generates professional resumes instantly. Features real-time previews, PDF export, and AI content suggestions.",
        image: "https://res.cloudinary.com/doy1a2ods/image/upload/v1767374711/676c4e38-e95d-4c2b-9c2d-c96d10e62aac.png",
        tags: ["React.Js", "Tailwind CSS", "Node.Js", "Express.Js", "MongoDB Atlas", "Vercel", "Render", "Gemini API",],
        github: "https://github.com/isauravanand/NexFolio",
        // demo: "https://nexfolio.app"
    },
    {
        title: "SnapText - Real Time Chat",
        description: "SnapText is a real-time chat application that enables seamless one-to-one and group messaging using WebSockets.",
        image: "https://res.cloudinary.com/doy1a2ods/image/upload/v1767375618/ecc9de1d-b2d4-46ce-b08f-39c2e4aa857a.png",
        tags: ["React.Js", "Styled Component", "Node.Js", "Express.Js", "MongoDB Atlas", "Socket.io", "Avatar APis"],
        github: "https://github.com/isauravanand/snap-text",
        // demo: "https://demo.com"
    },
    {
        title: "Wanderlust - Hotel Listing",
        description: "Wanderlust is a full-stack hotel listing and rental platform that allows users to browse, list, and manage hotels with per-night pricing.",
        image: "https://res.cloudinary.com/doy1a2ods/image/upload/v1767375870/3b9a9faa-b44a-4854-8a41-dad06adeae74.png",
        tags: ["EJS", "Material UI", "BootStrap", "Node.JS", "Express.Js", "Passport.Js", "Cloudinary"],
        github: "https://github.com/isauravanand/Wanderlust",
        // demo: "https://demo.com"
    }
];

const ProjectsSection = () => {
    return (
        <section id="projects" className="py-16 md:py-24 relative overflow-hidden">
            {/* Background Glows */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[500px] bg-violet-600/10 blur-[120px] rounded-full opacity-40 pointer-events-none" />

            <div className="container mx-auto px-4 md:px-6 relative z-10">

                {/* --- HEADER --- */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col items-center mb-10"
                >
                    <h2 className="text-3xl md:text-6xl font-black text-white tracking-tighter mb-4 text-center">
                        FEATURED <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">PROJECTS</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-full shadow-[0_0_20px_rgba(139,92,246,0.6)]" />
                </motion.div>

                <div className="
                    flex overflow-x-auto snap-x snap-mandatory gap-6 pb-8 -mx-4 px-4 
                    md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-8 md:overflow-visible md:pb-0 md:mx-0 md:px-0
                    scrollbar-hide
                ">
                    {projects.map((project, index) => (
                        <CardContainer
                            key={index}
                            className="inter-var min-w-[85vw] md:min-w-0 snap-center"
                        >
                            <CardBody className="bg-[#0a0a0a]/90 relative group/card border-white/[0.1] w-full h-[550px] rounded-xl p-6 border transition-colors hover:border-violet-500/30 flex flex-col">

                                {/* Image Section */}
                                <CardItem
                                    translateZ="50"
                                    className="w-full mt-2 h-48 flex-shrink-0"
                                >
                                    <div className="relative w-full h-full rounded-xl overflow-hidden group-hover/card:shadow-[0_0_30px_rgba(139,92,246,0.3)] transition-shadow duration-500">
                                        <img
                                            src={project.image}
                                            height="1000"
                                            width="1000"
                                            className="h-full w-full object-cover group-hover/card:scale-110 transition-transform duration-500"
                                            alt={project.title}
                                        />
                                        <div className="absolute inset-0 bg-violet-600/10 opacity-0 group-hover/card:opacity-100 transition-opacity" />
                                    </div>
                                </CardItem>

                                {/* Title & Description */}
                                <div className="mt-6 flex-grow flex flex-col">
                                    <CardItem
                                        translateZ="40"
                                        className="text-2xl font-bold text-white mb-2 line-clamp-1"
                                    >
                                        {project.title}
                                    </CardItem>

                                    <CardItem
                                        as="p"
                                        translateZ="30"
                                        className="text-gray-400 text-sm mt-2 leading-relaxed line-clamp-3"
                                    >
                                        {project.description}
                                    </CardItem>

                                    {/* Tech Tags */}
                                    <div className="flex flex-wrap gap-2 mt-4 h-[60px] overflow-hidden content-start">
                                        {project.tags.map((tag, i) => (
                                            <CardItem
                                                key={i}
                                                translateZ="20"
                                                className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] text-gray-300 font-medium"
                                            >
                                                {tag}
                                            </CardItem>
                                        ))}
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="flex justify-between items-center mt-auto pt-4">
                                    <CardItem
                                        translateZ={20}
                                        as="a"
                                        href={project.demo}
                                        target="__blank"
                                        className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-normal text-white hover:text-violet-300 transition-colors"
                                    >
                                        <ExternalLink size={16} /> Live Demo
                                    </CardItem>

                                    <CardItem
                                        translateZ={20}
                                        as="a"
                                        href={project.github}
                                        target="__blank"
                                        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white text-black text-xs font-bold hover:bg-violet-100 transition-colors"
                                    >
                                        <Github size={16} /> GitHub
                                    </CardItem>
                                </div>
                            </CardBody>
                        </CardContainer>
                    ))}
                </div>

                {/* --- SEE MORE BUTTON --- */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className="flex justify-center mt-12 md:mt-20"
                >
                    <motion.a
                        href="https://github.com/isauravanand?tab=repositories"
                        target="_blank"
                        className="group relative inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white rounded-full font-bold shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_40px_rgba(139,92,246,0.6)] transition-all overflow-hidden"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 group-hover:animate-shine" />
                        <span className="relative z-10">See More Projects</span>
                        <ArrowRight className="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                    </motion.a>
                </motion.div>

            </div>

            {/* Optional: Hide Scrollbar CSS */}
            <style jsx global>{`
                .scrollbar-hide::-webkit-scrollbar {
                    display: none;
                }
                .scrollbar-hide {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
            `}</style>
        </section>
    );
};

export default ProjectsSection;