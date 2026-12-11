import {auth} from '../../lib/auth-server';
import {sql} from '../../lib/db';
import {readFile} from 'node:fs/promises';
import path from 'node:path';
export const dynamic='force-dynamic';
export const runtime='nodejs';
const headers={'Cache-Control':'private, no-store, max-age=0','X-Robots-Tag':'noindex, nofollow','Vary':'Cookie'};
export async function GET(req){
 try{
  const {data:session}=await auth.getSession();
  if(!session?.user?.id||session.user.emailVerified!==true)return new Response(null,{status:303,headers:{...headers,Location:'/companion?signin=1'}});
  const db=sql();
  const rows=await db`SELECT user_id FROM learner_profiles WHERE user_id=${session.user.id} LIMIT 1`;
  if(!rows.length)return new Response(null,{status:303,headers:{...headers,Location:'/companion?finish=1'}});
  const html=await readFile(path.join(process.cwd(),'index.html'),'utf8');
  return new Response(html,{headers:{...headers,'Content-Type':'text/html; charset=utf-8','X-Frame-Options':'DENY'}});
 }catch(err){console.error('workbook access failed',err?.name);return new Response('Unable to open your workbook. Please try again.',{status:503,headers})}
}