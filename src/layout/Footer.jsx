import { NavLink } from "react-router-dom";
import styles from "../styles/Footer.module.css";

function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className={styles.footer}>
            <div className={styles.container}>

                <div className={styles.brand}>
                    <h2 className={styles.logo}>Tech<span>Store</span></h2>
                    <p className={styles.tagline}>Your one-stop shop for the latest tech gadgets and accessories.</p>
                </div>

                <div className={styles.links}>
                    <h4>Quick Links</h4>
                    <ul>
                        <li><NavLink to="/">Home</NavLink></li>
                        <li><NavLink to="/products">Products</NavLink></li>
                        <li><NavLink to="/about">About</NavLink></li>
                        <li><NavLink to="/contact">Contact</NavLink></li>
                    </ul>
                </div>

                <div className={styles.links}>
                    <h4>Support</h4>
                    <ul>
                        <li><NavLink to="/faq">FAQ</NavLink></li>
                        <li><NavLink to="/shipping">Shipping</NavLink></li>
                        <li><NavLink to="/returns">Returns</NavLink></li>
                        <li><NavLink to="/privacy">Privacy Policy</NavLink></li>
                    </ul>
                </div>

                <div className={styles.contact}>
                    <h4>Contact Us</h4>
                    <p>📧 support@techstore.com</p>
                    <p>📞 +1 (800) 123-4567</p>
                    <p>📍 123 Tech Street, NY 10001</p>
                </div>

            </div>

            <div className={styles.bottom}>
                <p>© {year} TechStore. All rights reserved.</p>
            </div>
        </footer>
    );
}

export default Footer;