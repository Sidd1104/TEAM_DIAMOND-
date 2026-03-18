import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Hero } from '@/components/landing/Hero';
import { About } from '@/components/landing/About';
import { Courses } from '@/components/landing/Courses';
import { InquiryForm } from '@/components/landing/InquiryForm';
import { Footer } from '@/components/layout/Footer';
import { Toaster } from 'react-hot-toast';

export default function Home() {
  return (
    <>
      <Navbar />
      <Toaster />
      <Hero />
      <About />
      <Courses />
      <InquiryForm />
      <Footer />
    </>
  );
}
