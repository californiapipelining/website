import styles from './Hero.module.css';

const Hero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.heroContent}>
        <h1 className={styles.heroTitle}>California Pipelining</h1>
        <p className={styles.heroSubtitle}>Your trusted partner for trenchless pipe repair and CIPP solutions.</p>
      </div>
    </section>
  );
};

export default Hero;
