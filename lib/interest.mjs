import {emailValid,validateRegistration} from './launch.mjs';
export function validateInterest(input){
 if(!input||typeof input.email!=='string'||typeof input.phone!=='string')return null;
 const email=input.email.trim().toLowerCase();
 const contact=validateRegistration({phone:input.phone,quiz:[]});
 if(!emailValid(email)||!contact||input.website)return null;
 return {email,phone:contact.phone};
}
