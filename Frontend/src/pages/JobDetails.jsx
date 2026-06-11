import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { fetchJobById } from '../services/api';
import { useAuth } from '../context/AuthContext';

const typeBadgeColors = {
  'Full-time': 'bg-green-100 text-green-700',
  'Part-time': 'bg-blue-100 text-blue-700',
  Contract: 'bg-amber-100 text-amber-700',
  Internship: 'bg-purple-100 text-purple-700',
};

export default function JobDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchJobById(id)
      .then((res) => setJob(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <LoadingSkeleton />;
  if (!job) return <div className="text-center py-16 text-gray-500">Job not found</div>;

  return (
    <div className="space-y-6">
      <Link to="/jobs" className="inline-flex items-center gap-1 text-sm text-primary-600 hover:text-primary-700 transition-colors">
        &larr; Back to listings
      </Link>

      <div className="card p-8">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{job.title}</h1>
            <p className="mt-1 text-lg text-gray-600">{job.company}</p>
          </div>
          <button
            onClick={() => (user ? navigate(`/apply/${id}`) : navigate('/login'))}
            className="btn-accent shrink-0"
          >
            Apply Now
          </button>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <span className="badge bg-gray-100 text-gray-700">{job.location}</span>
          <span className={`badge ${typeBadgeColors[job.type] || 'bg-gray-100 text-gray-700'}`}>{job.type}</span>
          <span className="badge bg-primary-50 text-primary-700">{job.salary}</span>
          <span className="badge bg-gray-100 text-gray-500">Posted {job.posted}</span>
        </div>

        <div className="mt-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-3">Description</h2>
          <div className="text-gray-600 whitespace-pre-line leading-relaxed">{job.description}</div>
        </div>

        {job.skills?.length > 0 && (
          <div className="mt-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-3">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {job.skills.map((skill) => (
                <span key={skill} className="badge bg-primary-50 text-primary-700 border border-primary-200">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {job.requirements?.length > 0 && (
          <div className="mt-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-3">Requirements</h2>
            <ul className="space-y-2">
              {job.requirements.map((req, i) => (
                <li key={i} className="flex items-start gap-2 text-gray-600">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary-500 shrink-0" />
                  {req}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="h-4 bg-gray-200 rounded w-32" />
      <div className="card p-8 space-y-6">
        <div className="h-8 bg-gray-200 rounded w-64" />
        <div className="h-4 bg-gray-200 rounded w-40" />
        <div className="h-32 bg-gray-200 rounded" />
        <div className="h-20 bg-gray-200 rounded" />
      </div>
    </div>
  );
}
