import { useEffect, useState } from "react";
import styles from "../styles/Contact.module.css";

const faqs = [
    {
        question: "How long does shipping take?",
        answer: "Standard shipping takes 3–5 business days. Express shipping (1–2 days) is available at checkout. Orders over $99 qualify for free standard shipping.",
    },
    {
        question: "What is your return policy?",
        answer: "We offer a 30-day hassle-free return policy on all products. Items must be in original condition and packaging. Refunds are processed within 5–7 business days.",
    },
    {
        question: "Do you offer warranty on products?",
        answer: "Yes! All products come with the manufacturer's warranty. Additionally, we offer an extended 1-year TechStore protection plan on select items.",
    },
    {
        question: "Can I track my order?",
        answer: "Absolutely. Once your order ships, you'll receive a tracking number via email. You can track your order in real time through our website.",
    },
    {
        question: "Do you ship internationally?",
        answer: "Currently we ship within the US only. International shipping is coming soon — sign up for our newsletter to be notified when it launches.",
    },
];

const infoCards = [
    { icon: "📧", title: "Email Us", value: "support@techstore.com", sub: "We reply within 24 hours" },
    { icon: "📞", title: "Call Us", value: "+91 7094607084", sub: "Mon–Fri, 9am – 6pm EST" },
    { icon: "📍", title: "Visit Us", value: "Forest Road, Theni 625531", sub: "Tamil Nadu, India" },
];

function Contact() {
    const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(false);
    const [openFaq, setOpenFaq] = useState(null);

    useEffect(() => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }, []);

    const validate = () => {
        const newErrors = {};
        if (!form.name.trim()) newErrors.name = "Name is required.";
        if (!form.email.trim()) {
            newErrors.email = "Email is required.";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
            newErrors.email = "Enter a valid email address.";
        }
        if (!form.subject.trim()) newErrors.subject = "Subject is required.";
        if (!form.message.trim()) newErrors.message = "Message is required.";
        else if (form.message.trim().length < 10) newErrors.message = "Message must be at least 10 characters.";
        return newErrors;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
        if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = validate();
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }
        setSubmitted(true);
        setForm({ name: "", email: "", subject: "", message: "" });
        setErrors({});
    };

    const toggleFaq = (i) => setOpenFaq(openFaq === i ? null : i);

    return (
        <div className={styles.page}>

            {/* ── Page Header ───────────────────────── */}
            <div className={styles.pageHeader}>
                <div className={styles.container}>
                    <h1 className={styles.pageTitle}>Contact Us</h1>
                    <p className={styles.pageSub}>We'd love to hear from you — get in touch with our team</p>
                </div>
            </div>

            {/* ── Info Cards ────────────────────────── */}
            <section className={styles.infoSection}>
                <div className={styles.container}>
                    <div className={styles.infoGrid}>
                        {infoCards.map((card, i) => (
                            <div key={i} className={styles.infoCard}>
                                <span className={styles.infoIcon}>{card.icon}</span>
                                <div>
                                    <h4 className={styles.infoTitle}>{card.title}</h4>
                                    <p className={styles.infoValue}>{card.value}</p>
                                    <p className={styles.infoSub}>{card.sub}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Contact Form + Map ────────────────── */}
            <section className={styles.formSection}>
                <div className={styles.container}>
                    <div className={styles.formMapGrid}>

                        {/* Form */}
                        <div className={styles.formWrap}>
                            <h2 className={styles.formTitle}>Send us a Message</h2>
                            <p className={styles.formSub}>Fill out the form and we'll get back to you within 24 hours.</p>

                            {submitted ? (
                                <div className={styles.successBox}>
                                    <span className={styles.successIcon}>✅</span>
                                    <h3>Message Sent!</h3>
                                    <p>Thanks for reaching out. We'll get back to you within 24 hours.</p>
                                    <button
                                        className={styles.btnPrimary}
                                        onClick={() => setSubmitted(false)}
                                    >
                                        Send Another Message
                                    </button>
                                </div>
                            ) : (
                                <form className={styles.form} onSubmit={handleSubmit} noValidate>
                                    <div className={styles.formRow}>
                                        <div className={styles.fieldGroup}>
                                            <label className={styles.label}>Full Name <span>*</span></label>
                                            <input
                                                type="text"
                                                name="name"
                                                value={form.name}
                                                onChange={handleChange}
                                                placeholder="John Doe"
                                                className={`${styles.input} ${errors.name ? styles.inputError : ""}`}
                                            />
                                            {errors.name && <p className={styles.errorMsg}>{errors.name}</p>}
                                        </div>
                                        <div className={styles.fieldGroup}>
                                            <label className={styles.label}>Email Address <span>*</span></label>
                                            <input
                                                type="email"
                                                name="email"
                                                value={form.email}
                                                onChange={handleChange}
                                                placeholder="john@example.com"
                                                className={`${styles.input} ${errors.email ? styles.inputError : ""}`}
                                            />
                                            {errors.email && <p className={styles.errorMsg}>{errors.email}</p>}
                                        </div>
                                    </div>
                                    <div className={styles.fieldGroup}>
                                        <label className={styles.label}>Subject <span>*</span></label>
                                        <input
                                            type="text"
                                            name="subject"
                                            value={form.subject}
                                            onChange={handleChange}
                                            placeholder="How can we help?"
                                            className={`${styles.input} ${errors.subject ? styles.inputError : ""}`}
                                        />
                                        {errors.subject && <p className={styles.errorMsg}>{errors.subject}</p>}
                                    </div>
                                    <div className={styles.fieldGroup}>
                                        <label className={styles.label}>Message <span>*</span></label>
                                        <textarea
                                            name="message"
                                            value={form.message}
                                            onChange={handleChange}
                                            placeholder="Write your message here..."
                                            rows={5}
                                            className={`${styles.textarea} ${errors.message ? styles.inputError : ""}`}
                                        />
                                        {errors.message && <p className={styles.errorMsg}>{errors.message}</p>}
                                    </div>
                                    <button type="submit" className={styles.btnPrimary}>
                                        Send Message →
                                    </button>
                                </form>
                            )}
                        </div>

                        {/* Map */}
                        <div className={styles.mapWrap}>
                            <h2 className={styles.formTitle}>Our Location</h2>
                            <p className={styles.formSub}>123 Tech Street, New York, NY 10001</p>
                            <div className={styles.mapFrame}>
                                <iframe
                                    title="TechStore Location"
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9663095343017!2d-74.00425878428698!3d40.74076684379132!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259bf5c1654f3%3A0xc80f9cfce5383d5d!2sNew%20York%2C%20NY!5e0!3m2!1sen!2sus!4v1617027045642!5m2!1sen!2sus"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                />
                            </div>
                            <div className={styles.hoursBox}>
                                <h4 className={styles.hoursTitle}>🕐 Business Hours</h4>
                                <div className={styles.hoursList}>
                                    <div className={styles.hoursRow}>
                                        <span>Monday – Friday</span>
                                        <span>9:00 AM – 6:00 PM</span>
                                    </div>
                                    <div className={styles.hoursRow}>
                                        <span>Saturday</span>
                                        <span>10:00 AM – 4:00 PM</span>
                                    </div>
                                    <div className={styles.hoursRow}>
                                        <span>Sunday</span>
                                        <span className={styles.closed}>Closed</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* ── FAQ ───────────────────────────────── */}
            <section className={styles.faqSection}>
                <div className={styles.container}>
                    <div className={styles.sectionHead}>
                        <h2 className={styles.sectionTitle}>Frequently Asked Questions</h2>
                        <p className={styles.sectionSub}>Quick answers to common questions</p>
                    </div>
                    <div className={styles.faqList}>
                        {faqs.map((faq, i) => (
                            <div
                                key={i}
                                className={`${styles.faqItem} ${openFaq === i ? styles.faqOpen : ""}`}
                            >
                                <button
                                    className={styles.faqQuestion}
                                    onClick={() => toggleFaq(i)}
                                >
                                    <span>{faq.question}</span>
                                    <span className={styles.faqIcon}>
                                        {openFaq === i ? "−" : "+"}
                                    </span>
                                </button>
                                {openFaq === i && (
                                    <div className={styles.faqAnswer}>
                                        <p>{faq.answer}</p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

        </div>
    );
}

export default Contact;