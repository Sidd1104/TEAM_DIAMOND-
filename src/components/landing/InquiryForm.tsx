"use client";

import React, { useState } from 'react';
import styles from './InquiryForm.module.css';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import toast from 'react-hot-toast';

const INDIAN_CITIES = [
  'New Delhi', 'Mumbai', 'Bangalore', 'Hyderabad', 'Chennai',
  'Kolkata', 'Pune', 'Ahmedabad', 'Jaipur', 'Lucknow',
  'Greater Noida', 'Noida', 'Ghaziabad', 'Gurugram', 'Faridabad',
  'Chandigarh', 'Indore', 'Bhopal', 'Patna', 'Ranchi',
  'Bhubaneswar', 'Dehradun', 'Agra', 'Kanpur', 'Varanasi',
  'Allahabad', 'Meerut', 'Bareilly', 'Aligarh', 'Moradabad',
  'Mathura', 'Firozabad', 'Gorakhpur', 'Jhansi', 'Nagpur',
  'Kochi', 'Thiruvananthapuram', 'Coimbatore', 'Visakhapatnam',
  'Surat', 'Vadodara', 'Rajkot', 'Mysore', 'Mangalore',
  'Amritsar', 'Ludhiana', 'Jalandhar', 'Other'
];

export const InquiryForm = () => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: 'Mr.',
    firstName: '',
    lastName: '',
    email: '',
    mobile: '',
    city: '',
    course: 'BCA',
    mode: 'Offline',
    queryType: 'Admission',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    if (!formData.mobile) {
      newErrors.mobile = 'Mobile number is required';
    } else if (!/^\d{10,15}$/.test(formData.mobile)) {
      newErrors.mobile = 'Enter a valid 10-15 digit number';
    }
    if (!formData.city) newErrors.city = 'Please select your city';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      // Send title, firstName, lastName as separate fields
      const payload = {
        title: formData.title,
        firstName: formData.firstName,
        lastName: formData.lastName,
        fullName: `${formData.title} ${formData.firstName} ${formData.lastName}`.trim(),
        email: formData.email,
        mobile: formData.mobile,
        city: formData.city,
        course: formData.course,
        mode: formData.mode,
        queryType: formData.queryType,
        message: formData.message,
      };

      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong');
      }

      toast.success('Query submitted successfully! We will contact you soon.', {
        position: 'bottom-center',
        duration: 5000,
      });

      setFormData({
        title: 'Mr.',
        firstName: '',
        lastName: '',
        email: '',
        mobile: '',
        city: '',
        course: 'BCA',
        mode: 'Offline',
        queryType: 'Admission',
        message: ''
      });
    } catch (error: any) {
      toast.error(error.message || 'Failed to submit query. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className={styles.formSection} id="admission-form">
      <div className="container">
        <div className={styles.wrapper}>
          <div className={styles.textContent}>
            <h2 className={styles.title}>Have a Query?</h2>
            <p className={styles.subtitle}>
              Fill out the form below and our admission counselors will get back to you within 24 hours.
            </p>
            <div className={styles.highlights}>
              <div className={styles.highlightItem}>
                <span className={styles.highlightIcon}>⚡</span>
                <div>
                  <strong>Quick Response</strong>
                  <p>Get a callback within 2 hours</p>
                </div>
              </div>
              <div className={styles.highlightItem}>
                <span className={styles.highlightIcon}>🎓</span>
                <div>
                  <strong>Expert Guidance</strong>
                  <p>Talk to our admission counselors</p>
                </div>
              </div>
              <div className={styles.highlightItem}>
                <span className={styles.highlightIcon}>💰</span>
                <div>
                  <strong>Scholarship Info</strong>
                  <p>Learn about financial aid options</p>
                </div>
              </div>
            </div>
            <div className={styles.contactInfo}>
              <div className={styles.infoItem}>
                <strong>Email:</strong> admission@diamondinstitute.edu
              </div>
              <div className={styles.infoItem}>
                <strong>Phone:</strong> +91 8000 000 000
              </div>
            </div>
          </div>

          <Card glass className={styles.formCard}>
            <h3 className={styles.formTitle}>Admission Inquiry</h3>
            <p className={styles.formSubtitle}>All fields marked are required</p>

            <form onSubmit={handleSubmit} className={styles.form}>
              {/* Row 1: Title + First Name + Last Name */}
              <div className={styles.nameRow}>
                <div className={styles.inputGroup}>
                  <label className={styles.label}>Title</label>
                  <select name="title" value={formData.title} onChange={handleChange} className={styles.selectSmall}>
                    <option value="Mr.">Mr.</option>
                    <option value="Ms.">Ms.</option>
                    <option value="Mrs.">Mrs.</option>
                    <option value="Dr.">Dr.</option>
                  </select>
                </div>
                <Input
                  label="First Name"
                  name="firstName"
                  placeholder="John"
                  value={formData.firstName}
                  onChange={handleChange}
                  error={errors.firstName}
                />
                <Input
                  label="Last Name"
                  name="lastName"
                  placeholder="Doe"
                  value={formData.lastName}
                  onChange={handleChange}
                  error={errors.lastName}
                />
              </div>

              {/* Row 2: Email + Mobile */}
              <div className={styles.row}>
                <Input
                  label="Email Address"
                  name="email"
                  type="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  error={errors.email}
                />
                <Input
                  label="Mobile Number"
                  name="mobile"
                  placeholder="9876543210"
                  value={formData.mobile}
                  onChange={handleChange}
                  error={errors.mobile}
                />
              </div>

              {/* Row 3: City (scrollable dropdown) + Course */}
              <div className={styles.row}>
                <div className={styles.inputGroup}>
                  <label className={styles.label}>City</label>
                  <select
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    className={`${styles.select} ${errors.city ? styles.selectError : ''}`}
                  >
                    <option value="" disabled>Select your city</option>
                    {INDIAN_CITIES.map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                  {errors.city && <span className={styles.errorText}>{errors.city}</span>}
                </div>

                <div className={styles.inputGroup}>
                  <label className={styles.label}>Interested Course</label>
                  <select name="course" value={formData.course} onChange={handleChange} className={styles.select}>
                    <option value="BCA">BCA</option>
                    <option value="MCA">MCA</option>
                    <option value="BBA">BBA</option>
                    <option value="MBA">MBA</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              {/* Row 4: Mode + Query Type */}
              <div className={styles.row}>
                <div className={styles.inputGroup}>
                  <label className={styles.label}>Preferred Mode</label>
                  <select name="mode" value={formData.mode} onChange={handleChange} className={styles.select}>
                    <option value="Offline">Regular (Campus)</option>
                    <option value="Online">Online / Distance</option>
                  </select>
                </div>

                <div className={styles.inputGroup}>
                  <label className={styles.label}>Query Type</label>
                  <select name="queryType" value={formData.queryType} onChange={handleChange} className={styles.select}>
                    <option value="Admission">Admission Process</option>
                    <option value="Fees">Fee Structure</option>
                    <option value="Eligibility">Eligibility Criteria</option>
                    <option value="Scholarship">Scholarship Details</option>
                    <option value="Hostel">Hostel & Accommodation</option>
                    <option value="Other">Other Query</option>
                  </select>
                </div>
              </div>

              {/* Row 5: Message */}
              <div className={styles.inputGroup}>
                <label className={styles.label}>Your Message (Optional)</label>
                <textarea
                  name="message"
                  rows={3}
                  className={styles.textarea}
                  placeholder="Type your question or message here..."
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>
              </div>

              <Button type="submit" variant="primary" isLoading={loading} className={styles.submitBtn}>
                Submit Inquiry
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
};
