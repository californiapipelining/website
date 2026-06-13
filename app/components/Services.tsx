import Link from 'next/link';
import styles from './Services.module.css';

const Services = () => {
  return (
    <section className={styles.services}>
      <h2 className={styles.title}>Our Pipelining Expertise</h2>
      <div className={styles.grid}>
        
        <Link href="/services/cipp" className={styles.cardLink}>
          <div className={styles.card}>
            <div className={styles.iconWrapper}>
              <svg className={styles.icon} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 10H21M3 14H21M9 3L6 21M18 3L15 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3>Cured-In-Place Pipe (CIPP)</h3>
            <p>Trenchless pipe restoration using a resin-saturated liner. A seamless, jointless pipe within the old one, restoring structural integrity and eliminating leaks.</p>
          </div>
        </Link>

        <Link href="/services/pipe-bursting" className={styles.cardLink}>
          <div className={styles.card}>
            <div className={styles.iconWrapper}>
              <svg className={styles.icon} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 20H4C3.44772 20 3 19.5523 3 19V5C3 4.44772 3.44772 4 4 4H9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path><path d="M15 4H20C20.5523 4 21 4.44772 21 5V19C21 19.5523 20.5523 20 20 20H15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path><path d="M16 12L12 8L8 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path><path d="M12 16V8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
              </svg>
            </div>
            <h3>Pipe Bursting</h3>
            <p>Replace failing pipelines by pulling a new pipe through the old one, fracturing the host pipe outwards. Minimal excavation for maximum efficiency.</p>
          </div>
        </Link>

        <Link href="/services/robotic-cutting" className={styles.cardLink}>
          <div className={styles.card}>
            <div className={styles.iconWrapper}>
              <svg className={styles.icon} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 20L12 14M12 14L15 14M12 14L9 14M12 14L12 8M12 8L15 5L17 7L14 10L12 8ZM12 8L9 5L7 7L10 10L12 8Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="12" cy="4" r="2" stroke="currentColor" stroke-width="2"/>
              </svg>
            </div>
            <h3>Robotic Cutting</h3>
            <p>Utilize state-of-the-art robotics for precision cutting inside pipes to remove obstructions, reinstate lateral connections, and prepare for lining.</p>
          </div>
        </Link>

      </div>
    </section>
  );
};

export default Services;
