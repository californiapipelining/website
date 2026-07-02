import Head from 'next/head';
import styles from '../service-page.module.css';
import { CommercialIcon, CippIcon, PipeBurstingIcon, TrenchlessIcon } from '../../components/icons';

const CommercialPipeliningPage = () => {
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Commercial Pipelining",
    "provider": {
      "@type": "LocalBusiness",
      "name": "California Pipelining",
      "image": "https://www.californiapipelining.com/california-pipelining-logo.png"
    },
    "description": "Keep your business running smoothly with our efficient and long-lasting commercial pipelining solutions. We offer trenchless pipe repair and replacement for all types of commercial properties.",
    "areaServed": {
      "@type": "State",
      "name": "California"
    }
  };

  return (
    <div className={styles.servicePageContainer}>
      <Head>
        <title>Commercial Pipelining | California Pipelining</title>
        <meta name="description" content="Trenchless pipelining for your business. Minimize downtime and disruption with our commercial CIPP and pipe bursting solutions."/>
        <script type="application/ld+json">{JSON.stringify(service)}</script>
      </Head>

      <header className={styles.hero}>
        <h1 className={styles.title}>Commercial Pipelining</h1>
        <p className={styles.subtitle}>Protecting Your Business and Your Bottom Line.</p>
      </header>

      <div className={styles.contentWrapper}>
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Minimize Downtime, Maximize Efficiency</h2>
          <p>
            Plumbing problems can bring a business to a standstill. Lost revenue, operational disruptions, and unexpected costs can severely impact your bottom line. California Pipelining delivers commercial pipelining services designed for minimal downtime and maximum longevity. Our trenchless technologies repair and replace critical pipelines without the need for destructive, large-scale excavation.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Our Commercial Solutions</h2>
          <div className={styles.benefitsGrid}>
            <div className={styles.benefitCard}>
                <div className={styles.benefitIcon}><CippIcon width="48" height="48" /></div>
                <h3>CIPP Lining</h3>
                <p>We line existing pipes with a structural epoxy liner, sealing cracks and preventing future issues without major disruption.</p>
            </div>
             <div className={styles.benefitCard}>
                <div className={styles.benefitIcon}><PipeBurstingIcon width="48" height="48" /></div>
                <h3>Pipe Bursting</h3>
                <p>For severely damaged or undersized lines, we replace pipes trenchlessly, often increasing flow capacity.</p>
            </div>
             <div className={styles.benefitCard}>
                <div className={styles.benefitIcon}><CommercialIcon width="48" height="48" /></div>
                <h3>Business-Focused</h3>
                <p>Our solutions are designed to keep your business running smoothly with minimal interruption.</p>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.ctaSection}`}>
            <h2>Industries We Serve</h2>
            <p>We provide expert pipelining for restaurants, hotels, hospitals, retail centers, office buildings, and more. Protect your investment and avoid unnecessary downtime. Contact us today for a commercial consultation.</p>
        </section>
      </div>
    </div>
  );
};

export default CommercialPipeliningPage;
