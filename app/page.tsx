import Link from 'next/link';
import styles from './page.module.css';
import ServiceCard from './components/ServiceCard';
import Faq from './components/Faq';

export default function Home() {
  return (
    <main className={styles.main}>
      <section className={styles.hero} style={{ backgroundImage: "url('https://images.unsplash.com/photo-1519810755548-396410da4c35?q=80&w=2070&auto=format&fit=crop')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Trenchless Pipe Repair Experts</h1>
          <p className={styles.heroSubtitle}>Innovative, non-invasive solutions for your pipeline problems.</p>
        </div>
      </section>

      <section id="services" className={styles.servicesSection}>
        <h2 className={styles.servicesTitle}>Our Services</h2>
        <div className={styles.servicesGrid}>
          <ServiceCard
            title="Pipeline & Pipe Bursting"
            description="Comprehensive solutions for replacing and rehabilitating pipelines with minimal disruption."
            href="/services/pipeline-pipe-bursting"
          />
          <ServiceCard
            title="Residential Pipelining"
            description="Protect your home with our trenchless pipelining services, avoiding costly and disruptive excavation."
            href="/services/residential-pipelining"
          />
          <ServiceCard
            title="Commercial Pipelining"
            description="Keep your business running smoothly with our efficient and long-lasting commercial pipelining solutions."
            href="/services/commercial-pipelining"
          />
          <ServiceCard
            title="Emergency Pipe Services"
            description="24/7 emergency response for urgent pipe issues. We are here to help when you need it most."
            href="/services/emergency-pipe-services"
          />
          <ServiceCard
            title="Hydro Jetting"
            description="High-pressure water jetting to clear the toughest blockages and restore pipe flow capacity."
            href="/services/hydro-jetting"
          />
          <ServiceCard
            title="Trenchless Technology"
            description="Explore the future of pipe repair with our cutting-edge trenchless technology solutions."
            href="/services/trenchless-technology"
          />
          <ServiceCard
            title="CIPP Pipelining"
            description="Our core service: Cured-In-Place Pipelining for durable, long-lasting pipe rehabilitation."
            href="/services/cipp-pipelining"
          />
        </div>
      </section>

      <Faq />
    </main>
  );
}
