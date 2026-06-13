import Link from 'next/link';
import styles from '../service.module.css';

export default function CippPipeliningPage() {
  return (
    <div className={styles.servicePage}>
      <h1 className={styles.title}>CIPP Pipelining</h1>
      <div className={styles.content}>
        <p>
          Cured-In-Place Pipelining (CIPP) is our core service, representing the pinnacle of trenchless pipe rehabilitation. This method allows us to create a new, structural pipe directly inside of the existing one, without the need for destructive and costly excavation.
        </p>
        <p>
          The process involves saturating a flexible liner with a custom epoxy resin, inserting it into the damaged pipe, and curing it with heat or UV light. The result is a seamless, jointless, and incredibly durable new pipe that is built to last for decades.
        </p>
        <ul>
          <li>The most versatile and widely used trenchless repair method.</li>
          <li>Restores the structural integrity of the host pipe.</li>
          <li>Eliminates leaks and prevents future root intrusion.</li>
          <li>The smooth surface of the new pipe improves flow capacity.</li>
          <li>Applicable to a wide range of pipe materials and diameters.</li>
        </ul>
        <Link href="/" className={styles.backLink}>
          &larr; Back to Home
        </Link>
      </div>
    </div>
  );
}
