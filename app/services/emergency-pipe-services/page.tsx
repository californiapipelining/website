import Head from 'next/head';
import styles from '../service-page.module.css';
import { EmergencyIcon } from '../../components/icons/EmergencyIcon';
import { TrenchlessIcon } from '../../components/icons/TrenchlessIcon';
import { CippIcon } from '../../components/icons/CippIcon';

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
        <p className={styles.subtitle}>Fast, Reliable, and Ready to Respond When You Need Us Most.</p>
      </header>

      <div className={styles.contentWrapper}>
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>When Crisis Strikes, We Strike Back</h2>
          <p>
            It&apos;s 2 AM on a Sunday, you hear a strange gurgling, and suddenly there&apos;s a sewage backup in your ground-floor bathroom. Or maybe you&apos;re a restaurant owner and your main line collapses right before the Friday night rush. In my years running this business, I&apos;ve seen the look of pure dread on a client&apos;s face during these moments. It&apos;s not just about a broken pipe; it&apos;s the feeling of losing control over your property or your livelihood. That&apos;s why we exist. We don&apos;t just fix plumbing; we provide a lifeline.
          </p>
          <p style={{ marginTop: '1rem' }}>
            Plumbing emergencies are unpredictable and demand immediate, professional intervention. A burst pipe or a severe sewer backup can cause thousands of dollars in property damage and create significant health hazards in a matter of minutes. California Pipelining offers true 24/7 emergency pipe services, deploying rapid, effective, and trenchless solutions when the clock is ticking against you.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Rapid Response & Technical Expertise</h2>
          <p>
            In an emergency, &quot;fast&quot; is only half the battle. If a technician shows up quickly but doesn&apos;t have the specialized equipment or the technical expertise to stop the bleeding, you&apos;re still in trouble. When our team is dispatched, they arrive with the mindset of damage mitigation. We aren&apos;t just looking for a temporary patch; we are diagnosing the failure point to prevent a catastrophic collapse.
          </p>
          <p style={{ marginTop: '1rem' }}>
            We utilize rapid-deployment hydro-jetting to clear the immediate blockage and high-resolution sewer cameras to see exactly what we&apos;re dealing with. If the pipe has structural failure, we can often deploy rapid-cure CIPP (Cured-In-Place Pipe) resins that harden in a fraction of the time of standard materials. This means we can often have your system fully functional in hours, not days, and without the need to bring in heavy excavation equipment that would further disrupt your site.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Defining a True Emergency: An Owner&apos;s Perspective</h2>
          <p>
            People often ask me, &quot;What constitutes a true emergency?&quot; From a business owner&apos;s perspective, if the issue threatens the structural integrity of your foundation, creates a biohazard for your family or employees, or forces you to close your business doors, it&apos;s an emergency. 
          </p>
          <div className={styles.benefitsGrid}>
            <div className={styles.benefitCard}>
                <div className={`${styles.benefitIcon} ${styles.iconSize}`}><EmergencyIcon /></div>
                <h3>Immediate Dispatch</h3>
                <p>Our expert team is on call 24/7. We treat your property as if it were our own, prioritizing rapid arrival and stabilization.</p>
            </div>
             <div className={styles.benefitCard}>
                <div className={`${styles.benefitIcon} ${styles.iconSize}`}><TrenchlessIcon /></div>
                <h3>Rapid Diagnosis</h3>
                <p>Using advanced diagnostics, we quickly identify the source. We don&apos;t guess; we use technology to see the truth.</p>
            </div>
             <div className={styles.benefitCard}>
                <div className={`${styles.benefitIcon} ${styles.iconSize}`}><CippIcon /></div>
                <h3>Trenchless Solutions</h3>
                <p>Whenever possible, we use CIPP or Pipe Bursting for fast, effective repairs that skip the destructive digging phase.</p>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.ctaSection}`}>
            <h2>Restoring Normalcy and Peace of Mind</h2>
            <p>
              Having a reliable trenchless partner is like having the best insurance policy—you hope you never need it, but you&apos;re damn glad it&apos;s there when you do. We don&apos;t just fix the pipe; we restore the normalcy of your life. Our commitment to the California community is built on trust and the knowledge that when the chips are down, we will be there to make it right.
            </p>
            <p style={{ marginTop: '1.5rem', fontWeight: 'bold' }}>
              Don&apos;t wait for the disaster to escalate. If you&apos;re facing a burst pipe, severe backup, or any plumbing crisis, call us immediately. We are your first line of defense, ready to protect your property and your peace of mind.
            </p>
        </section>
      </div>
    </div>
  );
};

export default EmergencyPipeServicesPage;