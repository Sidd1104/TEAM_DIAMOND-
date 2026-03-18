"use client";

import React, { useEffect, useState } from 'react';
import styles from './Dashboard.module.css';
import { Card } from '@/components/ui/Card';
import { 
  Users, 
  Target, 
  CheckCircle,
  TrendingUp,
  BarChart3
} from 'lucide-react';

interface AnalyticsData {
  totalLeads: number;
  conversionRate: number;
  convertedLeads: number;
  statusBreakdown: Record<string, number>;
  courseBreakdown: { _id: string, count: number }[];
}

export default function Dashboard() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const res = await fetch('/api/analytics');
      const json = await res.json();
      if (json.success) {
        setData(json.data);
      }
    } catch (error) {
      console.error('Failed to fetch analytics', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className={styles.loadingState}>
        <div className={styles.spinner}></div>
        <p>Loading Dashboard...</p>
      </div>
    );
  }

  if (!data) return <div>Error loading data.</div>;

  const statCards = [
    {
      title: 'Total Leads',
      value: data.totalLeads,
      icon: <Users size={24} className={styles.iconBlue} />,
      bgClass: styles.bgBlue
    },
    {
      title: 'Converted',
      value: data.convertedLeads,
      icon: <CheckCircle size={24} className={styles.iconGreen} />,
      bgClass: styles.bgGreen
    },
    {
      title: 'Conversion Rate',
      value: `${data.conversionRate}%`,
      icon: <Target size={24} className={styles.iconPurple} />,
      bgClass: styles.bgPurple
    },
    {
      title: 'New Queries',
      value: data.statusBreakdown['New'] || 0,
      icon: <TrendingUp size={24} className={styles.iconOrange} />,
      bgClass: styles.bgOrange
    }
  ];

  return (
    <div className={styles.dashboard}>
      {/* Overview Cards */}
      <div className={styles.statsGrid}>
        {statCards.map((stat, i) => (
          <Card key={i} className={styles.statCard}>
            <div className={styles.statHeader}>
              <h3 className={styles.statTitle}>{stat.title}</h3>
              <div className={`${styles.iconWrapper} ${stat.bgClass}`}>
                {stat.icon}
              </div>
            </div>
            <p className={styles.statValue}>{stat.value}</p>
          </Card>
        ))}
      </div>

      <div className={styles.chartsGrid}>
        {/* Leads by Course */}
        <Card className={styles.chartCard}>
          <div className={styles.cardHeader}>
            <BarChart3 size={20} className={styles.cardIcon} />
            <h3 className={styles.cardTitle}>Leads by Course</h3>
          </div>
          <div className={styles.courseList}>
            {data.courseBreakdown.map((course) => {
              const maxCount = Math.max(...data.courseBreakdown.map(c => c.count));
              const percentage = Math.round((course.count / maxCount) * 100);
              
              return (
                <div key={course._id} className={styles.courseItem}>
                  <div className={styles.courseItemHeader}>
                    <span className={styles.courseName}>{course._id}</span>
                    <span className={styles.courseCount}>{course.count}</span>
                  </div>
                  <div className={styles.progressBarBg}>
                    <div 
                      className={styles.progressBarFill} 
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Status Distribution */}
        <Card className={styles.chartCard}>
          <div className={styles.cardHeader}>
            <Target size={20} className={styles.cardIcon} />
            <h3 className={styles.cardTitle}>Status Pipeline</h3>
          </div>
          <div className={styles.statusList}>
            {['New', 'Contacted', 'Converted', 'Closed'].map(status => (
              <div key={status} className={styles.statusItem}>
                <div className={styles.statusInfo}>
                  <div className={`${styles.statusDot} ${styles[`dot${status}`]}`}></div>
                  <span>{status}</span>
                </div>
                <span className={styles.statusCount}>{data.statusBreakdown[status] || 0}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
