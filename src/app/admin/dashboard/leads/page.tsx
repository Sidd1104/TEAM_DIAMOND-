"use client";

import React, { useState, useEffect, useCallback } from 'react';
import styles from './Leads.module.css';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Search, Filter, ChevronLeft, ChevronRight, Download } from 'lucide-react';
import toast from 'react-hot-toast';

export default function LeadsPage() {
  const [leads, setLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Filters
  const [search, setSearch] = useState('');
  const [course, setCourse] = useState('All');
  const [status, setStatus] = useState('All');
  
  // Pagination
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalLeads, setTotalLeads] = useState(0);

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    try {
      const queryParams = new URLSearchParams({
        page: page.toString(),
        limit: '10'
      });
      if (search) queryParams.append('search', search);
      if (course !== 'All') queryParams.append('course', course);
      if (status !== 'All') queryParams.append('status', status);

      const res = await fetch(`/api/leads?${queryParams.toString()}`);
      const json = await res.json();
      
      if (json.success) {
        setLeads(json.data);
        setTotalPages(json.pagination.pages);
        setTotalLeads(json.pagination.total);
      }
    } catch (error) {
      toast.error('Failed to fetch leads');
    } finally {
      setLoading(false);
    }
  }, [page, search, course, status]);

  useEffect(() => {
    // Debounce search
    const timer = setTimeout(() => {
      fetchLeads();
    }, 500);

    return () => clearTimeout(timer);
  }, [fetchLeads]);

  const updateStatus = async (id: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/leads/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      
      if (!res.ok) throw new Error('Status update failed');
      
      toast.success('Status updated successfully');
      setLeads(leads.map(l => l._id === id ? { ...l, status: newStatus } : l));
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const statusColors: Record<string, string> = {
    'New': '#3b82f6',
    'Contacted': '#f59e0b',
    'Converted': '#10b981',
    'Closed': '#ef4444'
  };

  return (
    <div className={styles.container}>
      {/* Header Actions */}
      <div className={styles.header}>
        <div className={styles.searchBar}>
          <Search size={20} className={styles.searchIcon} />
          <input 
            type="text" 
            placeholder="Search by name, email, or phone..." 
            className={styles.searchInput}
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1); // Reset page on search
            }}
          />
        </div>

        <div className={styles.filters}>
          <div className={styles.filterGroup}>
            <Filter size={18} className={styles.filterIcon} />
            <select 
              value={course} 
              onChange={(e) => { setCourse(e.target.value); setPage(1); }}
              className={styles.select}
            >
              <option value="All">All Courses</option>
              <option value="BCA">BCA</option>
              <option value="MCA">MCA</option>
              <option value="BBA">BBA</option>
              <option value="MBA">MBA</option>
            </select>
          </div>

          <div className={styles.filterGroup}>
            <select 
              value={status} 
              onChange={(e) => { setStatus(e.target.value); setPage(1); }}
              className={styles.select}
            >
              <option value="All">All Statuses</option>
              <option value="New">New</option>
              <option value="Contacted">Contacted</option>
              <option value="Converted">Converted</option>
              <option value="Closed">Closed</option>
            </select>
          </div>
        </div>
      </div>

      {/* Leads Table */}
      <Card className={styles.tableCard}>
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Name / Email</th>
                <th>Course Details</th>
                <th>Query Type</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={5} className={styles.loadingCell}>
                    <div className={styles.spinner}></div>
                    <span>Loading Leads...</span>
                  </td>
                </tr>
              ) : leads.length === 0 ? (
                <tr>
                  <td colSpan={5} className={styles.emptyCell}>
                    No leads found matching your criteria.
                  </td>
                </tr>
              ) : (
                leads.map(lead => (
                  <tr key={lead._id}>
                    <td>
                      <div className={styles.leadInfo}>
                        <strong>{lead.fullName}</strong>
                        <span className={styles.subText}>{lead.email}</span>
                        <span className={styles.subText}>{lead.mobile}</span>
                      </div>
                    </td>
                    <td>
                      <div className={styles.courseInfo}>
                        <span className={styles.badge}>{lead.course}</span>
                        <span className={styles.subText}>{lead.mode} Mode</span>
                      </div>
                    </td>
                    <td>
                      <span className={styles.queryType}>{lead.queryType}</span>
                    </td>
                    <td>
                      <span className={styles.date}>
                        {new Date(lead.createdAt).toLocaleDateString('en-IN', {
                          day: 'numeric', month: 'short', year: 'numeric'
                        })}
                      </span>
                    </td>
                    <td>
                      <select 
                        className={styles.statusSelect}
                        style={{ color: statusColors[lead.status] || 'inherit' }}
                        value={lead.status}
                        onChange={(e) => updateStatus(lead._id, e.target.value)}
                      >
                        <option value="New">New</option>
                        <option value="Contacted">Contacted</option>
                        <option value="Converted">Converted</option>
                        <option value="Closed">Closed</option>
                      </select>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className={styles.pagination}>
          <span className={styles.pageInfo}>
            Showing {leads.length} of {totalLeads} leads
          </span>
          <div className={styles.pageControls}>
            <button 
              className={styles.pageBtn} 
              disabled={page === 1 || loading}
              onClick={() => setPage(p => Math.max(1, p - 1))}
            >
              <ChevronLeft size={20} />
            </button>
            <span className={styles.pageNumber}>Page {page} of {Math.max(1, totalPages)}</span>
            <button 
              className={styles.pageBtn} 
              disabled={page === totalPages || loading || totalPages === 0}
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </Card>
    </div>
  );
}
