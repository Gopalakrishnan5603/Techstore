import { useEffect } from "react";
import styles from "../styles/SimplePage.module.css";

function Privacy() {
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
                    <h1 className={styles.pageTitle}>Privacy Policy</h1>
                    <p className={styles.pageSub}>Last updated: January 1, 2024</p>
                </div>
            </div>
            <div className={styles.container}>
                <div className={styles.content}>

                    <div className={styles.section}>
                        <h2>1. Information We Collect</h2>
                        <p>We collect information you provide directly to us when you create an account, place an order, or contact us for support. This includes your name, email address, shipping address, and payment information.</p>
                    </div>

                    <div className={styles.section}>
                        <h2>2. How We Use Your Information</h2>
                        <p>We use the information we collect to process and fulfill your orders, send you order confirmations and shipping updates, respond to your comments and questions, and send you marketing communications with your consent.</p>
                    </div>

                    <div className={styles.section}>
                        <h2>3. Information Sharing</h2>
                        <p>We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except to trusted partners who assist in operating our website and servicing you, as long as those parties agree to keep this information confidential.</p>
                    </div>

                    <div className={styles.section}>
                        <h2>4. Cookies</h2>
                        <p>We use cookies to enhance your experience on our website. Cookies help us understand how you use our site, remember your preferences, and provide relevant content. You can choose to disable cookies in your browser settings, though this may affect some functionality.</p>
                    </div>

                    <div className={styles.section}>
                        <h2>5. Data Security</h2>
                        <p>We implement industry-standard security measures to protect your personal information. All payment transactions are encrypted using SSL technology. However, no method of transmission over the Internet is 100% secure.</p>
                    </div>

                    <div className={styles.section}>
                        <h2>6. Your Rights</h2>
                        <p>You have the right to access, correct, or delete your personal information at any time. You may also opt out of marketing emails by clicking the unsubscribe link in any email we send you.</p>
                    </div>

                    <div className={styles.section}>
                        <h2>7. Third-Party Links</h2>
                        <p>Our website may contain links to third-party websites. We are not responsible for the privacy practices of those sites and encourage you to read their privacy policies.</p>
                    </div>

                    <div className={styles.section}>
                        <h2>8. Changes to This Policy</h2>
                        <p>We may update this Privacy Policy from time to time. We will notify you of any significant changes by posting the new policy on this page with an updated date.</p>
                    </div>

                    <div className={styles.section}>
                        <h2>9. Contact Us</h2>
                        <p>If you have any questions about this Privacy Policy, please contact us at <strong>privacy@techstore.com</strong> or write to us at 123 Tech Street, New York, NY 10001.</p>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default Privacy;