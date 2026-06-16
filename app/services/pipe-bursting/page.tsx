import Link from 'next/link';
import styles from '../service.module.css';

export default function PipeBurstingPage() {
  return (
    <div className={styles.servicePage}>
      <h1 className={styles.title}>Pipe Bursting</h1>
      <div className={styles.content}>
        <p>
          Pipe bursting is a trenchless method of replacing buried pipelines (such as sewer, water, or natural gas pipes) without the need for a traditional construction trench. The process involves pulling a new pipe through the old one, which simultaneously fractures or &quot;bursts&quot; the old pipe outward.
        </p>
        <p>
          This method is ideal for situations where the existing pipe is too damaged to be lined or when a larger diameter pipe is needed.
        </p>
        <ul>
          <li>Allows for the upsizing of the existing pipe.</li>
          <li>Requires only small entry and exit pits.</li>
          <li>Significantly reduces surface disruption.</li>
          <li>The new pipe is highly resistant to leaks and root intrusion.</li>
          <li>Faster than open-trench pipe replacement methods.</li>
        </ul>
        <Link href="/" className={styles.backLink}>
          &larr; Back to Home
        </Link>
      </div>
    </div>
  );
}
