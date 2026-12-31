function rail(x,z,x2,z2,base=0,h=1.16,metal='#272834',dense=true){
 let len=Math.hypot(x2-x,z2-z),a=Math.atan2(-(z2-z),x2-x),n=Math.round(len/(dense?2.5:3.4))
 let part=(u,y,w,H,d=.053)=>box(mix(x,x2,u),base+y,mix(z,z2,u),w,H,d,metal,a,false)
 for(let y of [.12,h-.04,h-.295])part(.5,y,len,.046)
 for(let i=0;i<=n;i++){
 part(i/n,h/2,.096,h,.096)
 if(i<n)for(let k=1;k<(dense?12:10);k++)part((i+k/(dense?12:10))/n,h/2+.018,.028,k%3===0?h-.38:h-.16,.035)
 }
}
function sealArt(c,W,H){
 c.translate(W/2,H/2);c.scale(W/512,H/512)
 function circle(r,col){c.fillStyle=col;c.beginPath();c.arc(0,0,r,0,TAU);c.fill()}
 circle(254,'#b49a65');circle(247,'#1a2240');circle(188,'#faf9fa')
 c.save();c.beginPath();c.arc(0,0,186,0,TAU);c.clip()
 for(let i=0;i<5;i++){
 c.fillStyle='#18669c';c.fillRect(-210,51+i*24,231,13)
 c.lineWidth=16;c.strokeStyle='#1f5c99';c.beginPath();c.moveTo(-137+i*41,190);c.bezierCurveTo(-2+i*40,131,-53+i*34,52+i*18,192,54+i*18);c.stroke()
 }
 c.fillStyle='#b53532';c.beginPath();c.moveTo(-99,-13);c.bezierCurveTo(-143,-110,53,-155,132,-123);c.bezierCurveTo(103,-121,109,-87,76,-85);c.bezierCurveTo(-28,-84,-111,-32,-76,-8);c.fill()
 c.fillStyle='#b6843c';c.beginPath();c.ellipse(0,-27,87,30,-.25,0,TAU);c.fill();c.fillStyle='white';c.beginPath();c.ellipse(-1,-20,73,18,-.25,0,TAU);c.fill()
 c.fillStyle='#ba7538';c.fillRect(-7,-34,14,123);c.restore()
 c.fillStyle='#f6f1dc';c.textAlign='center';c.font='bold 36px "Kaiti SC","Songti SC",serif'
 for(let i=0;i<7;i++){c.save();c.rotate((i-3)*.387);c.fillText(nameCN[i],0,-204);c.restore()}
 c.font='bold 29px Georgia';c.fillText('1 9 4 6',0,229)
}
// Retractable electric gates (main-gate style): white cross bars, dark
// motor box with blue screen, wheels on ground. Groups收在门柱内侧.
function retractableGate(cx,cz,base,alongZ,halfSpan){
 for(let s of [-1,1]){
  let mx=alongZ?cx:cx+s*(halfSpan-.45),mz=alongZ?cz+s*(halfSpan-.45):cz
  box(mx,base+.55,mz,alongZ?.55:.9,1.1,alongZ?.9:.55,'#2e3138')
  box(mx+(alongZ?.29:0),base+.78,mz+(alongZ?0:-.29),alongZ?.04:.5,.34,alongZ?.5:.04,'#2e6fd8',0,false)
  for(let i=0;i<5;i++){
   let f=.9+i*.78,bx=alongZ?cx:cx+s*(halfSpan-f),bz=alongZ?cz+s*(halfSpan-f):cz
   box(bx,base+.62,bz,alongZ?.07:1.05,.07,alongZ?1.05:.07,'#e8e6e0',[alongZ?.72:0,0,alongZ?0:.72],false)
   box(bx,base+.62,bz,alongZ?.07:1.05,.07,alongZ?1.05:.07,'#e8e6e0',[alongZ?-.72:0,0,alongZ?0:-.72],false)
   box(bx,base+.62,bz,.09,1.24,.09,'#dcd9d2',0,false)
   box(bx,base+.09,bz,.18,.18,.18,'#22242a',0,false)
  }
 }
}
function entry(){
 const x=gateX,z=-73.1,c='#897c71',g='#c68c63',b=low
 // Main gate detail GLB (Blender): guardhouse west x=-75.73, pillar east
 // x=-61.53, beam/sign/clock/retractable gates, base low. Old simple
 // geometry removed; solids kept below.
 new GLTFLoader().parse(Uint8Array.from(atob('__MAIN_GATE_GLB_B64__'),c=>c.charCodeAt(0)).buffer,'',g=>{g.scene.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});scene.add(g.scene);renderer.shadowMap.needsUpdate=true},e=>console.error('main gate GLB load failed',e))
 solid(x+6.47,z,1.66,1.41,6)
 solid(x-7.73,z-.14,4.12,4.1,7)
 for(let s of [-1,1])solid(x+s*5-s*.42,z,2.41,.72,1.4)
 box(-60.68,-.51,-45.5,2.68,2.15,22,'#aa1c28')
 patch(-60.68,-45.5,2.68,22,.575,'#838383')
 box(-62.055,-.436,-45.5,.09,1.94,22.3,'#be192a')
 typeplate('为党育人  为国育才',-62.14,-.402,-45.5,17.83,1.16,-PI/2)
 rail(-62,-56.5,-62,-34.5,.575,1.05,'#b0a7a0');solid(-62.05,-45.5,.15,22,2)
 for(let i=0;i<11;i++)box(-60.68,b+(i+1)*.183/2,-60.21+i*.35,2.65,(i+1)*.183,.36,'#a9a099')
 for(let i=0;i<11;i++)box(-60.8,b+(11-i)*.183/2,-34.6+i*.35,2.65,(11-i)*.183,.36,'#a9a099')
 rod([-76,4.56,-41],[-59,4.48,-41],.025,'#252634',false)
 for(let [l,r,y] of [[-155,-77.49,low],[-60.85,-12.5,0],[2.5,169,0]]){
 rail(l,-73.46,r,-73.46,y,1.86,'#303138',false)
 for(let j=l;j<r;j+=4.8)box(j,y+.99,-73.46,.39,2,.45,'#cab898')
 box((l+r)/2,y+.16,-73.46,r-l,.32,.37,'#b9aa8f')
 }
 rail(168,-73,168,74,0,2.01,'#474444',false);rail(-154,-73,-154,25,low,2.01,'#474444',false);rail(-154,35,-154,74,low,2.01,'#474444',false)
 rail(-155,73.1,168,73.1,0,1.99,'#454043',false)
 patch(M,-46,109,17,22.02,'#1c5fd6');patch(M-49,-43,11,23,22.04,'#1c5fd6');patch(M+49,-43,11,23,22.04,'#1c5fd6')
 box(M,6.9,-56.02,9.6,4.6,.34,'#3a3f47');box(M,6.9,-56.22,9,4,.12,'#2e3d4f');box(M,3.1,-56.7,11,.35,1.2,'#3a4a5a')
 new GLTFLoader().parse(Uint8Array.from(atob('__DEER_GLB_B64__'),c=>c.charCodeAt(0)).buffer,'',g=>{g.scene.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});g.scene.position.z-=3;scene.add(g.scene);renderer.shadowMap.needsUpdate=true},e=>console.error('deer GLB',e))
 // Batch2 rework: lawns x=-60..-27 (clipped at terrace edge x=-60) / 17..55, z=-73..-59; flower borders inside
 // the curbs; north road surface at low=-1.44 (sidewalk z=-80..-74, asphalt z=-95..-80).
 {
  let _s=987654321;const _r=()=>{_s=(Math.imul(_s,1664525)+1013904223)>>>0;return _s/4294967296}
  const _m=new T.Matrix4(),_q=new T.Quaternion(),_e=new T.Euler(),_v=new T.Vector3(),_sc=new T.Vector3(),_col=new T.Color()
  const grassTex=canvasTex(512,512,(c,w,h)=>{
   c.fillStyle='#6d9a4b';c.fillRect(0,0,w,h)
   for(let i=0;i<260;i++){c.fillStyle=['#5d8a40','#7fae56','#86b45e','#67934a','#749c4e'][i%5];c.globalAlpha=.35;c.beginPath();c.ellipse(_r()*w,_r()*h,18+_r()*55,10+_r()*30,_r()*3.14,0,6.29);c.fill()}
   c.globalAlpha=1
   for(let i=0;i<11000;i++){let x=_r()*w,y=_r()*h;c.strokeStyle=['#4f7d36','#8fbc62','#a4c46e','#5f9042'][i%4];c.globalAlpha=.55;c.beginPath();c.moveTo(x,y);c.lineTo(x+(_r()-.5)*3,y-3-_r()*5);c.stroke()}
   c.globalAlpha=1
  },true)
  ground(-40,-61.5,40,13,.035,'#ffffff',mat(repeatTex(grassTex,10,3.25)));ground(-17,-61.9,6,12.2,.035,'#ffffff',mat(repeatTex(grassTex,1.5,3.05)));ground(6.5,-61.9,7,12.2,.035,'#ffffff',mat(repeatTex(grassTex,1.75,3.05)));ground(30,-61.5,40,13,.035,'#ffffff',mat(repeatTex(grassTex,10,3.25)))
  // Segmented curb stones centred on the four lawn edges, corners included;
  // north edge skips the fence-line tree trunks (x=-57+6.19i, z~-73.1).
  const trunkX=[];for(let i=0;i<18;i++){let x=-57+6.19*i;if(Math.abs(x+5)>9)trunkX.push(x)}
  let ci=0;const curbCol=()=>['#c9c2b2','#bcb3a1','#d2cab9'][ci++%3]
  const curbSeg=(ax,az,bx,bz)=>{let len=Math.hypot(bx-ax,bz-az),n=Math.max(1,Math.round(len/1.9))
   for(let i=0;i<n;i++){let f=(i+.5)/n,x=ax+(bx-ax)*f,z=az+(bz-az)*f
    if(Math.abs(bx-ax)>Math.abs(bz-az))box(x,.08,z,len/n-.08,.16,.28,curbCol(),0,false)
    else box(x,.08,z,.28,.16,len/n-.08,curbCol(),0,false)}}
  // west lawn curbs with ramp notch x=-60..-54,z=-68..-63
  curbSeg(-60,-68,-14,-68);curbSeg(-60,-68,-60,-55);curbSeg(-14,-68,-14,-55.8)
  curbSeg(-60,-55,-20,-55);curbSeg(-20,-55.8,-14,-55.8);curbSeg(-20,-55.8,-20,-55)
  // east lawn curbs
  curbSeg(3,-68,50,-68);curbSeg(3,-68,3,-55.8);curbSeg(50,-68,50,-55)
  curbSeg(10,-55,50,-55);curbSeg(3,-55.8,10,-55.8);curbSeg(10,-55.8,10,-55)
  // New west lawn x=-154..-79.3, z=-68.4..-55.3 on low ground
  ground(-116.65,-61.85,74.7,13.1,low+.02,'#ffffff',mat(repeatTex(grassTex,18.7,3.3)))
  const curbSegLow=(ax,az,bx,bz)=>{let len=Math.hypot(bx-ax,bz-az),n=Math.max(1,Math.round(len/1.9))
   for(let i=0;i<n;i++){let f=(i+.5)/n,x=ax+(bx-ax)*f,z=az+(bz-az)*f
    if(Math.abs(bx-ax)>Math.abs(bz-az))box(x,low+.08,z,len/n-.08,.16,.28,curbCol(),0,false)
    else box(x,low+.08,z,.28,.16,len/n-.08,curbCol(),0,false)}}
  curbSegLow(-153.8,-68.4,-79.3,-68.4);curbSegLow(-79.3,-68.4,-79.3,-55.3)
  curbSegLow(-153.8,-55.3,-79.3,-55.3);curbSegLow(-153.8,-68.4,-153.8,-55.3)
  const wTuftN=900,wTufts=new T.InstancedMesh(new T.ConeGeometry(.055,.14,5),new T.MeshLambertMaterial({color:0xffffff}),wTuftN)
  for(let i=0;i<wTuftN;i++){
   let x=-153.4+_r()*73.7,z=-67.9+_r()*12.1,h=.45+_r()*.65
   if(Math.hypot(x+83,z+64.4)<4.5)x-=9
   _e.set((_r()-.5)*.35,_r()*3.14,(_r()-.5)*.35);_q.setFromEuler(_e)
   _m.compose(_v.set(x,low+.055+.06*h,z),_q,_sc.set(1.3,h,1.3));wTufts.setMatrixAt(i,_m)
   wTufts.setColorAt(i,_col.set(['#55853c','#6fa04c','#86b45e','#4c7a35'][i%4]))
  }
  wTufts.instanceColor.needsUpdate=true;scene.add(wTufts)
 // Grass tufts over both lawns (cones, varied height/colour, denser near edges).
  const tuftN=1600,tufts=new T.InstancedMesh(new T.ConeGeometry(.055,.14,5),new T.MeshLambertMaterial({color:0xffffff}),tuftN)
  for(let i=0;i<tuftN;i++){
   let left=i%2===0,x=left?-59.6+_r()*45.2:3.4+_r()*46.2,zSouth=(x>=-20&&x<=10)?-56.2:-55.4,z=-67.6+_r()*(zSouth+67.6),h=.45+_r()*.65;if(Math.abs(z+57.6)<1&&[-14.5,-17.9,-21.3,4.5,7.9,11.3].some(px=>Math.abs(x-px)<1))z-=2.5
   _e.set((_r()-.5)*.35,_r()*3.14,(_r()-.5)*.35);_q.setFromEuler(_e)
   _m.compose(_v.set(x,.035+.06*h,z),_q,_sc.set(1.3,h,1.3));tufts.setMatrixAt(i,_m)
   tufts.setColorAt(i,_col.set(['#55853c','#6fa04c','#86b45e','#4c7a35'][i%4]))
  }
  tufts.instanceColor.needsUpdate=true;scene.add(tufts)
  // Flower borders: leaf mounds + clustered heads, two staggered rows per band.
  const bands=[[-59.2,-67.15,-14.8,-67.15],[3.8,-67.15,49.2,-67.15],[-59.2,-55.85,-20.8,-55.85],[10.8,-55.85,49.2,-55.85],[-19.2,-56.65,-14.8,-56.65],[3.8,-56.65,9.2,-56.65],[-14.8,-66.6,-14.8,-58.6],[3.8,-66.6,3.8,-58.6],[-152,-67.55,-86,-67.55],[-152,-56.15,-86,-56.15]]
  const mounds=[]
  for(let [ax,az,bx,bz] of bands){
   let len=Math.hypot(bx-ax,bz-az),dx=(bx-ax)/len,dz=(bz-az)/len,px=-dz,pz=dx
   for(let d=.3;d<len;d+=.55)for(let row of [-.27,.27]){
    if(_r()<.12)continue
    mounds.push([ax+dx*d+px*row+(_r()-.5)*.18,az+dz*d+pz*row+(_r()-.5)*.18,.75+_r()*.7])
   }
  }
  const leaf=new T.InstancedMesh(new T.SphereGeometry(.34,8,6),new T.MeshLambertMaterial({color:0xffffff}),mounds.length)
  const heads=new T.InstancedMesh(new T.SphereGeometry(.085,7,5),new T.MeshLambertMaterial({color:0xffffff}),mounds.length*4)
  const cores=new T.InstancedMesh(new T.SphereGeometry(.035,6,5),new T.MeshLambertMaterial({color:0xffffff}),mounds.length*4)
  let hn=0
  mounds.forEach(([x,z,s],i)=>{let yb=x<-79?low:0
   _e.set(0,_r()*3.14,0);_q.setFromEuler(_e)
   _m.compose(_v.set(x,yb+.16*s,z),_q,_sc.set(1.35*s,.62*s,1.05*s));leaf.setMatrixAt(i,_m)
   leaf.setColorAt(i,_col.set(['#3f7d33','#4c8a3a','#35702c','#5a9647'][i%4]))
   for(let k=0;k<4;k++){
    let a=_r()*6.29,rr=_r()*.3*s,hx=x+Math.cos(a)*rr,hz=z+Math.sin(a)*rr*.8,hy=yb+.3*s+_r()*.22,hs=.8+_r()*.7
    _m.compose(_v.set(hx,hy,hz),_q,_sc.set(hs,.55*hs,hs));heads.setMatrixAt(hn,_m)
    heads.setColorAt(hn,_col.set(['#e8c832','#d84a4a','#e88ab0','#f2e3c8','#e07b39'][(i+k)%5]))
    _m.compose(_v.set(hx,hy+.045,hz),_q,_sc.set(hs,hs,hs));cores.setMatrixAt(hn,_m)
    cores.setColorAt(hn,_col.set('#8a5a1e'));hn++
   }
  })
  heads.count=cores.count=hn
  for(let mesh of [leaf,heads,cores]){mesh.instanceColor.needsUpdate=true;mesh.castShadow=false;mesh.receiveShadow=true;scene.add(mesh)}
  // North road: asphalt + sidewalk overlays at low, driveway apron through the
  // sidewalk at the gate channel x=-11.5..1.5, markings/parking/drains on top.
  patch(-5,-87.5,150,15,low+.012,'#5b5c5e',rough,6)
  patch(-5,-77,150,6,low+.02,'#b7aea0',fine,3)
  // Gate ramp x=-11.5..1.5, z=-74 (y=0) down to z=-80 (y=low); slope
  // atan(1.44/6)=0.235 rad, top surface matches floorY linear transition.
  box(-5,-.79,-77,13,.14,6.17,'#ffffff',[-.235,0,0],false,mat(repeatTex(fine,4,2)))
  for(let cx of [-11.65,1.65])box(cx,-.8,-77,.3,.28,6.17,'#b9b2a4',[-.235,0,0],false)
  solid(-11.65,-77,.3,6,2);solid(1.65,-77,.3,6,2)
  for(let i=1;i<8;i++){let z=-74-i*.75;box(-5,low*i/8+.005,z,12.6,.03,.09,'#8f8678',[-.235,0,0],false)}
  for(let x=-78.5;x<70;x+=3)if(x<-12.5||x>2.5)ground(x,-77,.07,6,low+.032,'#8f8678')
  ground(-45.5,-77,67,.07,low+.032,'#8f8678');ground(35.5,-77,67,.07,low+.032,'#8f8678')
  box(-11.2,-.78,-77,.18,.03,6.17,'#e8e2d2',[-.235,0,0],false);box(1.2,-.78,-77,.18,.03,6.17,'#e8e2d2',[-.235,0,0],false)
  ci=0
  for(let x=-79;x<70;x+=2)if(x<-12||x>2)box(x,low+.09,-80,1.92,.18,.3,curbCol(),0,false)
  box(-12.4,low+.05,-80,1.6,.1,.3,'#c9c2b2',0,false);box(2.4,low+.05,-80,1.6,.1,.3,'#c9c2b2',0,false)
  for(let x=-76;x<68;x+=6)ground(x,-87.5,3,.16,low+.03,'#efe6cd')
  for(let [cx,w] of [[-46,68],[36,68]]){
   ground(cx,-80.65,w,.14,low+.03,'#e8e4d8');ground(cx,-94.35,w,.14,low+.03,'#e8e4d8')
   ground(cx,-85.5,w,.13,low+.03,'#d8d4c8')
  }
  for(let x=-79.5;x<70;x+=5.5)if(x<-12.5||x>2.5)ground(x,-83.05,.13,4.9,low+.03,'#d8d4c8')
  for(let gx=-70;gx<66;gx+=12){
   if(gx>-14&&gx<4)continue
   box(gx,low+.025,-80.95,1.15,.05,.55,'#33373b',0,false)
   for(let s=-2;s<=2;s++)ground(gx+s*.2,-80.95,.07,.45,low+.055,'#15181b')
  }
  for(let [mx,mz] of [[-35,-90.5],[30,-91],[-58,-82.8],[52,-83.4]]){
   post(mx,low+.025,mz,.46,.05,'#3c3f42',false);post(mx,low+.055,mz,.34,.02,'#55585c',false)
  }
  for(let [ax,dir] of [[-40,1],[38,-1]]){
   ground(ax,-91.6,3,.38,low+.03,'#e8e4d8')
   box(ax+dir*1.85,low+.03,-91.05,1.7,.04,.34,'#e8e4d8',dir*.72,false)
   box(ax+dir*1.85,low+.03,-92.15,1.7,.04,.34,'#e8e4d8',-dir*.72,false)
  }
 }
 for(let t of [-1,1])for(let i=0;i<3;i++){let px=M+t*(9.5+i*3.4);post(px,.35,-57.6,.55,.7,'#d8d2c4',false);ball(px,.85,-57.6,.62,.35,.62,'#5d8a4a')}
 ground(-5.5,-66,17,14,.02,'#e9e3d3')
 for(let t of [-1,1]){box(M+t*7,2.2,-73,1.2,4.4,1.2,'#8a7a68');solid(M+t*7,-73,1.3,1.3,4.4)}
 box(M,4.7,-73,16,.7,1.4,'#6e5f4f')
 for(let i=0;i<11;i++){let px=M-50+i*10;box(px,11,px>=-20&&px<=10?-55.85:-55.05,.5,22,.18,'#f7efdf',0,false)}
 for(let i=0;i<5;i++)box(M,.12+i*.18,-58.6+i*.55,14,.24,.6,'#b9b2a4')
 for(let t of [-1,1])post(M+t*6,1.55,-57.2,.12,3.1,'#d8d2c4',false)
 box(M,20.6,-56.05,16,1.6,.25,'#8a2f2a')
 for(let j=0;j<16;j++){let a2=(j-7.5)*.05;box(M+sin(a2)*13,19.6,-56.4+cos(a2)*1.2,.85,.7,.5,'#d75843',a2)}
 box(M,22.25,-46,110.4,.5,18.4,'#174a9e',0,false)
 for(let i=0;i<10;i++){if((i<4||i>6)&&i!==8)tree(M-50+i*10,-57.9,4.5)} lamp(-14,-59.3);lamp(3,-59.3,Math.PI);
 lamp(-14,-68);lamp(3,-68,PI);patch(-2.5,-59.15,115,.7,.045,'#b9b2a4')
 for(let gx of [-10,-5,0])ground(gx,-66,.12,14,.025,'#b9b2a4')
 for(let i=0;i<3;i++)ground(-5.5,-71+i*5,17,.12,.025,'#b9b2a4')
 for(let t of [-1,0,1])box(M+t*3.2,1.6,-56.0,2.6,3.2,.18,'#2c3e50',0,false)
 for(let i=0;i<22;i++){let px=M-52.5+i*5;box(px,21.55,px>=-20&&px<=10?-55.86:-55.06,4.6,.55,.2,'#f7efdf',0,false)}
 patch(35,52,85,18,21.99,'#7d7468');patch(68,52,16,18,22.0,'#1c5fd6')

 // B plan: cut along x=-123, west side low=-1.44, east y=0.
 box(-123,-.72,52.5,.4,1.44,35,'#a8a199');rail(-123,35,-123,70,0,1.15)
 for(let i=0;i<8;i++)box(-122.6+i*.75,low+(i+1)*.18-.09,30,.76,.18,10,'#a9a49a')
 // Outside N-S road x=-164..-154, z=-70..70, low ground.
 patch(-159,0,10,140,low+.01,'#626366')
 // Third gate on x=-149.8 line, opening z=25..35, base low.
 ground(-151.9,30,4.2,10,low+.015,'#e9e3d3')
 for(let pz of [25,35])solid(-149.8,pz,1.3,1.3,4.4)
 solid(-144.8,45,10,18,3.1)
 ground(-92,1,62,46,.012,'#4a4a4c')
 // West gate detail GLB (Blender): gate x=-149.8 z=25..35, guard x=-149.8..-139.8 z=36..54, sheds x=-138.8..-124 z=36..44/46..54, base low=-1.44.
 new GLTFLoader().parse(Uint8Array.from(atob('__NORTH_GLB_B64__'),c=>c.charCodeAt(0)).buffer,'',g=>{g.scene.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});scene.add(g.scene);renderer.shadowMap.needsUpdate=true},e=>console.error('north GLB load failed',e))
 retractableGate(-5,-73.1,0,false,6.4);retractableGate(-149.8,30,low,true,5)
 solid(-9.15,-73.1,4.5,.72,1.4);solid(-0.85,-73.1,4.5,.72,1.4)
 solid(-149.8,27.0,.72,4.1,1.4);solid(-149.8,33.0,.72,4.1,1.4)
 {let gm=glass[1].clone();lampGlows.push(gm);facade(-144.8,low+1.7,35.85,2.4,1.3,PI,gm)}
 new GLTFLoader().parse(Uint8Array.from(atob('__WEST_GLB_B64__'),c=>c.charCodeAt(0)).buffer,'',g=>{g.scene.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;if(o.name==='GuardWindow')o.visible=false}});scene.add(g.scene);renderer.shadowMap.needsUpdate=true},e=>console.error('west gate GLB load failed',e))
 // Dark roads both sides of track with green strips by buildings, per aerial.
 ground(14,-25.2,148,3.4,.012,'#4c4c4e');ground(13,35.5,150,7,.012,'#4c4c4e')
 
 // P1 north wings: end blocks x=-60..-48/38..50, z=-55..-31 get blue roof
 // slab, red parapet frame and white eave band matching the main roof.
 for(let wx of [M-49,M+49]){
  box(wx,21.35,-43,12.35,.5,24.35,'#f7efdf',0,false)
  box(wx,22.12,-43,12.4,.35,24.4,'#174a9e',0,false)
  box(wx,22.55,-54.9,12.4,.5,.4,'#a83a34',0,false);box(wx,22.55,-31.1,12.4,.5,.4,'#a83a34',0,false)
  box(wx-6,22.55,-43,.4,.5,24,'#a83a34',0,false);box(wx+6,22.55,-43,.4,.5,24,'#a83a34',0,false)
 }
 // Floor waist bands on north wall z=-55, between window rows, wings only.
 for(let j=1;j<6;j++){box(-40,3.52*j,-55.02,40,.22,.08,'#f7efdf',0,false);box(30,3.52*j,-55.02,40,.22,.08,'#f7efdf',0,false)}
 // Roof parapet frames on north wings, as in aerial photo.
 for(let cx of [M-32,M+32])for(let i=0;i<3;i++){let rx=cx-12+i*12;box(rx,22.45,-50,8,.5,.4,'#a83a34',0,false);box(rx,22.45,-42,8,.5,.4,'#a83a34',0,false);box(rx-4,22.45,-46,.4,.5,8,'#a83a34',0,false);box(rx+4,22.45,-46,.4,.5,8,'#a83a34',0,false)}
flush()
}
