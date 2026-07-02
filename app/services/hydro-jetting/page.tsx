import Head from 'next/head';
import styles from '../service-page.module.css';
import { HydroJettingIcon, CippIcon, TrenchlessIcon } from '../../components/icons';

const HydroJettingPage = () => {
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Hydro Jetting",
    "provider": {
      "@type": "LocalBusiness",
      "name": "California Pipelining",
      "image": "https://www.californiapipelining.com/california-pipelining-logo.png"
    },
    "description": "Powerful hydro jetting services to clean and clear pipelines of the toughest blockages. We remove grease, scale, roots, and more, restoring pipes to optimal flow.",
    "areaServed": {
      "@type": "State",
      "name": "California"
    }
  };

  return (
    <div className={styles.servicePageContainer}>
      <Head>
        <title>Hydro Jetting Services | California Pipelining</title>
        <meta name="description" content="High-pressure hydro jetting to clear the toughest blockages. Restore your pipes to full capacity with our safe and effective cleaning services."/>
        <script type="application/ld+json">{JSON.stringify(service)}</script>
      </Head>

      <header className={styles.hero}>
        <h1 className={styles.title}>Hydro Jetting</h1>
        <p className={styles.subtitle}>The Ultimate Clean for Your Pipes.</p>
      </header>

      <div className={styles.contentWrapper}>
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Unleash the Power of Water</h2>
          <p>
            Hydro jetting is the ultimate solution for cleaning and clearing pipelines. Using highly pressurized water streams, we can obliterate the most stubborn blockages—from dense tree roots and heavy grease to scale and mineral buildup. This powerful technique scours the entire pipe wall, restoring it to its original diameter and flow capacity.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Why Hydro Jetting is Essential</h2>
          <div className={styles.benefitsGrid}>
            <div className={styles.benefitCard}>
                <div className={styles.benefitIcon}><HydroJettingIcon width="48" height="48" /></div>
                <h3>Comprehensive Cleaning</h3>
                <p>Unlike snakes that just punch a hole, hydro jetting cleans the entire pipe surface for a long-lasting clear.</p>
            </div>
             <div className={styles.benefitCard}>
                <div className={styles.benefitIcon}><CippIcon width="48" height="48" /></div>
                <h3>Perfect Preparation</h3>
                <p>It's a crucial first step for CIPP lining, ensuring the liner adheres perfectly to a clean pipe wall.</p>
            </div>
             <div className={styles.benefitCard}>
                <div className={styles.benefitIcon}><TrenchlessIcon width="48" height="48" /></div>
                <h3>Preventative Power</h3>
                <p>Regular hydro jetting is the best preventative maintenance to avoid costly emergency blockages in the future.</p>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.ctaSection}`}>
            <h2>Restore Your Flow, Prevent Problems</h2>
            <p>Whether you're dealing with a current blockage or want to prevent future ones, our hydro jetting service provides the definitive clean. Contact us for a consultation and experience the difference.</p>
        </section>
      </div>
    </div>
  );
};

export default HydroJettingPage;
