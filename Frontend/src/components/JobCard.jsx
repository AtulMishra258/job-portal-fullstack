import { Link } from 'react-router-dom';

const typeBadgeColors = {
  'Full-time': 'bg-green-100 text-green-700',
  'Part-time': 'bg-blue-100 text-blue-700',
  Contract: 'bg-amber-100 text-amber-700',
  Internship: 'bg-purple-100 text-purple-700',
};

export default function JobCard({ job }) {
  return (
    <Link to={`/jobs/${job.id}`} className="card p-6 block group">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors truncate">
            {job.title}
          </h3>
          <p className="mt-1 text-sm text-gray-600">{job.company}</p>
        </div>
        <span className={`badge shrink-0 ${typeBadgeColors[job.type] || 'bg-gray-100 text-gray-700'}`}>
          {job.type}
        </span>
      </div>

      <p className="mt-3 text-sm text-gray-500 line-clamp-2">{job.description}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {job.skills?.slice(0, 3).map((skill) => (
          <span key={skill} className="badge bg-gray-100 text-gray-600">
            {skill}
          </span>
        ))}
        {job.skills?.length > 3 && (
          <span className="badge bg-gray-100 text-gray-400">+{job.skills.length - 3}</span>
        )}
      </div>

      <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between text-sm">
        <span className="text-gray-500">{job.location}</span>
        <span className="text-gray-400">{job.posted}</span>
      </div>
    </Link>
  );
}
