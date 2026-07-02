import Head from 'next/head';
import styles from '../service-page.module.css';
import { PipeBurstingIcon, TrenchlessIcon, CippIcon } from '../../components/icons';

const PipeBurstingPage = () => {
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Pipe Bursting",
    "provider": {
      "@type": "LocalBusiness",
      "name": "California Pipelining",
      "image": "https://www.californiapipelining.com/california-pipelining-logo.png"
    },
    "description": "Pipe bursting is a trenchless method of replacing buried pipelines without the need for a traditional construction trench. Ideal for replacing severely damaged pipes or upsizing the pipe diameter.",
    "areaServed": {
      "@type": "State",
      "name": "California"
    }
  };

  return (
    <div className={styles.servicePageContainer}>
      <Head>
        <title>Pipe Bursting Services | California Pipelining</title>
        <meta name="description" content="Explore our pipe bursting services, a powerful trenchless method for replacing damaged pipelines with minimal disruption."/>
        <script type="application/ld+json">{JSON.stringify(service)}</script>
      </Head>

      <header className={styles.hero}>
        <h1 className={styles.title}>Pipe Bursting</h1>
        <p className={styles.subtitle}>A powerful trenchless solution for pipeline replacement.</p>
      </header>

      <div className={styles.contentWrapper}>
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>What is Pipe Bursting?</h2>
          <p>
            Pipe bursting is a trenchless method of replacing buried pipelines (such as sewer, water, or natural gas pipes) without the need for a traditional construction trench. The process involves pulling a new pipe through the old one, which simultaneously fractures or "bursts" the old pipe outward.
          </p>
          <p style={{ marginTop: '1rem' }}>
            This method is ideal for situations where the existing pipe is too damaged to be lined with CIPP or when a larger diameter pipe is needed to increase flow capacity.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Key Advantages of Pipe Bursting</h2>
          <div className={styles.benefitsGrid}>
            <div className={styles.benefitCard}>
                <div className={styles.benefitIcon}><PipeBurstingIcon width="48" height="48" /></div>
                <h3>Upsize Existing Pipes</h3>
                <p>Allows for the replacement of the old pipe with a new one of the same or larger diameter.</p>
            </div>
             <div className={styles.benefitCard}>
                <div className={styles.benefitIcon}><TrenchlessIcon width="48" height="48" /></div>
                <h3>Minimal Disruption</h3>
                <p>Requires only small entry and exit pits, preserving your landscape and structures.</p>
            </div>
             <div className={styles.benefitCard}>
                <div className={styles.benefitIcon}><CippIcon width="48" height="48" /></div>
                <h3>Durable & Leak-Proof</h3>
                <p>The new, continuous pipe is highly resistant to leaks, root intrusion, and corrosion.</p>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.ctaSection}`}>
            <h2>When to Consider Pipe Bursting</h2>
            <p>Pipe bursting is the preferred method for severely damaged or collapsed pipes, or when an increase in pipe size is necessary. Contact us to see if pipe bursting is the right choice for your project.</p>
        </section>
      </div>
    </div>
  );
};

export default PipeBurstingPage;
