import {auth} from '../../../lib/auth-server';
import {sql} from '../../../lib/db';
import {validateProfile} from '../../../lib/launch.mjs';
export const dynamic='force-dynamic';
const json=(body,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'no-store'}});
export async function POST(req){
 try{
  if(req.headers.get('origin')!==new URL(req.url).origin)return json({error:'Invalid origin'},403);
  const {data:session}=await auth.getSession();
  if(!session?.user?.id||!session.user.email||session.user.emailVerified!==true)return json({error:'Verify your email first.'},401);
  const raw=await req.text();if(raw.length>4096)return json({error:'Invalid registration'},400);
  let input;try{input=JSON.parse(raw)}catch{return json({error:'Invalid registration'},400)}
  const profile=validateProfile(input);if(!profile)return json({error:'Enter a valid phone number and finish all four questions.'},400);
  const db=sql();
  await db`INSERT INTO learner_profiles (user_id,email,phone,quiz) VALUES (${session.user.id},${session.user.email.toLowerCase()},${profile.phone},${JSON.stringify(profile.quiz)}::jsonb) ON CONFLICT (user_id) DO NOTHING`;
  return json({ok:true});
 }catch(err){console.error('profile registration failed',err?.name);return json({error:'Registration could not be saved. Please try again.'},503)}
}