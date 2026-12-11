import {sql} from '../../../lib/db';
import {validateInterest} from '../../../lib/interest.mjs';
import {notifyOwner} from '../../../lib/lead-notification.mjs';
export const dynamic='force-dynamic';
export const maxDuration=20;
const reply=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}});
export async function POST(req){
 try{
  const origins=['https://www.learneveryword.com','https://learneveryword.com'];
  if(process.env.NODE_ENV==='development')origins.push('http://localhost:3000','http://127.0.0.1:3000');
  if(!origins.includes(req.headers.get('origin')))return reply({error:'Invalid request.'},403);
  if(!req.headers.get('content-type')?.startsWith('application/json'))return reply({error:'Invalid request.'},415);
  const raw=await req.text();if(raw.length>2048)return reply({error:'Invalid request.'},400);
  let input;try{input=JSON.parse(raw)}catch{return reply({error:'Invalid request.'},400)}
  const data=validateInterest(input);if(!data)return reply({error:'Please enter a valid email and phone number.'},400);
  const db=sql();const rows=await db`INSERT INTO interest_signups (email,phone,owner_notification_status) VALUES (${data.email},${data.phone},'pending') ON CONFLICT (email) DO NOTHING RETURNING email,phone,created_at,is_test`;
  if(rows.length){
   try{
    const id=await notifyOwner(rows[0],{apiKey:process.env.RESEND_API_KEY,from:process.env.LEAD_NOTIFY_FROM,to:process.env.LEAD_NOTIFY_TO});
    await db`UPDATE interest_signups SET owner_notification_status='sent',owner_notification_id=${id},owner_notified_at=now() WHERE email=${data.email}`;
   }catch(e){console.warn('owner_lead_notification_failed',e?.message);try{await db`UPDATE interest_signups SET owner_notification_status='failed' WHERE email=${data.email}`}catch{console.warn('owner_lead_notification_status_failed')}}
  }
  return reply({ok:true});
 }catch(e){console.error('interest_signup_failed',e?.name);return reply({error:'We could not save your signup. Please try again.'},503)}
}
