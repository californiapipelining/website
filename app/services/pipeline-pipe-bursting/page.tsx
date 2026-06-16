import Head from 'next/head';
import styles from '../../page.module.css';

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
    "description": "Pipe bursting is a trenchless method of replacing buried pipelines (such as sewer, water, or natural gas pipes) without the need for a traditional construction trench.",
    "areaServed": {
      "@type": "State",
      "name": "California"
    }
  };

  return (
    <main className={styles.main}>
      <Head>
        <title>Pipeline & Pipe Bursting | California Pipelining</title>
        <meta name="description" content="Learn about our trenchless pipe bursting services for pipeline replacement. A powerful, no-dig solution for severely damaged pipes."/>
        <script type="application/ld+json">{JSON.stringify(service)}</script>
      </Head>

      <section className={styles.servicesSection}>
        <div className={styles.serviceArticle}>
          <h1 className={styles.servicesTitle}>Pipeline & Pipe Bursting: The Ultimate Replacement Solution</h1>
          <p>When a pipeline is too damaged for lining, pipe bursting offers a trenchless replacement solution. California Pipelining is a leader in this advanced technology, which allows us to replace severely damaged or undersized pipes with a new, high-density polyethylene (HDPE) pipe of the same or larger diameter. This method is ideal for situations where the existing pipe is collapsed, has extensive root damage, or is simply too old to be effectively lined.</p>

          <h2>The Pipe Bursting Process: How It Works</h2>
          <ol>
            <li><strong>Access Points:</strong> Small access pits are created at the beginning and end of the pipe segment to be replaced.</li>
            <li><strong>Bursting Head:</strong> A powerful, cone-shaped bursting head is attached to the new HDPE pipe and inserted into the old pipe.</li>
            <li><strong>Hydraulic Power:</strong> The bursting head is pulled through the old pipe by a hydraulic system, fracturing it and pushing the fragments into the surrounding soil.</li>
            <li><strong>New Pipe Installation:</strong> The new HDPE pipe is pulled into place behind the bursting head, creating a brand new, seamless pipeline.</li>
            <li><strong>Connections:</strong> The new pipe is connected to the existing system, and the access pits are filled and restored.</li>
          </ol>

          <h2>Advantages of Pipe Bursting</h2>
          <ul>
            <li><strong>Minimal Disruption:</strong> Like CIPP, pipe bursting is a trenchless method that avoids the need for extensive excavation.</li>
            <li><strong>Upsizing Capability:</strong> Pipe bursting allows for the upsizing of pipes to increase flow capacity, a significant advantage over CIPP.</li>
            <li><strong>Superior Durability:</strong> HDPE pipe is extremely durable, with a lifespan of over 100 years. It is resistant to corrosion, leaks, and root intrusion.</li>
            <li><strong>Cost-Effective:</strong> Pipe bursting is a cost-effective alternative to traditional open-trench excavation, especially in urban or congested areas.</li>
          </ul>

          <h2>When is Pipe Bursting the Right Choice?</h2>
          <p>Pipe bursting is the ideal solution for:</p>
          <ul>
            <li>Collapsed or severely damaged pipes</li>
            <li>Upsizing existing pipelines</li>
            <li>Replacing outdated or undersized pipes</li>
            <li>Situations where CIPP is not feasible</li>
          </ul>
          <p>If you have a severely damaged pipeline, contact California Pipelining to learn if pipe bursting is the right solution for your needs. Our team of experts will provide a comprehensive assessment and a customized solution.</p>
        </div>
      </section>
    </main>
  );
};

export default PipeBurstingPage;
