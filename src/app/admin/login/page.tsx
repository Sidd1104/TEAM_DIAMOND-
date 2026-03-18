"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './Login.module.css';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import toast, { Toaster } from 'react-hot-toast';

export default function AdminLogin() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [credentials, setCredentials] = useState({ email: '', password: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!credentials.email || !credentials.password) {
      toast.error('Please enter email and password');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials)
      });
      const data = await res.json();
      
      if (!res.ok) throw new Error(data.error || 'Login failed');

      toast.success('Login Successful');
      setTimeout(() => {
        router.push('/admin/dashboard');
      }, 1000);
    } catch (err: any) {
      toast.error(err.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.loginContainer}>
      <Toaster />
      
      {/* Dynamic abstract background elements */}
      <div className={styles.bgBlob} style={{ top: '10%', left: '20%', background: 'rgba(59, 130, 246, 0.4)' }} />
      <div className={styles.bgBlob} style={{ bottom: '20%', right: '20%', background: 'rgba(139, 92, 246, 0.4)' }} />

      <Card glass className={styles.loginCard}>
        <div className={styles.header}>
          <div className={styles.logo}>
            <span className={styles.logomark}>GL</span>
          </div>
          <h2 className={styles.title}>Admin Portal</h2>
          <p className={styles.subtitle}>Enter your credentials to manage leads.</p>
        </div>

        <form onSubmit={handleLogin} className={styles.form}>
          <Input 
            label="Email Address"
            type="email"
            name="email"
            value={credentials.email}
            onChange={handleChange}
            placeholder="admin@diamondinstitute.edu"
          />
          <Input 
            label="Password"
            type="password"
            name="password"
            value={credentials.password}
            onChange={handleChange}
            placeholder="••••••••"
          />
          <Button type="submit" className={styles.submitBtn} isLoading={loading}>
            Authenticate
          </Button>
        </form>
      </Card>
    </div>
  );
}
