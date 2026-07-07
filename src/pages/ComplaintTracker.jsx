import React, { useState, useEffect } from 'react';
import { Search, Clock, CheckCircle, AlertCircle } from 'lucide-react';

export default function ComplaintTracker() {
  const [complaints, setComplaints] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('bharatsetu_complaints') || '[]');
    setComplaints(saved);
  }, []);

  const filtered = complaints.filter(c => c.id.toLowerCase().includes(search.toLowerCase()) || c.title.toLowerCase().includes(search.toLowerCase()));

  const StatusIcon = ({ status }) => {
    if (status === 'Resolved') return <CheckCircle className="text-green-500" />;
    if (status === 'Under Review') return <AlertCircle className="text-orange-500" />;
    return <Clock className="text-blue-500" />;
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="glass-card p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-2xl font-bold">Track Complaints</h2>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Search by ID or Title..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 p-2 w-full md:w-64 rounded-md border dark:border-slate-600 bg-white dark:bg-slate-800"
          />
        </div>
      </div>

      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="text-center py-10 text-slate-500 glass-card">
            No complaints found.
          </div>
        ) : (
          filtered.map(complaint => (
            <div key={complaint.id} className="glass-card p-6 hover:shadow-lg transition">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold">{complaint.title}</h3>
                  <p className="text-sm text-slate-500 font-mono">ID: {complaint.id} • {new Date(complaint.date).toLocaleDateString()}</p>
                </div>
                <div className={`px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-2 ${
                  complaint.status === 'Resolved' ? 'bg-green-100 text-green-700' :
                  complaint.status === 'Under Review' ? 'bg-orange-100 text-orange-700' :
                  'bg-blue-100 text-blue-700'
                }`}>
                  <StatusIcon status={complaint.status} />
                  <span>{complaint.status}</span>
                </div>
              </div>
              
              <div className="relative pt-4">
                <div className="absolute top-6 left-2 w-0.5 h-[calc(100%-24px)] bg-slate-200 dark:bg-slate-700 -z-10"></div>
                <ul className="space-y-4">
                  <li className="flex items-center space-x-3">
                    <div className="w-4 h-4 rounded-full bg-blue-500 ring-4 ring-white dark:ring-slate-800"></div>
                    <div className="text-sm font-medium">Submitted</div>
                  </li>
                  <li className="flex items-center space-x-3 opacity-50">
                    <div className="w-4 h-4 rounded-full bg-slate-300 dark:bg-slate-600 ring-4 ring-white dark:ring-slate-800"></div>
                    <div className="text-sm">Under Review</div>
                  </li>
                  <li className="flex items-center space-x-3 opacity-50">
                    <div className="w-4 h-4 rounded-full bg-slate-300 dark:bg-slate-600 ring-4 ring-white dark:ring-slate-800"></div>
                    <div className="text-sm">Resolved</div>
                  </li>
                </ul>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
