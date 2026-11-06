'use client';
import Image from 'next/image';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/components/admin/ui';

export default function Login() {
  const [f, setF] = useState({ email: '', password: '' });
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  async function go(e) {
    e.preventDefault(); setBusy(true); setErr('');
    try { await api('/api/admin/login', { method: 'POST', body: f }); router.push('/admin'); router.refresh(); }
    catch (x) { setErr(x.message); setBusy(false); }
  }
  return (
    <div className="login"><div className="panel">
      <Image src="/logo.webp" alt="Veltronix" width={150} height={50} style={{ marginBottom: 20 }} />
      <h1 style={{ fontSize: '1.5rem', marginBottom: 18 }}>Admin sign in</h1>
      <form className="form" onSubmit={go}>
        <div><label htmlFor="e">Email</label><input id="e" type="email" required value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} autoComplete="username" /></div>
        <div><label htmlFor="p">Password</label><input id="p" type="password" required value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} autoComplete="current-password" /></div>
        {err && <p className="msg err">{err}</p>}
        <button className="btn" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
      </form>
    </div></div>
  );
}
