import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import styles from "../styles/Cart.module.css";
import { useToast } from "../context/ToastContext";

const PROMO_CODES = {
    TECH10: 10,
    SAVE20: 20,
    STORE15: 15,
};

function Cart() {
    const navigate = useNavigate();
    const { cartItems, removeFromCart, updateQuantity, clearCart, cartTotal } = useCart();

    const [promo, setPromo] = useState("");
    const [appliedPromo, setAppliedPromo] = useState(null);
    const [promoError, setPromoError] = useState("");
    const [promoSuccess, setPromoSuccess] = useState("");
    const { addToast } = useToast();

    const discount = appliedPromo ? Math.round(cartTotal * (PROMO_CODES[appliedPromo] / 100)) : 0;
    const shipping = cartTotal > 99 ? 0 : 9.99;
    const tax = Math.round((cartTotal - discount) * 0.08 * 100) / 100;
    const orderTotal = Math.round((cartTotal - discount + shipping + tax) * 100) / 100;

    useEffect(() => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }, []);


    const handleApplyPromo = () => {
        const code = promo.trim().toUpperCase();
        if (!code) return;
        if (PROMO_CODES[code]) {
            setAppliedPromo(code);
            setPromoSuccess(`✓ "${code}" applied — ${PROMO_CODES[code]}% off!`);
            setPromoError("");
        } else {
            setPromoError("Invalid promo code. Try TECH10, SAVE20 or STORE15.");
            setPromoSuccess("");
            setAppliedPromo(null);
        }
    };

    const handleRemovePromo = () => {
        setAppliedPromo(null);
        setPromo("");
        setPromoSuccess("");
        setPromoError("");
    };

    // ── Empty State ──────────────────────────────
    if (cartItems.length === 0) {
        return (
            <div className={styles.emptyPage}>
                <div className={styles.emptyBox}>
                    <span className={styles.emptyIcon}>🛒</span>
                    <h2>Your cart is empty</h2>
                    <p>Looks like you haven't added anything yet.</p>
                    <button
                        className={styles.btnPrimary}
                        onClick={() => navigate("/products")}
                    >
                        Continue Shopping →
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.page}>

            {/* ── Page Header ───────────────────────── */}
            <div className={styles.pageHeader}>
                <div className={styles.container}>
                    <h1 className={styles.pageTitle}>Your Cart</h1>
                    <p className={styles.pageSub}>{cartItems.length} item{cartItems.length !== 1 ? "s" : ""} in your cart</p>
                </div>
            </div>

            <div className={styles.container}>
                <div className={styles.layout}>

                    {/* ── Cart Items ────────────────────── */}
                    <div className={styles.itemsSection}>

                        {/* Header row */}
                        <div className={styles.tableHead}>
                            <span>Product</span>
                            <span>Price</span>
                            <span>Quantity</span>
                            <span>Subtotal</span>
                            <span></span>
                        </div>

                        {/* Items */}
                        <div className={styles.itemsList}>
                            {cartItems.map((item) => (
                                <div key={item.id} className={styles.cartItem}>

                                    {/* Product info */}
                                    <div className={styles.itemProduct}>
                                        <div className={styles.itemImageWrap}>
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className={styles.itemImage}
                                            />
                                        </div>
                                        <div className={styles.itemDetails}>
                                            <span className={styles.itemCategory}>
                                                {item.category.replace("-", " ")}
                                            </span>
                                            <h3 className={styles.itemName}>{item.name}</h3>
                                            {item.badge && (
                                                <span className={styles.itemBadge}>{item.badge}</span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Price */}
                                    <div className={styles.itemPrice} data-label="Price">
                                        ${item.price.toLocaleString()}
                                    </div>

                                    {/* Quantity */}
                                    <div className={styles.itemQty} data-label="Quantity">
                                        <div className={styles.qtyControls}>
                                            <button
                                                className={styles.qtyBtn}
                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                            >
                                                −
                                            </button>
                                            <span className={styles.qtyValue}>{item.quantity}</span>
                                            <button
                                                className={styles.qtyBtn}
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>

                                    {/* Subtotal */}
                                    <div className={styles.itemSubtotal} data-label="Subtotal">
                                        <strong>${(item.price * item.quantity).toLocaleString()}</strong>
                                    </div>

                                    {/* Remove */}
                                    <button
                                        className={styles.removeBtn}
                                        onClick={() => removeFromCart(item.id)}
                                        aria-label="Remove item"
                                    >
                                        ✕
                                    </button>

                                </div>
                            ))}
                        </div>

                        {/* Cart Actions */}
                        <div className={styles.cartActions}>
                            <button
                                className={styles.btnOutline}
                                onClick={() => navigate("/products")}
                            >
                                ← Continue Shopping
                            </button>
                            <button
                                className={styles.clearBtn}
                                onClick={clearCart}
                            >
                                🗑 Clear Cart
                            </button>
                        </div>
                    </div>

                    {/* ── Order Summary ─────────────────── */}
                    <div className={styles.summary}>
                        <h2 className={styles.summaryTitle}>Order Summary</h2>

                        {/* Promo Code */}
                        <div className={styles.promoSection}>
                            <label className={styles.promoLabel}>Promo Code</label>
                            <div className={styles.promoRow}>
                                <input
                                    type="text"
                                    placeholder="Enter code..."
                                    value={promo}
                                    onChange={(e) => {
                                        setPromo(e.target.value);
                                        setPromoError("");
                                    }}
                                    className={styles.promoInput}
                                    disabled={!!appliedPromo}
                                />
                                {appliedPromo ? (
                                    <button
                                        className={styles.removePromoBtn}
                                        onClick={handleRemovePromo}
                                    >
                                        Remove
                                    </button>
                                ) : (
                                    <button
                                        className={styles.applyBtn}
                                        onClick={handleApplyPromo}
                                    >
                                        Apply
                                    </button>
                                )}
                            </div>
                            {promoError && <p className={styles.promoError}>{promoError}</p>}
                            {promoSuccess && <p className={styles.promoSuccess}>{promoSuccess}</p>}
                        </div>

                        <div className={styles.divider} />

                        {/* Price Breakdown */}
                        <div className={styles.breakdown}>
                            <div className={styles.breakdownRow}>
                                <span>Subtotal</span>
                                <span>${cartTotal.toLocaleString()}</span>
                            </div>
                            {appliedPromo && (
                                <div className={`${styles.breakdownRow} ${styles.discountRow}`}>
                                    <span>Discount ({PROMO_CODES[appliedPromo]}%)</span>
                                    <span>−${discount.toLocaleString()}</span>
                                </div>
                            )}
                            <div className={styles.breakdownRow}>
                                <span>Shipping</span>
                                <span>
                                    {shipping === 0
                                        ? <span className={styles.freeTag}>FREE</span>
                                        : `$${shipping}`}
                                </span>
                            </div>
                            <div className={styles.breakdownRow}>
                                <span>Tax (8%)</span>
                                <span>${tax}</span>
                            </div>
                        </div>

                        <div className={styles.divider} />

                        {/* Total */}
                        <div className={styles.totalRow}>
                            <span>Total</span>
                            <span className={styles.totalAmount}>${orderTotal.toLocaleString()}</span>
                        </div>

                        {shipping === 0 && (
                            <p className={styles.freeShippingNote}>
                                🎉 You qualify for free shipping!
                            </p>
                        )}

                        {shipping > 0 && (
                            <p className={styles.shippingNote}>
                                Add ${(99 - cartTotal).toFixed(2)} more for free shipping
                            </p>
                        )}

                        <button
                            className={styles.checkoutBtn}
                            onClick={() =>
                                //  alert("Checkout coming soon!")
                                addToast({ message: `Checkout coming soon!`, type: "info" })
                            }
                        >
                            Proceed to Checkout →
                        </button>

                        {/* Accepted payments */}
                        <div className={styles.payments}>
                            <span>🔒 Secure Checkout</span>
                            <div className={styles.payIcons}>
                                <span>💳 Visa</span>
                                <span>💳 Mastercard</span>
                                <span>🅿️ PayPal</span>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}

export default Cart;