import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login, register } = useAuth();
  const [isRegister, setIsRegister] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    userEmail: '',
    userPassword: '',
    userPhoneNo: '',
    currAddress: '',
    userRole: 'EMPLOYEE'
  });

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      if (isRegister) {
       // await register(form);
        await login({
      userEmail: form.userEmail,
      userPassword: form.userPassword,
    });
      } else {
        await login({
          userEmail: form.userEmail,
          userPassword: form.userPassword,
        });
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Authentication failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative bg-[#0b0f1a] overflow-hidden">

      {/* Neon Background */}
      <div className="absolute w-[500px] h-[500px] bg-cyan-500/20 blur-[120px] rounded-full top-[-120px] left-[-120px] animate-pulse" />
      <div className="absolute w-[500px] h-[500px] bg-purple-500/20 blur-[120px] rounded-full bottom-[-150px] right-[-150px] animate-pulse" />

      <div className="w-full max-w-6xl flex">

        {/* LEFT SIDE */}
        <div className="hidden lg:flex w-1/2 flex-col justify-center px-16 relative z-10">

          <h1 className="text-5xl font-bold text-white leading-tight">
            Build Your <span className="text-cyan-400">Career Future</span> 🚀
          </h1>

          <p className="mt-4 text-gray-300 text-lg">
            Join thousands of professionals finding better opportunities every day.
          </p>

          {/* STATS */}
          <div className="flex gap-6 mt-10">

            <div className="bg-white/5 border border-white/10 backdrop-blur-xl p-4 rounded-xl">
              <p className="text-cyan-400 text-2xl font-bold">10K+</p>
              <p className="text-sm text-gray-400">Jobs</p>
            </div>

            <div className="bg-white/5 border border-white/10 backdrop-blur-xl p-4 rounded-xl">
              <p className="text-purple-400 text-2xl font-bold">5K+</p>
              <p className="text-sm text-gray-400">Companies</p>
            </div>

            <div className="bg-white/5 border border-white/10 backdrop-blur-xl p-4 rounded-xl">
              <p className="text-blue-400 text-2xl font-bold">50K+</p>
              <p className="text-sm text-gray-400">Users</p>
            </div>

          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 relative z-10">

          <div className="w-full max-w-md bg-white/5 border border-white/10 backdrop-blur-2xl rounded-2xl p-8 shadow-2xl">

            {/* TITLE */}
            <h1 className="text-3xl font-bold text-center text-white">
              {isRegister ? 'Create Account' : 'Welcome Back'}
            </h1>

            <p className="text-center text-gray-400 text-sm mt-2 mb-6">
              {isRegister ? 'Register to get started' : 'Login to your account'}
            </p>

            {/* ERROR */}
            {error && (
              <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-300 text-sm">
                {error}
              </div>
            )}

            {/* FORM */}
            <form onSubmit={handleSubmit} className="space-y-4">

              {/* REGISTER FIELDS */}
              {isRegister && (
                <>
                  <input
                    name="firstName"
                    placeholder="First Name"
                    value={form.firstName}
                    onChange={handleChange}
                    className="input-field"
                    required
                  />

                  <input
                    name="lastName"
                    placeholder="Last Name"
                    value={form.lastName}
                    onChange={handleChange}
                    className="input-field"
                    required
                  />

                  <input
                    name="userPhoneNo"
                    placeholder="Phone Number"
                    value={form.userPhoneNo}
                    onChange={handleChange}
                    className="input-field"
                    required
                  />

                  <input
                    name="currAddress"
                    placeholder="Current Address"
                    value={form.currAddress}
                    onChange={handleChange}
                    className="input-field"
                    required
                  />

                  <select
                    name="userRole"
                    value={form.userRole}
                    onChange={handleChange}
                    className="input-field"
                  >
                    <option value="EMPLOYEE">Employee</option>
                    <option value="RECRUITER">Recruiter</option>
                  </select>
                </>
              )}

              {/* COMMON FIELDS */}
              <input
                name="userEmail"
                type="email"
                placeholder="Email"
                value={form.userEmail}
                onChange={handleChange}
                className="input-field"
                required
              />

              <input
                name="userPassword"
                type="password"
                placeholder="Password"
                value={form.userPassword}
                onChange={handleChange}
                className="input-field"
                required
              />

              <button type="submit" disabled={submitting} className="btn-primary">
                {submitting ? 'Please wait...' : isRegister ? 'Create Account' : 'Sign In'}
              </button>
            </form>

            {/* DIVIDER */}
            <div className="flex items-center gap-3 my-5">
              <div className="h-px bg-white/10 flex-1"></div>
              <span className="text-xs text-gray-400">OR CONTINUE WITH</span>
              <div className="h-px bg-white/10 flex-1"></div>
            </div>

            {/* SOCIAL BUTTONS */}
            <div className="grid grid-cols-2 gap-3">

              {/* GOOGLE */}
              <button
                type="button"
                className="flex items-center justify-center gap-2 py-2.5 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition"
                  onClick={() => {
    window.location.href = "http://localhost:8090/oauth2/authorization/google";
  }}
              >
                <svg width="18" height="18" viewBox="0 0 48 48">
                  <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C33.6 6.1 29 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.2-.4-3.5z"/>
                  <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 16 18.9 12 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C33.6 6.1 29 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
                  <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.1C29.2 35.9 26.8 37 24 37c-5.2 0-9.6-3.3-11.2-7.9l-6.6 5.1C9.7 39.7 16.3 44 24 44z"/>
                  <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-1.1 3-3.3 5.5-6.2 6.9l6.2 5.1C39.9 36.1 44 30.5 44 24c0-1.3-.1-2.2-.4-3.5z"/>
                </svg>
                <span className="text-sm text-white">Google</span>
              </button>

              {/* LINKEDIN */}
              <button
                type="button"
                className="flex items-center justify-center gap-2 py-2.5 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition"
              >
                {/* LinkedIn Icon */}
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#0A66C2">
                  <path d="M20.447 20.452H17.2v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.967V9h3.111v1.561h.044c.433-.82 1.494-1.685 3.074-1.685 3.29 0 3.9 2.164 3.9 4.977v6.599zM5.337 7.433a1.807 1.807 0 1 1 0-3.614 1.807 1.807 0 0 1 0 3.614zM6.956 20.452H3.717V9h3.239v11.452z"/>
                </svg>
                <span className="text-sm text-white">LinkedIn</span>
              </button>

            </div>

            {/* SWITCH */}
            <div className="text-center mt-6">
              <button
                onClick={() => { setIsRegister(!isRegister); setError(''); }}
                className="text-sm text-cyan-400 hover:text-cyan-300 transition"
              >
                {isRegister
                  ? 'Already have an account? Sign in'
                  : "New user? Create account"}
              </button>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}