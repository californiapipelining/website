import Image from "next/legacy/image";
import Link from 'next/link';
import styles from './ServiceCard.module.css';

interface ServiceCardProps {
  title: string;
  description: string;
  imageUrl: string;
  link: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, imageUrl, link }) => {
  return (
    <Link href={link} className={styles.card}>
      {imageUrl && (
        <div className={styles.imageContainer}>
          <Image
            src={imageUrl}
            alt={title}
            width={64}
            height={64}
            className={styles.image}
          />
        </div>
      )}
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        <span className={styles.readMore}>Read More &rarr;</span>
      </div>
    </Link>
  );
};

export default ServiceCard;
