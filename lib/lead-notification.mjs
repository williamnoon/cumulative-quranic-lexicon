export async function notifyOwner(lead,{apiKey,from,to,fetcher=fetch}){
 if(!apiKey||!from||!to)throw new Error('Notification configuration missing');
 const test=lead.is_test===true;
 const text=[test?'Test signup — not a real lead.':'New interest signup on LearnEveryWord.com.','', 'Email: '+lead.email,'Phone: '+lead.phone,'Signed up: '+new Date(lead.created_at).toISOString()].join('\n');
 const r=await fetcher('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+apiKey,'Content-Type':'application/json'},body:JSON.stringify({from,to:[to],subject:(test?'[TEST] ':'')+'New Learn Every Word signup',text}),signal:AbortSignal.timeout(8000)});
 if(!r.ok)throw new Error('Notification provider rejected request: '+r.status);
 const data=await r.json();if(!data.id)throw new Error('Notification receipt missing');return data.id;
}
