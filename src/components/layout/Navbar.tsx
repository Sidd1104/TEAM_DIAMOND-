"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './Navbar.module.css';
import { Button } from '@/components/ui/Button';

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Check initial state
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.navContainer}`}>
        <Link href="/" className={styles.logo}>
          <div className={styles.logoImageWrapper}>
            <Image
              src="/diamond-logo.png"
              alt="Diamond Institute Logo"
              width={40}
              height={40}
              className={styles.logoImage}
            />
          </div>
          <div className={styles.logoTexts}>
            <span className={styles.logotext}>Diamond Institute</span>
            <span className={styles.logosub}>of Management</span>
          </div>
        </Link>
        
        <nav className={styles.navLinks}>
          <button onClick={() => scrollToSection('about')} className={styles.link}>About</button>
          <button onClick={() => scrollToSection('courses')} className={styles.link}>Courses</button>
          <Button onClick={() => scrollToSection('admission-form')} variant="primary" className={styles.applyBtn}>
            Apply Now
          </Button>
          <button onClick={toggleTheme} className={styles.themeToggle} aria-label="Toggle Theme">
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </nav>
      </div>
    </header>
  );
};

