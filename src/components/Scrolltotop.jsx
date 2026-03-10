import { useState, useEffect } from "react";
import styles from "../styles/ScrollToTop.module.css";

function ScrollToTop() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setVisible(window.scrollY > 300);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollUp = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <button
            className={`${styles.btn} ${visible ? styles.show : ""}`}
            onClick={scrollUp}
            aria-label="Scroll to top"
        >
            ↑
        </button>
    );
}

export default ScrollToTop;