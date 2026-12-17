export type Channel = "instagram" | "facebook" | "telegram";
export type CampaignDraft = {channels:string;dailyBudget:string;duration:string;audience:string;region:string;campaignConfirmed:string};
export const campaignDefaults:CampaignDraft={channels:"instagram",dailyBudget:"50000",duration:"7",audience:"broad",region:"uz",campaignConfirmed:"no"};
export const channelOptions:Channel[]=["instagram","facebook","telegram"];
export function selectedChannels(value:string):Channel[]{return channelOptions.filter(c=>value.split(",").includes(c));}
export function campaignBudget(raw:string):number|null{
 const clean=raw.trim().replace(/[ \u00a0\u202f]/g,"");
 if(!/^\d{1,9}$/.test(clean))return null;
 const n=Number(clean);return Number.isSafeInteger(n)&&n>=1000&&n<=100000000?n:null;
}
export function campaignDays(raw:string):number|null{
 if(!/^\d{1,2}$/.test(raw))return null;
 const n=Number(raw);return n>=1&&n<=30?n:null;
}
export function validateCampaign(d:CampaignDraft){
 const daily=campaignBudget(d.dailyBudget),days=campaignDays(d.duration);
 const channels=selectedChannels(d.channels);
 return {channels,daily,days,total:daily!==null&&days!==null?daily*days:null,valid:channels.length>0&&daily!==null&&days!==null&&["broad","interest"].includes(d.audience)&&["uz","tashkent"].includes(d.region)};
}
// Internal planning contract, NOT a Meta Graph API payload and NOT an executable request.
export function campaignPlan(d:CampaignDraft,product:{title:string;price:number;kind:string;ratio:string}){
 const v=validateCampaign(d);if(!v.valid)throw Error("Invalid campaign draft");
 return {schemaVersion:1,status:"local_draft",currency:"UZS",objective:"sales",product:{...product},channels:v.channels,dailyBudget:v.daily,durationDays:v.days,totalBudget:v.total,audience:{mode:d.audience,region:d.region},providers:{meta:{requested:v.channels.some(c=>c==="instagram"||c==="facebook"),status:"not_connected"},telegram:{requested:v.channels.includes("telegram"),status:"not_connected"}},execution:{enabled:false,payment:false,launch:false}} as const;
}
