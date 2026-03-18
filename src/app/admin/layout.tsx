"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import styles from './AdminLayout.module.css';
import { 
  LayoutDashboard, 
  Users, 
  Settings, 
  LogOut, 
  Menu,
  X,
  Sun,
  Moon
} from 'lucide-react';
import { Toaster } from 'react-hot-toast';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [theme, setTheme] = useState('dark');

  // Basic check to see if we're on login page. If so, don't show sidebar/topbar.
  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const handleLogout = async () => {
    // In a real app, you'd call a /api/auth/logout endpoint to clear cookies
    // For this demo, we'll let the user clear it or just redirect
    document.cookie = "admin_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    router.push('/admin/login');
  };

  const navItems = [
    { label: 'Dashboard', icon: <LayoutDashboard size={20} />, href: '/admin/dashboard' },
    { label: 'Leads', icon: <Users size={20} />, href: '/admin/dashboard/leads' },
    { label: 'Settings', icon: <Settings size={20} />, href: '/admin/dashboard/settings' },
  ];

  return (
    <div className={styles.adminContainer}>
      <Toaster />
      
      {/* Sidebar Overlay for mobile */}
      {sidebarOpen && <div className={styles.overlay} onClick={toggleSidebar}></div>}

      {/* Sidebar */}
      <aside className={`${styles.sidebar} ${sidebarOpen ? styles.sidebarOpen : ''}`}>
        <div className={styles.sidebarHeader}>
          <div className={styles.logo}>
            <span className={styles.logomark}>GL</span>
            <span className={styles.logotext}>Admin</span>
          </div>
          <button className={styles.closeSidebarBtn} onClick={toggleSidebar}>
            <X size={24} />
          </button>
        </div>

        <nav className={styles.sidebarNav}>
          {navItems.map((item) => (
            <Link 
              key={item.href} 
              href={item.href}
              className={`${styles.navItem} ${pathname === item.href ? styles.active : ''}`}
            >
              {item.icon}
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className={styles.sidebarFooter}>
          <button onClick={handleLogout} className={styles.logoutBtn}>
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className={styles.mainContent}>
        {/* Topbar */}
        <header className={styles.topbar}>
          <div className={styles.topbarLeft}>
            <button className={styles.menuBtn} onClick={toggleSidebar}>
              <Menu size={24} />
            </button>
            <h1 className={styles.pageTitle}>
              {navItems.find(item => item.href === pathname)?.label || 'Overview'}
            </h1>
          </div>
          
          <div className={styles.topbarRight}>
            <button onClick={toggleTheme} className={styles.themeToggleBtn}>
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <div className={styles.avatar}>A</div>
          </div>
        </header>

        {/* Page Content */}
        <main className={styles.pageContent}>
          {children}
        </main>
      </div>
    </div>
  );
}
