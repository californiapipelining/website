'use client';
import styles from './Services.module.css';
import ServiceCard from './ServiceCard';

const services = [
  {
    title: 'Cured-In-Place Pipelining (CIPP)',
    description: 'Our flagship service, CIPP is a trenchless technology that creates a new, structural pipe inside the existing one. It is a seamless, jointless, and corrosion-resistant solution that is engineered to last for over 50 years. CIPP is a non-invasive process that eliminates the need for destructive excavation, preserving your landscape and saving you time and money.',
    imageUrl: '/icons/pipe-icon.svg',
    link: '/services/cipp',
  },
  {
    title: 'Pipe Bursting',
    description: 'When a pipe is too damaged for lining, pipe bursting is the ideal trenchless solution. This method involves pulling a new pipe through the old one, simultaneously fracturing the old pipe and laying the new one. It is a highly effective way to replace severely damaged pipes without the need for a full excavation.',
    imageUrl: '/icons/pipe-bursting-icon.svg',
    link: '/services/pipe-bursting',
  },
  {
    title: 'Robotic Cutting',
    description: 'For precision and accuracy, our robotic cutting service is unmatched. We use advanced robotic cutters to remove any obstructions from your pipes, such as roots, debris, or collapsed liners. This technology allows us to make precise cuts and repairs in hard-to-reach areas, ensuring optimal flow and function.',
    imageUrl: '/icons/robotic-cutting-icon.svg',
    link: '/services/robotic-cutting',
  },
];

const Services = () => {
  return (
    <section className={styles.servicesSection}>
      <h2 className={styles.sectionTitle}>Our Trenchless Solutions</h2>
      <div className={styles.servicesGrid}>
        {services.map((service, index) => (
          <ServiceCard key={index} {...service} />
        ))}
      </div>
    </section>
  );
};

export default Services;
