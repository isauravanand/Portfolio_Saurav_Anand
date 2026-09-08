import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
    { href: "#home",       label: "Home" },
    { href: "#about",      label: "About" },
    { href: "#skills",     label: "Skills" },
    { href: "#experience", label: "Experience" },
    { href: "#projects",   label: "Projects" },
    { href: "#services",   label: "Services" },
    { href: "#contact",    label: "Contact" },
];

const Navbar = () => {
    const [isScrolled, setIsScrolled]         = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        document.body.style.overflow = isMobileMenuOpen ? "hidden" : "unset";
    }, [isMobileMenuOpen]);

    return (
        <>
            <nav
                style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    right: 0,
                    zIndex: 50,
                    background: "#F5F4F0",
                    borderBottom: isScrolled ? "1px solid #DEDBD4" : "1px solid transparent",
                    transition: "border-color 0.3s",
                    padding: isScrolled ? "14px 0" : "20px 0",
                }}
            >
                <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    {/* Logo */}
                    <a
                        href="#home"
                        onClick={() => setIsMobileMenuOpen(false)}
                        style={{
                            fontFamily: "'Inter', sans-serif",
                            fontWeight: 700,
                            fontSize: 18,
                            color: "#111",
                            textDecoration: "none",
                            letterSpacing: "-0.02em",
                            zIndex: 51,
                            position: "relative",
                        }}
                    >
                        Saurav<span style={{ fontWeight: 300 }}>Anand</span>
                    </a>

                    {/* Desktop Nav */}
                    <div style={{ display: "flex", alignItems: "center", gap: 36 }} className="hidden md:flex">
                        {navLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                style={{
                                    fontFamily: "'Inter', sans-serif",
                                    fontSize: 13,
                                    fontWeight: 500,
                                    color: "#555",
                                    textDecoration: "none",
                                    letterSpacing: "0.02em",
                                    transition: "color 0.2s",
                                }}
                                onMouseEnter={e => e.target.style.color = "#111"}
                                onMouseLeave={e => e.target.style.color = "#555"}
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>

                    {/* Desktop CTA */}
                    <a
                        href="#contact"
                        className="hidden md:inline-flex btn-primary"
                        style={{ padding: "9px 22px", fontSize: 13 }}
                    >
                        Let's Talk
                    </a>

                    {/* Mobile Toggle */}
                    <button
                        className="md:hidden"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        style={{ background: "none", border: "none", cursor: "pointer", color: "#111", padding: 4, zIndex: 51, position: "relative" }}
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: "100%" }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: "100%" }}
                        transition={{ type: "tween", duration: 0.28 }}
                        style={{
                            position: "fixed",
                            inset: 0,
                            zIndex: 40,
                            background: "#F5F4F0",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: 0,
                        }}
                        className="md:hidden"
                    >
                        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 32, width: "100%", padding: "0 48px" }}>
                            {navLinks.map((link, i) => (
                                <motion.a
                                    key={link.href}
                                    href={link.href}
                                    initial={{ opacity: 0, y: 16 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.05 + i * 0.06 }}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    style={{
                                        fontFamily: "'DM Serif Display', Georgia, serif",
                                        fontSize: 32,
                                        fontWeight: 400,
                                        color: "#111",
                                        textDecoration: "none",
                                        transition: "opacity 0.2s",
                                    }}
                                    onMouseEnter={e => e.target.style.opacity = "0.5"}
                                    onMouseLeave={e => e.target.style.opacity = "1"}
                                >
                                    {link.label}
                                </motion.a>
                            ))}

                            <motion.a
                                href="#contact"
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 }}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="btn-primary"
                                style={{ marginTop: 16, width: "100%", maxWidth: 280, justifyContent: "center", padding: "14px 28px", fontSize: 15 }}
                            >
                                Let's Talk
                            </motion.a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;