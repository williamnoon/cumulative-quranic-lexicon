export const QUESTIONS=[
{prompt:"How familiar are you with Surah An-Nas?",options:["I have memorized it","I can recite some of it","I am just starting"]},
{prompt:"What does قُلْ mean?",arabic:"قُلْ",options:["Say!","Seek protection","People","I'm not sure yet"],correct:0,explanation:"قُلْ means “Say!” — a command to speak."},
{prompt:"Which two words belong to the same root family?",options:["الوَسْوَاس and يُوَسْوِسُ","مَلِك and شَرّ","قُلْ and النَّاس","I'm not sure yet"],correct:0,explanation:"The whisperer and he whispers share the root و-س-و-س."},
{prompt:"What would you most like to understand?",options:["The meaning of what I recite","Arabic roots and word forms","The words in every surah","Review and remember vocabulary"]}
];
export function validateProfile(input){
 const phone=typeof input?.phone==='string'?input.phone.trim():'';
 const quiz=input?.quiz;
 if(phone.length>24||!/^[+0-9().\s-]+$/.test(phone)||phone.replace(/\D/g,'').length<8||phone.replace(/\D/g,'').length>15)return null;
 if(!Array.isArray(quiz)||quiz.length!==QUESTIONS.length||quiz.some((v,i)=>!Number.isInteger(v)||v<0||v>=QUESTIONS[i].options.length))return null;
 return {phone,quiz};
}
export function emailValid(v){return typeof v==='string'&&v.length<=254&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)}
