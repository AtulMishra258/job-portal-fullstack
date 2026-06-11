import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { applyForJob } from '../services/api';

export default function ApplicationForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    coverLetter: '',
    resumeUrl: '',
    availability: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await applyForJob(id, form);
      navigate('/dashboard', { state: { flash: 'Application submitted successfully!' } });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit application. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Link to={`/jobs/${id}`} className="inline-flex items-center gap-1 text-sm text-primary-600 hover:text-primary-700 transition-colors">
        &larr; Back to job details
      </Link>

      <div className="card p-8">
        <h1 className="text-2xl font-bold text-gray-900">Apply for Position</h1>
        <p className="mt-1 text-sm text-gray-500">Fill out the form below to submit your application.</p>

        {error && (
          <div className="mt-4 p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
              <input name="name" required value={form.name} onChange={handleChange} className="input-field" placeholder="John Doe" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
              <input name="email" type="email" required value={form.email} onChange={handleChange} className="input-field" placeholder="john@example.com" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
              <input name="phone" value={form.phone} onChange={handleChange} className="input-field" placeholder="+1 555-0123" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Availability</label>
              <select name="availability" value={form.availability} onChange={handleChange} className="input-field">
                <option value="">Select...</option>
                <option value="immediately">Immediately</option>
                <option value="2_weeks">2 Weeks Notice</option>
                <option value="1_month">1 Month</option>
                <option value="3_months">3 Months</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Resume URL</label>
            <input name="resumeUrl" value={form.resumeUrl} onChange={handleChange} className="input-field" placeholder="https://drive.google.com/..." />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Cover Letter *</label>
            <textarea
              name="coverLetter"
              required
              rows={6}
              value={form.coverLetter}
              onChange={handleChange}
              className="input-field resize-none"
              placeholder="Tell us why you're a great fit for this role..."
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button type="submit" disabled={submitting} className="btn-accent">
              {submitting ? 'Submitting...' : 'Submit Application'}
            </button>
            <button type="button" onClick={() => navigate(-1)} className="btn-secondary">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}
