import Head from 'next/head';
import styles from '../service-page.module.css';
import { RoboticCuttingIcon } from '../../components/icons/RoboticCuttingIcon';
import { CippIcon } from '../../components/icons/CippIcon';
import { TrenchlessIcon } from '../../components/icons/TrenchlessIcon';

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
        <p className={styles.subtitle}>The Surgeon's Scalpel of the Pipeline Industry.</p>
      </header>

      <div className={styles.contentWrapper}>
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Precision Engineering in Tight Spaces</h2>
          <p>
            In my years in the industry, I’ve seen plenty of "impossible" blockages. When you’re dealing with infrastructure buried deep underground, you need more than just brute force—you need the surgeon's scalpel. That’s exactly what robotic cutting provides. It’s the pinnacle of modern trenchless technology, allowing us to perform high-stakes repairs and modifications in environments where human hands simply can't go. 
          </p>
          <p style={{ marginTop: '1rem' }}>
            What most folks don't realize is that without these precision machines, many trenchless projects would still require massive excavation. Robotic cutting is the silent partner that makes "no-dig" truly possible, even when the job gets complicated.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Lateral Reinstatement: The Art of the Re-Open</h2>
          <p>
            One of the most frequent questions I get about Cured-In-Place Pipelining (CIPP) is: "If you line the whole main pipe, won't you block all the connections to the houses?" The answer is yes—temporarily. That’s where lateral reinstatement comes in.
          </p>
          <p style={{ marginTop: '1rem' }}>
            After we've successfully cured a new liner inside a main sewer line, we deploy our robotic cutters. These robots travel down the pipe, and using precise GPS-like positioning and high-resolution cameras, they locate the exact spot where a "branch" (or lateral) connects to the main line. Our technicians then remotely control the cutting head to "bore out" the opening from the inside. We restore the flow to that home or office with sub-millimeter precision, ensuring a smooth, snag-free transition that prevents future clogs.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Clearing the "Un-clearable"</h2>
          <p>
            Every business owner in this field has a story about the job other plumbers walked away from. Usually, it involves "un-clearable" obstructions. I’m talking about concrete slurry that’s hardened like a rock inside a pipe, failed liners from previous amateur repairs, or heavy metal intrusions like rebar or old iron stakes. 
          </p>
          <p style={{ marginTop: '1rem' }}>
            Standard hydro-jetting or snaking won't touch these materials. But our robotic milling heads? They chew through almost anything. With diamond-tipped bits and high-torque motors, we can grind away obstructions that would otherwise necessitate ripping up the entire street. It’s about having the right tool for the most stubborn problems.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Live Video Guidance & Technical Edge</h2>
          <div className={styles.benefitsGrid}>
            <div className={styles.benefitCard}>
                <div className={`${styles.benefitIcon} ${styles.iconSize}`}><RoboticCuttingIcon /></div>
                <h3>Millimeter Precision</h3>
                <p>Sophisticated CCTV integration allows our technicians to monitor the cutting process in real-time, ensuring we only remove what's necessary.</p>
            </div>
             <div className={styles.benefitCard}>
                <div className={`${styles.benefitIcon} ${styles.iconSize}`}><TrenchlessIcon /></div>
                <h3>No Excavation Required</h3>
                <p>We solve complex internal pipe issues entirely through existing manholes or cleanouts, preserving your property and the public infrastructure.</p>
            </div>
             <div className={styles.benefitCard}>
                <div className={`${styles.benefitIcon} ${styles.iconSize}`}><CippIcon /></div>
                <h3>Versatile Tooling</h3>
                <p>From grinding and milling to cleaning and reinstating, our robots can be equipped with various heads to handle any specific challenge.</p>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.ctaSection}`}>
            <h2>A Business Owner's Perspective</h2>
            <p>
              From my perspective, investing in robotic cutting technology is about one thing: protecting the client’s bottom line. Having this technical edge means we don't have to tell a property owner we need to dig up their parking lot just to reopen a single connection. It saves thousands in restoration costs and keeps the project timeline moving forward without delay. If you're facing a complex blockage or need professional lateral reinstatement, you want a team that has the technology to handle it remotely. Give us a call, and let's get it fixed the right way.
            </p>
        </section>
      </div>
    </div>
  );
};

export default RoboticCuttingPage;