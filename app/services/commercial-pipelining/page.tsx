import Head from 'next/head';
import styles from '../../page.module.css';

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
    <main className={styles.main}>
      <Head>
        <title>Commercial Pipelining | California Pipelining</title>
        <meta name="description" content="Trenchless pipelining for your business. Minimize downtime and disruption with our commercial CIPP and pipe bursting solutions."/>
        <script type="application/ld+json">{JSON.stringify(service)}</script>
      </Head>

      <section className={styles.servicesSection}>
        <div className={styles.serviceArticle}>
          <h1 className={styles.servicesTitle}>Commercial Pipelining: Protecting Your Business and Your Bottom Line</h1>
          <p>Plumbing problems can be a major disruption for any business. Lost revenue, unhappy customers, and costly repairs can all take a toll on your bottom line. California Pipelining offers commercial pipelining services that are designed to minimize downtime and provide a long-lasting solution to your pipe problems. Our trenchless technologies allow us to repair and replace pipes without the need for major excavation, keeping your business running smoothly.</p>

          <h2>Industries We Serve</h2>
          <p>We provide commercial pipelining services to a wide range of industries, including:</p>
          <ul>
            <li>Restaurants and food service</li>
            <li>Hotels and hospitality</li>
            <li>Retail stores and shopping centers</li>
            <li>Hospitals and healthcare facilities</li>
            <li>Schools and universities</li>
            <li>Office buildings and industrial facilities</li>
            <li>Municipalities and government agencies</li>
          </ul>

          <h2>Our Commercial Pipelining Services</h2>
          <p>We understand the unique needs of our commercial clients. We offer a comprehensive range of trenchless services to meet your specific needs:</p>
          <ul>
            <li><strong>CIPP (Cured-In-Place Pipelining):</strong> We can line your existing pipes with a durable epoxy liner, sealing cracks, and preventing future problems.</li>
            <li><strong>Pipe Bursting:</strong> For severely damaged or undersized lines, we can replace the pipe entirely without the need for a trench.</li>
            <li><strong>Hydro-Jetting:</strong> Our high-pressure water jetting services can clear even the most stubborn blockages, including grease, roots, and debris.</li>
            <li><strong>Preventative Maintenance:</strong> We offer customized preventative maintenance plans to help you avoid future plumbing emergencies.</li>
          </ul>

          <h2>The Benefits of Trenchless for Your Business</h2>
          <ul>
            <li><strong>Minimal Downtime:</strong> Our trenchless repairs are typically completed in a fraction of the time of traditional methods, minimizing disruption to your business.</li>
            <li><strong>Cost-Effective:</strong> Trenchless repairs can save you thousands of dollars in excavation and restoration costs.</li>
            <li><strong>Long-Lasting Solutions:</strong> Our trenchless repairs are designed to last for decades, providing a reliable and long-term solution.</li>
          </ul>
          <p>Don&apos;t let plumbing problems impact your business. Contact California Pipelining today to learn more about our commercial pipelining services and to schedule a consultation.</p>
        </div>
      </section>
    </main>
  );
};

export default CommercialPipeliningPage;
