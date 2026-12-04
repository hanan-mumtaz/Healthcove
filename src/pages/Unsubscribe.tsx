import { useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api';
import ParticleBackground from '../components/ParticleBackground';

export default function Unsubscribe() {
  const [email, setEmail] = useState('');
  const [notice, setNotice] = useState('');
  const [loading, setLoading] = useState(false);
  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setLoading(true); setNotice('');
    try { const response = await API.post('/contact/newsletter/unsubscribe', { email }); setNotice(response.data.message); }
    catch (error: any) { setNotice(error.response?.data?.message || 'Request could not be completed. Try again.'); }
    finally { setLoading(false); }
  };
  return <main className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-100 px-4 pt-28 pb-16">
    <ParticleBackground />
    <section className="relative mx-auto max-w-lg rounded-[2rem] border border-white/60 bg-white/65 p-8 shadow-xl backdrop-blur-xl sm:p-10">
      <h1 className="text-3xl font-bold text-Dg">Unsubscribe from HealthCove</h1>
      <p className="mt-3 text-slate-600">Enter the email address you subscribed with. You’ll stop receiving newsletter emails at that address.</p>
      <form onSubmit={submit} className="mt-6 space-y-4">
        <label htmlFor="unsubscribe-email" className="sr-only">Email address</label>
        <input id="unsubscribe-email" type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="Email address" className="w-full rounded-xl border border-white bg-white/90 px-4 py-3 text-slate-900 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/30" />
        {notice && <p role="status" className="text-sm text-Mg">{notice}</p>}
        <button disabled={loading} className="rounded-xl bg-Mg px-5 py-3 font-semibold text-white hover:bg-Dg disabled:opacity-60">{loading ? 'Updating…' : 'Unsubscribe'}</button>
      </form>
      <Link to="/" className="mt-6 inline-block text-sm font-semibold text-Mg hover:underline">Return to HealthCove</Link>
    </section>
  </main>;
}
