import { useEffect } from "react";
import styles from "../styles/SimplePage.module.css";

function Returns() {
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
                    <h1 className={styles.pageTitle}>Returns & Refunds</h1>
                    <p className={styles.pageSub}>30-day hassle-free returns on all products</p>
                </div>
            </div>
            <div className={styles.container}>
                <div className={styles.content}>

                    <div className={styles.infoCards}>
                        <div className={styles.infoCard}>
                            <span className={styles.infoIcon}>📅</span>
                            <h3>Return Window</h3>
                            <p>30 days from delivery</p>
                        </div>
                        <div className={styles.infoCard}>
                            <span className={styles.infoIcon}>💰</span>
                            <h3>Refund Time</h3>
                            <p>5–7 business days</p>
                        </div>
                        <div className={styles.infoCard}>
                            <span className={styles.infoIcon}>🆓</span>
                            <h3>Return Shipping</h3>
                            <p>Free on defective items</p>
                        </div>
                    </div>

                    <div className={styles.section}>
                        <h2>Eligibility</h2>
                        <p>To be eligible for a return, your item must be unused, in the same condition you received it, and in its original packaging. Items that are damaged due to misuse are not eligible for return.</p>
                    </div>

                    <div className={styles.section}>
                        <h2>How to Return</h2>
                        <div className={styles.steps}>
                            <div className={styles.step}>
                                <span className={styles.stepNum}>1</span>
                                <div>
                                    <h4>Contact Us</h4>
                                    <p>Email support@techstore.com with your order number and reason for return.</p>
                                </div>
                            </div>
                            <div className={styles.step}>
                                <span className={styles.stepNum}>2</span>
                                <div>
                                    <h4>Get Return Label</h4>
                                    <p>We'll send you a prepaid return shipping label within 24 hours.</p>
                                </div>
                            </div>
                            <div className={styles.step}>
                                <span className={styles.stepNum}>3</span>
                                <div>
                                    <h4>Ship It Back</h4>
                                    <p>Pack the item securely and drop it off at any carrier location.</p>
                                </div>
                            </div>
                            <div className={styles.step}>
                                <span className={styles.stepNum}>4</span>
                                <div>
                                    <h4>Get Refunded</h4>
                                    <p>Refund is processed within 5–7 business days of receiving the return.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className={styles.section}>
                        <h2>Non-Returnable Items</h2>
                        <p>The following items cannot be returned: opened software or digital downloads, items marked as final sale, gift cards, and products that have been damaged by misuse.</p>
                    </div>

                    <div className={styles.section}>
                        <h2>Exchanges</h2>
                        <p>We currently do not offer direct exchanges. If you need a different item, please return your original purchase for a refund and place a new order.</p>
                    </div>

                    <div className={styles.noteBox}>
                        <span>↩️</span>
                        <p>Need to start a return? Email us at <strong>support@techstore.com</strong> with your order number and we'll take care of the rest.</p>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default Returns;