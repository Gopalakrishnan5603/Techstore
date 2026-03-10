import { useNavigate } from "react-router-dom";
import styles from "../styles/NotFound.module.css";
import { useEffect } from "react";

function NotFound() {
    const navigate = useNavigate();

    useEffect(() => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }, []);

    return (
        <div className={styles.page}>
            <div className={styles.inner}>
                <span className={styles.code}>404</span>
                <h1 className={styles.title}>Page Not Found</h1>
                <p className={styles.desc}>
                    Oops! The page you're looking for doesn't exist or has been moved.
                </p>
                <div className={styles.actions}>
                    <button
                        className={styles.btnPrimary}
                        onClick={() => navigate("/")}
                    >
                        Go Home
                    </button>
                    <button
                        className={styles.btnOutline}
                        onClick={() => navigate("/products")}
                    >
                        Browse Products
                    </button>
                </div>
            </div>
        </div>
    );
}

export default NotFound;