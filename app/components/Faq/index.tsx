'use client';

import { useState } from 'react';
import styles from './Faq.module.css';
import Image from "next/legacy/image";

const faqs = [
  {
    question: 'What is trenchless pipelining?',
    answer: 'Trenchless pipelining is a revolutionary method for repairing and restoring pipes without the need for destructive excavation. By creating a new, durable pipe within the old one, we preserve your landscape and save you time and money compared to traditional methods.',
  },
  {
    question: 'How long does the pipelining process take?',
    answer: 'Most residential pipelining projects are completed within a single day, ensuring minimal disruption to your home and daily life. Commercial projects may vary, but our focus is always on efficiency and quality.',
  },
  {
    question: 'Is trenchless pipelining safe for my property?',
    answer: 'Absolutely. It is a non-invasive process that eliminates the risks associated with digging, such as damage to your foundation, driveway, or pristine landscaping. Your property remains immaculate and undisturbed.',
  },
  {
    question: 'How durable is a lined pipe?',
    answer: 'A CIPP-lined pipe is engineered for longevity, with a life expectancy of over 50 years. The seamless, jointless, and corrosion-resistant nature of the new pipe ensures a permanent, worry-free solution.',
  },
  {
    question: 'What types of pipes can be repaired?',
    answer: 'Our advanced trenchless technology is incredibly versatile and can be used to repair a wide variety of pipe materials, including clay, cast iron, PVC, and concrete, across various diameters for both residential and commercial properties.',
  },
];

const FaqItem = ({ faq, index, activeIndex, onToggle }) => {
  const isActive = index === activeIndex;

  return (
    <div className={`${styles.faqItem} ${isActive ? styles.active : ''}`}>
      <div className={styles.questionHeader} onClick={() => onToggle(index)}>
        <h3 className={styles.question}>{faq.question}</h3>
        <span className={styles.icon}>+</span>
      </div>
      <div
        className={styles.answer}
        style={{ maxHeight: isActive ? '200px' : '0' }}
      >
        <p>{faq.answer}</p>
      </div>
    </div>
  );
};

export default function Faq() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <section className={styles.faqSection}>
        <Image
        src="/california-pipelining-logo.png"
        alt="Luxury background"
        layout="fill"
        objectFit="cover"
        className={styles.backgroundImage}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <h2 className={styles.sectionTitle}>Your Questions Answered</h2>
      <div className={styles.faqContainer}>
        {faqs.map((faq, index) => (
          <FaqItem
            key={index}
            faq={faq}
            index={index}
            activeIndex={activeIndex}
            onToggle={handleToggle}
          />
        ))}
      </div>
    </section>
  );
}
