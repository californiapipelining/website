import Head from 'next/head';
import styles from '../service-page.module.css';
import { EmergencyIcon, TrenchlessIcon, CippIcon, PipeBurstingIcon } from '../../components/icons';

const EmergencyPipeServicesPage = () => {
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Emergency Pipe Services",
    "provider": {
      "@type": "LocalBusiness",
      "name": "California Pipelining",
      "image": "https://www.californiapipelining.com/california-pipelining-logo.png"
    },
    "description": "24/7 emergency response for urgent pipe issues. We are here to help when you need it most, with fast and reliable trenchless solutions.",
    "areaServed": {
      "@type": "State",
      "name": "California"
    }
  };

  return (
    <div className={styles.servicePageContainer}>
      <Head>
        <title>Emergency Pipe Services | California Pipelining</title>
        <meta name="description" content="24/7 emergency pipe repair services. Fast, reliable, and trenchless solutions for all your urgent pipe problems."/>
        <script type="application/ld+json">{JSON.stringify(service)}</script>
      </Head>

      <header className={styles.hero}>
        <h1 className={styles.title}>24/7 Emergency Pipe Services</h1>
        <p className={styles.subtitle}>Fast, Reliable, and Ready to Respond.</p>
      </header>

      <div className={styles.contentWrapper}>
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>When Crisis Strikes, We Strike Back</h2>
          <p>
            Plumbing emergencies are unpredictable and demand immediate attention. A burst pipe or a severe sewer backup can cause significant damage and health hazards in minutes. California Pipelining offers 24/7 emergency pipe services, deploying rapid, effective, and trenchless solutions when you need them most.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Our Emergency Protocol</h2>
          <div className={styles.benefitsGrid}>
            <div className={styles.benefitCard}>
                <div className={styles.benefitIcon}><EmergencyIcon width="48" height="48" /></div>
                <h3>Immediate Dispatch</h3>
                <p>Our expert team is on call 24/7. We dispatch immediately to mitigate damage and assess the situation.</p>
            </div>
             <div className={styles.benefitCard}>
                <div className={styles.benefitIcon}><TrenchlessIcon width="48" height="48" /></div>
                <h3>Rapid Diagnosis</h3>
                <p>Using advanced diagnostics, we quickly identify the source and extent of the problem.</p>
            </div>
             <div className={styles.benefitCard}>
                <div className={styles.benefitIcon}><CippIcon width="48" height="48" /></div>
                <h3>Trenchless Solutions</h3>
                <p>Whenever possible, we use CIPP or Pipe Bursting for fast, effective repairs with minimal disruption.</p>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.ctaSection}`}>
            <h2>Don't Wait for Disaster to Escalate</h2>
            <p>If you're facing a burst pipe, severe backup, or any other plumbing emergency, call us immediately. We are your first line of defense, ready to restore your system and peace of mind.</p>
        </section>
      </div>
    </div>
  );
};

export default EmergencyPipeServicesPage;
