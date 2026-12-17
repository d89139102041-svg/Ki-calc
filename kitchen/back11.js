function back11(w,h,d,mode){
 const groove=mode===1,delta=groove?22.6:6;
 return {width:Math.round((w-delta)*10)/10,height:Math.round((h-delta)*10)/10,depth:d-(groove?0:3),groove}
}
function mode11(m,common){return m.mount11?m.mount11-1:common??0}
