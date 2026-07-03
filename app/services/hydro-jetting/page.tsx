import Head from 'next/head';
import styles from '../service-page.module.css';
import { HydroJettingIcon } from '../../components/icons/HydroJettingIcon';
import { CippIcon } from '../../components/icons/CippIcon';
import { TrenchlessIcon } from '../../components/icons/TrenchlessIcon';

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
        <h1 className={styles.title}>Hydro Jetting: Professional Pipe Restoration</h1>
        <p className={styles.subtitle}>More than a clearing—it&apos;s a deep-clean for your infrastructure.</p>
      </header>

      <div className={styles.contentWrapper}>
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Beyond the Basic Clog</h2>
          <p>
            In my years running this business, I&apos;ve seen countless property owners make the mistake of thinking a &quot;snake&quot; or a mechanical cable is a permanent fix. While those tools are great for punching a temporary hole through a soft blockage, they don&apos;t actually clean the pipe. Hydro Jetting is a different beast entirely. We don&apos;t just clear the line; we restore it to its original diameter.
          </p>
          <p style={{ marginTop: '1rem' }}>
            Think of it like a dental cleaning for your pipes. While a snake might be like picking a piece of food out of your teeth, hydro jetting is the professional scaling that removes years of plaque and buildup. It&apos;s a restorative process that scours the walls of the pipe, removing everything from petrified grease to calcified scale.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>The Science of Scouring: PSI vs. GPM</h2>
          <p>
            What most folks don&apos;t realize is that effective jetting isn&apos;t just about raw pressure. It&apos;s a delicate balance between PSI (pounds per square inch) and GPM (gallons per minute). High pressure cuts through the debris, but high flow is what carries that debris out of the system.
          </p>
          <p style={{ marginTop: '1rem' }}>
            We select our nozzle heads with surgical precision based on what our cameras see. If we&apos;re dealing with soft grease in a restaurant, we might use a high-speed rotating nozzle. If it&apos;s a 30-year-old tree root intrusion, we&apos;ll swap to a penetrating &quot;warhead&quot; that can slice through wood. For hard mineral scale, we use specialized de-scaling heads that vibrate and scour without damaging the host pipe.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>The Foundation of a Successful Liner</h2>
          <p>
            If you&apos;re looking at CIPP (Cured-In-Place Pipe) lining, hydro jetting is the most critical step in the entire process. In this industry, we aim for what I call a &quot;hospital-clean&quot; standard. If there is a speck of grease or a thin layer of scale left on that pipe wall, the epoxy resin won&apos;t bond properly.
          </p>
          <p style={{ marginTop: '1rem' }}>
            We spend a significant amount of time jetting and video-inspecting to ensure the host pipe is perfectly prepped. A liner is only as good as the surface it adheres to, and we take pride in delivering a surface that ensures a 50-year bond.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Owner&apos;s Insight: The ROI of Maintenance</h2>
          <p>
            I often tell my commercial clients—especially restaurant owners—that a quarterly maintenance program isn&apos;t an expense; it&apos;s an insurance policy. I&apos;ve seen businesses shut down on a Friday night because of a grease backup that could have been prevented with a $500 maintenance jet. Instead, they end up with a $20,000 emergency bill and lost revenue.
          </p>
          <p style={{ marginTop: '1rem' }}>
            The best part? It&apos;s environmentally friendly. We aren&apos;t dumping harsh, caustic chemicals into the California water system. We are using the pure power of water to protect your investment and keep your business running smoothly.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Why Choose Our Hydro Jetting?</h2>
          <div className={styles.benefitsGrid}>
            <div className={styles.benefitCard}>
                <div className={`${styles.benefitIcon} ${styles.iconSize}`}><HydroJettingIcon /></div>
                <h3>Precision Cleaning</h3>
                <p>We use specific nozzle technology tailored to your specific blockage, ensuring a 360-degree clean.</p>
            </div>
             <div className={styles.benefitCard}>
                <div className={`${styles.benefitIcon} ${styles.iconSize}`}><CippIcon /></div>
                <h3>Liner Ready</h3>
                <p>Our cleaning standards meet the rigorous requirements for structural trenchless pipe lining.</p>
            </div>
             <div className={styles.benefitCard}>
                <div className={`${styles.benefitIcon} ${styles.iconSize}`}><TrenchlessIcon /></div>
                <h3>Chemical-Free</h3>
                <p>A safe, powerful solution that protects your pipes and the environment from toxic runoff.</p>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.ctaSection}`}>
            <h2>Restore Your Flow Today</h2>
            <p>Whether you&apos;re facing a crisis or planning for the future, our hydro jetting service is the definitive answer for pipeline health. Contact us for a consultation and let&apos;s get your system back to peak performance.</p>
        </section>
      </div>
    </div>
  );
};

export default HydroJettingPage;