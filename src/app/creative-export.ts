export const dimensions={"1:1":[1080,1080],"4:5":[1080,1350],"9:16":[1080,1920]} as const;
export type Ratio=keyof typeof dimensions;
export type ImageKind="product"|"lifestyle"|"banner";
export const templates={
 product:{background:"#F4F5EF",foreground:"#171A16"},
 lifestyle:{background:"#DFD3BD",foreground:"#302A20"},
 banner:{background:"#DFF2A5",foreground:"#171A16"}
} as const;
export function downloadBlob(blob:Blob,name:string){
 const url=URL.createObjectURL(blob);const link=document.createElement("a");
 link.href=url;link.download=name;document.body.appendChild(link);link.click();link.remove();
 window.setTimeout(()=>URL.revokeObjectURL(url),60000);
}
export async function renderCreative(photo:string,title:string,price:string,kind:ImageKind,ratio:Ratio):Promise<Blob>{
 const image=new Image();image.src=photo;await image.decode();
 if(!image.naturalWidth||!image.naturalHeight)throw Error("Invalid original");
 const [w,h]=dimensions[ratio];const canvas=document.createElement("canvas");canvas.width=w;canvas.height=h;
 const ctx=canvas.getContext("2d");if(!ctx)throw Error("Canvas unavailable");
 const theme=templates[kind];
 ctx.fillStyle=theme.background;ctx.fillRect(0,0,w,h);
 if(kind==="lifestyle"){
   const g=ctx.createRadialGradient(w*.5,h*.28,0,w*.5,h*.5,h*.8);
   g.addColorStop(0,"#FFF5DB");g.addColorStop(1,"#D7C8AD");ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
 }
 const pad=w*.07;const areaH=kind==="banner"?h*.69:h-pad*2;
 const scale=Math.min((w-pad*2)/image.naturalWidth,areaH/image.naturalHeight);
 const iw=image.naturalWidth*scale,ih=image.naturalHeight*scale;
 ctx.imageSmoothingQuality="high";ctx.drawImage(image,(w-iw)/2,pad+(areaH-ih)/2,iw,ih);
 if(kind==="banner"){
   ctx.fillStyle=theme.foreground;ctx.textBaseline="top";ctx.font="700 58px Arial, sans-serif";
   const maxWidth=w-pad*2;
   const chars=Array.from(title.trim());let line="",lines:string[]=[];
   for(const ch of chars){
     if(ctx.measureText(line+ch).width>maxWidth&&line){lines.push(line.trim());line=ch;if(lines.length===2)break;}else line+=ch;
   }
   if(lines.length<2&&line)lines.push(line.trim());
   if(lines.join("").replace(/\s/g,"")!==title.replace(/\s/g,"")){
     let last=lines[lines.length-1]||"";while(ctx.measureText(last+"…").width>maxWidth&&last.length)last=last.slice(0,-1);lines[lines.length-1]=last+"…";
   }
   const y=h*.78;lines.slice(0,2).forEach((v,i)=>ctx.fillText(v,pad,y+i*66,maxWidth));
   ctx.font="700 46px Arial, sans-serif";ctx.fillText(price,pad,h-82,maxWidth);
 }
 return new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error("PNG export failed")),"image/png"));
}
