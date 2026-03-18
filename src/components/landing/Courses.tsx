import React from 'react';
import styles from './Courses.module.css';
import { Card } from '@/components/ui/Card';
import { ArrowRight } from 'lucide-react';

export const Courses = () => {
  const courses = [
    {
      title: 'BCA',
      fullForm: 'Bachelor of Computer Applications',
      duration: '3 Years',
      description: 'Comprehensive program focused on software development, web technologies, and modern computing.',
      tags: ['Programming', 'Web Dev', 'Database'],
      link: 'https://www.glbim.org/bca'
    },
    {
      title: 'MCA',
      fullForm: 'Master of Computer Applications',
      duration: '2 Years',
      description: 'Advanced degree for mastering complex software engineering, AI, and systems architecture.',
      tags: ['AI/ML', 'System Design', 'Enterprise Software'],
      link: 'https://www.glbitm.org/master-of-computer-applications/'
    },
    {
      title: 'BBA',
      fullForm: 'Bachelor of Business Administration',
      duration: '3 Years',
      description: 'Build a strong foundation in business management, marketing, and organizational leadership.',
      tags: ['Management', 'Marketing', 'Finance'],
      link: 'https://www.glbim.org/bba'
    },
    {
      title: 'MBA',
      fullForm: 'Master of Business Administration',
      duration: '2 Years',
      description: 'Transform into a business leader with advanced strategic management and corporate skills.',
      tags: ['Strategy', 'Leadership', 'Analytics'],
      link: 'https://www.glbimr.ac.in/admissions-2026/'
    }
  ];

  return (
    <section className={styles.coursesSection} id="courses">
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>Programs Offered</h2>
          <p className={styles.subtitle}>Explore our diverse range of undergraduate and postgraduate programs.</p>
        </div>
        
        <div className={styles.grid}>
          {courses.map((course, idx) => (
            <a
              key={idx}
              href={course.link}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.cardLink}
            >
              <Card className={styles.card}>
                <div className={styles.cardHeader}>
                  <h3 className={styles.courseTitle}>{course.title}</h3>
                  <span className={styles.duration}>{course.duration}</span>
                </div>
                <p className={styles.fullForm}>{course.fullForm}</p>
                <p className={styles.description}>{course.description}</p>
                <div className={styles.tags}>
                  {course.tags.map(tag => (
                    <span key={tag} className={styles.tag}>{tag}</span>
                  ))}
                </div>
                <span className={styles.learnMore}>
                  Learn More <ArrowRight size={14} />
                </span>
              </Card>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

