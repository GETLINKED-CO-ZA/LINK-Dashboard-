'use client';
import { FormEvent, useState } from 'react';
export default function Login() {
  const [email,setEmail] = useState(''); const [password,setPassword] = useState('');
  const [busy,setBusy] = useState(false); const [error,setError] = useState('');
  async function submit(e: FormEvent) {
    e.preventDefault(); setBusy(true); setError('');
    try {
      const res = await fetch('/api/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,password})});
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Unable to sign in.');
      window.location.reload();
    } catch (err) { setError(err instanceof Error ? err.message : 'Unable to sign in.'); setBusy(false); }
  }
  return <main className="scene login-scene"><div className="shade"/><div className="login-card glass">
    <img className="brand-logo login-logo" src="/link-logo-original.jpeg" alt="Original LINK logo" />
    <div className="eyebrow">GET LINK (PTY) LTD</div><h1>LINK <span>Dashboard</span></h1>
    <p className="muted">Your workspace. All in one place.</p>
    <form onSubmit={submit} className="login-form">
      <label>Email address<input type="email" autoComplete="username" value={email} onChange={e=>setEmail(e.target.value)} required placeholder="you@company.co.za" /></label>
      <label>Password<input type="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} required placeholder="Enter your password" /></label>
      {error && <p className="error" role="alert">{error}</p>}
      <button className="sign-in" disabled={busy}>{busy ? 'Signing in…' : 'SIGN IN'} <span>→</span></button>
    </form><div className="login-foot">CONNECT. GROW. MOVE FORWARD.</div>
  </div><BubbleField /></main>;
}
function BubbleField(){return <div className="bubble-field" aria-hidden="true">{Array.from({length:17},(_,i)=><i key={i} className={`bubble bubble-${i+1}`}/>)}</div>}
