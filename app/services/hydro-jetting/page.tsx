import Link from 'next/link';
import styles from '../service.module.css';

export default function HydroJettingPage() {
  return (
    <div className={styles.servicePage}>
      <h1 className={styles.title}>Hydro Jetting</h1>
      <div className={styles.content}>
        <p>
          Hydro jetting is a powerful and effective method for cleaning and clearing pipelines. Using high-pressure water streams, we can remove the toughest blockages, including grease, scale, mineral buildup, and tree roots, restoring your pipes to their original flow capacity.
        </p>
        <p>
          This is a safe and chemical-free way to clean your pipes and is an essential first step before many trenchless repair methods.
        </p>
        <ul>
          <li>Removes years of accumulated grease and sludge.</li>
          <li>Cuts through the most stubborn tree roots.</li>
          <li>Cleans the entire pipe wall, not just the blockage.</li>
          <li>A preventative maintenance tool to avoid future blockages.</li>
          <li>Environmentally safe, using only water.</li>
        </ul>
        <Link href="/" className={styles.backLink}>
          &larr; Back to Home
        </Link>
      </div>
    </div>
  );
}
