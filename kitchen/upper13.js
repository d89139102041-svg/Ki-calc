let selected13=0;
const bounds13={a:[0,2],o:[0,60000],w:[150,6000],gapMode:[0,3],upHeight:[300,1300],upDepth:[200,600],upShelves:[0,8],dry:[0,2],mount11:[0,4],hinge:[0,1]};
function verify13(x){
 if(x.row13===undefined)return;
 if(!Array.isArray(x.row13)||x.row13.length>100)throw Error("Верх");
 for(let r of x.row13){
  if(!r||typeof r!=="object"||Array.isArray(r)||!["a","o","w"].every(k=>Number.isInteger(r[k])))throw Error("Размер");
  for(let [k,v] of Object.entries(r))if(!Object.hasOwn(bounds13,k)||!Number.isInteger(v)||v<bounds13[k][0]||v>bounds13[k][1])throw Error(k)
 }
}
function row13(){
 return s.row13??layout().filter(m=>m.up).map(m=>{
 let r={a:m.a,o:m.o,w:widthUp(m)};
 for(let k of Object.keys(bounds13))if(!(k in r)&&Number.isInteger(m[k]))r[k]=m[k];
 return r
 })
}
function placed13(){
 return (s.row13||[]).map((m,index)=>({...m,j:s.m.length+index,k:0,solo:true,up:true,
 x:[m.o,0,s.wall0||span(0)][m.a],z:[0,setback(1)+m.o,setback(2)+m.o+m.w][m.a],angle:[0,Math.PI/2,-Math.PI/2][m.a]}))
}
function blocks13(a,index=-1){
 return [...layout().filter(m=>m.high&&m.a===a),...row13().filter((m,j)=>j!==index&&m.a===a)].sort((x,y)=>x.o-y.o)
}
function error13(m,index){
 if(m.a===3)return "Выберите стену 1, 2 или 3";
 if(m.o<0||m.o>60000||m.w<150||m.w>6000||!Number.isInteger(m.w)||!Number.isInteger(m.o))return "Проверьте размер и отступ";
 let wallSize=s["wall"+m.a];
 if(wallSize&&m.o+m.w+(m.a?setback(m.a):0)>wallSize)return "Шкаф выходит за границу стены";
 if(blocks13(m.a,index).some(b=>m.o<b.o+b.w&&b.o<m.o+m.w))return "Пересечение с верхним шкафом или пеналом";
 return ""
}
function addUpper(){
 let w=Math.round(+(s.ui.upperNew||600)),o=0,rows=row13();
 if(rows.length>=100)return notify5("До 100 верхних секций");
 for(let b of blocks13(wall)){if(o+w<=b.o)break;o=Math.max(o,b.o+b.w)}
 let m={a:wall,w,o},err=error13(m,-1);
 if(err)return notify5(err);
 s.row13=[...rows,m];selected13=rows.length;go(16)
}
function edit13(j){selected13=j;wall=row13()[j].a;go(16,"upper")}
function set13(k,v){
 let rows=row13(),m={...rows[selected13]};
 if(v===null)delete m[k];else m[k]=v;
 let err=error13(m,selected13);
 if(err)return notify5(err);
 let next=rows.slice();next[selected13]=m;
 try{verify13({row13:next})}catch{return notify5("Значение вне диапазона")}
 s.row13=next;flash="";refresh()
}
function remove13(j){s.row13=row13().filter((_,n)=>n!==j);go(16)}
function toggle13(on){
 if(!on){s.row13=[];go(16);return}
 if(!row13().length){delete s.row13;s.m.forEach(m=>m.u=m.a!==3&&![5,6].includes(m.k))}
 go(16)
}
function list13(){
 let rows=row13();
 return [0,1,2].map(a=>{
 let group=rows.map((r,j)=>({...r,j})).filter(m=>m.a===a).sort((a,b)=>a.o-b.o);
 return group.length?tag("Стена "+(a+1))+group.map(m=>'<div class="item">'+btn("№"+(m.j+1)+" · "+m.w+" мм<small>"+m.o+" – "+(m.o+m.w)+" мм</small>","edit13("+m.j+")")+btn("Размер","edit13("+m.j+")")+btn("Убрать","remove13("+m.j+")")+"</div>").join(""):""
 }).join("")+wide("Отменить изменение","undo()")
}
function editor13(m){
 const field=(k,name,def)=>'<label>'+name+'<input type="number" min="'+bounds13[k][0]+'" max="'+bounds13[k][1]+'" value="'+(m[k]??def)+'" onchange="set13(\''+k+'\',Math.round(+this.value))"></label>';
 const options=(k,labels)=>labels.map((n,j)=>btn(n,"set13('"+k+"',"+j+")",(m[k]||0)===j)).join("");
 let b=back11(m.w,sizeOf(m).v,sizeOf(m).r,mode11(m,s.ui.back));
 return tag("Стена "+(m.a+1))+field("w","Ширина, мм")+field("o","От начала ряда, мм")+
 tag("Положение · высота "+sizeOf(m).v+" мм")+options("gapMode",["Навесной","До столешницы","Электро / индукция — 650","Газ — 750"])+
 (!m.gapMode?field("upHeight","Высота",s.v):"")+field("upDepth","Глубина",s.r)+
 btn("Общая высота","set13('upHeight',null)")+btn("Общая глубина","set13('upDepth',null)")+
 tag("Задняя стенка ХДФ 3 мм")+options("mount11",["Как у кухни","Прежняя","В паз","Прибить","Из остатков"])+
 "<p>ХДФ "+b.width+" × "+b.height+" мм · глубина корпуса "+b.depth+" мм. "+(b.groove?"Паз 3,4 × 5 мм.":"Отступ 3 мм.")+(mode11(m,s.ui.back)===3?" Остатки подбираются вручную.":"")+"</p>"+
 (m.w<=600?tag("Открывание")+options("hinge",["Петли слева","Петли справа"]):"")+
 tag("Наполнение")+options("dry",["Без сушилки","Один ярус","Два яруса"])+(m.dry?wide("Ставки сушилок","report(3)"):field("upShelves","Полки",2))+
 wide("Убрать шкаф с антресолью","remove13(selected13)")+wide("К верхнему ряду","go(16)")+wide("Отменить изменение","undo()")
}
