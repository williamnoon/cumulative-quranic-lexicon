'use client';
import {useEffect,useState} from 'react';
import {JUZ_AMMA} from '../lib/journey.mjs';
function Arabic({children,className=''}){return <span className={'arabic '+className} lang="ar" dir="rtl">{children}</span>}
export default function Home(){
 const [email,setEmail]=useState(''),[phone,setPhone]=useState(''),[website,setWebsite]=useState(''),[status,setStatus]=useState(''),[error,setError]=useState(''),[day,setDay]=useState(1),[playing,setPlaying]=useState(false);
 const d=JUZ_AMMA[day-1];
 useEffect(()=>{const p=new URLSearchParams(location.search);if(p.has('signin')||p.has('finish'))location.replace('/companion?'+p.toString())},[]);
 useEffect(()=>{if(!playing)return;if(day>=37){setPlaying(false);return}const timer=setTimeout(()=>setDay(n=>Math.min(n+1,37)),260);return()=>clearTimeout(timer)},[playing,day]);
 function jump(n){setPlaying(false);setDay(n)}
 async function submit(e){e.preventDefault();if(status==='sending')return;setStatus('sending');setError('');
  try{const r=await fetch('/api/interest',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,phone,website})});const data=await r.json();if(!r.ok||!data.ok)throw new Error(data.error||'Please try again.');setStatus('saved')}catch(e){setStatus('');setError(e.message||'Please try again.')}
 }
 return <div className="interest">
 <header className="interest-header"><a href="/" className="interest-brand">Learn Every Word</a></header>
 <main className="interest-main">
 <section className="interest-intro">
 <h1>Want to learn every word of the Qur’an?</h1>
 <p className="interest-chance">Here’s your chance.</p>
 <div className="interest-offer"><span>Start with Juz ʿAmma.</span><strong>Free.</strong></div>
 <p className="interest-lead">For you, your family and your children.</p>
 <div className="interest-stats" aria-label="What you will study in Juz Amma"><div><strong>839</strong><span>Words</span></div><div><strong>529</strong><span>Roots</span></div><div><strong>263</strong><span>Verbs</span></div></div>
 <p className="interest-detail">37 surahs · 564 āyāt</p>
 </section>
 <section className="interest-signup" aria-labelledby="signup-title">
 <div className="interest-card">{status==='saved'?<div className="interest-confirm" role="status"><span className="interest-check" aria-hidden="true">✓</span><h2 id="signup-title">You’re on the list.</h2><p>We’ll be in touch when Learn Every Word is ready.</p></div>:<>
 <h2 id="signup-title">Sign up</h2><p>Leave your details and we’ll be in touch when it’s ready.</p>
 <form onSubmit={submit}>
 <div className="interest-field"><label htmlFor="interest-email">Email address</label><input id="interest-email" required type="email" autoComplete="email" placeholder="you@example.com" maxLength={254} value={email} onChange={e=>setEmail(e.target.value)}/></div>
 <div className="interest-field"><label htmlFor="interest-phone">Phone number</label><input id="interest-phone" required type="tel" autoComplete="tel" placeholder="+1 555 123 4567" maxLength={24} value={phone} onChange={e=>setPhone(e.target.value)}/></div>
 <div className="interest-honeypot" aria-hidden="true"><label htmlFor="interest-website">Website</label><input id="interest-website" tabIndex={-1} autoComplete="off" value={website} onChange={e=>setWebsite(e.target.value)}/></div>
 {error&&<p className="interest-error" role="alert">{error}</p>}
 <button className="interest-primary" type="submit" disabled={status==='sending'}>{status==='sending'?'Signing up…':'Sign up'}</button>
 <p className="interest-note">No payment or account needed. Parents can sign up for their children.</p>
 </form></>}</div>
 </section>
 <section className="interest-demo" aria-label="Learning demonstration">
 <div className="interest-demo-title"><h2>Every surah builds on the last.</h2><button type="button" className="interest-play" onClick={()=>{if(playing)setPlaying(false);else{if(day===37)setDay(1);setPlaying(true)}}}><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">{playing?<path d="M6 5h4v14H6zM14 5h4v14h-4z"/>:<path d="M8 5v14l11-7z"/>}</svg>{playing?'Pause':day===37?'Replay':'Play'}</button></div>
 <div className="interest-demo-heading"><b>{d.en}</b><Arabic>{d.ar}</Arabic><span>{day} of 37</span></div>
 <div className="interest-bars" aria-label="Choose a surah">{JUZ_AMMA.map(x=><button type="button" key={x.n} className={(x.day<=day?'filled ':'')+(x.day===day?'current':'')} style={{height:(13+87*Math.sqrt(x.words/839))+'%'}} onClick={()=>jump(x.day)} aria-label={x.en} aria-pressed={x.day===day}/>)}</div>
 <input aria-label="Choose a surah" type="range" min="1" max="37" value={day} onChange={e=>jump(Number(e.target.value))}/>
 <div className="interest-range-labels"><span>An-Nas</span><span>An-Naba</span></div>
 <div className="interest-demo-stats"><div><strong>{d.words}</strong><span>Words</span></div><div><strong>{d.roots}</strong><span>Roots</span></div><div><strong>{d.verbs}</strong><span>Verbs</span></div></div>
 </section>
 </main>
 </div>
}
