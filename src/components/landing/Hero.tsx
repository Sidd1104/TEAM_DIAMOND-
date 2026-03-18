"use client";

import React, { useState, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import styles from './Hero.module.css';
import { Button } from '@/components/ui/Button';

const Globe3D = dynamic(() => import('@/components/three/Globe3D'), {
  ssr: false,
  loading: () => (
    <div className={styles.globeLoading}>
      <div className={styles.globePulse}></div>
    </div>
  ),
});

export const Hero = () => {
  const [globeOpacity, setGlobeOpacity] = useState(1);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        if (!heroRef.current) { ticking = false; return; }
        const heroHeight = heroRef.current.offsetHeight;
        const scrollY = window.scrollY;
        const opacity = Math.max(0, 1 - scrollY / (heroHeight * 0.5));
        setGlobeOpacity(opacity);
        ticking = false;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToForm = () => {
    document.getElementById('admission-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToCourses = () => {
    document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className={styles.heroSection} ref={heroRef}>
      {/* 3D Globe — fades on scroll */}
      <div
        className={styles.globeContainer}
        style={{ opacity: globeOpacity }}
      >
        <Globe3D />
      </div>

      {/* Content */}
      <div className={`container ${styles.content}`}>
        <div className={styles.badge}>🎓 Admissions Open 2026-27</div>
        <h1 className={styles.title}>
          Forge Your Future at
          <span className={styles.highlight}> Diamond Institute</span>
        </h1>
        <p className={styles.subtitle}>
          Premium education, world-class infrastructure, and a launchpad for your career.
          Admissions are now open for the upcoming batch.
        </p>
        <div className={styles.actions}>
          <Button onClick={scrollToForm} className={styles.ctaButton}>
            Apply Now
          </Button>
          <Button variant="glass" onClick={scrollToCourses} className={styles.secondaryButton}>
            View Courses
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className={styles.scrollIndicator} style={{ opacity: globeOpacity }}>
        <div className={styles.mouse}>
          <div className={styles.wheel}></div>
        </div>
      </div>
    </section>
  );
};
