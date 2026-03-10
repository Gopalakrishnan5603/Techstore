import styles from "../styles/SkeletonCard.module.css";

function SkeletonCard() {
    return (
        <div className={styles.card}>
            <div className={styles.image} />
            <div className={styles.info}>
                <div className={`${styles.line} ${styles.short}`} />
                <div className={`${styles.line} ${styles.long}`} />
                <div className={`${styles.line} ${styles.medium}`} />
                <div className={`${styles.line} ${styles.short}`} />
                <div className={styles.btn} />
            </div>
        </div>
    );
}

export function SkeletonGrid({ count = 8 }) {
    return (
        <div className={styles.grid}>
            {Array.from({ length: count }).map((_, i) => (
                <SkeletonCard key={i} />
            ))}
        </div>
    );
}

export default SkeletonCard;