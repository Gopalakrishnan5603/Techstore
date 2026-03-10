import { useState, useMemo, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { products, categories } from "../data/products";
import { useCart } from "../context/CartContext";
import styles from "../styles/Products.module.css";
import { useToast } from "../context/ToastContext";
import { SkeletonGrid } from "../components/SkeletonCard";

const SORT_OPTIONS = [
    { value: "default", label: "Default" },
    { value: "price-asc", label: "Price: Low to High" },
    { value: "price-desc", label: "Price: High to Low" },
    { value: "rating", label: "Top Rated" },
    { value: "name", label: "Name A–Z" },
];

function Products() {
    const [searchParams, setSearchParams] = useSearchParams();
    const initialCategory = searchParams.get("category") || "all";
    const navigate = useNavigate();
    const { addToast } = useToast();

    const [search, setSearch] = useState("");
    const [activeCategory, setActiveCategory] = useState(initialCategory);
    const [sort, setSort] = useState("default");
    const [addedIds, setAddedIds] = useState([]);

    const { addToCart } = useCart();
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const t = setTimeout(() => setLoading(false), 800);
        return () => clearTimeout(t);
    }, []);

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

    const handleCategoryChange = (slug) => {
        setActiveCategory(slug);
        setSearchParams(slug !== "all" ? { category: slug } : {});
    };

    const filteredProducts = useMemo(() => {
        let result = [...products];

        // Filter by category
        if (activeCategory !== "all") {
            result = result.filter((p) => p.category === activeCategory);
        }

        // Filter by search
        if (search.trim()) {
            const q = search.toLowerCase();
            result = result.filter(
                (p) =>
                    p.name.toLowerCase().includes(q) ||
                    p.category.toLowerCase().includes(q) ||
                    p.description.toLowerCase().includes(q)
            );
        }

        // Sort
        switch (sort) {
            case "price-asc":
                result.sort((a, b) => a.price - b.price);
                break;
            case "price-desc":
                result.sort((a, b) => b.price - a.price);
                break;
            case "rating":
                result.sort((a, b) => b.rating - a.rating);
                break;
            case "name":
                result.sort((a, b) => a.name.localeCompare(b.name));
                break;
            default:
                break;
        }

        return result;
    }, [activeCategory, search, sort]);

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

            {/* ── Page Header ───────────────────────── */}
            <div className={styles.pageHeader}>
                <div className={styles.container}>
                    <h1 className={styles.pageTitle}>Our Products</h1>
                    <p className={styles.pageSub}>
                        Explore {products.length}+ top-quality tech products
                    </p>
                </div>
            </div>

            <div className={styles.container}>

                {/* ── Search + Sort Bar ─────────────────── */}
                <div className={styles.toolbar}>
                    <div className={styles.searchWrap}>
                        <span className={styles.searchIcon}>🔍</span>
                        <input
                            type="text"
                            placeholder="Search products..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className={styles.searchInput}
                        />
                        {search && (
                            <button
                                className={styles.clearSearch}
                                onClick={() => setSearch("")}
                            >
                                ✕
                            </button>
                        )}
                    </div>
                    <div className={styles.sortWrap}>
                        <label className={styles.sortLabel}>Sort by:</label>
                        <select
                            value={sort}
                            onChange={(e) => setSort(e.target.value)}
                            className={styles.sortSelect}
                        >
                            {SORT_OPTIONS.map((opt) => (
                                <option key={opt.value} value={opt.value}>
                                    {opt.label}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* ── Category Filters ──────────────────── */}
                <div className={styles.filters}>
                    <button
                        className={`${styles.filterBtn} ${activeCategory === "all" ? styles.filterActive : ""}`}
                        onClick={() => handleCategoryChange("all")}
                    >
                        All Products
                    </button>
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            className={`${styles.filterBtn} ${activeCategory === cat.slug ? styles.filterActive : ""}`}
                            onClick={() => handleCategoryChange(cat.slug)}
                        >
                            {cat.icon} {cat.name}
                        </button>
                    ))}
                </div>

                {/* ── Results Count ─────────────────────── */}
                <div className={styles.resultsBar}>
                    <p className={styles.resultsCount}>
                        Showing <strong>{filteredProducts.length}</strong> product{filteredProducts.length !== 1 ? "s" : ""}
                        {activeCategory !== "all" && (
                            <span> in <strong>{categories.find(c => c.slug === activeCategory)?.name}</strong></span>
                        )}
                        {search && <span> for "<strong>{search}</strong>"</span>}
                    </p>
                </div>

                {/* ── Products Grid ─────────────────────── */}
                {filteredProducts.length > 0 ? (
                    loading ? <SkeletonGrid count={8} /> :
                        <div className={styles.grid}>
                            {filteredProducts.map((product) => (
                                <div key={product.id} className={styles.card}>
                                    {product.badge && (
                                        <span className={styles.badge}>{product.badge}</span>
                                    )}
                                    <div className={styles.imageWrap} onClick={() => navigate(`/products/${product.id}`)}>
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className={styles.image}
                                        />
                                    </div>
                                    <div className={styles.info}>
                                        <span className={styles.category}>
                                            {product.category.replace("-", " ")}
                                        </span>
                                        <h3 className={styles.name}>{product.name}</h3>
                                        <p className={styles.description}>{product.description}</p>
                                        <div className={styles.rating}>
                                            {renderStars(product.rating)}
                                            <span className={styles.reviewCount}>
                                                ({product.reviews})
                                            </span>
                                        </div>
                                        <div className={styles.pricing}>
                                            <span className={styles.price}>
                                                ${product.price.toLocaleString()}
                                            </span>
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
                                            className={`${styles.addToCart} ${addedIds.includes(product.id) ? styles.added : ""}`}
                                            onClick={() => handleAddToCart(product)}
                                        >
                                            {addedIds.includes(product.id) ? "✓ Added!" : "Add to Cart"}
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                ) : (
                    <div className={styles.empty}>
                        <span className={styles.emptyIcon}>🔍</span>
                        <h3>No products found</h3>
                        <p>Try a different search term or category.</p>
                        <button
                            className={styles.resetBtn}
                            onClick={() => { setSearch(""); handleCategoryChange("all"); }}
                        >
                            Reset Filters
                        </button>
                    </div>
                )}

            </div>
        </div>
    );
}

export default Products;