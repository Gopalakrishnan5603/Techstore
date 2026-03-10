import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import styles from "../styles/ProductDetails.module.css";

const mockReviews = [
    { id: 1, name: "James T.", rating: 5, date: "Jan 12, 2024", comment: "Absolutely love this product! Build quality is superb and it performs exactly as described. Fast shipping too." },
    { id: 2, name: "Sarah M.", rating: 4, date: "Feb 3, 2024", comment: "Great value for the price. Works perfectly straight out of the box. Would definitely recommend to anyone." },
    { id: 3, name: "Ravi K.", rating: 5, date: "Mar 8, 2024", comment: "Best purchase I've made this year. The quality exceeded my expectations. TechStore never disappoints!" },
    { id: 4, name: "Emily R.", rating: 4, date: "Mar 22, 2024", comment: "Very happy with this. Delivery was fast and product was well packaged. Minor issue with setup but support helped quickly." },
];

function ProductDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const { addToast } = useToast();

    const product = products.find((p) => p.id === Number(id));

    const [quantity, setQuantity] = useState(1);
    const [added, setAdded] = useState(false);
    const [reviewForm, setReviewForm] = useState({ name: "", rating: 5, comment: "" });
    const [reviews, setReviews] = useState(mockReviews);
    const [reviewError, setReviewError] = useState("");

    // Related products — same category, excluding current
    const related = products.filter((p) => p.category === product?.category && p.id !== product?.id).slice(0, 4);

    if (!product) {
        return (
            <div className={styles.notFound}>
                <h2>Product not found</h2>
                <button className={styles.btnPrimary} onClick={() => navigate("/products")}>
                    Back to Products
                </button>
            </div>
        );
    }

    const discount = product.originalPrice
        ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
        : null;

    const handleAddToCart = () => {
        for (let i = 0; i < quantity; i++) addToCart(product);
        addToast({ message: `"${product.name}" added to cart!`, type: "success" });
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
    };

    const renderStars = (rating, size = "md") => (
        <span className={`${styles.stars} ${styles[size]}`}>
            {[1, 2, 3, 4, 5].map((s) => (
                <span key={s} style={{ color: s <= rating ? "#f4b942" : "#ddd" }}>★</span>
            ))}
        </span>
    );

    const handleReviewSubmit = (e) => {
        e.preventDefault();
        if (!reviewForm.name.trim() || !reviewForm.comment.trim()) {
            setReviewError("Please fill in all fields.");
            return;
        }
        const newReview = {
            id: Date.now(),
            name: reviewForm.name,
            rating: reviewForm.rating,
            date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
            comment: reviewForm.comment,
        };
        setReviews((prev) => [newReview, ...prev]);
        setReviewForm({ name: "", rating: 5, comment: "" });
        setReviewError("");
        addToast({ message: "Review submitted! Thank you.", type: "success" });
    };

    const avgRating = (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1);

    return (
        <div className={styles.page}>

            {/* ── Breadcrumb ────────────────────────── */}
            <div className={styles.breadcrumb}>
                <div className={styles.container}>
                    <span onClick={() => navigate("/")}>Home</span>
                    <span className={styles.sep}>›</span>
                    <span onClick={() => navigate("/products")}>Products</span>
                    <span className={styles.sep}>›</span>
                    <span onClick={() => navigate(`/products?category=${product.category}`)}>
                        {product.category.replace("-", " ")}
                    </span>
                    <span className={styles.sep}>›</span>
                    <span className={styles.active}>{product.name}</span>
                </div>
            </div>

            <div className={styles.container}>

                {/* ── Product Main ──────────────────── */}
                <div className={styles.productGrid}>

                    {/* Image */}
                    <div className={styles.imageSection}>
                        <div className={styles.mainImageWrap}>
                            {product.badge && (
                                <span className={styles.badge}>{product.badge}</span>
                            )}
                            <img
                                src={product.image}
                                alt={product.name}
                                className={styles.mainImage}
                            />
                        </div>
                    </div>

                    {/* Info */}
                    <div className={styles.infoSection}>
                        <span className={styles.category}>
                            {product.category.replace("-", " ")}
                        </span>
                        <h1 className={styles.productName}>{product.name}</h1>

                        {/* Rating summary */}
                        <div className={styles.ratingRow}>
                            {renderStars(Math.round(product.rating))}
                            <span className={styles.ratingVal}>{product.rating}</span>
                            <span className={styles.ratingCount}>({product.reviews} reviews)</span>
                        </div>

                        {/* Price */}
                        <div className={styles.priceRow}>
                            <span className={styles.price}>${product.price.toLocaleString()}</span>
                            {product.originalPrice && (
                                <span className={styles.originalPrice}>
                                    ${product.originalPrice.toLocaleString()}
                                </span>
                            )}
                            {discount && (
                                <span className={styles.discountBadge}>{discount}% OFF</span>
                            )}
                        </div>

                        <p className={styles.description}>{product.description}</p>

                        <div className={styles.divider} />

                        {/* Quantity */}
                        <div className={styles.qtyRow}>
                            <span className={styles.qtyLabel}>Quantity</span>
                            <div className={styles.qtyControls}>
                                <button
                                    className={styles.qtyBtn}
                                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                                >−</button>
                                <span className={styles.qtyVal}>{quantity}</span>
                                <button
                                    className={styles.qtyBtn}
                                    onClick={() => setQuantity((q) => q + 1)}
                                >+</button>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className={styles.actions}>
                            <button
                                className={`${styles.btnAddCart} ${added ? styles.added : ""}`}
                                onClick={handleAddToCart}
                            >
                                {added ? "✓ Added to Cart!" : "🛒 Add to Cart"}
                            </button>
                            <button
                                className={styles.btnBuyNow}
                                onClick={() => { handleAddToCart(); navigate("/cart"); }}
                            >
                                Buy Now
                            </button>
                        </div>

                        {/* Perks */}
                        <div className={styles.perks}>
                            <div className={styles.perk}><span>🚚</span> Free shipping over $99</div>
                            <div className={styles.perk}><span>↩️</span> 30-day easy returns</div>
                            <div className={styles.perk}><span>🔒</span> Secure checkout</div>
                        </div>
                    </div>
                </div>

                {/* ── Reviews ───────────────────────── */}
                <div className={styles.reviewsSection}>
                    <div className={styles.reviewsHeader}>
                        <div>
                            <h2 className={styles.reviewsTitle}>Customer Reviews</h2>
                            <div className={styles.reviewsSummary}>
                                {renderStars(Math.round(avgRating), "lg")}
                                <span className={styles.avgRating}>{avgRating}</span>
                                <span className={styles.totalReviews}>({reviews.length} reviews)</span>
                            </div>
                        </div>
                    </div>

                    <div className={styles.reviewsGrid}>
                        {/* Review list */}
                        <div className={styles.reviewList}>
                            {reviews.map((review) => (
                                <div key={review.id} className={styles.reviewCard}>
                                    <div className={styles.reviewTop}>
                                        <div className={styles.reviewAvatar}>
                                            {review.name.charAt(0)}
                                        </div>
                                        <div>
                                            <p className={styles.reviewName}>{review.name}</p>
                                            <p className={styles.reviewDate}>{review.date}</p>
                                        </div>
                                        <div className={styles.reviewStars}>
                                            {renderStars(review.rating)}
                                        </div>
                                    </div>
                                    <p className={styles.reviewComment}>{review.comment}</p>
                                </div>
                            ))}
                        </div>

                        {/* Write review form */}
                        <div className={styles.reviewFormWrap}>
                            <h3 className={styles.reviewFormTitle}>Write a Review</h3>
                            <form className={styles.reviewForm} onSubmit={handleReviewSubmit}>
                                <div className={styles.fieldGroup}>
                                    <label className={styles.label}>Your Name</label>
                                    <input
                                        type="text"
                                        placeholder="John Doe"
                                        value={reviewForm.name}
                                        onChange={(e) => setReviewForm((p) => ({ ...p, name: e.target.value }))}
                                        className={styles.input}
                                    />
                                </div>
                                <div className={styles.fieldGroup}>
                                    <label className={styles.label}>Rating</label>
                                    <div className={styles.starPicker}>
                                        {[1, 2, 3, 4, 5].map((s) => (
                                            <span
                                                key={s}
                                                className={styles.starPickerStar}
                                                style={{ color: s <= reviewForm.rating ? "#f4b942" : "#ddd", cursor: "pointer" }}
                                                onClick={() => setReviewForm((p) => ({ ...p, rating: s }))}
                                            >★</span>
                                        ))}
                                    </div>
                                </div>
                                <div className={styles.fieldGroup}>
                                    <label className={styles.label}>Your Review</label>
                                    <textarea
                                        rows={4}
                                        placeholder="Share your experience..."
                                        value={reviewForm.comment}
                                        onChange={(e) => setReviewForm((p) => ({ ...p, comment: e.target.value }))}
                                        className={styles.textarea}
                                    />
                                </div>
                                {reviewError && <p className={styles.errorMsg}>{reviewError}</p>}
                                <button type="submit" className={styles.btnPrimary}>
                                    Submit Review →
                                </button>
                            </form>
                        </div>
                    </div>
                </div>

                {/* ── Related Products ──────────────── */}
                {related.length > 0 && (
                    <div className={styles.relatedSection}>
                        <h2 className={styles.relatedTitle}>Related Products</h2>
                        <div className={styles.relatedGrid}>
                            {related.map((p) => (
                                <div
                                    key={p.id}
                                    className={styles.relatedCard}
                                    onClick={() => { navigate(`/products/${p.id}`); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                                >
                                    <div className={styles.relatedImageWrap}>
                                        <img src={p.image} alt={p.name} className={styles.relatedImage} />
                                    </div>
                                    <div className={styles.relatedInfo}>
                                        <h4 className={styles.relatedName}>{p.name}</h4>
                                        <span className={styles.relatedPrice}>${p.price.toLocaleString()}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
}

export default ProductDetail;