import { useEffect, useState } from "react";
import styles from "../styles/SimplePage.module.css";

const faqs = [
    { q: "How do I place an order?", a: "Browse our products, add items to your cart, and proceed to checkout. You'll need to provide your shipping address and payment details to complete your order." },
    { q: "Can I modify or cancel my order?", a: "Orders can be modified or cancelled within 1 hour of placing them. Contact our support team at support@techstore.com as soon as possible." },
    { q: "What payment methods do you accept?", a: "We accept Visa, Mastercard, American Express, PayPal, and Apple Pay. All transactions are secured with SSL encryption." },
    { q: "How long does shipping take?", a: "Standard shipping takes 3–5 business days. Express shipping takes 1–2 business days. Free standard shipping on orders over $99." },
    { q: "Do you offer international shipping?", a: "Currently we ship within the US only. International shipping is coming soon — sign up for our newsletter to be notified." },
    { q: "What is your return policy?", a: "We offer a 30-day hassle-free return policy. Items must be unused and in original packaging. Refunds are processed within 5–7 business days." },
    { q: "How do I track my order?", a: "Once your order ships, you'll receive a tracking number by email. You can use this to track your package in real time on our website." },
    { q: "Are the products covered by warranty?", a: "Yes, all products come with the manufacturer's warranty. We also offer an extended TechStore protection plan on select items." },
    { q: "What if I receive a damaged product?", a: "If your item arrives damaged, contact us within 48 hours with photos of the damage. We'll arrange a free replacement or full refund." },
    { q: "How do I contact customer support?", a: "You can reach us at support@techstore.com or call +1 (800) 123-4567, Monday–Friday 9am–6pm EST." },
];

function FAQ() {
    const [open, setOpen] = useState(null);
    const toggle = (i) => setOpen(open === i ? null : i);

    useEffect(() => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }, []);

    return (
        <div className={styles.page}>
            <div className={styles.pageHeader}>
                <div className={styles.container}>
                    <h1 className={styles.pageTitle}>Frequently Asked Questions</h1>
                    <p className={styles.pageSub}>Everything you need to know about TechStore</p>
                </div>
            </div>
            <div className={styles.container}>
                <div className={styles.content}>
                    <div className={styles.faqList}>
                        {faqs.map((faq, i) => (
                            <div key={i} className={`${styles.faqItem} ${open === i ? styles.faqOpen : ""}`}>
                                <button className={styles.faqQ} onClick={() => toggle(i)}>
                                    <span>{faq.q}</span>
                                    <span className={styles.faqIcon}>{open === i ? "−" : "+"}</span>
                                </button>
                                {open === i && (
                                    <div className={styles.faqA}>
                                        <p>{faq.a}</p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default FAQ;