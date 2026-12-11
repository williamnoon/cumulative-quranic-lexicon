import {auth} from '../../../lib/auth-server';
import {sql} from '../../../lib/db';
import {validateRegistration,QUIZ_VERSION} from '../../../lib/launch.mjs';
export const dynamic='force-dynamic';
const json=(body,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'no-store'}});
export async function POST(req){
 try{
  const origin=req.headers.get('origin');
  const allowed=['https://www.learneveryword.com','https://learneveryword.com'];
  if(process.env.NODE_ENV==='development')allowed.push('http://localhost:3000','http://127.0.0.1:3000');
  if(!allowed.includes(origin))return json({error:'Invalid origin'},403);
  const {data:session}=await auth.getSession();
  if(!session?.user?.id||!session.user.email||session.user.emailVerified!==true)return json({error:'Verify your email first.'},401);
  const raw=await req.text();if(raw.length>4096)return json({error:'Invalid registration'},400);
  let input;try{input=JSON.parse(raw)}catch{return json({error:'Invalid registration'},400)}
  const profile=validateRegistration(input);if(!profile)return json({error:'Enter a valid phone number. If you submit drill answers, complete all six.'},400);
  const db=sql();
  await db`INSERT INTO learner_profiles (user_id,email,phone,quiz) VALUES (${session.user.id},${session.user.email.toLowerCase()},${profile.phone},${JSON.stringify({version:QUIZ_VERSION,answers:profile.quiz,status:profile.quiz.length?'completed':'not_started'})}::jsonb) ON CONFLICT (user_id) DO UPDATE SET quiz=EXCLUDED.quiz WHERE jsonb_array_length(EXCLUDED.quiz->'answers')>0`;
  return json({ok:true});
 }catch(err){console.error('profile registration failed',err?.name);return json({error:'Registration could not be saved. Please try again.'},503)}
}