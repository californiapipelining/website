import Head from 'next/head';
import styles from '../service-page.module.css';
import { ResidentialIcon, TrenchlessIcon, CippIcon, PipeBurstingIcon } from '../../components/icons';

const ResidentialPipeliningPage = () => {
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Residential Pipelining",
    "provider": {
      "@type": "LocalBusiness",
      "name": "California Pipelining",
      "image": "https://www.californiapipelining.com/california-pipelining-logo.png"
    },
    "description": "Protect your home with our trenchless residential pipelining services. We offer no-dig solutions for sewer and drain lines, preserving your property and saving you money.",
    "areaServed": {
      "@type": "State",
      "name": "California"
    }
  };

  return (
    <div className={styles.servicePageContainer}>
      <Head>
        <title>Residential Pipelining | California Pipelining</title>
        <meta name="description" content="Trenchless pipelining for your home. Protect your property and avoid costly excavation with our residential CIPP and pipe bursting solutions."/>
        <script type="application/ld+json">{JSON.stringify(service)}</script>
      </Head>

      <header className={styles.hero}>
        <h1 className={styles.title}>Residential Pipelining</h1>
        <p className={styles.subtitle}>Protecting Your Home from the Inside Out.</p>
      </header>

      <div className={styles.contentWrapper}>
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>The Modern Solution for Home Plumbing</h2>
          <p>
            Your home’s plumbing is essential for daily life. When problems arise, they can be disruptive and costly. California Pipelining offers advanced, trenchless residential pipelining that solves your pipe problems without destroying your yard, driveway, or flooring. Our no-dig technologies restore your home's sewer and drain lines efficiently and effectively.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Trenchless Services for Your Home</h2>
          <div className={styles.benefitsGrid}>
            <div className={styles.benefitCard}>
                <div className={styles.benefitIcon}><CippIcon width="48" height="48" /></div>
                <h3>CIPP Pipelining</h3>
                <p>We line your existing pipes with a durable epoxy liner, sealing cracks and stopping root intrusion for good.</p>
            </div>
             <div className={styles.benefitCard}>
                <div className={styles.benefitIcon}><PipeBurstingIcon width="48" height="48" /></div>
                <h3>Pipe Bursting</h3>
                <p>For collapsed or severely damaged lines, we can replace the pipe entirely without a trench.</p>
            </div>
             <div className={styles.benefitCard}>
                <div className={styles.benefitIcon}><ResidentialIcon width="48" height="48" /></div>
                <h3>Protect Your Property</h3>
                <p>Our no-dig solutions mean no damage to your landscaping, hardscaping, or home's foundation.</p>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.ctaSection}`}>
            <h2>Common Problems We Solve</h2>
            <p>From frequent sewer backups and slow drains to foul odors and foundation concerns, our trenchless methods provide a long-lasting solution. Contact us today for a consultation and protect your home for decades to come.</p>
        </section>
      </div>
    </div>
  );
};

export default ResidentialPipeliningPage;
