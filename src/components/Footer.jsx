import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Twitter, Heart } from "lucide-react";

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const footerLinks = [
        { name: "Home", href: "#home" },
        { name: "About", href: "#about" },
        { name: "Skills", href: "#skills" },
        { name: "Experience", href: "#experience" },
        { name: "Projects", href: "#projects" },
        { name: "Contact", href: "#contact" },
    ];

    const socialLinks = [
        { icon: Github, href: "https://github.com/isauravanand", label: "GitHub" },
        { icon: Linkedin, href: "https://www.linkedin.com/in/saurav-anand-257037251/", label: "LinkedIn" },
        { icon: Twitter, href: "#", label: "Twitter" }, // Add your Twitter if you have one
        { icon: Mail, href: "mailto:Sauravanand1608@gmail.com", label: "Email" },
    ];

    return (
        <footer className="bg-[#0a0a0a] border-t border-white/10 pt-12 pb-8 relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[600px] h-[300px] bg-violet-600/5 blur-[100px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8 mb-12">

                    {/* Column 1: Brand & Bio */}
                    <div className="md:col-span-2 space-y-4">
                        <a href="#home" className="text-2xl font-bold tracking-tighter text-white inline-block">
                            SauravAnand<span className="text-violet-500">.Dev</span>
                        </a>
                        <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
                            Building digital experiences that blend design and technology.
                            Focused on creating scalable, high-performance web applications with modern tech stacks.
                        </p>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div>
                        <h4 className="text-white font-bold mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            {footerLinks.map((link) => (
                                <li key={link.name}>
                                    <a
                                        href={link.href}
                                        className="text-gray-400 hover:text-violet-400 text-sm transition-colors duration-300"
                                    >
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Connect */}
                    <div>
                        <h4 className="text-white font-bold mb-4">Connect</h4>
                        <div className="flex gap-4">
                            {socialLinks.map((social) => (
                                <motion.a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2 bg-white/5 border border-white/10 rounded-xl text-gray-400 hover:text-white hover:bg-violet-600 hover:border-violet-500 transition-all duration-300"
                                    whileHover={{ y: -3 }}
                                    whileTap={{ scale: 0.95 }}
                                    aria-label={social.label}
                                >
                                    <social.icon size={18} />
                                </motion.a>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8" />

                {/* Bottom Bar */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
                    <p>
                        &copy; {currentYear} Saurav Anand. All rights reserved.
                    </p>

                    <p className="flex items-center gap-1">
                        Made with <Heart size={12} className="text-red-500 fill-red-500 animate-pulse" /> by SAURAV ANAND
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;