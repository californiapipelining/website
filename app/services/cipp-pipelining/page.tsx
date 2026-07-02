import Head from 'next/head';
import styles from '../service-page.module.css';
import { CippIcon, TrenchlessIcon, PipeBurstingIcon, RoboticCuttingIcon } from '../../components/icons';

const CippPipeliningPage = () => {
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "CIPP Pipelining",
    "provider": {
      "@type": "LocalBusiness",
      "name": "California Pipelining",
      "image": "https://www.californiapipelining.com/california-pipelining-logo.png"
    },
    "description": "Cured-In-Place Pipelining (CIPP) is a trenchless pipeline rehabilitation method that repairs and restores damaged pipes without the need for excavation. We offer expert CIPP solutions for residential and commercial properties.",
    "areaServed": {
      "@type": "State",
      "name": "California"
    }
  };

  return (
    <div className={styles.servicePageContainer}>
      <Head>
        <title>CIPP Pipelining | California Pipelining</title>
        <meta name="description" content="Discover our expert CIPP pipelining services. Trenchless, no-dig solutions for lasting pipe repair. Contact us for a consultation."/>
        <script type="application/ld+json">{JSON.stringify(service)}</script>
      </Head>

      <header className={styles.hero}>
        <h1 className={styles.title}>CIPP Pipelining: The No-Dig Solution</h1>
        <p className={styles.subtitle}>A revolutionary trenchless technology for lasting pipe repair.</p>
      </header>

      <div className={styles.contentWrapper}>
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>The CIPP Process: A Step-by-Step Guide</h2>
          <ol className={styles.processList}>
            <li className={styles.processItem}>
              <div className={styles.processNumber}>1</div>
              <div className={styles.processContent}>
                <h3>Initial Inspection</h3>
                <p>We begin with a thorough video inspection to assess the condition of your pipes and determine if CIPP is the right solution.</p>
              </div>
            </li>
            <li className={styles.processItem}>
              <div className={styles.processNumber}>2</div>
              <div className={styles.processContent}>
                <h3>Pipe Cleaning</h3>
                <p>The existing pipe is cleaned of all roots, debris, and blockages using high-pressure hydro-jetting to ensure a smooth surface for the liner.</p>
              </div>
            </li>
             <li className={styles.processItem}>
              <div className={styles.processNumber}>3</div>
              <div className={styles.processContent}>
                <h3>Liner Installation</h3>
                <p>A flexible, resin-saturated liner is inserted into the damaged pipe.</p>
              </div>
            </li>
             <li className={styles.processItem}>
              <div className={styles.processNumber}>4</div>
              <div className={styles.processContent}>
                <h3>Curing</h3>
                <p>The liner is then cured using steam, hot water, or UV light, which hardens the resin and forms a new, structural pipe.</p>
              </div>
            </li>
             <li className={styles.processItem}>
              <div className={styles.processNumber}>5</div>
              <div className={styles.processContent}>
                <h3>Final Inspection</h3>
                <p>A final video inspection is performed to ensure the liner has been installed correctly and the pipe is fully restored.</p>
              </div>
            </li>
          </ol>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Benefits of CIPP Pipelining</h2>
          <div className={styles.benefitsGrid}>
            <div className={styles.benefitCard}>
                <div className={styles.benefitIcon}><TrenchlessIcon width="48" height="48" /></div>
                <h3>No-Dig Technology</h3>
                <p>Avoids the disruption and expense of excavation, preserving your landscaping, driveway, and other property features.</p>
            </div>
             <div className={styles.benefitCard}>
                <div className={styles.benefitIcon}><CippIcon width="48" height="48" /></div>
                <h3>Cost-Effective</h3>
                <p>CIPP is typically more affordable than traditional pipe replacement methods.</p>
            </div>
             <div className={styles.benefitCard}>
                <div className={styles.benefitIcon}><PipeBurstingIcon width="48" height="48" /></div>
                <h3>Durable and Long-Lasting</h3>
                <p>The new pipe is seamless, jointless, and resistant to corrosion, roots, and leaks, with a life expectancy of over 50 years.</p>
            </div>
             <div className={styles.benefitCard}>
                <div className={styles.benefitIcon}><RoboticCuttingIcon width="48" height="48" /></div>
                <h3>Improved Flow</h3>
                <p>The smooth, new pipe surface increases flow capacity and reduces the likelihood of future blockages.</p>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.ctaSection}`}>
            <h2>Is CIPP Right for You?</h2>
            <p>CIPP is an excellent solution for a variety of pipe problems, including cracks, leaks, root intrusion, and more. If you are experiencing any of these issues, contact California Pipelining today for a consultation.</p>
        </section>
      </div>
    </div>
  );
};

export default CippPipeliningPage;
