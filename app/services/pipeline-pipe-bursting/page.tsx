import Link from 'next/link';
import styles from '../service.module.css';

export default function PipelinePipeBurstingPage() {
  return (
    <div className={styles.servicePage}>
      <h1 className={styles.title}>Pipeline & Pipe Bursting</h1>
      <div className={styles.content}>
        <p>
          We offer comprehensive solutions for pipeline replacement and rehabilitation. Pipe bursting is a trenchless method that allows us to replace existing pipelines with minimal disruption to your property. By pulling a new pipe through the old one, we can simultaneously fracture the old pipe and install a new, more durable one.
        </p>
        <ul>
          <li>Ideal for replacing failing, outdated, or undersized pipes.</li>
          <li>Allows for the upsizing of the existing pipe.</li>
          <li>Significantly reduces the need for excavation.</li>
          <li>The new pipe is highly resistant to leaks and root intrusion.</li>
        </ul>
        <Link href="/" className={styles.backLink}>
          &larr; Back to Home
        </Link>
      </div>
    </div>
  );
}
