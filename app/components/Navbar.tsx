import Link from 'next/link';
import styles from './Navbar.module.css';

const Navbar = () => {
  return (
    <nav className={styles.nav}>
      <Link href="/" className={styles.brand}>SD Piping</Link>
      <div className={styles.phoneNumber}>555-555-5555</div>
    </nav>
  );
};

export default Navbar;
