import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, KeyRound, Mail } from 'lucide-react';
import ParticleBackground from '../components/ParticleBackground';
import API from '../services/api';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [notice, setNotice] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true); setNotice('');
    try { const response = await API.post('/users/forgot-password', { email }); setNotice(response.data.message); }
    catch (error: any) { setNotice(error.response?.data?.message || 'Password reset is unavailable right now.'); }
    finally { setLoading(false); }
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-violet-50 to-indigo-50 px-4 py-16">
      <ParticleBackground />
      <div className="group relative w-full max-w-md mx-auto px-3 py-4">
        <div aria-hidden="true" className="absolute inset-3 translate-x-1.5 translate-y-2 rounded-[2rem] border border-white/15 bg-[#123830]/14" />
        <div className="relative isolate overflow-hidden rounded-[2rem] border border-t-white/70 border-r-white/55 border-l-[#123830]/35 border-b-[#123830]/30 bg-[#47796e] p-8 shadow-[-12px_14px_26px_-14px_rgba(8,32,27,0.48)]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_90%_8%,rgba(255,253,242,0.20)_0%,rgba(255,253,242,0.05)_38%,transparent_70%)]" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(225deg,rgba(255,253,242,0.12)_0%,transparent_48%,rgba(15,46,39,0.26)_100%)]" />
          <div className="relative z-10">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/30 bg-white/10 text-emerald-100 shadow-inner shadow-white/10">
              <KeyRound className="h-6 w-6" />
            </div>
            <h1 className="text-center text-3xl font-bold text-white">Forgot your<span className="text-Dg"> Password?</span></h1>
            <p className="mt-3 text-center text-sm leading-6 text-emerald-50/85">
              Enter the email on your account. If password recovery is available, we’ll send you a secure reset link.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <label htmlFor="recovery-email" className="sr-only">Account email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-emerald-800/70" />
                <input
                  id="recovery-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={event => setEmail(event.target.value)}
                  placeholder="Email address"
                  className="w-full rounded-xl border border-white/90 bg-white/90 py-3.5 pl-12 pr-4 font-medium text-slate-900 placeholder:text-slate-600 placeholder:opacity-100 shadow-[inset_0_1px_2px_rgba(15,23,42,0.06)] focus:border-emerald-400 focus:outline-none focus:ring-4 focus:ring-emerald-300/25"
                />
              </div>
              {notice && <p role="status" className="text-sm text-emerald-50">{notice}</p>}
              <button type="submit" disabled={loading} className="w-full rounded-xl border border-t-white/35 border-white/15 bg-[#10332b]/80 px-5 py-3.5 font-semibold text-white shadow-[-8px_10px_20px_-12px_rgba(6,24,20,0.55)] backdrop-blur-xl transition hover:-translate-y-0.5 hover:bg-[#10332b] focus:outline-none focus:ring-4 focus:ring-emerald-200/30 disabled:opacity-60">
                {loading ? 'Sending…' : 'Send reset link'}
              </button>
            </form>

            <Link to="/signin" className="mt-6 flex items-center justify-center gap-2 text-sm font-semibold text-emerald-100 hover:text-white">
              <ArrowLeft className="h-4 w-4" /> Back to sign in
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ForgotPassword;
