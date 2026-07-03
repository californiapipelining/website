import Head from 'next/head';
import styles from '../service-page.module.css';
import { CommercialIcon } from '../../components/icons/CommercialIcon';
import { CippIcon } from '../../components/icons/CippIcon';
import { PipeBurstingIcon } from '../../components/icons/PipeBurstingIcon';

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
          <h2 className={styles.sectionTitle}>High-Stakes Infrastructure: A Business Owner's Reality</h2>
          <p>
            As a business owner myself, I know that when a pipe fails, you aren't just looking at a plumbing bill—you're looking at a threat to your operations. In the commercial world, a sewer backup or a failed mainline isn't just an inconvenience; it's a liability, a safety hazard, and a direct hit to your revenue. Whether you're running a restaurant, managing a retail center, or overseeing a hospital, your infrastructure needs to work 24/7. That's where we come in.
          </p>
          <p style={{ marginTop: '1rem' }}>
            California Pipelining specializes in the sophisticated "no-dig" solutions that allow your business to keep moving while we fix the problem underground. We don't just repair pipes; we manage risk and protect your commercial assets.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>The Business Continuity Advantage</h2>
          <p>
            The biggest fear for any Facility Manager or Owner is the "Closed for Construction" sign. Traditional excavation means jackhammers in your lobby, trenches in your parking lot, and days—if not weeks—of downtime. 
          </p>
          <p style={{ marginTop: '1rem' }}>
            In my experience, the true value of trenchless technology lies in business continuity. We often perform our CIPP lining or pipe bursting overnight or during off-peak hours. Your customers and employees never even know we were there. By the time you open your doors in the morning, your critical lines are restored to a better-than-new condition with a 50-year design life.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Scale, Complexity, and Compliance</h2>
          <p>
            Commercial infrastructure is inherently more complex than residential systems. We deal with everything from large-diameter mainlines (12" and up) to complex vertical stacks in high-rise office buildings. Our robotic equipment and specialized resins are designed to handle high-flow environments and harsh chemical discharges that would destroy standard pipes.
          </p>
          <p style={{ marginTop: '1rem' }}>
            Furthermore, we help you stay ahead of the curve with regulatory compliance. Modern environmental and health codes are becoming stricter. Trenchless pipelining allows you to rehabilitate failing systems and stay compliant without the massive carbon footprint and site disruption of a traditional construction project.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Our Commercial Solutions</h2>
          <div className={styles.benefitsGrid}>
            <div className={styles.benefitCard}>
                <div className={`${styles.benefitIcon} ${styles.iconSize}`}><CippIcon /></div>
                <h3>CIPP Lining</h3>
                <p>Perfect for structural repairs in hard-to-reach areas, creating a seamless "pipe-within-a-pipe" that resists corrosion.</p>
            </div>
             <div className={styles.benefitCard}>
                <div className={`${styles.benefitIcon} ${styles.iconSize}`}><PipeBurstingIcon /></div>
                <h3>Pipe Bursting</h3>
                <p>When you need to increase capacity or replace severely collapsed lines without digging up your foundation.</p>
            </div>
             <div className={styles.benefitCard}>
                <div className={`${styles.benefitIcon} ${styles.iconSize}`}><CommercialIcon /></div>
                <h3>Infrastructure Life-Cycle</h3>
                <p>We help Facility Managers extend the life of their buildings for decades, avoiding the massive cost of total replacement.</p>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.ctaSection}`}>
            <h2>Eliminate the Hidden Costs</h2>
            <p>
              When you factor in lost foot traffic, negative online reviews from "construction mess," and employee downtime, traditional repair is often the most expensive option. Pipelining is the smart investment. We provide expert services for hotels, hospitals, shopping centers, and office complexes across California. 
            </p>
            <p style={{ marginTop: '1rem' }}>
              Protect your investment and your bottom line. Contact us today for a commercial-grade consultation.
            </p>
        </section>
      </div>
    </div>
  );
};

export default CommercialPipeliningPage;