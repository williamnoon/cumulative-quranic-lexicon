// Source-bounded public campaign companion. No model inference, no backend/admin tools.
export const COVERAGE=Object.freeze({surahs:37,verses:564,words:839,roots:529,verbs:263,derivedForms:8,nouns:446,properNouns:13,adjectives:78,pronounSegments:535,comparisonSets:11,workbookExercises:6,drillModes:4});
export const TOOLS=Object.freeze(['welcome','journey','coverage','practice','word','compare','family','sponsor','claim','signin']);
export function chooseTool(message){
 const q=String(message||'').toLowerCase().trim();
 if(!q)return 'welcome';
 if(/sign\s*in|log\s*in|returning|already registered/.test(q))return 'signin';
 if(/claim|register|sign\s*up|create.*account|join|free access/.test(q))return 'claim';
 if(/sponsor|donat|\$1|price|cost|pay|unlock.*juz 29/.test(q))return 'sponsor';
 if(/family|families|child|kid|parent|group/.test(q))return 'family';
 if(/synonym|antonym|compare|opposite|similar word/.test(q))return 'compare';
 if(/how many|coverage|noun|pronoun|ayat|ayah|verse|story|stories|forms|roots|verbs|what.*learn|unlock/.test(q))return 'coverage';
 if(/progress|journey|accumulat|builds|next surah|show.*grow/.test(q))return 'journey';
 if(/قُلْ|قل|what does qul|word meaning/.test(q))return 'word';
 if(/try|drill|practice|quiz|test|lesson|an.nas/.test(q))return 'practice';
 if(/hello|salam|start|welcome/.test(q))return 'welcome';
 return null;
}
export const MESSAGES={
 welcome:"Assalāmu ʿalaykum! If your masjid shared this link, welcome to our first masjid launch. Let's begin with Juz ʿAmma, free for you and your family.",
 journey:"Watch the vocabulary build as you move from An-Nas to An-Naba. Every surah adds to what you have already encountered.",
 coverage:"Here is what Juz ʿAmma contains. These are the words and relationships we will study, not a claim that you have mastered them yet.",
 practice:"Let's try Surah An-Nas, a surah you may already recite in prayer.",
 word:"Let's look at the first word of An-Nas. Its meaning, root and form are connected.",
 compare:"The workbook teaches distinctions, not just translations. Here is one example of how related meanings differ.",
 family:"Learn together at home or in your masjid. Parents can register with their own contact details and guide their children through the same lessons.",
 sponsor:"Juz ʿAmma is free. The planned price for each remaining juz is $1, or $29 for all 29. Sponsoring another learner is planned; no payments are being collected here.",
 claim:"Let's claim your free Juz ʿAmma. Enter your email and phone number, then verify your email.",
 signin:"Welcome back. Enter your email to receive a sign-in code."
};
