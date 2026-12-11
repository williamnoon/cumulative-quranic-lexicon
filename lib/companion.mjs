// Source-bounded public campaign companion. Deterministic primary intents; bounded read-only model fallback for ambiguous requests.
export const COVERAGE=Object.freeze({surahs:37,verses:564,words:839,roots:529,verbs:263,derivedForms:8,nouns:446,properNouns:13,adjectives:78,pronounSegments:535,comparisonSets:11,workbookExercises:6,drillModes:4});
export const TOOLS=Object.freeze(['welcome','journey','coverage','practice','word','roots','forms','compare','stories','family','sponsor','claim','signin']);
export function chooseTool(message){
 const q=String(message||'').toLowerCase().trim();
 if(!q)return 'welcome';
 if(/sign\s*in|log\s*in|returning|already registered/.test(q))return 'signin';
 if(/claim|register|sign\s*up|create.*account|join|free access/.test(q))return 'claim';
 if(/sponsor|donat|\$1|price|cost|pay|unlock.*juz 29/.test(q))return 'sponsor';
 if(/family|families|child|kid|parent|group/.test(q))return 'family';
 if(/synonym|antonym|compare|opposite|similar word/.test(q))return 'compare';
 if(/how many|coverage|noun|pronoun|ayat|ayah|verse|what.*learn|unlock/.test(q))return 'coverage';
 if(/story|stories|elephant|trench/.test(q))return 'stories';
 if(/verb forms?|morpholog|grammar|conjugat|passive|active/.test(q))return 'forms';
 if(/root|word famil/.test(q))return 'roots';
 if(/\bverbs?\b/.test(q))return 'coverage';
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
 roots:"One root can carry more than one meaning and form. See this family in An-Nas.",
 forms:"See the change from one attested form to another.",
 stories:"The vocabulary you learn helps you understand these Qur’anic stories and lessons.",
 compare:"The workbook teaches distinctions, not just translations. Here is one example of how related meanings differ.",
 family:"Learn together at home or in your masjid. Parents can register with their own contact details and guide their children through the same lessons.",
 sponsor:"Juz ʿAmma is free. The planned price for each remaining juz is $1, or $29 for all 29. Sponsoring another learner is planned; no payments are being collected here.",
 claim:"Let's claim your free Juz ʿAmma. Enter your email and phone number, then verify your email.",
 signin:"Welcome back. Enter your email to receive a sign-in code."
};


export const READ_ONLY_TOOLS=Object.freeze(['journey','coverage','practice','word','roots','forms','compare','stories','family','sponsor','help']);
export function validateAgentTool(v){return v&&READ_ONLY_TOOLS.includes(v.view)?{view:v.view}:null}
export function validPublicPrompt(s){return typeof s==='string'&&s.trim().length>0&&s.length<=240&&!/@|(?:\d[\s().+-]*){7,}/.test(s)}
export const SOURCE_EXAMPLES = {
 word:{arabic:"قُلْ أَعُوذُ بِرَبِّ النَّاسِ",verse:"114:1",translation:"Say: I seek protection in the Lord of mankind.",entries:[{arabic:"قُلْ",gloss:"Say!",detail:"A command · root ق و ل"},{arabic:"أَعُوذُ",gloss:"I seek protection",detail:"Verb · root ع و ذ"},{arabic:"رَبّ",gloss:"Lord, Sustainer",detail:"Noun · root ر ب ب"}]},
 roots:{root:"و س و س",entries:[{arabic:"الوَسْوَاس",gloss:"The whisperer",detail:"114:4 · noun"},{arabic:"يُوَسْوِسُ",gloss:"He whispers",detail:"114:5 · verb"}]},
 forms:{entries:[{arabic:"قُلْ",gloss:"Say!",detail:"114:1 · imperative"},{arabic:"يَلِدْ",gloss:"He begets",detail:"112:3 · active"},{arabic:"يُولَدْ",gloss:"He is begotten",detail:"112:3 · passive"}]},
 compare:[{title:"Two kinds of fear",entries:[{arabic:"خَوْف",gloss:"Fear of danger",detail:"106:4"},{arabic:"خَشْيَة",gloss:"Awe rooted in knowledge",detail:"98:8 · related verb"}]},{title:"Ease and hardship",entries:[{arabic:"يُسْر",gloss:"Ease",detail:"94:5–6"},{arabic:"عُسْر",gloss:"Hardship",detail:"94:5–6"}]}],
 stories:[{arabic:"الفِيل",title:"The people of the elephant",ref:"105 · Al-Fil"},{arabic:"المَسَد",title:"Abu Lahab and his wife",ref:"111 · Al-Masad"},{arabic:"البُرُوج",title:"The people of the trench",ref:"85 · Al-Buruj"}]
};
