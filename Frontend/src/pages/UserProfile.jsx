import { useEffect, useState } from 'react';
import { fetchProfile, updateProfile } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function UserProfile() {
  const { updateUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({});
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchProfile()
      .then((res) => {
        setProfile(res.data);
        setForm(res.data);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      const res = await updateProfile(form);
      setProfile(res.data);
      updateUser(res.data);
      setEditing(false);
      setMessage('Profile updated successfully');
      setTimeout(() => setMessage(''), 3000);
    } catch {
      setMessage('Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSkeleton />;
  if (!profile) return <div className="text-center py-16 text-gray-500">Could not load profile</div>;

  const displayData = editing ? form : profile;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">My Profile</h1>
        {!editing && (
          <button onClick={() => { setForm(profile); setEditing(true); }} className="btn-secondary">
            Edit Profile
          </button>
        )}
      </div>

      {message && (
        <div className={`p-4 rounded-lg text-sm ${message.includes('success') ? 'bg-green-50 border border-green-200 text-green-700' : 'bg-red-50 border border-red-200 text-red-700'}`}>
          {message}
        </div>
      )}

      <form onSubmit={handleSave} className="card p-8 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            {editing ? (
              <input name="name" value={form.name || ''} onChange={handleChange} className="input-field" />
            ) : (
              <p className="text-gray-900 py-2.5">{profile.name}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <p className="text-gray-900 py-2.5">{profile.email}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
            {editing ? (
              <input name="phone" value={form.phone || ''} onChange={handleChange} className="input-field" />
            ) : (
              <p className="text-gray-900 py-2.5">{profile.phone || 'Not set'}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
            {editing ? (
              <input name="location" value={form.location || ''} onChange={handleChange} className="input-field" />
            ) : (
              <p className="text-gray-900 py-2.5">{profile.location || 'Not set'}</p>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Job Title</label>
          {editing ? (
            <input name="title" value={form.title || ''} onChange={handleChange} className="input-field" />
          ) : (
            <p className="text-gray-900 py-2.5">{profile.title || 'Not set'}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Bio</label>
          {editing ? (
            <textarea name="bio" rows={3} value={form.bio || ''} onChange={handleChange} className="input-field resize-none" />
          ) : (
            <p className="text-gray-900 py-2.5">{profile.bio || 'Not set'}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Skills</label>
          <div className="flex flex-wrap gap-2 py-2.5">
            {(displayData.skills || []).map((skill) => (
              <span key={skill} className="badge bg-primary-50 text-primary-700 border border-primary-200">
                {skill}
              </span>
            ))}
          </div>
        </div>

        {editing && (
          <div className="flex gap-3 pt-2">
            <button type="submit" disabled={saving} className="btn-primary">
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
            <button type="button" onClick={() => setEditing(false)} className="btn-secondary">Cancel</button>
          </div>
        )}
      </form>

      {/* Experience */}
      <div className="card">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900">Experience</h2>
        </div>
        <div className="divide-y divide-gray-100">
          {profile.experience?.map((exp, i) => (
            <div key={i} className="p-6">
              <p className="font-medium text-gray-900">{exp.role}</p>
              <p className="text-sm text-primary-600">{exp.company}</p>
              <p className="text-sm text-gray-500 mt-1">{exp.startDate} - {exp.endDate}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Education */}
      <div className="card">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900">Education</h2>
        </div>
        <div className="divide-y divide-gray-100">
          {profile.education?.map((edu, i) => (
            <div key={i} className="p-6">
              <p className="font-medium text-gray-900">{edu.degree}</p>
              <p className="text-sm text-primary-600">{edu.institution}</p>
              <p className="text-sm text-gray-500 mt-1">{edu.year}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-pulse">
      <div className="h-8 bg-gray-200 rounded w-40" />
      <div className="card p-8 space-y-5"><div className="h-64 bg-gray-200 rounded" /></div>
      <div className="card p-6"><div className="h-32 bg-gray-200 rounded" /></div>
    </div>
  );
}
