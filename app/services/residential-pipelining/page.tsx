import Head from 'next/head';
import styles from '../../page.module.css';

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
    <main className={styles.main}>
      <Head>
        <title>Residential Pipelining | California Pipelining</title>
        <meta name="description" content="Trenchless pipelining for your home. Protect your property and avoid costly excavation with our residential CIPP and pipe bursting solutions."/>
        <script type="application/ld+json">{JSON.stringify(service)}</script>
      </Head>

      <section className={styles.servicesSection}>
        <div className={styles.serviceArticle}>
          <h1 className={styles.servicesTitle}>Residential Pipelining: Protecting Your Home from the Inside Out</h1>
          <p>Your home&apos;s plumbing is its circulatory system. When problems arise, they can be disruptive, messy, and expensive. California Pipelining offers trenchless residential pipelining solutions that protect your home and your wallet. Our no-dig technologies, including CIPP and pipe bursting, allow us to repair and replace your home&apos;s sewer and drain lines without tearing up your yard, driveway, or foundation.</p>

          <h2>Common Residential Pipe Problems We Solve</h2>
          <ul>
            <li><strong>Sewer Backups:</strong> Frequent backups can indicate a serious problem in your main sewer line.</li>
            <li><strong>Slow Drains:</strong> Slow drains throughout your home can be a sign of a blockage or buildup in your pipes.</li>
            <li><strong>Foul Odors:</strong> Unpleasant odors from your drains or yard may indicate a break or leak in your sewer line.</li>
            <li><strong>Lush Patches in Yard:</strong> Unusually green or lush patches of grass in your yard can be a sign of a sewer line leak.</li>
            <li><strong>Foundation Issues:</strong> In severe cases, leaking sewer lines can cause foundation problems, including cracks and settling.</li>
          </ul>

          <h2>Our Residential Pipelining Services</h2>
          <p>We offer a range of trenchless solutions for your home:</p>
          <ul>
            <li><strong>CIPP (Cured-In-Place Pipelining):</strong> We can line your existing pipes with a new, durable epoxy liner, sealing cracks and preventing future root intrusion.</li>
            <li><strong>Pipe Bursting:</strong> For severely damaged or collapsed lines, we can replace the pipe entirely without the need for a trench.</li>
            <li><strong>Drain Cleaning:</strong> Our high-pressure hydro-jetting services can clear even the toughest blockages and restore your drains to full flow.</li>
          </ul>

          <h2>The Benefits of Trenchless for Your Home</h2>
          <ul>
            <li><strong>Preserve Your Property:</strong> No-dig solutions mean no damage to your landscaping, hardscaping, or home&apos;s foundation.</li>
            <li><strong>Save Time and Money:</strong> Trenchless repairs are typically faster and more affordable than traditional methods.</li>
            <li><strong>Long-Lasting Solutions:</strong> Our trenchless repairs are designed to last for decades, giving you peace of mind.</li>
          </ul>
          <p>Don&apos;t let plumbing problems disrupt your life. Contact California Pipelining today to learn more about our residential pipelining services and to schedule a consultation.</p>
        </div>
      </section>
    </main>
  );
};

export default ResidentialPipeliningPage;
