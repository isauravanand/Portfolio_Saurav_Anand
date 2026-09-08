import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, MapPin, SendHorizontal } from "lucide-react";
import emailjs from '@emailjs/browser';

const ContactSection = () => {
    const ref = useRef(null);
    const formRef = useRef();
    const isInView = useInView(ref, { once: true, margin: "-80px" });

    const [formData, setFormData]     = useState({ name: "", email: "", message: "" });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        const serviceId  = import.meta.env.VITE_SERVICE_ID;
        const templateId = import.meta.env.VITE_TEMPLATE_ID;
        const publicKey  = import.meta.env.VITE_PUBLIC_KEY;

        try {
            await emailjs.sendForm(serviceId, templateId, formRef.current, publicKey);
            alert("Message sent successfully! I'll get back to you soon.");
            setFormData({ name: "", email: "", message: "" });
        } catch (error) {
            console.error("FAILED...", error);
            alert("Failed to send message. Please try again later.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const contactInfo = [
        { icon: Mail,   label: "Email",    value: "Sauravanand1608@gmail.com", href: "mailto:Sauravanand1608@gmail.com" },
        { icon: MapPin, label: "Location", value: "New Delhi, India",           href: null },
    ];

    return (
        <section id="contact" ref={ref} style={{ background: "#EFEDE8", padding: "96px 0" }}>
            <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>

                {/* Section header */}
                <div style={{ borderTop: "1px solid #DEDBD4", paddingTop: 24, marginBottom: 64 }}>
                    <span className="section-number">06 — Contact</span>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 64 }} className="contact-grid">

                        {/* Left: heading + info */}
                        <div>
                            <h2 style={{
                                fontFamily: "'DM Serif Display', Georgia, serif",
                                fontSize: "clamp(36px, 4vw, 60px)",
                                fontWeight: 400,
                                color: "#111",
                                letterSpacing: "-0.02em",
                                lineHeight: 1.1,
                                marginBottom: 24,
                            }}>
                                Let's build<br /><em>something.</em>
                            </h2>

                            <p style={{
                                fontFamily: "'Inter', sans-serif",
                                fontSize: 15,
                                lineHeight: 1.8,
                                color: "#666",
                                marginBottom: 48,
                                maxWidth: 380,
                            }}>
                                I'm open to new opportunities and collaborations. Whether you have a project in mind or just want to say hi — reach out.
                            </p>

                            {/* Contact info */}
                            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                                {contactInfo.map((info) => (
                                    <div key={info.label} style={{ display: "flex", alignItems: "center", gap: 16 }}>
                                        <div style={{
                                            width: 36, height: 36,
                                            border: "1px solid #DEDBD4",
                                            borderRadius: 6,
                                            display: "flex", alignItems: "center", justifyContent: "center",
                                            color: "#555", flexShrink: 0,
                                        }}>
                                            <info.icon size={16} />
                                        </div>
                                        <div>
                                            <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: "#999", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 2 }}>
                                                {info.label}
                                            </p>
                                            {info.href ? (
                                                <a
                                                    href={info.href}
                                                    style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 500, color: "#111", textDecoration: "none", transition: "opacity 0.2s" }}
                                                    onMouseEnter={e => e.target.style.opacity = "0.6"}
                                                    onMouseLeave={e => e.target.style.opacity = "1"}
                                                >
                                                    {info.value}
                                                </a>
                                            ) : (
                                                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 500, color: "#111" }}>{info.value}</p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right: form */}
                        <div>
                            <form
                                ref={formRef}
                                onSubmit={handleSubmit}
                                style={{ display: "flex", flexDirection: "column", gap: 32 }}
                            >
                                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }} className="form-name-email-grid">
                                    {/* Name */}
                                    <div>
                                        <label style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: "#999", letterSpacing: "0.1em", textTransform: "uppercase", display: "block", marginBottom: 8 }}>
                                            Name
                                        </label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="user_name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            placeholder="Your name"
                                            className="input-underline"
                                        />
                                    </div>

                                    {/* Email */}
                                    <div>
                                        <label style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: "#999", letterSpacing: "0.1em", textTransform: "uppercase", display: "block", marginBottom: 8 }}>
                                            Email
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="user_email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            placeholder="your@email.com"
                                            className="input-underline"
                                        />
                                    </div>
                                </div>

                                {/* Message */}
                                <div>
                                    <label style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: "#999", letterSpacing: "0.1em", textTransform: "uppercase", display: "block", marginBottom: 8 }}>
                                        Message
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows={5}
                                        placeholder="Tell me about your project..."
                                        className="input-underline"
                                        style={{ resize: "none" }}
                                    />
                                </div>

                                {/* Submit */}
                                <motion.button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="btn-primary"
                                    whileTap={{ scale: 0.98 }}
                                    style={{
                                        width: "100%",
                                        justifyContent: "center",
                                        padding: "14px 28px",
                                        fontSize: 14,
                                        opacity: isSubmitting ? 0.6 : 1,
                                        cursor: isSubmitting ? "not-allowed" : "pointer",
                                    }}
                                >
                                    {isSubmitting ? (
                                        <>
                                            <div style={{ width: 16, height: 16, border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "#fff", borderRadius: "50%", animation: "spin 0.7s linear infinite" }} />
                                            Sending...
                                        </>
                                    ) : (
                                        <>
                                            Send Message <SendHorizontal size={16} />
                                        </>
                                    )}
                                </motion.button>
                            </form>
                        </div>
                    </div>
                </motion.div>
            </div>

            <style>{`
                @media (min-width: 768px) {
                    .contact-grid {
                        grid-template-columns: 1fr 1fr !important;
                    }
                }
                @media (max-width: 480px) {
                    .form-name-email-grid {
                        grid-template-columns: 1fr !important;
                    }
                }
                @keyframes spin {
                    to { transform: rotate(360deg); }
                }
            `}</style>
        </section>
    );
};

export default ContactSection;