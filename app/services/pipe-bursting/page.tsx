import Head from 'next/head';
import styles from '../service-page.module.css';
import { PipeBurstingIcon } from '../../components/icons/PipeBurstingIcon';
import { TrenchlessIcon } from '../../components/icons/TrenchlessIcon';
import { CippIcon } from '../../components/icons/CippIcon';

const PipeBurstingPage = () => {
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Pipe Bursting",
    "provider": {
      "@type": "LocalBusiness",
      "name": "California Pipelining",
      "image": "https://www.californiapipelining.com/california-pipelining-logo.png"
    },
    "description": "Pipe bursting is a powerful trenchless method for full pipeline replacement. We replace damaged pipes with high-density polyethylene (HDPE) without the need for traditional excavation.",
    "areaServed": {
      "@type": "State",
      "name": "California"
    }
  };

  return (
    <div className={styles.servicePageContainer}>
      <Head>
        <title>Pipe Bursting Services | California Pipelining</title>
        <meta name="description" content="The heavy lifter of trenchless tech. Full pipe replacement and upsizing with no-dig pipe bursting. Durable HDPE solutions for residential and commercial."/>
        <script type="application/ld+json">{JSON.stringify(service)}</script>
      </Head>

      <header className={styles.hero}>
        <h1 className={styles.title}>Pipe Bursting: The Heavy Lifter</h1>
        <p className={styles.subtitle}>Full pipeline replacement without the destructive trenches.</p>
      </header>

      <div className={styles.contentWrapper}>
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>More Than a Repair: A Complete Replacement</h2>
          <p>
            In my years running this business, I’ve seen every type of pipe failure imaginable. While CIPP lining is a fantastic "repair" solution, sometimes a repair isn't enough. That's where Pipe Bursting comes in. I call it the "heavy lifter" of trenchless technology because it isn't just a fix—it's a total replacement. 
          </p>
          <p style={{ marginTop: '1rem' }}>
            What most folks don't realize is that while lining creates a new pipe inside the old one, pipe bursting actually destroys the old, failing line and replaces it with a brand-new, high-performance pipe in the exact same footprint. It’s the closest thing to a traditional replacement without the neighborhood-destroying trenches.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>The Mechanics of the "Burst"</h2>
          <p>
            The process is a marvel of engineering. We use a high-tensile pulling unit to draw a hardened steel "bursting head" through your existing line. As this head—which is larger than the original pipe—is pulled through, it literally "plows" through the old, brittle material. Whether it’s decades-old clay, corroded cast iron, or failing concrete, the bursting head fractures it and pushes the fragments into the surrounding soil.
          </p>
          <p style={{ marginTop: '1rem' }}>
            Directly behind that bursting head, we are simultaneously pulling in a brand-new High-Density Polyethylene (HDPE) pipe. By the time the head reaches our exit point, your old pipe is gone, and a new, continuous line is already in place.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>The Upsizing Advantage</h2>
          <p>
            This is where Pipe Bursting really shines for my commercial clients. Since the bursting head creates a larger path than the original pipe, we can actually "upsize" your lines. If you have a failing 4-inch sewer line but your business has grown and you now need a 6-inch line to handle the flow, we can do that without digging a single trench. It’s a game-changer for infrastructure expansion that doesn't stop your operations.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Why We Use HDPE</h2>
          <p>
            The material we pull in is just as important as the method. HDPE (High-Density Polyethylene) is the gold standard for durability. It’s incredibly flexible, meaning it handles ground shifts and seismic activity better than any rigid pipe. More importantly, the joints are "heat-fused," creating a single, continuous, leak-proof line from start to finish. Roots can't get in, and sewage can't get out.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Bursting vs. Lining: When Do I Recommend It?</h2>
          <div className={styles.benefitsGrid}>
            <div className={styles.benefitCard}>
                <div className={`${styles.benefitIcon} ${styles.iconSize}`}><PipeBurstingIcon /></div>
                <h3>Structural Failure</h3>
                <p>If the original pipe has completely collapsed or has severe offsets, there's no "host" left for a liner. Bursting is the only trenchless way forward.</p>
            </div>
             <div className={styles.benefitCard}>
                <div className={`${styles.benefitIcon} ${styles.iconSize}`}><TrenchlessIcon /></div>
                <h3>Capacity Needs</h3>
                <p>When you need to increase the diameter of your pipe to handle more volume, bursting is the superior choice over lining.</p>
            </div>
             <div className={styles.benefitCard}>
                <div className={`${styles.benefitIcon} ${styles.iconSize}`}><CippIcon /></div>
                <h3>Asset Value</h3>
                <p>From a business owner's perspective, this is a long-term asset play. You aren't just patching a leak; you're installing a 100-year utility line.</p>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.ctaSection}`}>
            <h2>A Lifetime Investment</h2>
            <p>I often tell my clients that pipe bursting is the last time they'll ever have to worry about that specific utility line. It provides total peace of mind and significantly increases the value of your property. If you're looking for a permanent solution that respects your landscape and your budget, let's talk about pipe bursting.</p>
        </section>
      </div>
    </div>
  );
};

export default PipeBurstingPage;