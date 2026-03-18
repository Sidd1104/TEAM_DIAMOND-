"use client";

import React from 'react';
import Image from 'next/image';
import styles from './Footer.module.css';
import Link from 'next/link';

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div>
          <div className={styles.brand}>
            <div className={styles.footerLogoWrapper}>
              <Image
                src="/diamond-logo.png"
                alt="Diamond Institute Logo"
                width={36}
                height={36}
                className={styles.footerLogoImage}
              />
            </div>
            <div className={styles.brandTexts}>
              <span className={styles.brandName}>Diamond Institute</span>
              <span className={styles.brandSub}>of Management</span>
            </div>
          </div>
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
        <p>&copy; {new Date().getFullYear()} Diamond Institute of Management. All rights reserved.</p>
      </div>
    </footer>
  );
};
