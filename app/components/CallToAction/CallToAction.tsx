import styles from './CallToAction.module.css';

const CallToAction = () => {
  return (
    <section className={styles.callToAction}>
      <div className={styles.container}>
        <h2 className={styles.title}>Ready for a Pipelining Revolution?</h2>
        <p className={styles.subtitle}>Contact us today for a free, no-obligation estimate.</p>
        <a href="tel:1234567890" className={styles.ctaButton}>
          Get a Free Estimate
        </a>
      </div>
    </section>
  );
};

export default CallToAction;
