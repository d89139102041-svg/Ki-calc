const fs=require('fs'),assert=require('assert'),window={},localStorage={},els={},document={addEventListener(){},body:{classList:{toggle(){}}},getElementById(k){if(k==='model9')return null;return els[k]??={querySelectorAll(){return []},querySelector(){},clientWidth:390,clientHeight:440,insertAdjacentHTML(){}}}},ResizeObserver=class{observe(){}};
const read=n=>fs.readFileSync(__dirname+'/'+n,'utf8')
eval(read('upper13.js')+read('modules12.js')+read('catalog11.js')+'\n'+read('back11.js')+'\n'+read('v13.html').split('<script>')[1].split('</script>')[0]+`
for(let [w,g,b,W,H,D,X,Y] of JSON.parse(read('cases11.json'))){
 Object.assign(s,{v:900,g:600,r:300});Object.assign(s.m[0],{u:true,w:600,upWidth:w,mount11:b==='В паз'?2:3,gapMode:g===600?0:g===650?2:3});
 let rows=calc().parts.filter(p=>p[0]===1),r=rows.find(p=>p[1]==='Верх задник');
 assert.deepEqual([widthUp(layout()[0]),sizeOf(s.m[0]).v,sizeOf(s.m[0]).r,r[3],r[4]],[W,H,D,X,Y]);
}

assert.equal(presets12.length,28)
for(let j=0;j<28;j++){
 s.m=[template12(j,0)];i=0;let m=s.m[0];validate(JSON.parse(JSON.stringify(s)));let a=calc();assert(elevations().includes('svg'));assert(menu12().includes(kindName(m)));if(note12(m))assert(!a.valid)
 if(j===17)assert(a.parts.some(p=>p[1]==='Низ бок'&&p[3]===1350))
 if(m.k===1)assert.equal(a.q[5],m.n)
}
console.log('28 presets and 30 HDF cases OK')

s=demo();s.m=[unit(0,600),unit(0,600)];wall=0;init(s);s.m[0].upWidth=400;s.led=true;
const low=JSON.stringify(s.m),cost=calc().cost;
s.ui.upperNew=200;addUpper();assert.deepEqual(s.row13.map(m=>m.o),[0,600,400]);assert.equal(JSON.stringify(s.m),low);
assert(calc().cost>cost);assert.equal(calc().extra.light,1.2);assert.equal(calc().q[7],1.2)
assert(calc().parts.some(p=>p[0]===5&&p[1]==='Верх горизонт'&&p[3]===168))
edit13(2);set13('o',390);assert.equal(s.row13[2].o,400);set13('o',1200);assert.equal(s.row13[2].o,1200)
assert(elevations().includes('1200'));validate(JSON.parse(JSON.stringify(s)));
delete s.row13;s.m[0].upWidth=900;s.m[1].u=false;s.ui.upperNew=600;addUpper();
assert.deepEqual(s.row13.map(r=>[r.o,r.w]),[[0,900],[900,600]]);
s.m.push(unit(6,600));assert(!calc().valid);remove13(1);s.ui.upperNew=400;addUpper();assert.equal(s.row13[1].o,1800);
console.log('Independent row OK')
`);