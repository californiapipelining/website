import Link from 'next/link';
import styles from '../service.module.css';

export default function CommercialPipeliningPage() {
  return (
    <div className={styles.servicePage}>
      <h1 className={styles.title}>Commercial Pipelining</h1>
      <div className={styles.content}>
        <p>
          Minimize downtime and protect your business operations with our commercial pipelining services. We provide efficient, non-disruptive solutions for businesses, industrial facilities, and municipalities, ensuring your plumbing and sewer systems are reliable and long-lasting.
        </p>
        <p>
          Our trenchless technology allows us to repair and rehabilitate pipes with minimal impact on your property, employees, and customers.
        </p>
        <ul>
          <li>Ideal for retail, hospitality, healthcare, and industrial facilities.</li>
          <li>Prevents costly business interruptions.</li>
          <li>Structural repair for water, sewer, and industrial process pipes.</li>
          <li>Can be scheduled during off-hours to eliminate downtime.</li>
          <li>Compliant with industry standards for safety and quality.</li>
        </ul>
        <Link href="/" className={styles.backLink}>
          &larr; Back to Home
        </Link>
      </div>
    </div>
  );
}
