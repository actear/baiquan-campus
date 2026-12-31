const low=-1.44,FX=13,FZ=4.5,gateX=-68,asphalt='#838383',courtY=1.2
function floorY(x,z){
 if(z< -74)return x>=-11.5&&x<=1.5&&z>=-80?low*clamp((-74-z)/6):low
 if(x>=-62.1&&x<=-59.5&&z>=-34.8&&z<=-30.9)return low+2.01*clamp((-31.1-z)/3.5)
 if(x>=-62&&x<=-59.3&&z>=-60.4&&z<=-56.4)return low+2.01*clamp((z+60.2)/3.5)
 if(x>=-62&&x<=-59.3&&z>=-56.4&&z<=-34.4)return .57
 if(x>=-60&&x<=-54&&z>=-73&&z<=-68)return low*clamp((-54-x)/6)
 if(x< -60 && z< -23)return low+1.44*clamp((z+26.1)/3.1)
 if(x>=-123&&x<=-117&&z>=25&&z<=35)return low+1.44*clamp((x+123)/6)
 if(x< -123)return low
 if(x>=61&&z>=-54&&z<=-28)return courtY
 // Everything east of the fence (tree walk, courts, gym, toilet and the
 // north-east buildings) sits on one raised platform, about eight steps
 // above the track. A narrow stairway at the north end and a long wide
 // one at the south end lead up through gaps in the fence.
 if(x>84.2&&x<87&&z>=36&&z<=64)return courtY*clamp((x-84.2)/2.8)
 if(x>58.2&&x<61&&z>=-36.1&&z<=-32.1)return courtY*clamp((x-58.2)/2.8)
 if(x>=87&&z>=-74&&z<=62)return courtY
 if(x>=55&&z>=-74&&z<=-48)return courtY
 return 0
}
function terrain(){
 patch(0,0,1020,950,-1.53,'#a5ac9c',rough,24)
 patch(7,0,329,150,low,'#b5aea0',rough,5)
 const upper=[[-54,-74],[170,-74],[170,76],[-123,76],[-123,35],[-117,35],[-117,25],[-123,25],[-123,-23],[-60,-23],[-60,-68],[-54,-68]]
 const shape=new T.Shape(upper.map(([x,z])=>new T.Vector2(x,-z)))
 let g=new T.ShapeGeometry(shape),uv=g.getAttribute('uv'),p=g.getAttribute('position')
 for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i)/8,p.getY(i)/8)
 obj(g,mat(rough,{color:asphalt}),0,0,0,[-PI/2,0,0])
 box(-36,-.77,-73.95,49,1.47,.25,'#adaaa0');box(85,-.77,-73.95,167,1.47,.25,'#adaaa0')
 box(-83,-.744,-23.08,16,1.43,.14,'#888484')
 patch(0,-85,650,21,low-.02,'#626366')
 patch(0,-77,620,6,low+.006,'#c0b8ad',fine,4)
 for(let x=-230;x<230;x+=6)ground(x,-87,3.12,.135,low+.025,'#efe6cd')
 for(let x=gateX-3;x<gateX+3;x+=.85)ground(x,-87,.45,13.55,low+.024,'#e2dfd1')
 for(let x=-140;x<140;x+=2)box(x,low+.05,-80,1.97,.13,.23,'#c5c1b6')
 patch(181,0,20,440,low-.035,'#717579')
 box(170,-.76,0,.46,1.5,151,'#b09a85');box(58,courtY/2,-48,6,courtY,.28,'#a89f92')
 // Lower courtyard and the nine steps under the statue
 function retaining(x1,x2){
 let x=(x1+x2)/2,w=x2-x1
 box(x,-.74,-23.15,w,1.48,.42,'#b2aaa1')
 rail(x1,-23.1,x2,-23.1,0,1.16)
 solid(x,-23.15,w,.48,1.2)
 }
 retaining(-122,-71.45);retaining(-64.55,-59.2)
 for(let i=0;i<9;i++){
 let z=-26.1+(i+.5)*3.1/9,y=low+(i+1)*.16
 box(gateX,y-.13,z,6.94,.26,.36,'#a9a49a')
 box(gateX,y-.028,z-.162,6.96,.06,.056,'#ddd7c8')
 }
 for(let s of [-1,1]){box(gateX+s*3.57,-.72,-24.62,.29,1.45,3.27,'#bcb3a6');solid(gateX+s*3.57,-24.62,.29,3.25,.3)}
 for(let [a,b] of [[-23,25]]){
 box(-123,-.73,(a+b)/2,.32,1.46,b-a,'#a8a199');rail(-123,a,-123,b,0,1.17);solid(-123,(a+b)/2,.36,b-a,1.2)
 }
 // West steps side skirts z=25/35: seal hollow sides low->0
 box(-120,-.72,24.93,6,1.44,.14,'#a8a199');box(-120,-.72,35.07,6,1.44,.14,'#a8a199')
 // Embedded ramp x=-60..-54, z=-73..-63, low->0; solid slices seal sides
 for(let i=0;i<12;i++){let rx=-60+(i+.5)*.5,rh=1.44*(i+1)/12;box(rx,low+rh/2,-70.5,.52,rh,5,'#9a958c',0,false)}
 box(-57,-.66,-70.5,6.17,.12,5,'#8f8a82',[0,0,.235],false)
 for(let i=0;i<7;i++){let rx=-59.5+i;box(rx,low+1.44*(rx+60)/6+.07,-70.5,.18,.03,4.6,'#d8d4c8',[0,0,.235],false)}
 patch(-57,-73.5,6,1,.001,'#838383');box(-57,-.72,-73.07,6,1.44,.14,'#b3a394');box(-57,-.72,-67.93,6,1.44,.14,'#b3a394')
 box(-59.98,-.73,-73.5,.21,1.46,1,'#b3a394');box(-59.98,-.73,-45.5,.21,1.46,45,'#b3a394');solid(-59.98,-73.5,.3,1,1);solid(-59.98,-45.5,.3,45,1)
 // Lower paving, joints and drain strips
 for(let i=0;i<13;i++)ground(-68,-71.5+i*3.5,15.3,.021,low+.018,'#8c8479')
 for(let dx of [-4,1,6])ground(-68+dx,-49,.024,45,low+.018,'#918b82')
 for(let [x,z,w,d] of [[-15.5,-24.87,89,.36],[-49.4,32,24.8,.36],[41,34,80,.36],[84,1,.38,63]]){
 let t=canvasTex(128,64,(c)=>{c.fillStyle='#777575';c.fillRect(0,0,128,64);c.fillStyle='#2e2c29';for(let u=3;u<128;u+=13)for(let v=4;v<64;v+=19)c.fillRect(u,v,8,15)},true)
 t.repeat.set(w>.5?w*1.9:1,d>.5?d*2:1)
 ground(x,z,w,d,.022,'#f6f5fa',mat(t))
 }
 const snowMat=mat(repeatTex(fine,24,16))
 ground(22.5,49,279,48,.029,'#ffffff',snowMat,2);ground(-120,54,6,38,.029,'#ffffff',snowMat,2)
 ground(56.75,-49,221.5,48,.029,'#ffffff',snowMat,2);ground(-56.75,-46.5,5.5,43,.029,'#ffffff',snowMat,2)
 ground(-86,1,70,48,.029,'#ffffff',snowMat,2)
 ground(-108,-71.2,94,5.6,low+.03,'#f8fbff',snowMat,2);ground(-108,-39.65,94,31.3,low+.03,'#f8fbff',snowMat,2);ground(-70.15,-61.85,18.3,13.1,low+.03,'#f8fbff',snowMat,2)
 ground(128,1,83,48,.029,'#ffffff',snowMat,2)
 flush()
}
function detail(m,t,scale){
 m.onBeforeCompile=s=>{
 s.uniforms.detailMap={value:t}
 s.fragmentShader='uniform sampler2D detailMap;\n'+s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.rgb*=.28+.89*texture2D(detailMap,vMapUv*vec2('+scale+')).rgb;')
 }
 m.customProgramCacheKey=()=>scale;return m
}
function sports(){
 const ft=canvasTex(software?3072:4096,software?1344:1792,(c,w,h)=>{
 c.translate(w/2,h/2);c.scale(w/140,h/60)
 const line=(a,b,d,e,size=.1,col='#faf6e4')=>{c.strokeStyle=col;c.lineWidth=size;c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.stroke()}
 function capsule(r,fill,stroke,lw=.08){
 c.beginPath();c.arc(40,0,r,-PI/2,PI/2);c.arc(-40,0,r,PI/2,PI*1.5);c.closePath()
 if(fill){c.fillStyle=fill;c.fill()}
 if(stroke){c.lineWidth=lw;c.strokeStyle=stroke;c.stroke()}
 }
 capsule(27.9,'#923e34');capsule(27.56,'#b55145')
 for(let j=0;j<6;j++){
  const mid=20.55+(j+.5)*1.143
  capsule(mid,null,'rgba(255,188,139,'+(.115-.012*j)+')',.73)
  capsule(mid-.48,null,'#73282127',.11)
 }
 for(let j=0;j<=6;j++)capsule(20.55+j*1.143,null,'#fff0de',.066)
 capsule(20.3,'#466a42','#3a4037',.22)
 c.save();c.clip()
 for(let j=-13;j<=13;j++){
 c.fillStyle=j%2?'#45834b':'#609850';c.fillRect(j*5,-21,5.02,42)
 }
 const blade=c.createLinearGradient(0,-21,0,21)
 blade.addColorStop(0,'#153e353d');blade.addColorStop(.5,'#c5da740f');blade.addColorStop(1,'#0d52352e')
 c.fillStyle=blade;c.fillRect(-62,-21,124,42)
 // Worn grass at each goal mouth, baked under the markings.
 for(const sign of [-1,1]){
  c.save();c.translate(sign*42.7,0);c.scale(1,1.8)
  const scuff=c.createRadialGradient(0,0,0,0,0,3.1)
  scuff.addColorStop(0,'#b89658a0');scuff.addColorStop(.48,'#caa86558');scuff.addColorStop(1,'#dbba8400')
  c.fillStyle=scuff;c.fillRect(-4,-4,8,8);c.restore()
 }
 for(let j=0;j<19000;j++){
 c.fillStyle=rand()<.5?'#294f2416':'#cbef890f';c.fillRect(rn(-62,62),rn(-21,21),rn(.012,.055),rn(.08,.44))
 }
 const paint='#ffffef'
 c.lineWidth=.135;c.strokeStyle=paint;c.strokeRect(-44,-18.8,88,37.6);line(0,-18.8,0,18.8,.135,paint)
 function arc(x,y,r,a=0,b=TAU){c.beginPath();c.arc(x,y,r,a,b);c.stroke()}
 arc(0,0,5.75);arc(0,0,.15)
 for(let s of [-1,1]){
 c.save();c.scale(s,1);c.lineWidth=.13;c.strokeRect(33.6,-11.6,10.4,23.2);c.strokeRect(40,-5.7,4,11.4)
 arc(36.25,0,.12);arc(36.25,0,4.84,PI-.99,PI+.99)
 arc(44,-18.8,.76,PI/2,PI);arc(44,18.8,.76,PI,1.5*PI);c.restore()
 }
 c.restore()
 for(let s of [-1,1]){
 c.save();if(s===-1)c.rotate(PI)
 line(34,-20.34,34,-27.58,.125)
 for(let i=0;i<6;i++){
 let y=-21.12-i*1.143
 c.save();c.translate(32.95,y);c.rotate(PI/2);c.fillStyle='#fff8e7';c.font='bold 0.86px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText(i+1,0,0);c.restore()
 for(let t=-3;t<=3;t++)line(34+t*10,y-.57,34+t*10,y-.36,.075)
 line(-40+i*3.54,y-.57,-40+i*3.54,y+.57,.08)
 }
 c.restore()
 }
 })
 let m=detail(mat(ft,{alphaTest:.42}),rough,'37.,17.')
 ground(FX,FZ,140,60,.048,'#ffffff',m)
 let net=canvasTex(128,128,(c)=>{c.strokeStyle='#f6f5e9';c.lineWidth=4;for(let k=0;k<=4;k++){c.beginPath();c.moveTo(0,k*32);c.lineTo(128,k*32);c.moveTo(k*32,0);c.lineTo(k*32,128);c.stroke()}},true)
 const meshNet=(w,h)=>mat(repeatTex(net,w*1.9,h*1.9),{transparent:true,opacity:.76,side:T.DoubleSide,depthWrite:false})
 for(let s of [-1,1]){
 let x=FX+s*44
 for(let t of [-1,1]){
 let z=FZ+t*3.15
 post(x,1.12,z,.065,2.19,white)
 rod([x,2.21,z],[x+s*1.65,.084,z],.04,white)
 rod([x,.079,z],[x+s*1.65,.079,z],.046,white)
 solid(x,z,.19,.18,2.2)
 }
 rod([x,2.21,FZ-3.2],[x,2.21,FZ+3.2],.064,white)
 rod([x+s*1.62,.08,FZ-3.2],[x+s*1.62,.08,FZ+3.2],.044,white)
 solid(x+s*1.62,FZ,.15,6.4,2.2);for(let t of [-1,1])solid(x+s*.81,FZ+t*3.15,1.65,.15,2.2)
 let a=obj(new T.PlaneGeometry(6.28,2.66),meshNet(6.28,2.66),x+s*.81,1.148,FZ)
 a.rotation.order='YXZ';a.rotation.set(-.65,s*PI/2,0,'YXZ')
 for(let t of [-1,1]){
 let g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute([0,0,0,s*1.61,0,0,0,2.13,0],3))
 g.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,0,1],2));g.computeVertexNormals()
 obj(g,meshNet(1.61,2.13),x,.078,FZ+t*3.15)
 }
 }
 flush()
}
