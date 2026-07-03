import Head from 'next/head';
import styles from '../service-page.module.css';
import { CippIcon } from '../../components/icons/CippIcon';
import { TrenchlessIcon } from '../../components/icons/TrenchlessIcon';
import { PipeBurstingIcon } from '../../components/icons/PipeBurstingIcon';
import { RoboticCuttingIcon } from '../../components/icons/RoboticCuttingIcon';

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
        <h1 className={styles.title}>CIPP Pipelining: The Gold Standard of Trenchless Technology</h1>
        <p className={styles.subtitle}>A sophisticated "pipe-within-a-pipe" solution for modern infrastructure.</p>
      </header>

      <div className={styles.contentWrapper}>
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>The Evolution of Pipe Repair</h2>
          <p>
            In my years in the industry, I’ve seen the shift from the "brute force" method of digging up yards to the sophisticated science of Cured-In-Place Pipe (CIPP). What most folks don't realize is that CIPP isn't just a patch—it's a total structural rehabilitation. We are essentially creating a brand-new, jointless pipe inside your old, failing one. It’s the "gold standard" because it addresses the root cause of failure without the collateral damage of traditional excavation.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>The Science of Resins and Curing</h2>
          <p>
            When we talk about CIPP, we’re really talking about chemistry. Depending on your specific situation—whether it's a residential sewer line or a commercial industrial drain—we select the resin that fits. <strong>Epoxy resins</strong> are our go-to for residential work because they are incredibly strong and odorless. For industrial applications with high-temperature discharge or chemical exposure, we might move to <strong>Vinyl Ester</strong> or <strong>Polyester</strong> resins.
          </p>
          <p style={{ marginTop: '1rem' }}>
            The "Curing" part is just as critical. While <strong>Ambient Curing</strong> works for many jobs, we often utilize <strong>Hot Water</strong> or <strong>Steam</strong> to accelerate the polymerization process, ensuring a rock-hard finish in hours rather than days. In high-stakes commercial environments, we even use <strong>UV Curing</strong>, which offers the fastest turnaround and the most precise control over the hardening process.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>The CIPP Process: A Step-by-Step Guide</h2>
          <ol className={styles.processList}>
            <li className={styles.processItem}>
              <div className={styles.processNumber}>1</div>
              <div className={styles.processContent}>
                <h3>HD Video Inspection</h3>
                <p>We don't guess; we know. We start with a high-definition video inspection to map out cracks, root intrusions, and structural offsets.</p>
              </div>
            </li>
            <li className={styles.processItem}>
              <div className={styles.processNumber}>2</div>
              <div className={styles.processContent}>
                <h3>Mechanical Cleaning</h3>
                <p>The host pipe is scrubbed using hydro-jetting or mechanical tools. This ensures the resin-saturated liner bonds perfectly to the pipe walls.</p>
              </div>
            </li>
             <li className={styles.processItem}>
              <div className={styles.processNumber}>3</div>
              <div className={styles.processContent}>
                <h3>Liner Inversion</h3>
                <p>The flexible liner, saturated with the chosen resin, is "inverted" or pulled into the pipe using air or water pressure.</p>
              </div>
            </li>
             <li className={styles.processItem}>
              <div className={styles.processNumber}>4</div>
              <div className={styles.processContent}>
                <h3>Controlled Curing</h3>
                <p>We introduce heat or UV light to trigger the chemical reaction that hardens the resin into a structural pipe.</p>
              </div>
            </li>
             <li className={styles.processItem}>
              <div className={styles.processNumber}>5</div>
              <div className={styles.processContent}>
                <h3>Final Verification</h3>
                <p>A post-installation video check confirms the new pipe is smooth, seamless, and ready for 50+ years of service.</p>
              </div>
            </li>
          </ol>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Structural Integrity & Longevity</h2>
          <p>
            People often ask, "Is it as strong as the original?" The answer is usually: it's stronger. We follow <strong>ASTM F1216</strong> standards, which means the new CIPP liner is designed to be a fully structural, self-supporting pipe. Even if your old host pipe completely disintegrated, the new liner would hold the load. With a <strong>50-year design life</strong>, this is truly a "once-in-a-lifetime" fix. It resists corrosion, prevents root intrusion, and actually improves flow capacity because of its smooth interior surface.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Nuances: Residential vs. Commercial</h2>
          <p>
            Residential jobs often require navigating tight 45 or 90-degree bends under a home’s foundation. We use specialized flexible liners for this. In the commercial world, it’s all about scale and timing. We handle large-diameter mainlines and high-traffic areas where shutting down for a week isn't an option. Whether it’s a complex home layout or a massive commercial facility, CIPP adapts to the environment.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Benefits of CIPP Pipelining</h2>
          <div className={styles.benefitsGrid}>
            <div className={styles.benefitCard}>
                <div className={styles.benefitIcon}><TrenchlessIcon width={48} height={48} /></div>
                <h3>No-Dig Technology</h3>
                <p>Preserve your landscaping, driveways, and historic structures. If we can see it, we can line it without a trench.</p>
            </div>
             <div className={styles.benefitCard}>
                <div className={styles.benefitIcon}><CippIcon width={48} height={48} /></div>
                <h3>Business Continuity</h3>
                <p>For my fellow business owners: this means no downtime. Keep your doors open while we fix your infrastructure.</p>
            </div>
             <div className={styles.benefitCard}>
                <div className={styles.benefitIcon}><PipeBurstingIcon width={48} height={48} /></div>
                <h3>Unmatched ROI</h3>
                <p>When you factor in the cost of restoring concrete, asphalt, and landscaping, CIPP is the most cost-effective choice.</p>
            </div>
             <div className={styles.benefitCard}>
                <div className={styles.benefitIcon}><RoboticCuttingIcon width={48} height={48} /></div>
                <h3>Flow Optimization</h3>
                <p>The jointless, smooth surface reduces friction, meaning fewer backups and a more efficient system overall.</p>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.ctaSection}`}>
            <h2>A Business Owner's Perspective</h2>
            <p>At the end of the day, you want peace of mind. You want to know that when you flush the toilet or run a production line, you don't have to worry about what's happening underground. CIPP offers that security. If you’re dealing with recurring backups or a diagnosed pipe failure, contact California Pipelining. Let's do this right the first time.</p>
        </section>
      </div>
    </div>
  );
};

export default CippPipeliningPage;