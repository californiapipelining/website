import Link from 'next/link';
import styles from './CallToAction.module.css';

const CallToAction = () => {
  return (
    <section className={styles.ctaSection}>
        <div className={`${styles.decorativeCircle} ${styles.circle1}`}></div>
        <div className={`${styles.decorativeCircle} ${styles.circle2}`}></div>
      <div className={styles.ctaContent}>
        <h2 className={styles.ctaTitle}>Ready to Upgrade Your Infrastructure?</h2>
        <p className={styles.ctaText}>
          Don&apos;t let failing pipes disrupt your life or business. Our trenchless solutions are faster, cleaner, and more cost-effective. Contact us today for a comprehensive consultation and a free, no-obligation quote.
        </p>
        <Link href="/get-a-quote" className={styles.ctaButton}>
          Get a Free Quote
        </Link>
      </div>
    </section>
  );
};

export default CallToAction;
