export const QUIZ_VERSION='an-nas-drills-v2';
export const QUESTIONS=[
  {
    "mode": "Meaning",
    "prompt": "What does this word mean?",
    "arabic": "قُلْ",
    "options": [
      "I seek protection",
      "He whispers",
      "Say!",
      "He rules"
    ],
    "correct": 2,
    "explanation": "قُلْ — Say! It is a command.",
    "source": "114:1 · meaning-first drills"
  },
  {
    "mode": "Forms",
    "prompt": "What kind of verb is this?",
    "arabic": "قُلْ",
    "options": [
      "Past tense",
      "Present tense",
      "Verbal noun",
      "Imperative (command)"
    ],
    "correct": 3,
    "explanation": "قُلْ is a second-person masculine singular imperative. It instructs someone to say something.",
    "source": "114:1 · WORDS morphology"
  },
  {
    "mode": "Roots",
    "prompt": "Which root does this word come from?",
    "arabic": "قُلْ",
    "options": [
      "عوذ",
      "قول",
      "ملك",
      "خنس"
    ],
    "arabicOptions": true,
    "correct": 1,
    "explanation": "The root is ق و ل, associated with speech. The command قُلْ is an attested form.",
    "source": "114:1 · WORDS root"
  },
  {
    "mode": "Recall the word",
    "prompt": "Which word carries this meaning?",
    "sub": "I seek protection",
    "options": [
      "قُلْ",
      "يُوَسْوِسُ",
      "أَعُوذُ",
      "مَلِك"
    ],
    "arabicOptions": true,
    "correct": 2,
    "explanation": "أَعُوذُ means “I seek protection.”",
    "source": "114:1 · recall drill"
  },
  {
    "mode": "In its verse",
    "prompt": "What does the highlighted word mean here?",
    "verse": [
      "قُلْ",
      "أَعُوذُ",
      "بِرَبِّ",
      "النَّاسِ"
    ],
    "highlight": 2,
    "options": [
      "King",
      "God — the One worshipped",
      "people, mankind",
      "the Lord who cares for you"
    ],
    "correct": 3,
    "explanation": "رَبّ is the Lord, Sustainer and Nurturer. In this verse, بِرَبِّ means “in the Lord of.”",
    "source": "114:1 · verse-context drill"
  },
  {
    "mode": "Morphing drill",
    "prompt": "Turn this noun into its verb.",
    "arabic": "الوَسْوَاس",
    "options": [
      "يُوَسْوِسُ",
      "أَعُوذُ",
      "الخَنَّاس",
      "قُلْ"
    ],
    "arabicOptions": true,
    "correct": 0,
    "explanation": "الوَسْوَاس is the whisperer; يُوَسْوِسُ means “he whispers.” Both occur in An-Nas, verses 4–5.",
    "source": "114:4–5 · MORPHS workbook exercise"
  }
];
export function validateProfile(input){
 const phone=typeof input?.phone==='string'?input.phone.trim():'';
 const quiz=input?.quiz;
 if(phone.length>24||!/^[+0-9().\s-]+$/.test(phone)||phone.replace(/\D/g,'').length<8||phone.replace(/\D/g,'').length>15)return null;
 if(!Array.isArray(quiz)||quiz.length!==QUESTIONS.length||quiz.some((v,i)=>!Number.isInteger(v)||v<0||v>=QUESTIONS[i].options.length))return null;
 return {phone,quiz};
}
export function emailValid(v){return typeof v==='string'&&v.length<=254&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)}

export function validateRegistration(input){
 const phone=typeof input?.phone==='string'?input.phone.trim():'';
 if(phone.length>24||!/^[+0-9().\s-]+$/.test(phone)||phone.replace(/\D/g,'').length<8||phone.replace(/\D/g,'').length>15)return null;
 if(input?.quiz==null||Array.isArray(input.quiz)&&input.quiz.length===0)return {phone,quiz:[]};
 return validateProfile(input);
}
