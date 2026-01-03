import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, MapPin, Phone, User, AtSign, MessageSquare, Terminal, SendHorizontal } from "lucide-react";
import emailjs from '@emailjs/browser';

const ContactSection = () => {
    const ref = useRef(null);
    const formRef = useRef(); // Reference for EmailJS
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        const serviceId = import.meta.env.VITE_SERVICE_ID;
        const templateId = import.meta.env.VITE_TEMPLATE_ID;
        const publicKey = import.meta.env.VITE_PUBLIC_KEY;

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
        {
            icon: Mail,
            label: "Email",
            value: "Sauravanand1608@gmail.com",
            href: "mailto:Sauravanand1608@gmail.com",
            color: "text-violet-400"
        },
        {
            icon: MapPin,
            label: "Location",
            value: "New Delhi, India",
            href: null,
            color: "text-blue-400"
        },
    ];

    return (
        <section id="contact" className="py-16 md:py-24 relative" ref={ref}>
            {/* Background Glows */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[400px] bg-fuchsia-600/10 blur-[120px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-4 md:px-6 relative z-10">

                {/* HEADER */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col items-center mb-12 md:mb-16 text-center"
                >
                    <h2 className="text-3xl md:text-6xl font-black text-white tracking-tighter mb-4">
                        GET IN <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">TOUCH</span>
                    </h2>
                    <div className="w-24 h-1.5 bg-gradient-to-r from-violet-600 to-fuchsia-600 mx-auto rounded-full mb-6 shadow-[0_0_20px_rgba(139,92,246,0.5)]" />
                    <p className="text-gray-400 max-w-2xl mx-auto text-base md:text-lg font-light">
                        Have a project in mind? Let's build something amazing together.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-10 md:gap-20 max-w-6xl mx-auto">

                    {/* LEFT SIDE: CONTACT INFO */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="space-y-8 md:space-y-10"
                    >
                        <div className="space-y-4">
                            <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                                Let's Talk
                            </h3>
                            <p className="text-gray-400 text-base md:text-lg leading-relaxed font-light">
                                I'm currently open to new opportunities and collaborations.
                                Whether you have a question or just want to say hi, I'll try my best to get back to you!
                            </p>
                        </div>

                        <div className="space-y-4 md:space-y-6">
                            {contactInfo.map((info, index) => (
                                <motion.div
                                    key={info.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                                    transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                                    className="group flex items-center gap-5 p-5 rounded-3xl bg-[#0a0a0a] border border-white/10 hover:border-violet-500/30 transition-all duration-300 hover:shadow-[0_0_30px_rgba(139,92,246,0.1)]"
                                >
                                    <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 text-gray-500 group-hover:text-violet-400 transition-colors">
                                        <info.icon size={24} />
                                    </div>
                                    <div>
                                        <p className="text-xs uppercase tracking-widest font-bold text-gray-600 mb-1">{info.label}</p>
                                        {info.href ? (
                                            <a href={info.href} className="text-base md:text-lg font-semibold text-white hover:text-violet-300 transition-colors break-all">
                                                {info.value}
                                            </a>
                                        ) : (
                                            <p className="text-base md:text-lg font-semibold text-white">{info.value}</p>
                                        )}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* RIGHT SIDE: DYNAMIC FORM */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="relative"
                    >
                        {/* Changed p-8 to p-6 md:p-10 */}
                        <div className="bg-[#0a0a0a]/80 backdrop-blur-xl border border-white/10 p-6 md:p-10 rounded-2xl relative z-10 overflow-hidden group shadow-2xl">

                            <div className="absolute -top-24 -right-24 w-64 h-64 bg-violet-600/10 blur-3xl rounded-full group-hover:bg-violet-600/15 transition-colors duration-700" />

                            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6 relative z-10">
                                <div className="flex items-center gap-3 mb-8 border-b border-white/10 pb-5">
                                    <div className="p-2.5 bg-violet-600/20 rounded-md border border-violet-500/20 shadow-[0_0_15px_rgba(139,92,246,0.1)]">
                                        <Terminal className="text-violet-400" size={20} />
                                    </div>
                                    <h3 className="text-lg md:text-xl font-bold text-white tracking-tight">Start Collaboration<span className="text-violet-500">_</span></h3>
                                </div>

                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2 relative group/input">
                                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within/input:text-violet-400 transition-colors" size={20} />
                                        <input
                                            type="text"
                                            id="name"
                                            name="user_name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            className="w-full pl-12 pr-5 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/10 transition-all text-white placeholder:text-gray-700"
                                            placeholder="Your Name"
                                        />
                                    </div>
                                    <div className="space-y-2 relative group/input">
                                        <AtSign className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within/input:text-violet-400 transition-colors" size={20} />
                                        <input
                                            type="email"
                                            id="email"
                                            name="user_email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="w-full pl-12 pr-5 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/10 transition-all text-white placeholder:text-gray-700"
                                            placeholder="Your Email"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2 relative group/input">
                                    <MessageSquare className="absolute left-4 top-5 text-gray-500 group-focus-within/input:text-violet-400 transition-colors" size={20} />
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows={5}
                                        className="w-full pl-12 pr-5 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/10 transition-all text-white placeholder:text-gray-700 resize-none"
                                        placeholder="Transmission Data"
                                    />
                                </div>

                                <motion.button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full group relative overflow-hidden py-4 rounded-2xl font-bold text-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    <div className="absolute inset-0   rounded-2xl transition-transform duration-300" />
                                    <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-violet-400/20 to-transparent ease-in-out" />

                                    <div className="relative flex items-center justify-center gap-3 text-white z-10">
                                        {isSubmitting ? (
                                            <>
                                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                                <span className="tracking-widest">TRANSMITTING...</span>
                                            </>
                                        ) : (
                                            <>
                                                <span className="tracking-wider">SEND_TRANSMISSION</span>
                                                <SendHorizontal size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                                            </>
                                        )}
                                    </div>
                                </motion.button>
                            </form>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;