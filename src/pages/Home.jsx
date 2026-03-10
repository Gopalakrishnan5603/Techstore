import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { categories, featuredProducts } from "../data/products";
import styles from "../styles/Home.module.css";
import { useToast } from "../context/ToastContext";
import { useCart } from "../context/CartContext";


function Home() {
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const { addToast } = useToast();

    useEffect(() => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }, []);

    const handleAddToCart = (product) => {
        addToCart(product);
        addToast({ message: `"${product.name}" added to cart!`, type: "success" });
    };

    const renderStars = (rating) => {
        const full = Math.floor(rating);
        const half = rating % 1 >= 0.5;
        return (
            <span className={styles.stars}>
                {"★".repeat(full)}
                {half ? "½" : ""}
                {"☆".repeat(5 - full - (half ? 1 : 0))}
            </span>
        );
    };

    return (
        <div className={styles.page}>

            {/* ── Hero ─────────────────────────────────────── */}
            <section className={styles.hero}>
                <div className={styles.heroInner}>
                    <div className={styles.heroContent}>
                        <span className={styles.heroBadge}>🔥 New Arrivals 2026</span>
                        <h1 className={styles.heroTitle}>
                            Next-Level <span>Tech</span><br />Starts Here
                        </h1>
                        <p className={styles.heroSub}>
                            Explore the latest laptops, mobiles, headphones, smart watches,
                            and gaming gear — all in one place.
                        </p>
                        <div className={styles.heroActions}>
                            <button
                                className={styles.btnPrimary}
                                onClick={() => navigate("/products")}
                            >
                                Shop Now →
                            </button>
                            <button
                                className={styles.btnOutline}
                                onClick={() => navigate("/about")}
                            >
                                Learn More
                            </button>
                        </div>
                        <div className={styles.heroStats}>
                            <div className={styles.stat}>
                                <strong>500+</strong>
                                <span>Products</span>
                            </div>
                            <div className={styles.statDivider} />
                            <div className={styles.stat}>
                                <strong>50K+</strong>
                                <span>Customers</span>
                            </div>
                            <div className={styles.statDivider} />
                            <div className={styles.stat}>
                                <strong>4.9★</strong>
                                <span>Rating</span>
                            </div>
                        </div>
                    </div>
                    <div className={styles.heroImageWrap}>
                        <div className={styles.heroGlow} />
                        <img
                            src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80"
                            alt="Featured tech"
                            className={styles.heroImage}
                        />
                    </div>
                </div>
            </section>

            {/* ── Deal Banner ──────────────────────────────── */}
            <section className={styles.dealBanner}>
                <div className={styles.dealInner}>
                    <span className={styles.dealIcon}>⚡</span>
                    <p>
                        <strong>Flash Sale — Up to 50% Off</strong> on selected items.
                        Limited time only!
                    </p>
                    <button
                        className={styles.dealBtn}
                        onClick={() => navigate("/products")}
                    >
                        Grab the Deal
                    </button>
                </div>
            </section>

            {/* ── Categories ───────────────────────────────── */}
            <section className={styles.section}>
                <div className={styles.container}>
                    <div className={styles.sectionHead}>
                        <h2 className={styles.sectionTitle}>Shop by Category</h2>
                        <p className={styles.sectionSub}>Browse our wide range of tech products</p>
                    </div>
                    <div className={styles.categoriesGrid}>
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                className={styles.categoryCard}
                                onClick={() => navigate(`/products?category=${cat.slug}`)}
                            >
                                <span className={styles.categoryIcon}>{cat.icon}</span>
                                <span className={styles.categoryName}>{cat.name}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Featured Products ─────────────────────────── */}
            <section className={`${styles.section} ${styles.sectionGray}`}>
                <div className={styles.container}>
                    <div className={styles.sectionHead}>
                        <h2 className={styles.sectionTitle}>Featured Products</h2>
                        <p className={styles.sectionSub}>Handpicked top picks just for you</p>
                    </div>
                    <div className={styles.productsGrid}>
                        {featuredProducts.map((product) => (
                            <div key={product.id} className={styles.productCard}>
                                {product.badge && (
                                    <span className={styles.badge}>{product.badge}</span>
                                )}
                                <div className={styles.productImageWrap}>
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className={styles.productImage}
                                    />
                                </div>
                                <div className={styles.productInfo}>
                                    <span className={styles.productCategory}>
                                        {product.category.replace("-", " ")}
                                    </span>
                                    <h3 className={styles.productName}>{product.name}</h3>
                                    <div className={styles.productRating}>
                                        {renderStars(product.rating)}
                                        <span className={styles.reviewCount}>({product.reviews})</span>
                                    </div>
                                    <div className={styles.productPricing}>
                                        <span className={styles.price}>${product.price.toLocaleString()}</span>
                                        {product.originalPrice && (
                                            <span className={styles.originalPrice}>
                                                ${product.originalPrice.toLocaleString()}
                                            </span>
                                        )}
                                        {product.originalPrice && (
                                            <span className={styles.discount}>
                                                -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                                            </span>
                                        )}
                                    </div>
                                    <button
                                        className={styles.addToCart}
                                        onClick={() => handleAddToCart(product)}
                                    >
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className={styles.viewAllWrap}>
                        <button
                            className={styles.btnPrimary}
                            onClick={() => navigate("/products")}
                        >
                            View All Products →
                        </button>
                    </div>
                </div>
            </section>

            {/* ── Why Choose Us ─────────────────────────────── */}
            <section className={styles.section}>
                <div className={styles.container}>
                    <div className={styles.sectionHead}>
                        <h2 className={styles.sectionTitle}>Why Choose TechStore?</h2>
                        <p className={styles.sectionSub}>We make tech shopping easy, safe and fast</p>
                    </div>
                    <div className={styles.featuresGrid}>
                        {[
                            { icon: "🚚", title: "Free Shipping", desc: "Free delivery on all orders over $99. Fast and reliable." },
                            { icon: "🔒", title: "Secure Payment", desc: "100% secure transactions with SSL encryption protection." },
                            { icon: "↩️", title: "Easy Returns", desc: "30-day hassle-free return policy on all products." },
                            { icon: "🎧", title: "24/7 Support", desc: "Our support team is available around the clock for you." },
                        ].map((f, i) => (
                            <div key={i} className={styles.featureCard}>
                                <span className={styles.featureIcon}>{f.icon}</span>
                                <h4 className={styles.featureTitle}>{f.title}</h4>
                                <p className={styles.featureDesc}>{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Newsletter ────────────────────────────────── */}
            <section className={styles.newsletter}>
                <div className={styles.container}>
                    <div className={styles.newsletterInner}>
                        <div className={styles.newsletterText}>
                            <h2>Stay in the Loop 📬</h2>
                            <p>Get exclusive deals, new arrivals & tech news straight to your inbox.</p>
                        </div>
                        <div className={styles.newsletterForm}>
                            <input
                                type="email"
                                placeholder="Enter your email address"
                                className={styles.newsletterInput}
                            />
                            <button className={styles.btnPrimary}>Subscribe</button>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
}

export default Home;