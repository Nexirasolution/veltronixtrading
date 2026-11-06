'use client';
import { useState } from 'react';
import { api, useToast, Field } from '@/components/admin/ui';

export default function Account() {
  const [f, setF] = useState({ current: '', next: '' });
  const [toast, node] = useToast();
  async function save(e) {
    e.preventDefault();
    try { await api('/api/admin/password', { method: 'PUT', body: f }); toast('Password changed'); setF({ current: '', next: '' }); } catch (x) { toast(x.message, true); }
  }
  return (
    <>
      <h1>Account</h1>
      <div className="card" style={{ maxWidth: 460 }}><h2>Change password</h2>
        <form onSubmit={save}>
          <Field label="Current password"><input type="password" required value={f.current} onChange={(e) => setF({ ...f, current: e.target.value })} autoComplete="current-password" /></Field>
          <Field label="New password" hint="At least 8 characters."><input type="password" required minLength={8} value={f.next} onChange={(e) => setF({ ...f, next: e.target.value })} autoComplete="new-password" /></Field>
          <button className="btn sm">Update password</button>
        </form>
      </div>
      {node}
    </>
  );
}
