'use client';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { FaBolt, FaCogs, FaHardHat, FaHome, FaMountain, FaScrewdriver, FaWater } from 'react-icons/fa';

import styles from './Services.module.css';
import ServiceCard from './ServiceCard';

const services = [
  {
    title: 'Cured-In-Place Pipelining (CIPP)',
    description: 'Our flagship service, CIPP is a trenchless technology that creates a new, structural pipe inside the existing one.',
    icon: <FaHardHat />,
    link: '/services/cipp',
  },
  {
    title: 'Pipe Bursting',
    description: 'When a pipe is too damaged for lining, pipe bursting is the ideal trenchless solution to replace severely damaged pipes.',
    icon: <FaMountain />,
    link: '/services/pipe-bursting',
  },
  {
    title: 'Robotic Cutting',
    description: 'For precision and accuracy, our robotic cutting service uses advanced cutters to remove any obstructions from your pipes.',
    icon: <FaCogs />,
    link: '/services/robotic-cutting',
  },
  {
    title: 'Residential Pipelining',
    description: 'We offer a range of residential pipelining services to restore your home’s plumbing to optimal condition.',
    icon: <FaHome />,
    link: '/services/residential-pipelining',
  },
  {
    title: 'Commercial Pipelining',
    description: 'Our commercial pipelining services are designed to minimize disruption to your business operations.',
    icon: <FaBolt />,
    link: '/services/commercial-pipelining',
  },
  {
    title: 'Emergency Pipe Services',
    description: 'We offer 24/7 emergency pipe services to address your urgent needs and prevent further damage to your property.',
    icon: <FaScrewdriver />,
    link: '/services/emergency-pipe-services',
  },
  {
    title: 'Hydro Jetting',
    description: 'Our hydro jetting service uses high-pressure water to clear your pipes of any blockages, ensuring optimal flow.',
    icon: <FaWater />,
    link: '/services/hydro-jetting',
  },
  {
    title: 'Trenchless Technology',
    description: 'We specialize in trenchless technology, a non-invasive method of repairing and replacing pipes without excavation.',
    icon: <FaHardHat />,
    link: '/services/trenchless-technology',
  },
  {
    title: 'CIPP Pipelining',
    description: 'Our CIPP pipelining service is a cost-effective and long-lasting solution for repairing damaged pipes.',
    icon: <FaHardHat />,
    link: '/services/cipp-pipelining',
  },
  {
    title: 'Pipeline & Pipe Bursting',
    description: 'We offer a comprehensive range of pipeline and pipe bursting services to meet your specific needs.',
    icon: <FaMountain />,
    link: '/services/pipeline-pipe-bursting',
  },
];

const Services = () => {
  return (
    <section className={styles.servicesSection}>
      <h2 className={styles.sectionTitle}>Our Trenchless Solutions</h2>
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={50}
        slidesPerView={3}
        navigation
        pagination={{ clickable: true }}
        loop={true}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        breakpoints={{
          320: {
            slidesPerView: 1,
            spaceBetween: 20,
          },
          768: {
            slidesPerView: 2,
            spaceBetween: 40,
          },
          1024: {
            slidesPerView: 3,
            spaceBetween: 50,
          },
        }}
        className={styles.servicesGrid}
      >
        {services.map((service, index) => (
          <SwiperSlide key={index}>
            <ServiceCard {...service} />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Services;
