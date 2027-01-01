'use client';
import { useEffect, useRef, useState } from 'react';
import LiquidFill, { FILL_MS } from './LiquidFill';
type Portal = { id:string; name:string; url:string; description:string; icon:string };
const defaults:Portal[] = [
 {id:'emails',name:'Emails',url:'https://link-emails.vercel.app/',description:'Email Studio',icon:'✉'},
 {id:'qirp',name:'Q.I.R.P',url:'https://link-qirp-studio.vercel.app/',description:'Q.I.R.P Studio',icon:'◈'},
 {id:'flam',name:'F.L.A.M',url:'https://flam.getlinked.co.za/admin',description:'Talent Management',icon:'✦'},
 {id:'pos',name:'POS',url:'https://pos.getlinked.co.za',description:'Point of Sale',icon:'▦'}
];
export default function Dashboard(){
 const [portals,setPortals]=useState<Portal[]>(defaults); const [ready,setReady]=useState(false);
 const [showAdd,setShowAdd]=useState(false); const [name,setName]=useState(''); const [url,setUrl]=useState(''); const [description,setDescription]=useState(''); const [icon,setIcon]=useState('◉'); const [error,setError]=useState(''); const [launching,setLaunching]=useState<{name:string;x:number}|null>(null); const timer=useRef<number|undefined>(undefined);
 // If you press the phone's Back button, clear the liquid so the dashboard is usable again.
 useEffect(()=>{const reset=()=>{window.clearTimeout(timer.current);setLaunching(null)};window.addEventListener('pageshow',reset);return()=>{window.removeEventListener('pageshow',reset);window.clearTimeout(timer.current)}},[]);
 useEffect(()=>{try{const saved=localStorage.getItem('link-dashboard-portals');if(saved){const parsed=JSON.parse(saved);if(Array.isArray(parsed))setPortals([...defaults,...parsed.filter((p:Portal)=>!defaults.some(x=>x.id===p.id))])}}catch{}setReady(true)},[]);
 useEffect(()=>{if(ready)localStorage.setItem('link-dashboard-portals',JSON.stringify(portals.filter(p=>!defaults.some(x=>x.id===p.id))))},[portals,ready]);
 function launch(p:Portal,card:HTMLElement){const box=card.getBoundingClientRect();setLaunching({name:p.name,x:box.left+box.width/2});const calm=window.matchMedia('(prefers-reduced-motion: reduce)').matches;timer.current=window.setTimeout(()=>{window.location.assign(p.url)},calm?600:FILL_MS)}
 function addPortal(e:React.FormEvent){e.preventDefault();setError('');try{const parsed=new URL(url);if(!['http:','https:'].includes(parsed.protocol))throw new Error();}catch{setError('Please enter a valid website address beginning with https://');return;}if(!name.trim()){setError('Please enter a portal name.');return;}setPortals(prev=>[...prev,{id:crypto.randomUUID(),name:name.trim(),url:url.trim(),description:description.trim()||'LINK portal',icon:icon.trim()||'◉'}]);setName('');setUrl('');setDescription('');setIcon('◉');setShowAdd(false)}
 async function logout(){await fetch('/api/logout',{method:'POST'});window.location.reload()}
 return <main className="scene dashboard-scene"><div className="shade dashboard-shade"/><header className="topbar glass"><div className="brand"><img src="/link-logo-original.jpeg" alt="Original LINK logo"/><div><strong>LINK <span>Dashboard</span></strong><small>GET LINK (PTY) LTD</small></div></div><button className="logout" onClick={logout}>Sign out <span>↗</span></button></header>
 <section className="welcome"><div className="eyebrow">YOUR CENTRAL WORKSPACE</div><h1>Everything <em>connected.</em></h1><p>Choose a portal to get moving.</p></section>
 <section className="portal-grid" aria-label="LINK portals">{portals.map((p,i)=><button key={p.id} className={`portal glass portal-${i%4}`} onClick={e=>launch(p,e.currentTarget)} disabled={!!launching}><span className="orb"/><span className="portal-icon">{p.icon}</span><span className="portal-name">{p.name}</span><span className="portal-desc">{p.description}</span><span className="portal-arrow">↗</span><span className="mini-bubble mb-one"/><span className="mini-bubble mb-two"/></button>)}
 <button className="portal add-portal glass" onClick={()=>setShowAdd(true)}><span className="add-plus">+</span><span className="portal-name">Add portal</span><span className="portal-desc">Connect another application</span></button></section>
 <footer className="dash-footer"><span>LINK DASHBOARD</span><span>CONNECT. GROW. MOVE FORWARD.</span><span>2027</span></footer>
 {showAdd&&<div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setShowAdd(false)}}><form className="modal glass" onSubmit={addPortal}><button type="button" className="modal-close" onClick={()=>setShowAdd(false)}>×</button><div className="eyebrow">EXPAND YOUR WORKSPACE</div><h2>Add a portal</h2><p className="muted">Add a link to another LINK application.</p><label>Portal name<input value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. Projects" required/></label><label>Website URL<input value={url} onChange={e=>setUrl(e.target.value)} placeholder="https://example.com" required/></label><label>Short description<input value={description} onChange={e=>setDescription(e.target.value)} placeholder="What is this portal for?"/></label><label>Icon or symbol<input value={icon} onChange={e=>setIcon(e.target.value)} maxLength={4}/></label>{error&&<p className="error">{error}</p>}<button className="sign-in" type="submit">SAVE PORTAL <span>→</span></button></form></div>}
 {launching&&<LiquidFill name={launching.name} x={launching.x}/>}
 </main>
}
