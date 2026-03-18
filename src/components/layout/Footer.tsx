"use client";

import React from 'react';
import styles from './Footer.module.css';
import Link from 'next/link';

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div>
          <h3 className={styles.brand}>GL Bajaj Institute</h3>
          <p className={styles.desc}>
            Empowering students to achieve their full potential through world-class education and industry-aligned programs.
          </p>
        </div>
        <div>
          <h4 className={styles.heading}>Quick Links</h4>
          <ul className={styles.list}>
            <li><button onClick={() => document.getElementById('about')?.scrollIntoView()} className={styles.link}>About Us</button></li>
            <li><button onClick={() => document.getElementById('courses')?.scrollIntoView()} className={styles.link}>Programs</button></li>
            <li><button onClick={() => document.getElementById('admission-form')?.scrollIntoView()} className={styles.link}>Admissions</button></li>
          </ul>
        </div>
        <div>
          <h4 className={styles.heading}>Admin Portal</h4>
          <ul className={styles.list}>
            <li><Link href="/admin/login" className={styles.link}>Staff Login</Link></li>
          </ul>
        </div>
      </div>
      <div className={styles.bottom}>
        <p>&copy; {new Date().getFullYear()} GL Bajaj Institute of Management. All rights reserved.</p>
      </div>
    </footer>
  );
};
