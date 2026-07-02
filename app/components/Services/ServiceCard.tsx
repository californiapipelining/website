'use client';
import Link from 'next/link';
import styles from './ServiceCard.module.css';

const ServiceCard = ({ icon, title, description, link }) => {
  return (
    <Link href={link} className={styles.card}>
      <div className={styles.iconWrapper}>
        {icon}
      </div>
      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.cardDescription}>{description}</p>
      <div className={styles.learnMore}>Learn More &rarr;</div>
    </Link>
  );
};

export default ServiceCard;
