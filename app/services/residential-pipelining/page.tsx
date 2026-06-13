import Link from 'next/link';
import styles from '../service.module.css';

export default function ResidentialPipeliningPage() {
  return (
    <div className={styles.servicePage}>
      <h1 className={styles.title}>Residential Pipelining Services</h1>
      <div className={styles.content}>
        <p>
          Protect your home from the disruption of traditional pipe repair. Our residential pipelining services offer a trenchless solution to fix cracked, leaking, or root-infested pipes without digging up your yard, driveway, or flooring.
        </p>
        <p>
          We use Cured-In-Place Pipe (CIPP) technology to create a new, durable pipe inside your existing one. This process is faster, cleaner, and more cost-effective than conventional pipe replacement.
        </p>
        <ul>
          <li>No-dig solution protects your landscaping and property.</li>
          <li>Saves you time and money compared to traditional methods.</li>
          <li>The new pipe is seamless and resistant to future root intrusion.</li>
          <li>Improves flow and extends the life of your plumbing system for decades.</li>
          <li>Safe for all types of residential plumbing systems.</li>
        </ul>
        <Link href="/" className={styles.backLink}>
          &larr; Back to Home
        </Link>
      </div>
    </div>
  );
}
