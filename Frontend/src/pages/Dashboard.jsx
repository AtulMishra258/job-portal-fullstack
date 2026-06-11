import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchDashboardStats } from '../services/api';

const statusColors = {
  APPLIED: 'bg-blue-100 text-blue-700',
  INTERVIEW: 'bg-amber-100 text-amber-700',
  UNDER_REVIEW: 'bg-gray-100 text-gray-700',
  REJECTED: 'bg-red-100 text-red-700',
  OFFERED: 'bg-green-100 text-green-700',
};

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardStats()
      .then((res) => setStats(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSkeleton />;

  const statCards = [
    { label: 'Total Applications', value: stats.totalApplications, icon: '📄', color: 'primary' },
    { label: 'Interviews', value: stats.interviews, icon: '🎤', color: 'accent' },
    { label: 'Offers', value: stats.offers, icon: '🎉', color: 'green' },
    { label: 'Saved Jobs', value: stats.savedJobs, icon: '🔖', color: 'amber' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="mt-1 text-sm text-gray-500">Track your job applications and progress</p>
        </div>
        <Link to="/jobs" className="btn-primary">Browse Jobs</Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((s) => (
          <div key={s.label} className="card p-6">
            <div className="flex items-center gap-3">
              <span className="text-2xl">{s.icon}</span>
              <div>
                <p className="text-sm text-gray-500">{s.label}</p>
                <p className="text-2xl font-bold text-gray-900">{s.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900">Recent Applications</h2>
        </div>
        <div className="divide-y divide-gray-100">
          {stats.recentApplications.map((app) => (
            <div key={app.id} className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors">
              <div>
                <p className="font-medium text-gray-900">{app.jobTitle}</p>
                <p className="text-sm text-gray-500">{app.company}</p>
              </div>
              <div className="flex items-center gap-4">
                <span className={`badge ${statusColors[app.status] || 'bg-gray-100 text-gray-700'}`}>
                  {app.status.replace('_', ' ')}
                </span>
                <span className="text-sm text-gray-400">{app.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="space-y-8 animate-pulse">
      <div className="h-8 bg-gray-200 rounded w-48" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="card p-6"><div className="h-16 bg-gray-200 rounded" /></div>
        ))}
      </div>
      <div className="card p-6"><div className="h-64 bg-gray-200 rounded" /></div>
    </div>
  );
}

