import Head from 'next/head';
import styles from '../service-page.module.css';
import { RoboticCuttingIcon, CippIcon, TrenchlessIcon } from '../../components/icons';

const RoboticCuttingPage = () => {
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Robotic Cutting",
    "provider": {
      "@type": "LocalBusiness",
      "name": "California Pipelining",
      "image": "https://www.californiapipelining.com/california-pipelining-logo.png"
    },
    "description": "State-of-the-art robotic cutting for precise, trenchless pipe rehabilitation. We remotely reinstate lateral connections, remove obstructions, and prepare pipes for lining without excavation.",
    "areaServed": {
      "@type": "State",
      "name": "California"
    }
  };

  return (
    <div className={styles.servicePageContainer}>
      <Head>
        <title>Robotic Cutting Services | California Pipelining</title>
        <meta name="description" content="Precision robotic cutting for trenchless pipe repair. We handle lateral reinstatements, obstruction removal, and more with no digging required."/>
        <script type="application/ld+json">{JSON.stringify(service)}</script>
      </Head>

      <header className={styles.hero}>
        <h1 className={styles.title}>Robotic Cutting</h1>
        <p className={styles.subtitle}>Precision and Power Inside the Pipe.</p>
      </header>

      <div className={styles.contentWrapper}>
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>The Power of Precision</h2>
          <p>
            Robotic cutting is a cornerstone of modern, trenchless pipe rehabilitation. We utilize advanced, remotely-operated robotic cutters to perform a variety of critical tasks inside pipelines. Controlled with live CCTV video feeds, our expert technicians can execute complex work with surgical precision, all without a single shovel breaking ground.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Applications of Robotic Cutting</h2>
          <div className={styles.benefitsGrid}>
            <div className={styles.benefitCard}>
                <div className={styles.benefitIcon}><RoboticCuttingIcon width="48" height="48" /></div>
                <h3>Lateral Reinstatement</h3>
                <p>After lining a main pipe with CIPP, we use robotic cutters to perfectly reopen the lateral connections.</p>
            </div>
             <div className={styles.benefitCard}>
                <div className={styles.benefitIcon}><TrenchlessIcon width="48" height="48" /></div>
                <h3>Obstruction Removal</h3>
                <p>Effectively removes tough blockages like intruding taps, concrete, metal, and heavy root growth.</p>
            </div>
             <div className={styles.benefitCard}>
                <div className={styles.benefitIcon}><CippIcon width="48" height="48" /></div>
                <h3>Pipe Preparation</h3>
                <p>Precisely trims and prepares pipe joints and surfaces for optimal CIPP liner installation.</p>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.ctaSection}`}>
            <h2>Complex Problems, Solved Remotely</h2>
            <p>Our robotic cutting technology allows us to tackle the most challenging in-pipe problems safely and efficiently. Contact us to learn how our precision robotics can save your project time and money.</p>
        </section>
      </div>
    </div>
  );
};

export default RoboticCuttingPage;
