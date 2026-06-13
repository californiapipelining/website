import Link from 'next/link';
import styles from '../service.module.css';

export default function EmergencyPipeServicesPage() {
  return (
    <div className={styles.servicePage}>
      <h1 className={styles.title}>Emergency Pipe Services</h1>
      <div className={styles.content}>
        <p>
          Pipe emergencies can happen at any time, causing significant damage and disruption. We offer 24/7 emergency pipe repair services to address your most urgent issues quickly and effectively.
        </p>
        <p>
          Our rapid response team is equipped with the latest trenchless technology to diagnose and repair pipe problems with minimal excavation, reducing stress and property damage.
        </p>
        <ul>
          <li>24/7 emergency availability.</li>
          <li>Rapid response to minimize water damage and disruption.</li>
          <li>Trenchless repair for fast and efficient solutions.</li>
          <li>Expert diagnosis of leaks, bursts, and severe blockages.</li>
          <li>Service for residential, commercial, and municipal clients.</li>
        </ul>
        <Link href="/" className={styles.backLink}>
          &larr; Back to Home
        </Link>
      </div>
    </div>
  );
}
