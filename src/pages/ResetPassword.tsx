import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, KeyRound, Lock } from 'lucide-react';
import API from '../services/api';
import ParticleBackground from '../components/ParticleBackground';

export default function ResetPassword() {
  const [params] = useSearchParams();
  const token = params.get('token') || '';
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [notice, setNotice] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setNotice('');
    if (password !== confirmPassword) { setNotice('Passwords do not match.'); return; }
    setLoading(true);
    try { const response = await API.post('/users/reset-password', { token, password }); setNotice(response.data.message); setSuccess(true); }
    catch (error: any) { setNotice(error.response?.data?.message || 'Password could not be reset.'); }
    finally { setLoading(false); }
  };

  return <section className="min-h-screen flex items-center justify-center bg-[radial-gradient(ellipse_at_88%_8%,rgba(255,253,242,0.96)_0%,rgba(209,250,229,0.62)_18%,rgba(71,121,110,0.16)_40%,transparent_62%),linear-gradient(135deg,#e9f1ed_0%,#edf0f7_54%,#e2e8f0_100%)] px-4 py-16">
    <ParticleBackground />
    <div className="relative w-full max-w-md px-3 py-4">
      <div aria-hidden="true" className="absolute inset-3 translate-x-1.5 translate-y-2 rounded-[2rem] border border-white/15 bg-[#123830]/14" />
      <div className="relative isolate overflow-hidden rounded-[2rem] border border-t-white/70 border-r-white/55 border-l-[#123830]/35 border-b-[#123830]/30 bg-[#47796e] p-8 shadow-[-12px_14px_26px_-14px_rgba(8,32,27,0.48)]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_90%_8%,rgba(255,253,242,0.20)_0%,rgba(255,253,242,0.05)_38%,transparent_70%)]" />
        <div className="relative z-10">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/30 bg-white/10 text-emerald-100"><KeyRound /></div>
          <h1 className="text-center text-3xl font-bold text-white">Set a new password</h1>
          {!token ? <p className="mt-4 text-center text-emerald-50">This reset link is missing or invalid. Request a new one.</p> : success ? <p role="status" className="mt-5 text-center text-emerald-50">{notice}</p> : <form onSubmit={submit} className="mt-7 space-y-4">
            <label className="relative block"><span className="sr-only">New password</span><Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-emerald-800/70" /><input type="password" required minLength={8} maxLength={128} autoComplete="new-password" value={password} onChange={e => setPassword(e.target.value)} placeholder="New password (8+ characters)" className="w-full rounded-xl border border-white/90 bg-white/90 py-3.5 pl-12 pr-4 font-medium text-slate-900 placeholder:text-slate-600 placeholder:opacity-100 focus:outline-none focus:ring-4 focus:ring-emerald-300/25" /></label>
            <label className="relative block"><span className="sr-only">Confirm new password</span><Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-emerald-800/70" /><input type="password" required minLength={8} maxLength={128} autoComplete="new-password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} placeholder="Confirm new password" className="w-full rounded-xl border border-white/90 bg-white/90 py-3.5 pl-12 pr-4 font-medium text-slate-900 placeholder:text-slate-600 placeholder:opacity-100 focus:outline-none focus:ring-4 focus:ring-emerald-300/25" /></label>
            {notice && <p role="alert" className="text-sm text-red-50">{notice}</p>}
            <button disabled={loading} className="w-full rounded-xl border border-white/20 bg-[#10332b]/80 px-5 py-3.5 font-semibold text-white hover:bg-[#10332b] disabled:opacity-60">{loading ? 'Updating…' : 'Update password'}</button>
          </form>}
          <Link to={success ? '/signin' : '/forgot-password'} className="mt-6 flex items-center justify-center gap-2 text-sm font-semibold text-emerald-100 hover:text-white"><ArrowLeft className="h-4 w-4" />{success ? 'Back to sign in' : 'Request a new link'}</Link>
        </div>
      </div>
    </div>
  </section>;
}
