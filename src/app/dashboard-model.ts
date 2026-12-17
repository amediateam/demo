import {validateCampaign,type CampaignDraft} from "./campaign-plan";
import {checkoutEstimate,type CheckoutDraft,type LandingProduct} from "./checkout-plan";
export type DashboardDraft={scenarioUnits:string;dashboardPeriod:string};
export const dashboardDefaults:DashboardDraft={scenarioUnits:"10",dashboardPeriod:"7"};
export type DashboardProduct=LandingProduct&{cost:number|null};
export function dashboardModel(d:DashboardDraft&CampaignDraft&CheckoutDraft,p:DashboardProduct){
 const campaign=validateCampaign(d),checkout=checkoutEstimate(d,p);
 const price=Number.isSafeInteger(p.price)&&p.price>0?p.price:null;
 const cost=p.cost!==null&&Number.isSafeInteger(p.cost)&&p.cost>=0?p.cost:null;
 const units=/^\d{1,5}$/.test(d.scenarioUnits)?Number(d.scenarioUnits):0;
 const validUnits=units>=1&&units<=10000;
 const gross=price!==null&&cost!==null?price-cost:null;
 const budget=d.campaignConfirmed==="yes"&&campaign.valid?campaign.total:null;
 const revenue=price!==null&&validUnits&&Number.isSafeInteger(price*units)?price*units:null;
 const scenarioGross=gross!==null&&validUnits&&Number.isSafeInteger(gross*units)?gross*units:null;
 const afterAds=scenarioGross!==null&&budget!==null&&Number.isSafeInteger(scenarioGross-budget)?scenarioGross-budget:null;
 return {currency:"UZS",actual:{orders:null,revenue:null,paid:null,adSpend:null,impressions:null,clicks:null,roas:null,cpa:null},planning:{price,cost,gross,margin:gross!==null&&price!==null?gross/price*100:null,budget,breakEvenUnits:gross!==null&&gross>0&&budget!==null?Math.ceil(budget/gross):null,checkoutSubtotal:d.checkoutReviewed==="yes"&&checkout.valid?checkout.subtotal:null,units:validUnits?units:null,revenue,grossProfit:scenarioGross,afterAds},period:["7","30"].includes(d.dashboardPeriod)?d.dashboardPeriod:"7",providers:{meta:"not_connected",telegram:"not_connected",click:"not_connected",payme:"not_connected"}} as const;
}
export function dashboardReport(d:DashboardDraft&CampaignDraft&CheckoutDraft,p:DashboardProduct){
 return {schemaVersion:1,status:"local_planning_only",product:{title:p.title},...dashboardModel(d,p),execution:{published:false,ordersCreated:false,paymentsInitiated:false,adsLaunched:false}} as const;
}
