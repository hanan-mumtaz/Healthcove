import { useEffect, useState } from 'react';
import { Mail, Trash2, Check, Loader2 } from 'lucide-react';
import API from '../services/api';

interface ContactMessage { _id: string; name: string; email: string; subject: string; message: string; status: 'new' | 'read'; createdAt: string; }

export default function AdminMessages() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const refresh = async () => {
    try { setError(''); const response = await API.get('/contact/messages'); setMessages(response.data); }
    catch { setError('Messages could not be loaded.'); }
    finally { setLoading(false); }
  };
  useEffect(() => { void refresh(); }, []);
  const update = async (id: string, status: 'new' | 'read') => {
    try { await API.patch(`/contact/messages/${id}`, { status }); setMessages(items => items.map(item => item._id === id ? { ...item, status } : item)); }
    catch { setError('Message status could not be updated.'); }
  };
  const remove = async (id: string) => {
    if (!window.confirm('Delete this message permanently?')) return;
    try { await API.delete(`/contact/messages/${id}`); setMessages(items => items.filter(item => item._id !== id)); }
    catch { setError('Message could not be deleted.'); }
  };

  return <section className="min-h-full bg-gradient-to-br from-emerald-50 to-teal-100 px-4 py-10 sm:px-8">
    <div className="mx-auto max-w-5xl">
      <header className="mb-8"><p className="text-xs font-black uppercase tracking-[0.2em] text-Mg">Admin inbox</p><h1 className="mt-2 text-3xl font-bold text-slate-900">Contact messages</h1><p className="mt-2 text-slate-600">Messages sent through the public contact form.</p></header>
      {error && <p role="alert" className="mb-4 rounded-xl bg-red-50 p-4 text-red-700">{error}</p>}
      {loading ? <div className="flex justify-center py-20"><Loader2 className="h-8 w-8 animate-spin text-Mg" /></div> : messages.length ? <div className="space-y-4">{messages.map(message => <article key={message._id} className="rounded-2xl border border-white/70 bg-white/70 p-6 shadow-lg backdrop-blur-xl">
        <div className="flex flex-wrap items-start justify-between gap-4"><div><div className="flex items-center gap-2"><h2 className="text-lg font-bold text-slate-900">{message.subject}</h2><span className={`rounded-full px-2.5 py-1 text-xs font-bold ${message.status === 'new' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'}`}>{message.status}</span></div><p className="mt-1 text-sm text-slate-600">{message.name} · <a className="text-Mg underline" href={`mailto:${message.email}`}>{message.email}</a> · {new Date(message.createdAt).toLocaleString()}</p></div><div className="flex gap-2">{message.status === 'new' && <button onClick={() => void update(message._id, 'read')} className="flex items-center gap-1 rounded-lg bg-Mg px-3 py-2 text-sm font-semibold text-white"><Check className="h-4 w-4" />Mark read</button>}<button aria-label="Delete message" onClick={() => void remove(message._id)} className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50"><Trash2 className="h-4 w-4" /></button></div></div><p className="mt-5 whitespace-pre-wrap leading-7 text-slate-700">{message.message}</p>
      </article>)}</div> : <div className="rounded-2xl border border-dashed border-emerald-300 bg-white/45 p-12 text-center text-slate-600"><Mail className="mx-auto mb-3 h-8 w-8 text-Mg" />No contact messages yet.</div>}
    </div>
  </section>;
}
