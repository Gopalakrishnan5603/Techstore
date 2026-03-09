import { NavLink } from "react-router-dom";
import { useState, useEffect } from "react";
import styles from "../styles/Header.module.css";
import { useCart } from "../context/CartContext";

function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const { cartCount } = useCart();

    // Lock body scroll when menu is open
    useEffect(() => {
        document.body.style.overflow = menuOpen ? "hidden" : "";
        return () => { document.body.style.overflow = ""; };
    }, [menuOpen]);

    const closeMenu = () => setMenuOpen(false);

    const navLinks = [
        { to: "/", label: "Home" },
        { to: "/products", label: "Products" },
        { to: "/about", label: "About" },
        { to: "/contact", label: "Contact" },
    ];

    return (
        <>
            <header className={styles.header}>
                <div className={styles.container}>

                    <NavLink to="/" className={styles.logo} onClick={closeMenu}>
                        Tech<span>Store</span>
                    </NavLink>

                    <nav className={`${styles.menu} ${menuOpen ? styles.show : ""}`}>
                        <button className={styles.closeBtn} onClick={closeMenu} aria-label="Close menu">✕</button>
                        {navLinks.map(({ to, label }) => (
                            <NavLink
                                key={to}
                                to={to}
                                onClick={closeMenu}
                                className={({ isActive }) =>
                                    isActive ? `${styles.link} ${styles.active}` : styles.link
                                }
                            >
                                {label}
                            </NavLink>
                        ))}
                        <NavLink to="/cart" onClick={closeMenu} className={styles.cartBtn}>
                            🛒 Cart
                        </NavLink>
                    </nav>

                    <div className={styles.rightSection}>
                        <NavLink to="/cart" className={styles.cartBtnDesktop}>
                            🛒 Cart {cartCount > 0 && <span className={styles.cartBadge}>{cartCount}</span>}
                        </NavLink>
                        <button
                            className={styles.hamburger}
                            onClick={() => setMenuOpen(!menuOpen)}
                            aria-label="Toggle menu"
                        >
                            {menuOpen ? "✕" : "☰"}
                        </button>
                    </div>

                </div>
            </header>

            {/* Overlay */}
            {menuOpen && <div className={styles.overlay} onClick={closeMenu} />}
        </>
    );
}

export default Header;