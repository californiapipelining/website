import Link from 'next/link';
import styles from './ServiceCard.module.css';

interface ServiceCardProps {
  title: string;
  description: string;
  href: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, href }) => {
  return (
    <div className={styles.card}>
      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.cardDescription}>{description}</p>
      <Link href={href} className={styles.cardLink}>
        Learn More &rarr;
      </Link>
    </div>
  );
};

export default ServiceCard;
