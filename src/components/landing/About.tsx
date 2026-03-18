import React from 'react';
import styles from './About.module.css';
import { Card } from '@/components/ui/Card';
import { BookOpen, Trophy, Users, Globe } from 'lucide-react';

export const About = () => {
  const features = [
    {
      icon: <Trophy size={32} className={styles.icon} />,
      title: 'Top Ranked',
      description: 'Consistently ranked among the top institutions in North India for excellence in education.'
    },
    {
      icon: <BookOpen size={32} className={styles.icon} />,
      title: 'Industry Aligned',
      description: 'Curriculum designed with industry experts to ensure our students are job-ready from day one.'
    },
    {
      icon: <Users size={32} className={styles.icon} />,
      title: 'Expert Faculty',
      description: 'Learn from doctorates and industry veterans who bring real-world experience to the classroom.'
    },
    {
      icon: <Globe size={32} className={styles.icon} />,
      title: 'Global Alumni',
      description: 'Join a thriving network of successful alumni placed in top MNCs worldwide.'
    }
  ];

  return (
    <section className={styles.aboutSection} id="about">
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>Why Choose Diamond Institute?</h2>
          <p className={styles.subtitle}>Empowering minds and shaping the leaders of tomorrow.</p>
        </div>
        
        <div className={styles.grid}>
          {features.map((feature, idx) => (
            <Card key={idx} glass className={styles.card}>
              <div className={styles.iconWrapper}>{feature.icon}</div>
              <h3 className={styles.cardTitle}>{feature.title}</h3>
              <p className={styles.cardDesc}>{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
