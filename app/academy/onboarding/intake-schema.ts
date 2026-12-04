export const intakeVersion = '2026-12-04-v1';
export const intakeRoles = { individual:'Individual course purchaser', team:'ERO or tax office', master:'Master service bureau or software reseller', sub:'Sub-service bureau', learner:'Invited preparer or learner' } as const;
export type IntakeRole=keyof typeof intakeRoles;
export type IntakePayload={ requestId:string; role:IntakeRole; fullName:string; email:string; phone:string; orderReference:string; purchaseEmail:string; businessName:string; displayName:string; city:string; region:string; country:string; timezone:string; parentName:string; adminName:string; adminEmail:string; staffCount:string; officeCount:string; wantsBranding:boolean; academyName:string; supportEmail:string; website:string; brandColor:string; logo:string; trainingAudience:string[]; courseInterests:string[]; notes:string; confirmed:boolean; websiteTrap:string; token?:string; };
export const courseChoices=['30 Day Tax Office Launch',"The Staff’s Audit Ready Due Diligence Playbook",'IRS Fine Defense Course','Credits & Filing Status Explained','Schedule C Reconstruction','Audit Playbook','IRS Fine Defense Toolkit Masterclass'];
const textFields=['fullName','email','phone','orderReference','purchaseEmail','businessName','displayName','city','region','country','timezone','parentName','adminName','adminEmail','staffCount','officeCount','academyName','supportEmail','website','brandColor','logo','notes'] as const;
export function validateIntake(input:unknown):{data?:IntakePayload;error?:string}{
 if(!input||typeof input!=='object'||Array.isArray(input))return {error:'Invalid form submission.'};
 const v=input as Record<string,unknown>,out:Record<string,unknown>={};
 if(typeof v.requestId!=='string'||!/^[-a-z0-9]{20,80}$/i.test(v.requestId))return {error:'Please reload the form and try again.'};
 if(typeof v.role!=='string'||!Object.prototype.hasOwnProperty.call(intakeRoles,v.role))return {error:'Choose how you will use Academy.'};
 out.requestId=v.requestId;out.role=v.role;
 for(const key of textFields){if(typeof v[key]!=='string')return {error:'A form field is invalid.'};const value=(v[key] as string).trim();const max=key==='logo'?280000:key==='notes'?1500:250;if(value.length>max)return {error:`Please shorten ${key}.`};out[key]=value;}
 const email=(x:unknown)=>typeof x==='string'&&/^\S+@\S+\.\S+$/.test(x)&&x.length<=250;
 if((out.fullName as string).length<2||!email(out.email))return {error:'Enter your full name and a valid email address.'};
 for(const key of ['purchaseEmail','adminEmail','supportEmail'])if(out[key]&&!email(out[key]))return {error:'Check the email addresses in your form.'};
 const isOffice=['team','master','sub'].includes(v.role as string);
 if(isOffice&&(!(out.businessName as string)||!out.city||!out.region||!out.country||!out.timezone||!out.adminName||!email(out.adminEmail)))return {error:'Complete your business location and administrator details.'};
 for(const key of ['staffCount','officeCount'])if(out[key]&&!/^\d{1,6}$/.test(out[key] as string))return {error:'Enter a whole number for your team or office count.'};
 out.wantsBranding=!!v.wantsBranding&&['master','sub'].includes(v.role as string);
 if(out.wantsBranding&&(!out.academyName||!email(out.supportEmail)))return {error:'Enter an academy name and support email.'};
 if(out.website&&!/^https?:\/\/[^\s]+$/i.test(out.website as string))return {error:'Website links must start with https:// or http://.'};
 if(out.brandColor&&!/^#[a-f0-9]{6}$/i.test(out.brandColor as string))return {error:'Choose a valid brand color.'};
 if(out.logo&&!/^data:image\/(png|jpeg);base64,(iVBORw0KGgo|\/9j\/)[A-Za-z0-9+/=]+$/.test(out.logo as string))return {error:'Upload a PNG or JPEG logo.'};
 if(!out.wantsBranding){out.logo='';out.academyName='';out.supportEmail='';out.brandColor='';}
 for(const key of ['trainingAudience','courseInterests']){if(!Array.isArray(v[key])||(v[key] as unknown[]).length>10||(v[key] as unknown[]).some(x=>typeof x!=='string'||x.length>150))return {error:'Invalid training selection.'};out[key]=[...new Set(v[key] as string[])];}
 const allowedAudience=['Myself','Office owners and administrators','Staff preparers','Downstream service bureaus','Downstream ERO offices'];
 if((out.trainingAudience as string[]).some(x=>!allowedAudience.includes(x))||(out.courseInterests as string[]).some(x=>!courseChoices.includes(x)))return {error:'Choose a listed training option.'};
 if(v.confirmed!==true)return {error:'Please confirm your details before submitting.'};
 if(v.websiteTrap)return {error:'Unable to submit this form.'};
 out.confirmed=true;out.websiteTrap='';return {data:out as unknown as IntakePayload};
}

