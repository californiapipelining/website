import Link from 'next/link';
import styles from '../service.module.css';

export default function TrenchlessTechnologyPage() {
  return (
    <div className={styles.servicePage}>
      <h1 className={styles.title}>Trenchless Technology</h1>
      <div className={styles.content}>
        <p>
          Trenchless technology is a revolutionary approach to utility and pipeline repair and installation. It encompasses a range of non-invasive methods, such as CIPP lining and pipe bursting, that minimize the need for excavation.
        </p>
        <p>
          By avoiding the disruption of digging, trenchless methods offer a faster, more cost-effective, and environmentally friendly alternative to traditional open-cut construction.
        </p>
        <ul>
          <li>Reduces restoration costs for landscaping, driveways, and sidewalks.</li>
          <li>Faster project completion times.</li>
          <li>Less disruptive to homes, businesses, and traffic.</li>
          <li>Safer for workers and the surrounding environment.</li>
          <li>A sustainable approach to infrastructure maintenance.</li>
        </ul>
        <Link href="/" className={styles.backLink}>
          &larr; Back to Home
        </Link>
      </div>
    </div>
  );
}
