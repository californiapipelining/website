import Link from 'next/link';
import styles from '../service.module.css';

export default function RoboticCuttingPage() {
  return (
    <div className={styles.servicePage}>
      <h1 className={styles.title}>Robotic Cutting</h1>
      <div className={styles.content}>
        <p>
          Robotic cutting is a crucial component of trenchless pipe rehabilitation. We use state-of-the-art, remotely operated robotic cutters to perform a variety of tasks inside pipelines, all controlled from the surface via a CCTV camera.
        </p>
        <p>
          This precision technology allows us to work inside pipes without excavation, saving time, money, and disruption.
        </p>
        <ul>
          <li>Reinstatement of lateral connections after CIPP lining.</li>
          <li>Removal of obstructions such as intruding taps, roots, and concrete.</li>
          <li>Trimming and preparing pipe joints.</li>
          <li>Precision cutting for repairs and installations.</li>
          <li>Safe and accurate, with no need for manual entry.</li>
        </ul>
        <Link href="/" className={styles.backLink}>
          &larr; Back to Home
        </Link>
      </div>
    </div>
  );
}
