import { useEffect } from "react";
import styles from "../styles/SimplePage.module.css";

function Shipping() {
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
                    <h1 className={styles.pageTitle}>Shipping Policy</h1>
                    <p className={styles.pageSub}>Everything you need to know about our shipping</p>
                </div>
            </div>
            <div className={styles.container}>
                <div className={styles.content}>

                    <div className={styles.infoCards}>
                        <div className={styles.infoCard}>
                            <span className={styles.infoIcon}>🚚</span>
                            <h3>Standard Shipping</h3>
                            <p>3–5 business days</p>
                            <strong>$4.99</strong>
                        </div>
                        <div className={styles.infoCard}>
                            <span className={styles.infoIcon}>⚡</span>
                            <h3>Express Shipping</h3>
                            <p>1–2 business days</p>
                            <strong>$12.99</strong>
                        </div>
                        <div className={styles.infoCard}>
                            <span className={styles.infoIcon}>🎉</span>
                            <h3>Free Shipping</h3>
                            <p>On orders over $99</p>
                            <strong>FREE</strong>
                        </div>
                    </div>

                    <div className={styles.section}>
                        <h2>Processing Time</h2>
                        <p>Orders are processed within 1–2 business days after payment confirmation. You will receive an email with your tracking number once your order has shipped.</p>
                    </div>

                    <div className={styles.section}>
                        <h2>Shipping Carriers</h2>
                        <p>We ship via UPS, FedEx, and USPS depending on your location and the shipping method selected. The carrier will be assigned at the time of shipment.</p>
                    </div>

                    <div className={styles.section}>
                        <h2>Order Tracking</h2>
                        <p>Once your order ships, you'll receive a confirmation email with a tracking number. Use this number on our website or the carrier's website to track your package in real time.</p>
                    </div>

                    <div className={styles.section}>
                        <h2>Shipping Restrictions</h2>
                        <p>Currently, we only ship within the United States including Alaska and Hawaii. We do not ship to PO Boxes for express orders. International shipping is coming soon.</p>
                    </div>

                    <div className={styles.section}>
                        <h2>Delays</h2>
                        <p>Delivery times may be affected by weather conditions, holidays, or carrier delays. TechStore is not responsible for delays caused by the shipping carrier. If your order is significantly delayed, please contact us and we'll do our best to assist.</p>
                    </div>

                    <div className={styles.noteBox}>
                        <span>📦</span>
                        <p>Have questions about your shipment? Contact us at <strong>support@techstore.com</strong> or call <strong>+1 (800) 123-4567</strong>.</p>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default Shipping;