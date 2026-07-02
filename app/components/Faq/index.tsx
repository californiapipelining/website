'use client';
import { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Faq.module.css';

gsap.registerPlugin(ScrollTrigger);

const faqData = [
  {
    question: 'What is trenchless pipelining?',
    answer: 'Trenchless pipelining, also known as Cured-In-Place Pipelining (CIPP), is a method of repairing pipes without the need for extensive excavation. A resin-saturated liner is inserted into the damaged pipe and cured to form a new, seamless pipe within the old one.',
  },
  {
    question: 'How long does the pipelining process take?',
    answer: 'Most residential pipelining projects are completed within a single day, minimizing disruption to your home and routine. Commercial projects may vary depending on the scope and complexity.',
  },
  {
    question: 'Is trenchless pipelining a permanent solution?',
    answer: 'Yes, CIPP is a long-term solution. The materials we use are incredibly durable and have a life expectancy of over 50 years, ensuring your pipes remain in excellent condition for decades to come.',
  },
  {
    question: 'Can you repair any type of pipe?',
    answer: 'Our trenchless methods are versatile and can be used to repair a wide variety of pipe materials, including clay, cast iron, PVC, and concrete. We can address issues like cracks, leaks, root intrusion, and corrosion.',
  },
  {
    question: 'What are the main advantages of trenchless technology?',
    answer: 'The primary benefits are minimal disruption to your property, significant cost savings compared to traditional excavation, a much faster repair timeline, and a durable, long-lasting result. It preserves your landscaping, driveway, and other structures.',
  },
];

const FaqItem = ({ faq, isOpen, onClick }) => {
  const contentRef = useRef(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (isOpen) {
      setHeight(contentRef.current.scrollHeight);
    } else {
      setHeight(0);
    }
  }, [isOpen]);

  return (
    <div className={styles.faqItem}>
      <button className={styles.faqQuestion} onClick={onClick}>
        <span>{faq.question}</span>
        <span className={`${styles.faqIcon} ${isOpen ? styles.open : ''}`}>+</span>
      </button>
      <div className={styles.faqAnswerWrapper} style={{ height }}>
        <div ref={contentRef} className={styles.faqAnswer}>
          <p>{faq.answer}</p>
        </div>
      </div>
    </div>
  );
};

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(sectionRef.current, 
      { autoAlpha: 0, y: 50 }, 
      {
        autoAlpha: 1, 
        y: 0, 
        duration: 1, 
        scrollTrigger: { 
          trigger: sectionRef.current, 
          start: 'top 80%' 
        } 
      }
    );
  }, []);

  const handleClick = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className={styles.faqSection} ref={sectionRef}>
      <div className={styles.sectionTitleContainer}>
        <h2 className={styles.sectionTitle}>Frequently Asked Questions</h2>
        <p className={styles.sectionSubtitle}>
          Quick answers to common questions about our trenchless solutions. For more detailed information, please get in touch.
        </p>
      </div>
      <div className={styles.faqContainer}>
        {faqData.map((faq, index) => (
          <FaqItem
            key={index}
            faq={faq}
            isOpen={openIndex === index}
            onClick={() => handleClick(index)}
          />
        ))}
      </div>
    </section>
  );
};

export default Faq;
