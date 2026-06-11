import { useEffect, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { fetchJobs } from '../services/api';
import SearchFilters from '../components/SearchFilters';
import JobCard from '../components/JobCard';

export default function JobListings() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({ type: '', location: '' });

  useEffect(() => {
    fetchJobs()
      .then((res) => setJobs(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    return jobs.filter((job) => {
      const matchesSearch =
        !search ||
        job.title.toLowerCase().includes(search.toLowerCase()) ||
        job.company.toLowerCase().includes(search.toLowerCase()) ||
        job.skills?.some((s) => s.toLowerCase().includes(search.toLowerCase()));
      const matchesType = !filters.type || job.type === filters.type;
      const matchesLocation =
        !filters.location || job.location.toLowerCase().includes(filters.location.toLowerCase());
      return matchesSearch && matchesType && matchesLocation;
    });
  }, [jobs, search, filters]);

  if (loading) return <LoadingSkeleton />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Find Your Next Role</h1>
        <p className="mt-1 text-sm text-gray-500">
          {filtered.length} {filtered.length === 1 ? 'position' : 'positions'} available
        </p>
      </div>

      <SearchFilters search={search} onSearchChange={setSearch} filters={filters} onFiltersChange={setFilters} />

      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-500 text-lg">No jobs match your criteria</p>
          <button onClick={() => { setSearch(''); setFilters({ type: '', location: '' }); }} className="mt-4 btn-secondary">
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="h-8 bg-gray-200 rounded w-56" />
      <div className="h-16 bg-gray-200 rounded" />
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="card p-6"><div className="h-48 bg-gray-200 rounded" /></div>
        ))}
      </div>
    </div>
  );
}
