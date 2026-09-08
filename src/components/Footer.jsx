import { Github, Linkedin, Mail, Twitter } from "lucide-react";

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const footerLinks = [
        { name: "Home",       href: "#home"       },
        { name: "About",      href: "#about"      },
        { name: "Skills",     href: "#skills"     },
        { name: "Experience", href: "#experience" },
        { name: "Projects",   href: "#projects"   },
        { name: "Contact",    href: "#contact"    },
    ];

    const socialLinks = [
        { icon: Github,   href: "https://github.com/isauravanand",                        label: "GitHub"   },
        { icon: Linkedin, href: "https://www.linkedin.com/in/saurav-anand-257037251/",    label: "LinkedIn" },
        { icon: Twitter,  href: "#",                                                       label: "Twitter"  },
        { icon: Mail,     href: "mailto:Sauravanand1608@gmail.com",                       label: "Email"    },
    ];

    return (
        <footer style={{ background: "#F5F4F0", borderTop: "1px solid #DEDBD4", padding: "48px 0 32px" }}>
            <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>

                {/* Main footer row */}
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 32, marginBottom: 48 }}>

                    {/* Brand */}
                    <div style={{ maxWidth: 280 }}>
                        <a
                            href="#home"
                            style={{
                                fontFamily: "'Inter', sans-serif",
                                fontWeight: 700,
                                fontSize: 17,
                                color: "#111",
                                textDecoration: "none",
                                letterSpacing: "-0.02em",
                                display: "block",
                                marginBottom: 12,
                            }}
                        >
                            Saurav<span style={{ fontWeight: 300 }}>Anand</span>
                        </a>
                        <p style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: 13,
                            lineHeight: 1.7,
                            color: "#888",
                        }}>
                            Building digital experiences that blend design and technology — focused on scalable, high-performance web applications.
                        </p>
                    </div>

                    {/* Quick links */}
                    <div>
                        <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: "#999", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16 }}>
                            Navigation
                        </p>
                        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                            {footerLinks.map((link) => (
                                <li key={link.name}>
                                    <a
                                        href={link.href}
                                        style={{
                                            fontFamily: "'Inter', sans-serif",
                                            fontSize: 13,
                                            color: "#777",
                                            textDecoration: "none",
                                            transition: "color 0.2s",
                                        }}
                                        onMouseEnter={e => e.target.style.color = "#111"}
                                        onMouseLeave={e => e.target.style.color = "#777"}
                                    >
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Social links */}
                    <div>
                        <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: "#999", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16 }}>
                            Connect
                        </p>
                        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                            {socialLinks.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 10,
                                        fontFamily: "'Inter', sans-serif",
                                        fontSize: 13,
                                        color: "#777",
                                        textDecoration: "none",
                                        transition: "color 0.2s",
                                    }}
                                    onMouseEnter={e => { e.currentTarget.style.color = "#111"; }}
                                    onMouseLeave={e => { e.currentTarget.style.color = "#777"; }}
                                    aria-label={social.label}
                                >
                                    <social.icon size={15} />
                                    {social.label}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom bar */}
                <div style={{
                    borderTop: "1px solid #DEDBD4",
                    paddingTop: 24,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 12,
                }}>
                    <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: "#aaa", letterSpacing: "0.04em" }}>
                        © {currentYear} Saurav Anand. All rights reserved.
                    </p>
                    <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: "#aaa", letterSpacing: "0.04em" }}>
                        Designed & built by Saurav Anand
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;