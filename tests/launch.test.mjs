import test from 'node:test';import assert from 'node:assert/strict';import {validateProfile,emailValid,QUESTIONS} from '../lib/launch.mjs';import {readFileSync} from 'node:fs';
test('valid phone and all four responses',()=>assert.deepEqual(validateProfile({phone:'+1 202 555 0100',quiz:[0,0,0,0]}),{phone:'+1 202 555 0100',quiz:[0,0,0,0]}));
test('reject incomplete quiz and invalid phone',()=>{for(const x of [{phone:'abc',quiz:[0,0,0,0]},{phone:'+1 202 555 0100',quiz:[0,0,0]},{phone:'+1 202 555 0100',quiz:[0,4,0,0]},null])assert.equal(validateProfile(x),null)});
test('email validation',()=>{assert.equal(emailValid('x@example.com'),true);assert.equal(emailValid('x'),false)});
test('quiz uses source workbook terms',()=>{const html=readFileSync('index.html','utf8');for(const term of ['قُلْ','أَعُوذُ','الوَسْوَاس','يُوَسْوِسُ'])assert.ok(html.includes(term));assert.equal(QUESTIONS.length,4)});
