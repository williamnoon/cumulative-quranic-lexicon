import {auth} from '../../../lib/auth-server';
import {sql} from '../../../lib/db';
import {validateProfile,validateRegistration,QUIZ_VERSION} from '../../../lib/launch.mjs';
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
export async function GET(){
 try{const {data:session}=await auth.getSession();if(!session?.user?.id||session.user.emailVerified!==true)return json({authenticated:false,registered:false});const db=sql();const rows=await db`SELECT 1 FROM learner_profiles WHERE user_id=${session.user.id} LIMIT 1`;return json({authenticated:true,registered:rows.length>0});}catch(e){console.warn('profile_status_failed',e?.name);return json({error:'Unable to check your account.'},503)}
}
export async function PATCH(req){
 try{if(!['https://www.learneveryword.com','https://learneveryword.com'].includes(req.headers.get('origin')))return json({error:'Invalid origin'},403);
 const {data:session}=await auth.getSession();if(!session?.user?.id||session.user.emailVerified!==true)return json({error:'Verify your email first.'},401);
 const raw=await req.text();if(raw.length>4096)return json({error:'Invalid drill results'},400);
 let input;try{input=JSON.parse(raw)}catch{return json({error:'Invalid drill results'},400)}
 const result=validateProfile({phone:'+1 202 555 0100',quiz:input.quiz});if(!result)return json({error:'Complete all six drills.'},400);
 const db=sql();const rows=await db`UPDATE learner_profiles SET quiz=${JSON.stringify({version:QUIZ_VERSION,answers:result.quiz,status:'completed'})}::jsonb WHERE user_id=${session.user.id} RETURNING user_id`;
 if(!rows.length)return json({error:'Complete registration first.'},409);return json({ok:true});
 }catch(e){console.warn('practice_save_failed',e?.name);return json({error:'Unable to save practice.'},503)}
}
