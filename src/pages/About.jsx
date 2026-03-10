import { useNavigate } from "react-router-dom";
import styles from "../styles/About.module.css";
import { useEffect } from "react";

const stats = [
    { value: "50K+", label: "Happy Customers" },
    { value: "500+", label: "Products" },
    { value: "8+", label: "Years in Business" },
    { value: "4.9★", label: "Average Rating" },
];

const team = [
    {
        name: "Alex Carter",
        role: "Founder & CEO",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80",
        bio: "10+ years in tech retail. Passionate about making premium tech accessible to everyone.",
    },
    {
        name: "Sarah Mitchell",
        role: "Head of Products",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&q=80",
        bio: "Former Apple engineer. Curates every product in our store with obsessive attention to quality.",
    },
    {
        name: "James Wong",
        role: "Lead Developer",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=80",
        bio: "Full-stack developer building the seamless shopping experience you enjoy every day.",
    },
    {
        name: "Priya Sharma",
        role: "Customer Success",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&q=80",
        bio: "Dedicated to making sure every customer has an outstanding experience with TechStore.",
    },
];

const milestones = [
    { year: "2018", title: "TechStore Founded", desc: "Started as a small online shop with just 20 products and a big dream." },
    { year: "2020", title: "10,000 Customers", desc: "Reached our first major milestone — 10K happy customers across the country." },
    { year: "2022", title: "Expanded Categories", desc: "Added gaming accessories and smart watches to our growing catalog." },
    { year: "2024", title: "500+ Products", desc: "Grew to over 500 carefully curated tech products from top global brands." },
    { year: "2026", title: "50K+ Customers", desc: "Now serving over 50,000 customers with a 4.9 star average rating." },
];

function About() {
    const navigate = useNavigate();

    useEffect(() => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }, []);

    return (
        <div className={styles.page}>

            {/* ── Hero ──────────────────────────────── */}
            <section className={styles.hero}>
                <div className={styles.container}>
                    <div className={styles.heroInner}>
                        <div className={styles.heroContent}>
                            <span className={styles.heroBadge}>About Us</span>
                            <h1 className={styles.heroTitle}>
                                We're on a Mission to Make <span>Tech Accessible</span>
                            </h1>
                            <p className={styles.heroDesc}>
                                TechStore was built with one goal — to bring the world's best technology
                                to everyone, at honest prices, with exceptional service. We believe
                                great tech should be simple to find, easy to buy, and reliable to use.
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
                                    onClick={() => navigate("/contact")}
                                >
                                    Contact Us
                                </button>
                            </div>
                        </div>
                        <div className={styles.heroImageWrap}>
                            <img
                                src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=600&q=80"
                                alt="Tech workspace"
                                className={styles.heroImage}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Stats ─────────────────────────────── */}
            <section className={styles.statsSection}>
                <div className={styles.container}>
                    <div className={styles.statsGrid}>
                        {stats.map((stat, i) => (
                            <div key={i} className={styles.statCard}>
                                <strong className={styles.statValue}>{stat.value}</strong>
                                <span className={styles.statLabel}>{stat.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Our Story ─────────────────────────── */}
            <section className={styles.section}>
                <div className={styles.container}>
                    <div className={styles.sectionHead}>
                        <h2 className={styles.sectionTitle}>Our Story</h2>
                        <p className={styles.sectionSub}>How TechStore went from a small idea to a thriving platform</p>
                    </div>
                    <div className={styles.timeline}>
                        {milestones.map((m, i) => (
                            <div key={i} className={`${styles.timelineItem} ${i % 2 === 0 ? styles.left : styles.right}`}>
                                <div className={styles.timelineCard}>
                                    <span className={styles.timelineYear}>{m.year}</span>
                                    <h3 className={styles.timelineTitle}>{m.title}</h3>
                                    <p className={styles.timelineDesc}>{m.desc}</p>
                                </div>
                                <div className={styles.timelineDot} />
                            </div>
                        ))}
                        <div className={styles.timelineLine} />
                    </div>
                </div>
            </section>

            {/* ── Values ────────────────────────────── */}
            <section className={`${styles.section} ${styles.sectionGray}`}>
                <div className={styles.container}>
                    <div className={styles.sectionHead}>
                        <h2 className={styles.sectionTitle}>What We Stand For</h2>
                        <p className={styles.sectionSub}>The values that drive everything we do</p>
                    </div>
                    <div className={styles.valuesGrid}>
                        {[
                            { icon: "🎯", title: "Quality First", desc: "Every product in our store is hand-picked and tested to meet our high standards." },
                            { icon: "💰", title: "Fair Pricing", desc: "We believe in transparent, honest pricing — no hidden fees, no gimmicks." },
                            { icon: "🤝", title: "Customer Trust", desc: "Your satisfaction is our top priority. We stand behind every product we sell." },
                            { icon: "🚀", title: "Always Innovating", desc: "We constantly update our catalog with the latest and greatest in tech." },
                        ].map((v, i) => (
                            <div key={i} className={styles.valueCard}>
                                <span className={styles.valueIcon}>{v.icon}</span>
                                <h4 className={styles.valueTitle}>{v.title}</h4>
                                <p className={styles.valueDesc}>{v.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Team ──────────────────────────────── */}
            <section className={styles.section}>
                <div className={styles.container}>
                    <div className={styles.sectionHead}>
                        <h2 className={styles.sectionTitle}>Meet the Team</h2>
                        <p className={styles.sectionSub}>The people behind TechStore</p>
                    </div>
                    <div className={styles.teamGrid}>
                        {team.map((member, i) => (
                            <div key={i} className={styles.teamCard}>
                                <div className={styles.teamImageWrap}>
                                    <img
                                        src={member.image}
                                        alt={member.name}
                                        className={styles.teamImage}
                                    />
                                </div>
                                <div className={styles.teamInfo}>
                                    <h3 className={styles.teamName}>{member.name}</h3>
                                    <span className={styles.teamRole}>{member.role}</span>
                                    <p className={styles.teamBio}>{member.bio}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CTA Banner ────────────────────────── */}
            <section className={styles.cta}>
                <div className={styles.container}>
                    <div className={styles.ctaInner}>
                        <h2 className={styles.ctaTitle}>Ready to Explore Our Store?</h2>
                        <p className={styles.ctaDesc}>
                            Browse 500+ premium tech products with free shipping on orders over $99.
                        </p>
                        <button
                            className={styles.btnPrimary}
                            onClick={() => navigate("/products")}
                        >
                            Shop Now →
                        </button>
                    </div>
                </div>
            </section>

        </div>
    );
}

export default About;