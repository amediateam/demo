export type CheckoutDraft={landingLayout:string;checkoutQuantity:string;checkoutMethod:string;checkoutReviewed:string};
export const checkoutDefaults:CheckoutDraft={landingLayout:"classic",checkoutQuantity:"1",checkoutMethod:"none",checkoutReviewed:"no"};
export type LandingProduct={title:string;description:string;price:number;stock:string};
export const methods=["none","click","payme"] as const;
export function checkoutEstimate(d:CheckoutDraft,p:LandingProduct){
 const quantity=/^\d{1,2}$/.test(d.checkoutQuantity)?Number(d.checkoutQuantity):0;
 const valid=p.stock==="available"&&p.title.trim().length>0&&Number.isSafeInteger(p.price)&&p.price>0&&quantity>=1&&quantity<=99&&Number.isSafeInteger(p.price*quantity)&&methods.some(m=>m===d.checkoutMethod);
 return {valid,quantity,subtotal:valid?p.price*quantity:null};
}
// Local review only, no order identity, payment request, or buyer information.
export function checkoutPlan(d:CheckoutDraft,p:LandingProduct){
 const v=checkoutEstimate(d,p);if(!v.valid||d.checkoutReviewed!=="yes")throw Error("Invalid local review");
 return {schemaVersion:1,status:"local_checkout_review",currency:"UZS",product:{title:p.title,unitPrice:p.price,quantity:v.quantity},subtotal:v.subtotal,delivery:{status:"not_calculated"},payment:{preference:d.checkoutMethod,providerStatus:"not_connected"},execution:{published:false,orderCreated:false,paymentInitiated:false,paid:false}} as const;
}
