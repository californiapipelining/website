import Head from 'next/head';
import styles from '../service-page.module.css';
import { ResidentialIcon } from '../../components/icons/ResidentialIcon';
import { CippIcon } from '../../components/icons/CippIcon';
import { PipeBurstingIcon } from '../../components/icons/PipeBurstingIcon';

const ResidentialPipeliningPage = () => {
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Residential Pipelining",
    "provider": {
      "@type": "LocalBusiness",
      "name": "California Pipelining",
      "image": "https://www.californiapipelining.com/california-pipelining-logo.png"
    },
    "description": "Protect your home with our trenchless residential pipelining services. We offer no-dig solutions for sewer and drain lines, preserving your property and saving you money.",
    "areaServed": {
      "@type": "State",
      "name": "California"
    }
  };

  return (
    <div className={styles.servicePageContainer}>
      <Head>
        <title>Residential Pipelining | California Pipelining</title>
        <meta name="description" content="Trenchless pipelining for your home. Protect your property and avoid costly excavation with our residential CIPP and pipe bursting solutions."/>
        <script type="application/ld+json">{JSON.stringify(service)}</script>
      </Head>

      <header className={styles.hero}>
        <h1 className={styles.title}>Residential Pipelining</h1>
        <p className={styles.subtitle}>Protecting Your Home from the Inside Out.</p>
      </header>

      <div className={styles.contentWrapper}>
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>The Modern Solution for Home Plumbing</h2>
          <p>
            I’ve seen it hundreds of times: a homeowner has spent decades meticulously landscaping their yard, building a custom patio, or laying down expensive brick pavers, only to have a single sewer line failure threaten to tear it all apart. In my years in the industry, I’ve realized that for most folks, the "fix" is often scarier than the problem. That’s where we step in.
          </p>
          <p style={{ marginTop: '1rem' }}>
            California Pipelining offers advanced, trenchless residential pipelining that solves your pipe problems without destroying your property. We’re not just fixing pipes; we’re preserving the home you’ve worked so hard to build. Our no-dig technologies restore your home&apos;s sewer and drain lines with surgical precision.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>The Emotional and Physical Cost of Excavation</h2>
          <p>
            The "traditional" way of fixing a pipe involves heavy machinery—backhoes in the front yard, piles of dirt on the driveway, and the inevitable destruction of landscaping or even your home's foundation. It’s loud, it’s messy, and it’s incredibly stressful for your family. I’ve seen families displaced for weeks while contractors dug trenches through their living rooms.
          </p>
          <p style={{ marginTop: '1rem' }}>
            Contrast that with the peace of mind that comes with trenchless technology. We access your lines through existing cleanouts. No trenches, no massive holes, and usually, we’re out of your hair in a single day. It’s the difference between open-heart surgery and a minimally invasive procedure.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Trenchless Services for Your Home</h2>
          <div className={styles.benefitsGrid}>
            <div className={styles.benefitCard}>
                <div className={`${styles.benefitIcon} ${styles.iconSize}`}><CippIcon /></div>
                <h3>CIPP Pipelining</h3>
                <p>We create a "pipe-within-a-pipe" using a durable epoxy liner. It seals cracks and creates a seamless barrier that stops leaks and root intrusion for good.</p>
            </div>
             <div className={styles.benefitCard}>
                <div className={`${styles.benefitIcon} ${styles.iconSize}`}><PipeBurstingIcon /></div>
                <h3>Pipe Bursting</h3>
                <p>For collapsed lines where a liner won't work, we pull a brand-new HDPE pipe through the old one, literally bursting the old pipe out of the way.</p>
            </div>
             <div className={styles.benefitCard}>
                <div className={`${styles.benefitIcon} ${styles.iconSize}`}><ResidentialIcon /></div>
                <h3>Property Preservation</h3>
                <p>Our priority is keeping your structures intact. No damage to hardscaping, foundation, or that prize-winning rose garden.</p>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Solving the "Root" Problem</h2>
          <p>
            Here in California, we love our trees, but those roots are the number one enemy of residential pipes. They find even the smallest hairline crack and grow inside, eventually causing a total collapse. What most folks don't realize is that a "snaked" pipe is just a temporary haircut for those roots.
          </p>
          <p style={{ marginTop: '1rem' }}>
            Our solutions—both CIPP and Pipe Bursting—create a root-proof barrier. There are no joints for roots to penetrate. Once we finish, you can stop worrying about that beautiful oak tree in the front yard becoming a $20,000 plumbing bill.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>ROI: An Investment in Your Home’s Future</h2>
          <p>
            Think of trenchless repair as an investment, not just a repair cost. When it comes time to sell your home, having a documented, warrantied trenchless pipe restoration is a massive selling point. It eliminates the "fear of the unknown" for buyers and adds tangible value to your property disclosure. You’re essentially future-proofing your home’s most critical utility.
          </p>
        </section>

        <section className={`${styles.section} ${styles.ctaSection}`}>
            <h2>A Business Owner's Advice</h2>
            <p>Don't wait for a total backup. If you’re noticing slow drains, gurgling toilets, or strange wet spots in your yard, give us a call. In my experience, ignoring these early warning signs only makes the eventual repair more expensive. Let’s get a camera in there and see what’s actually happening before it becomes an emergency. Contact us today for a consultation.</p>
        </section>
      </div>
    </div>
  );
};

export default ResidentialPipeliningPage;