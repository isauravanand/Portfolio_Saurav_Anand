import { motion } from "framer-motion";
import { Github, Linkedin, Mail, FileDown } from "lucide-react"; // Imported FileDown icon
import profilePhoto from "../assets/profile.jpg";
import ScrollVelocity from "./ui/ScrollVelocity";

const HeroSection = () => {
    return (
        <section
            id="home"
            className="min-h-[100dvh] w-full max-w-full flex items-center justify-center relative overflow-hidden py-24 lg:py-0 "
        >
            {/* Background Glow - Constrained */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[200%] h-full max-w-[800px]  rounded-full pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10 h-full flex flex-col justify-center">
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">

                    {/* --- IMAGE SECTION --- */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="order-1 lg:order-2 flex justify-center w-full mb-6"
                    >
                        <div className="relative">
                            {/* Pulsing Aura */}
                            <div className="absolute inset-0 bg-violet-600 rounded-full blur-[40px] opacity-20 animate-pulse" />

                            {/* Image - Smaller on mobile to save space */}
                            <div className="relative w-48 h-48 sm:w-64 sm:h-64 lg:w-96 lg:h-96 rounded-full p-1 bg-gradient-to-tr from-violet-500 via-fuchsia-500 to-transparent z-10">
                                <div className="w-full h-full rounded-full overflow-hidden border-[3px] border-[#0a0a0a]">
                                    <img
                                        src={profilePhoto}
                                        alt="Saurav Anand"
                                        className="w-full h-full object-cover object-top"
                                    />
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* --- TEXT CONTENT --- */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="order-2 lg:order-1 text-center lg:text-left w-full"
                    >
                        <p className="text-violet-400 font-medium mb-2 tracking-widest text-sm uppercase">
                            Hello, I'm
                        </p>

                        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-4 text-white leading-tight">
                            Saurav{" "}
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-500 to-fuchsia-400">
                                Anand
                            </span>
                        </h1>

                        {/* Velocity Scroll Container - STRICTLY CONSTRAINED */}
                        <div className="w-full max-w-[90vw] mx-auto lg:mx-0 overflow-hidden py-2 mb-4 opacity-80">
                            <ScrollVelocity
                                texts={["Full-Stack Developer | AI-Integration | MERN Stack | Backend Engineer | Frontend Engineer |"]}
                                velocity={20}
                                className="text-base sm:text-xl font-light tracking-wide text-gray-400 whitespace-nowrap"
                            />
                        </div>

                        <p className="text-gray-400 text-sm sm:text-base max-w-md mx-auto lg:mx-0 mb-8 leading-relaxed px-2">
                            Building scalable applications using React.js, Node.js, and MongoDB.
                            Specialized in real-time systems and AI integrations.
                        </p>

                        {/* Buttons - Stacked on Mobile */}
                        {/* Changed grid layout for buttons to handle 3 items smoothly */}
                        <div className="flex flex-col w-full gap-3 px-4 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start sm:px-0">
                            <a
                                href="#projects"
                                className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white rounded-full font-semibold text-center shadow-lg active:scale-95 transition-transform"
                            >
                                View Projects
                            </a>

                            <a
                                href="#contact"
                                className="w-full sm:w-auto px-8 py-3.5 bg-white/5 border border-white/10 text-white rounded-full font-medium text-center hover:bg-white/10 active:scale-95 transition-all"
                            >
                                Contact Me
                            </a>

                            {/* --- NEW RESUME BUTTON --- */}
                            <a
                                href="https://drive.google.com/file/d/1ZttY9w_HK-0643P2g6EoTbyI_fzYoD69/view?usp=sharing" // Ensure this file is in your public folder
                                download="Saurav_Anand_Resume.pdf"
                                className="w-full sm:w-auto px-8 py-3.5 bg-white/5 border border-violet-500/30 text-violet-300 rounded-full font-medium text-center hover:bg-violet-500/10 active:scale-95 transition-all flex items-center justify-center gap-2"
                            >
                                <FileDown size={18} /> Resume
                            </a>
                        </div>

                        {/* Social Links */}
                        <div className="flex items-center justify-center lg:justify-start gap-6 mt-8">
                            {[
                                { Icon: Github, href: "https://github.com/isauravanand" },
                                { Icon: Linkedin, href: "https://www.linkedin.com/in/saurav-anand-257037251/" },
                                { Icon: Mail, href: "mailto:Sauravanand1608@gmail.com" }
                            ].map((social, idx) => (
                                <a
                                    key={idx}
                                    href={social.href}
                                    className="text-gray-400 hover:text-white transition-colors p-2"
                                >
                                    <social.Icon size={24} />
                                </a>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;