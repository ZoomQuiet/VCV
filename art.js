/* Extracted from the Vibe Coding Vocabulary artifact by tools/extract.js. Colors remapped to Solarized by tools/remap-colors.js. */
/* Visual motifs, part 1: helpers and game. viewBox 0 0 200 100. Classes: i ink line, d dim line, a accent line, fi/fd/fa/fk fills, t text. */
const M={};
const R='repeatCount="indefinite"';
const an=(n,v,d,x='')=>`<animate attributeName="${n}" values="${v}" dur="${d}s" ${R} ${x}/>`;
const tf=(t,v,d,x='')=>`<animateTransform attributeName="transform" type="${t}" values="${v}" dur="${d}s" ${R} ${x}/>`;
const mo=(p,d,x='')=>`<animateMotion path="${p}" dur="${d}s" ${R} ${x}/>`;
const kt=(t,s)=>`keyTimes="${t}"`+(s?` calcMode="spline" keySplines="${s}"`:'');
const sp=(n,s='.45 0 .2 1')=>Array(n).fill(s).join(';');
const f1=n=>Math.round(n*10)/10;
const ell=(cx,cy,rx,ry)=>`M${cx-rx} ${cy}a${rx} ${ry} 0 1 0 ${2*rx} 0a${rx} ${ry} 0 1 0 ${-2*rx} 0`;
const ring=(x,y,r0,r1,d,b=0,c='a')=>`<circle cx="${x}" cy="${y}" r="${r0}" class="${c}" opacity="0">${an('r',`${r0};${r1}`,d,`begin="${b}s"`)}${an('opacity','.9;0',d,`begin="${b}s"`)}</circle>`;
const txt=(x,y,s,sz=11,c='t',x2='')=>`<text x="${x}" y="${y}" class="${c}" font-size="${sz}" ${x2}>${s}</text>`;
const pts=a=>a.map(p=>f1(p[0])+','+f1(p[1])).join(' ');
const ground=(y=84,x0=18,x1=182)=>`<path class="d" d="M${x0} ${y}H${x1}"/>`;

/* ---------- game feel ---------- */
M.ledge=(v)=>{
 if(v==='corner')return `${ground(90)}<rect x="96" y="20" width="62" height="14" rx="2" class="fd"/><path class="i" d="M96 20h62v14H96z"/><path class="d" d="M100 88V44l-8-6V8" stroke-dasharray="2 3"/><path class="a" d="M100 46l-7-5" /><circle r="5" class="fi">${mo('M100 88V46L92 40V8',2.6,kt('0;.45;.55;1','.3 0 .6 1;0 0 1 1;.3 0 .6 1'))}</circle>`;
 if(v==='grab')return `${ground(90)}<path class="i" d="M112 46H184M112 46V90"/><circle r="5" class="fi">${mo('M28 86Q66 22 106 52L118 41',2.8,`keyPoints="0;.86;1;1" ${kt('0;.62;.72;1')}`)}</circle>${ring(116,42,3,14,2.8,'1.9')}`;
 if(v==='step')return `<path class="i" d="M16 82H66V75H86V68H106V61H126V54H184"/><circle r="5" class="fi">${mo('M24 77H62Q66 70 70 70H82Q86 63 90 63H102Q106 56 110 56H122Q126 49 130 49H178',3.2)}</circle>`;
 if(v==='slope')return `<path class="i" d="M16 34L128 80H184"/><circle r="5" class="fi">${mo('M22 30L127 74.5H178',3)}</circle><path class="a" d="M60 47l10 4" opacity=".7"/>`;
 if(v==='teach')return `${ground(80)}<rect x="94" y="36" width="14" height="14" rx="2" class="a"/><circle cx="101" cy="43" r="1.6" class="fa"/><circle r="4.5" class="fd">${mo('M160 75H120',3,kt('0;1'))}</circle><circle r="5" class="fi">${mo('M30 75H92Q100 40 106 54L114 75',3,kt('0;.4;.6;1'))}</circle><circle cx="101" cy="30" r="3" class="fa" opacity="0">${an('opacity','0;0;1;0',3,kt('0;.48;.55;.8'))}${an('cy','36;36;24;20',3,kt('0;.48;.6;1'))}</circle>`;
 return `<path class="i" d="M18 70H96V92"/><path class="i" d="M142 70H184V92"/><rect x="96" y="38" width="20" height="32" class="fa" opacity=".16"/><path class="a" d="M116 38V70" stroke-dasharray="2 3"/><circle r="5" class="fi">${mo('M28 65H96L114 65Q130 20 160 65',3,`keyPoints="0;.47;.59;1;1" ${kt('0;.45;.55;.85;1')}`)}</circle>${ring(114,65,3,13,3,'1.65')}`;
};
M.buffer=(v)=>{
 let s=`<path class="d" d="M20 72H180"/>`;for(let x=20;x<=180;x+=10)s+=`<path class="d" d="M${x} 70v4"/>`;
 const ph=`<path class="i" d="M0 30V80" opacity=".9">${tf('translate','20 0;180 0',3.2)}</path>`;
 if(v==='frames'){return s+`<rect x="30" y="44" width="46" height="16" rx="4" class="fd"/><rect x="78" y="44" width="22" height="16" rx="4" class="fa"/><rect x="102" y="44" width="66" height="16" rx="4" class="fd" opacity=".55"/>`+[[53,'startup'],[89,'active'],[135,'recovery']].map(([x,l])=>txt(x,38,l,8,'t td','text-anchor="middle"')).join('')+ph;}
 if(v==='cancel'){return s+`<rect x="30" y="46" width="130" height="14" rx="4" class="fd" opacity=".5"/><rect x="30" y="46" width="70" height="14" rx="4" class="fd"/><rect x="100" y="46" width="60" height="14" rx="4" class="fa" opacity="0">${an('opacity','0;0;1;1',3.2,kt('0;.48;.52;1'))}</rect><path class="a" d="M100 40v26"/>`+ph;}
 const icon=v==='jump'?`<path class="i" d="M118 30q12-16 24 0"/>`:`<rect x="122" y="22" width="16" height="12" rx="3" class="i"/>`;
 return s+icon+`<path class="i" d="M130 38V78"/><circle cx="104" cy="56" r="4" class="fa" opacity="0">${an('opacity','0;0;1;1;0',3.2,kt('0;.5;.52;.69;.72'))}</circle><circle cx="104" cy="56" r="4" class="a" opacity="0">${an('opacity','0;0;.8;0',3.2,kt('0;.5;.6;.7'))}${an('r','4;4;9;12',3.2,kt('0;.5;.6;.7'))}</circle><path class="a" d="M104 56H130" opacity="0" stroke-dasharray="2 3">${an('opacity','0;0;1;0',3.2,kt('0;.52;.6;.72'))}</path>${ring(130,56,4,20,3.2,'2.2')}`+ph;
};
M.impact=(v)=>{
 let rays='';for(let k=0;k<10;k++){const a=k*Math.PI/5,x1=100+Math.cos(a)*14,y1=50+Math.sin(a)*14,x2=100+Math.cos(a)*(26+(k%2)*8),y2=50+Math.sin(a)*(26+(k%2)*8);rays+=`<path class="a" d="M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}"/>`;}
 const T='0;.32;.34;.56;.58;1';
 let s=`${ground(78)}<g opacity="0">${rays}${an('opacity','0;0;1;1;0;0',3,kt(T))}</g>`;
 s+=`<rect y="38" width="24" height="24" rx="5" class="fi">${an('x','34;76;76;76;70;34',3,kt(T,'.6 0 1 1;0 0 1 1;0 0 1 1;.2 .8 .2 1;.4 0 .2 1'))}</rect>`;
 s+=`<rect y="38" width="24" height="24" rx="5" class="fd">${an('x','100;100;100;100;140;100',3,kt(T,'0 0 1 1;0 0 1 1;0 0 1 1;.1 .9 .2 1;.4 0 .2 1'))}</rect>`;
 if(v==='flash')s+=`<rect x="0" y="0" width="200" height="100" class="fi" opacity="0">${an('opacity','0;0;.85;0;0',3,kt('0;.33;.34;.4;1'))}</rect>`;
 if(v==='juice'){for(let k=0;k<12;k++){const a=k*Math.PI/6+.2,dx=Math.cos(a)*(30+k%3*10),dy=Math.sin(a)*(22+k%2*10);s+=`<circle cx="100" cy="50" r="${1.5+k%3*.7}" class="fa" opacity="0">${an('opacity','0;0;1;0',3,kt('0;.33;.4;.85'))}${tf('translate',`0 0;0 0;${f1(dx)} ${f1(dy)}`,3,kt('0;.33;.85','0 0 1 1;.1 .8 .2 1'))}</circle>`;}}
 return s;
};
M.telegraph=()=>`${ground(80)}<rect x="44" y="42" width="30" height="38" rx="8" class="fd"/><path class="a" d="M74 50A40 40 0 0 1 114 80" stroke-width="3" opacity="0" stroke-dasharray="70" stroke-dashoffset="70">${an('opacity','0;1;1;0',3,kt('0;.1;.5;.56'))}${an('stroke-dashoffset','70;0;0',3,kt('0;.48;1'))}</path><rect x="80" y="74" width="60" height="6" rx="3" class="fa" opacity="0">${an('opacity','0;0;.9;0',3,kt('0;.5;.53;.7'))}</rect><circle r="5" class="fi">${mo('M110 75H110L150 75L150 75L110 75',3,kt('0;.38;.48;.85;1'))}</circle>`;
M.shake=()=>{
 const j='0 0;4 -3;-4 2;3 2;-3 -2;2 1;-1 -1;1 0;0 0;0 0';
 return `<g>${tf('translate',j,2.4,kt('0;.04;.09;.14;.2;.27;.35;.43;.52;1'))}<rect x="44" y="18" width="112" height="56" rx="6" class="i"/><path class="d" d="M48 60Q80 46 104 56T152 52"/><circle cx="128" cy="36" r="6" class="d"/><circle cx="84" cy="54" r="4" class="fi"/></g><rect x="60" y="84" width="80" height="4" rx="2" class="fd"/><rect x="60" y="84" height="4" rx="2" class="fa">${an('width','80;0;0',2.4,kt('0;.55;1','.2 .8 .2 1;0 0 1 1'))}</rect>`;
};
M.cam=(v)=>{
 let s='';for(let x=24;x<180;x+=16)s+=`<path class="d" d="M${x} 74v8"/>`;s+=`<path class="d" d="M18 74H182"/><path class="d" d="M30 60l10-12 10 12M130 60l14-18 14 18"/>`;
 const pv='34;166;34',pk=kt('0;.5;1','.45 0 .55 1;.45 0 .55 1');
 const fv=v==='lead'?'52;148;148;52;52':'34;34;166;166;34';
 const fk=v==='lead'?kt('0;.42;.58;.92;1','.45 0 .55 1;.4 0 .2 1;.45 0 .55 1;.4 0 .2 1'):kt('0;.12;.62;.74;1','0 0 1 1;.4 0 .3 1;0 0 1 1;.4 0 .3 1');
 const fvt=fv.split(';').map(x=>(x-30)+' 0').join(';');
 s+=`<g>${tf('translate',fvt,4,fk)}<rect x="0" y="34" width="60" height="44" rx="4" class="a"/><path class="a" d="M26 56h8M30 52v8" opacity=".6"/></g>`;
 s+=`<circle cy="68" r="5" class="fi">${an('cx',pv,4,pk)}</circle>`;
 return s;
};
M.arc=(v)=>{
 let s=ground(82);
 if(v==='var')return s+`<path class="d" d="M40 82Q100 52 160 82" stroke-dasharray="2 3"/><path class="d" d="M40 82Q100 6 160 82" stroke-dasharray="2 3"/><circle r="5" class="fi">${mo('M40 77Q100 47 160 77',2.2)}</circle><circle r="5" class="fa">${mo('M40 77Q100 1 160 77',2.2,'begin="1.1s"')}</circle>`;
 if(v==='apex')return s+`<path class="d" d="M36 82C60 20 80 24 100 24S140 20 164 82" stroke-dasharray="2 3"/><path class="a" d="M84 18h32" opacity=".7"/><circle r="5" class="fi">${mo('M36 77C60 15 80 19 100 19S140 15 164 77',3,`keyPoints="0;.36;.64;1" ${kt('0;.3;.7;1')}`)}</circle>`;
 if(v==='fall')return s+`<path class="d" d="M36 82Q74 4 118 30T150 82" stroke-dasharray="2 3"/><path class="a" d="M150 40v26m-4-5l4 5 4-5"/><circle r="5" class="fi">${mo('M36 77Q74 -1 118 25T150 77',2.4,`keyPoints="0;.6;1" ${kt('0;.72;1')}`)}</circle>`;
 if(v==='air')return s+`<path class="d" d="M36 82C60 10 90 10 108 40S120 80 98 82" stroke-dasharray="2 3"/><path class="a" d="M112 30l-8 4 8 4" opacity=".8"/><circle r="5" class="fi">${mo('M36 77C60 5 90 5 108 35S120 75 98 77',2.8)}</circle>`;
 if(v==='mom')return s+`<path class="d" d="M20 82H70"/><path class="a" d="M24 72h20M30 66h14" opacity=".6"/><path class="d" d="M70 82Q120 20 184 74" stroke-dasharray="2 3"/><circle r="5" class="fi">${mo('M20 77H70Q120 15 184 69',2.6,`keyPoints="0;.28;1" ${kt('0;.3;1')}`)}</circle>`;
 return s+`<path class="d" d="M40 82Q100 10 160 82" stroke-dasharray="2 3"/><circle r="5" class="fi">${mo('M40 77Q100 5 160 77',2.4)}</circle>`;
};
M.squash=(v)=>{
 if(v==='heavy')return `${ground(80)}<rect x="80" width="40" rx="5" class="fi">${an('y','10;48;48;10',2.4,kt('0;.38;.8;1','.7 0 1 .6;0 0 1 1;.3 0 .4 1'))}${an('height','32;32;32;32',2.4)}</rect>${[[-1,70],[1,130]].map(([d,x])=>`<circle cx="${x}" cy="78" r="3" class="fd" opacity="0">${an('opacity','0;0;.9;0',2.4,kt('0;.38;.42;.7'))}${an('cx',`${x};${x};${x+d*16}`,2.4,kt('0;.38;.7'))}</circle>`).join('')}`;
 return `${ground(82)}<ellipse cx="100" class="fi">${an('cy','22;71;76;71;22',1.8,kt('0;.45;.5;.55;1','.6 0 1 .6;.1 .9 .2 1;.6 0 .4 1;0 .4 .4 1'))}${an('rx','8;7;13;7;8',1.8,kt('0;.45;.5;.55;1'))}${an('ry','8;10;5;10;8',1.8,kt('0;.45;.5;.55;1'))}</ellipse>`;
};
M.stick=(v)=>{
 let s=`<circle cx="62" cy="50" r="28" class="i"/><circle cx="62" cy="50" r="8" class="fa" opacity=".18"/><circle cx="62" cy="50" r="8" class="a" stroke-dasharray="2 2"/>`;
 s+=`<path class="d" d="M112 80H180M112 80V18"/>`;
 const cv=v==='turn'?'M112 80L122 80C150 78 166 64 172 22':v==='trigger'?'M112 80C130 78 140 70 150 50S168 24 178 22':'M112 80H124C142 80 160 60 178 22';
 s+=`<path class="a" d="${cv}"/>`;
 if(v==='trigger')s=`<path class="i" d="M40 24h26a8 8 0 0 1 8 8v4H48a8 8 0 0 1-8-8z"/><g>${tf('rotate','0 74 36;24 74 36;0 74 36',2.6,kt('0;.5;1','.4 0 .2 1;.4 0 .2 1'))}<path class="i" d="M70 40c4 10 4 26-2 40" stroke-width="3"/></g><path class="a" d="M86 50h10l3-5 4 10 4-10 4 10 4-10 3 5h8" opacity=".9"/>`+`<path class="d" d="M140 80V18"/><rect x="134" y="20" width="12" height="60" rx="6" class="d"/><rect x="134" width="12" rx="6" class="fa">${an('y','74;30;74',2.6,kt('0;.5;1','.4 0 .2 1;.4 0 .2 1'))}${an('height','6;50;6',2.6,kt('0;.5;1','.4 0 .2 1;.4 0 .2 1'))}</rect>`;
 else s+=`<circle r="6" class="fi">${mo('M62 50m3 0a3 3 0 1 0-6 0a3 3 0 1 0 6 0M62 50L84 36L62 50',3.6,kt('0;.4;.7;1'))}</circle><circle r="3.5" class="fa">${mo(cv,3.6,`keyPoints="0;0;1;0" ${kt('0;.4;.7;1')}`)}</circle>`;
 return s;
};
M.aim=()=>`<circle cx="132" cy="52" r="16" class="d"/><circle cx="132" cy="52" r="8" class="d"/><circle cx="132" cy="52" r="26" class="fa" opacity=".08"/><circle cx="132" cy="52" r="2.5" class="fa"/><g>${mo('M50 26Q96 24 114 42T132 52',3,`keyPoints="0;1;1" ${kt('0;.6;1')}`)}<circle r="9" class="i"/><path class="i" d="M-15 0h8M7 0h8M0-15v8M0 7v8"/></g>`;
/* two-bone IK walker */
M.figure=(v)=>{
 const N=24,T=1.6,S=34,hipY=48,a=21,b=21;
 const ik=(H,F)=>{let dx=F[0]-H[0],dy=F[1]-H[1],d=Math.min(Math.hypot(dx,dy),a+b-.01);const ang=Math.atan2(dy,dx),c=Math.acos((a*a+d*d-b*b)/(2*a*d));const k=ang-c;return [H[0]+a*Math.cos(k),H[1]+a*Math.sin(k)];};
 const foot=(ph,hx)=>{ph=(ph%1+1)%1;if(ph<.5)return [hx+S/2-S*(ph/.5),84];const q=(ph-.5)/.5;return [hx-S/2+S*q,84-9*Math.sin(Math.PI*q)];};
 const legs=[[],[]],bodies=[];
 for(let i=0;i<=N;i++){const t=i/N,hx=100,hy=hipY+1.6*Math.cos(t*4*Math.PI);const H=[hx,hy];bodies.push(f1(hy));for(let l=0;l<2;l++){const F=foot(t+l*.5,hx);const K=ik(H,F);legs[l].push(pts([H,K,F]));}}
 let s='';const dur=T;
 const sc=`<g>${tf('translate','0 0;-17 0',T/2)}${Array.from({length:12},(_,i)=>`<path class="d" d="M${16+i*17} 86v5"/>`).join('')}</g><path class="d" d="M16 86H184"/>`;
 s+=sc;
 if(v==='match'){[[-46,.25],[46,.75]].forEach(([dx,o])=>{s+=`<g transform="translate(${dx} 0)" opacity=".28">${legs.map(L=>`<polyline class="i" points="${L[Math.round(o*N)]}"/>`).join('')}<path class="i" d="M100 ${hipY}V26"/><circle cx="100" cy="20" r="6" class="i"/></g>`;});}
 const body=`<g>${tf('translate',bodies.map(y=>'0 '+f1(y-hipY)).join(';'),dur)}<path class="i" d="M100 ${hipY}V26"/><circle cx="100" cy="19" r="6" class="${v==='root'?'fa':'fi'}"/></g>`;
 const skin=v==='skin'?`<polyline class="d" stroke-width="9" opacity=".35" points="${legs[0][0]}">${an('points',legs[0].join(';'),dur)}</polyline><polyline class="d" stroke-width="9" opacity=".35" points="${legs[1][0]}">${an('points',legs[1].join(';'),dur)}</polyline>`:'';
 s+=skin+legs.map((L,l)=>`<polyline class="${l?'d':'i'}" points="${L[0]}">${an('points',L.join(';'),dur)}</polyline>`).join('')+body;
 if(v==='ik')s+=legs.map(L=>{const fs=L.map(p=>p.split(' ')[2]);return `<circle r="2.6" class="fa">${an('cx',fs.map(p=>p.split(',')[0]).join(';'),dur)}${an('cy',fs.map(p=>p.split(',')[1]).join(';'),dur)}</circle>`;}).join('');
 return s;
};
M.chain=(v)=>{
 const N=40,n=9;let frames=[];
 if(v==='rag'){let P=[],O=[];for(let i=0;i<n;i++){P.push([60+i*9,26]);O.push([60+i*9-1.2,26.6]);}
  const all=[];for(let f=0;f<N*3;f++){for(let i=0;i<n;i++){const p=P[i],o=O[i];const vx=(p[0]-o[0])*.97,vy=(p[1]-o[1])*.97+.35;O[i]=[p[0],p[1]];P[i]=[p[0]+vx,p[1]+vy];if(P[i][1]>82){P[i][1]=82;O[i][1]=P[i][1]+vy*.3;O[i][0]=P[i][0]-vx*.6;}}
   for(let k=0;k<6;k++)for(let i=0;i<n-1;i++){const A=P[i],B=P[i+1],dx=B[0]-A[0],dy=B[1]-A[1],d=Math.hypot(dx,dy)||1,e=(d-9)/d/2;A[0]+=dx*e;A[1]+=dy*e;B[0]-=dx*e;B[1]-=dy*e;}
   if(f%3===0)all.push(P.map(p=>[p[0],p[1]]));}
  frames=all.concat(Array(10).fill(all[all.length-1]));
  return ground(84)+`<polyline class="i" points="${pts(frames[0])}">${an('points',frames.map(pts).join(';'),3.4)}</polyline><circle r="5" class="fi">${an('cx',frames.map(p=>f1(p[0][0])).join(';'),3.4)}${an('cy',frames.map(p=>f1(p[0][1])).join(';'),3.4)}</circle>`;}
 for(let f=0;f<=N;f++){const t=f/N,pp=[];for(let i=0;i<n;i++){const x=36+i*16,y=60+i*1.4*Math.sin(t*2*Math.PI-i*.7)*1.6;pp.push([x,y-i*2]);}frames.push(pp);}
 let s=`<rect x="26" y="52" width="10" height="20" rx="3" class="fd"/><polyline class="i" points="${pts(frames[0])}">${an('points',frames.map(pts).join(';'),2.6)}</polyline>`;
 for(let i=1;i<n;i+=2)s+=`<circle r="${i===n-1?3.5:2}" class="${i===n-1?'fa':'fi'}">${an('cx',frames.map(p=>f1(p[i][0])).join(';'),2.6)}${an('cy',frames.map(p=>f1(p[i][1])).join(';'),2.6)}</circle>`;
 return s;
};
M.loop=(v)=>{
 const big=ell(100,50,70,32),sm=ell(100,50,26,13);
 const arrow=(x,y,r=0,c='i')=>`<path class="${c}" d="M-4-4L0 0L-4 4" transform="translate(${x} ${y}) rotate(${r})"/>`;
 if(v==='fix'){let p='';for(let k=0;k<=90;k++){const a=k*.22,rr=58*Math.exp(-k/32);p+=(k?'L':'M')+f1(100+Math.cos(a)*rr*1.25)+' '+f1(50+Math.sin(a)*rr*.62);}return `<path class="d" d="${p}"/><circle cx="100" cy="50" r="4" class="fa"/>${ring(100,50,4,12,3.4,'3')}<circle r="3.5" class="fi">${mo(p,3.4)}</circle>`;}
 if(v==='idem')return `<circle cx="70" cy="50" r="16" class="i"/><circle cx="140" cy="50" r="16" class="a"/><path class="i" d="M86 44Q105 30 124 44"/>${arrow(124,44,30)}<path class="d" d="M140 34C140 10 170 10 160 36" />${arrow(156,38,110,'d')}<path class="a" d="M133 50l5 5 9-10"/><circle r="3" class="fi">${mo('M86 44Q105 30 124 44',2.4)}</circle><circle r="3" class="fd">${mo('M150 36C146 14 168 12 158 36',2.4,'begin="1.2s"')}</circle>`;
 if(v==='day')return `<path class="d" d="${big}"/><path class="d" d="M30 50H170" stroke-dasharray="2 4"/><g>${mo(big,8)}<circle r="8" class="fa"/></g><g>${mo(big,8,'begin="-4s"')}<circle r="6" class="fi"/><circle cx="3" cy="-2" r="5" class="fk"/></g>`;
 if(v==='retry')return `<path class="d" d="${ell(100,50,40,26)}"/><path class="a" d="M140 50a40 26 0 0 1-12 18" stroke-width="2.4"/>${arrow(129,67,140,'a')}<circle r="5" class="fi">${mo(ell(100,50,40,26),1.6)}</circle><path class="d" d="M88 44l12 6-12 6z"/>`;
 if(v==='sticky')return `<path class="d" d="${big}" stroke-width="7" opacity=".25"/><path class="d" d="${ell(100,50,52,22)}" stroke-dasharray="2 4"/><circle r="4.5" class="fi">${mo(big,4)}</circle>`;
 const hi=v==='meta'?['d','a']:['a','d'];
 return `<path class="${hi[1]}" d="${big}"/><path class="${hi[0]}" d="${sm}"/>${arrow(170,50,90,hi[1])}${arrow(126,50,90,hi[0])}<circle r="5" class="${hi[1]==='a'?'fa':'fi'}">${mo(big,7)}</circle><circle r="3.6" class="${hi[0]==='a'?'fa':'fi'}">${mo(sm,1.4)}</circle>`;
};
M.flow=(v)=>{
 let s=`<path class="d" d="M28 86V14M28 86H184"/>`;
 if(v==='floor')return s+`<path class="i" d="M36 86V76H60V62H84V48H108V36H132V26H156V18H176"/><circle r="4.5" class="fa">${mo('M40 71H60V57H84V43H108V31H132V21H156V13H172',3.6)}</circle><path class="a" d="M36 80H58" opacity=".7"/>`;
 return s+`<path class="fa" opacity=".14" d="M34 86L44 86L182 22L182 8Z"/><path class="d" d="M34 86L182 8M44 86L182 22"/><circle r="4.5" class="fi">${mo('M40 82C70 72 66 62 96 56S140 36 176 18',3.6)}</circle>`;
};
M.band=()=>{
 const tr=ell(100,52,72,28);
 return `<path class="d" d="${tr}" stroke-width="8" opacity=".25"/><path class="d" d="${tr}"/><g><circle r="5" class="fa">${mo(tr,5,`keyPoints="0;.36;.62;1" ${kt('0;.25;.6;1')}`)}</circle></g><g><circle r="5" class="fi">${mo(tr,5,`keyPoints="0;.18;.5;1" ${kt('0;.25;.6;1')}`)}</circle></g>`;
};
M.scale=(v)=>{
 const L=v==='trust'?[10,10]:[7,12];
 return `<path class="i" d="M100 50L88 82H112Z"/>${ground(84,60,140)}<g>${tf('rotate','-9 100 50;7 100 50;-9 100 50',4,kt('0;.5;1','.45 0 .55 1;.45 0 .55 1'))}<path class="i" d="M40 50H160"/><path class="d" d="M48 50l-8 18h16zM152 50l-8 18h16z"/><circle cx="48" cy="${68-L[0]}" r="${L[0]}" class="fd"/><circle cx="152" cy="${68-L[1]}" r="${L[1]}" class="fa"/></g><circle cx="100" cy="50" r="3" class="fi"/>`;
};
M.reward=(v)=>{
 if(v==='collect'){let s='';for(let i=0;i<10;i++){const x=40+(i%5)*26,y=26+Math.floor(i/5)*28;s+=`<rect x="${x}" y="${y}" width="20" height="20" rx="5" class="d"/><rect x="${x}" y="${y}" width="20" height="20" rx="5" class="fa" opacity="0">${an('opacity',`0;0;1;1;0`,5,kt(`0;${f1(i*.08)};${f1(i*.08+.04)};.94;1`))}</rect>`;}return s;}
 let s='';const sym=['M0-7L6 5H-6Z','M-6-6H6V6H-6Z',ell(0,0,6,6),'M0-7L2 -2L7-2L3 1L4 7L0 4L-4 7L-3 1L-7-2L-2-2Z'];
 for(let k=0;k<3;k++){const x=58+k*42;s+=`<rect x="${x-16}" y="28" width="32" height="44" rx="8" class="i"/><g transform="translate(${x} 50)">`;for(let j=0;j<4;j++){s+=`<path d="${sym[j]}" class="${j===3?'fa':'fi'}" opacity="0">${an('opacity',`0;1;0`,1.2,`begin="${f1(-j*.3-k*.13)}s"`)}</path>`;}s+='</g>';}
 return s+`<rect x="40" y="26" width="120" height="48" rx="10" class="a" opacity=".0">${an('opacity','0;0;.9;0',3.6,kt('0;.8;.86;1'))}</rect>`;
};
M.emerge=(v)=>{
 let s='';
 if(v==='toy')return ground(82)+`<rect x="44" y="60" width="22" height="22" rx="3" class="fd"/><rect x="50" y="40" width="22" height="20" rx="3" class="i"/><path class="i" d="M120 82l14-24 14 24z"/><circle r="7" class="fa">${mo('M80 75Q100 40 118 64L170 75',3.4)}</circle>`;
 if(v==='ambient'){for(let k=0;k<5;k++){const y=24+k*7,d=6+k;s+=`<path class="${k%2?'d':'i'}" d="M-6 0l6 4 6-4"><animateMotion path="M-20 ${y}C60 ${y-12} 120 ${y+10} 220 ${y-4}" dur="${d}s" ${R} begin="${-k*1.7}s"/></path>`;}for(let x=24;x<180;x+=5){const h=8+((x*7)%11),l=((x*13)%7)-3;s+=`<path class="${x%4?'d':'i'}" d="M${x} 88q${l*.4} ${-h*.55} ${l} ${-h}">${tf('rotate',`-3 ${x} 88;5 ${x} 88;-3 ${x} 88`,f1(2.2+(x%5)*.25))}</path>`;}return s;}
 for(let k=0;k<22;k++){const ph=k/22,rx=40+(k%5)*7,ry=16+(k%4)*5,d=6+(k%3);const p=ell(100,50,rx,ry);s+=`<circle r="${k%7===0?3:1.8}" class="${k%7===0?'fa':'fi'}" opacity="${.5+(k%3)*.2}">${mo(p,d,`begin="${f1(-ph*d)}s"`)}</circle>`;}
 if(v==='particles'){let t=`<ellipse cx="100" cy="84" rx="16" ry="3" class="fa" opacity=".5"/>`;for(let k=0;k<26;k++){const dx=f1(((k*37)%40)-20),d=f1(1.6+(k%5)*.35);t+=`<circle cx="100" cy="82" r="${f1(1.2+(k%3)*.7)}" class="${k%4?'fa':'fi'}" opacity="0">${tf('translate',`0 0;${dx} -${50+(k%4)*8}`,d,`begin="${f1(-k*.13)}s"`)}${an('opacity','.95;0',d,`begin="${f1(-k*.13)}s"`)}</circle>`;}return t;}
 if(v==='express')s+=`<path class="a" d="M30 70C70 20 120 90 170 30" stroke-dasharray="3 5"/>`;
 return s;
};
M.stage=(v)=>{
 let s=`<ellipse cx="100" cy="82" rx="70" ry="6" class="fa" opacity=".18"/><path class="fd" d="M42 64H158L150 74H50Z"/><path class="i" d="M42 64H158L150 74H50Z"/>`;
 for(let k=0;k<7;k++)s+=`<circle cx="${20+k*27}" cy="${12+(k*37)%30}" r=".9" class="fi" opacity=".5"/>`;
 const P=(x,y,c='fi',ex='')=>`<rect x="${x-5}" y="${y-18}" width="10" height="18" rx="5" class="${c}"${ex}>`;
 const end='</rect>';
 const hit=(x,y,b,d=3)=>`<circle cx="${x}" cy="${y}" r="4" class="a" opacity="0">${an('r','4;14',d,`begin="${b}s"`)}${an('opacity','1;0',d,`begin="${b}s"`)}</circle>`;
 switch(v){
 case 'wavedash':return s+`<path class="a" d="M70 30L82 64" stroke-dasharray="2 3" opacity=".6"/><path class="d" d="M84 62H128" stroke-width="3" opacity=".4"/><g>${mo('M70 34L82 64H130',2.4,`keyPoints="0;.3;1;1" ${kt('0;.2;.8;1','0 0 1 1;.1 .7 .3 1;0 0 1 1')}`)}<rect x="-5" y="-18" width="10" height="18" rx="5" class="fi"/></g>${P(140,64,'fd')+end}`;
 case 'lcancel':return s+`<g>${mo('M90 64V30V64',2.4,kt('0;.4;.7'))}<rect x="-5" y="-18" width="10" height="18" rx="5" class="fi"/></g><rect x="60" y="82" width="80" height="5" rx="2.5" class="fd"/><rect x="60" y="82" width="40" height="5" rx="2.5" class="fa"/>`;
 case 'shffl':return s+`<g>${mo('M60 64Q68 34 76 64Q84 34 92 64Q100 34 108 64Q116 34 124 64',2.4)}<rect x="-5" y="-18" width="10" height="18" rx="5" class="fi"/></g>${P(140,64,'fd')+end}`;
 case 'grab':return s+P(80,64)+end+`<circle cx="80" cy="56" r="11" class="a" opacity="0">${an('opacity','0;.9;.9;0;0',2.6,kt('0;.1;.4;.45;1'))}</circle>${P(104,64,'fd')+end}<path class="a" d="M84 54H100" opacity="0">${an('opacity','0;0;1;1;0',2.6,kt('0;.45;.5;.8;.85'))}</path>`;
 case 'chain':return s+P(80,64)+end+`<g>${mo('M100 64Q110 44 100 64Q110 44 100 64',2.4)}<rect x="-5" y="-18" width="10" height="18" rx="5" class="fd"/></g><path class="a" d="M84 56h10" opacity="0">${an('opacity','0;1;0;1;0',2.4)}</path>`;
 case 'edge':return s+P(150,64)+end+`<g>${mo('M176 96Q172 80 164 70L176 96',3,kt('0;.5;1'))}<rect x="-5" y="-18" width="10" height="18" rx="5" class="fd"/></g><path class="a" d="M156 50a14 14 0 0 1 12 14" opacity="0" stroke-width="2.4">${an('opacity','0;0;1;0',3,kt('0;.4;.5;.7'))}</path>`;
 case 'ledge':return s+P(146,64)+end+`<rect x="156" y="64" width="7" height="12" rx="3.5" class="fd"/>`+[['M160 62v-12',0],['M154 66h-16',.8],['M164 60l10-12',1.6]].map(([d,b])=>`<path class="a" d="${d}" opacity="0">${an('opacity','0;1;.2',2.4,`begin="${b}s"`)}</path>`).join('');
 case 'spike':return s+P(150,64)+end+`<g>${mo('M168 46V46V96',2.6,kt('0;.4;1','0 0 1 1;.6 0 1 1'))}<rect x="-5" y="-18" width="10" height="18" rx="5" class="fd"/></g><path class="a" d="M168 34v10m-4-4l4 5 4-5" opacity="0">${an('opacity','0;0;1;0',2.6,kt('0;.36;.42;.7'))}</path>${hit(166,40,1.05,2.6)}`;
 case 'di':return s+`<path class="d" d="M100 50L170 14" stroke-dasharray="2 3"/><path class="a" d="M100 50L176 32" stroke-dasharray="2 3"/>${P(80,64)+end}<g>${mo('M100 64L176 46',2.4,kt('0;1','.1 .8 .3 1'))}<rect x="-5" y="-18" width="10" height="18" rx="5" class="fd"/></g>`;
 case 'tech':return s+`<g>${mo('M100 30L100 64L124 64',2.4,kt('0;.45;.9;1'))}<rect x="-5" y="-18" width="10" height="18" rx="5" class="fd"/></g>${hit(100,64,1.08,2.4)}`;
 case 'whiff':return s+`<g>${mo('M76 64H96H76',2.6,kt('0;.3;1'))}<rect x="-5" y="-18" width="10" height="18" rx="5" class="fi"/></g>${P(126,64,'fd')+end}<path class="d" d="M118 50a14 14 0 0 0-14 8" opacity="0" stroke-width="2">${an('opacity','0;1;0;0',2.6,kt('0;.15;.3;1'))}</path>${hit(110,56,1.6,2.6)}`;
 case 'shine':return s+`<g>${mo('M90 64Q96 50 102 64Q108 50 114 64Q108 50 102 64Q96 50 90 64',2)}<rect x="-5" y="-18" width="10" height="18" rx="5" class="fi"/><path class="a" d="M0-20l9 5v10l-9 5-9-5v-10z">${an('opacity','1;0;1;0;1',.5)}</path></g>`;
 case 'taunt':return s+`<g>${mo('M120 64H156L166 96',2.6,kt('0;.5;1','.4 0 .6 1;.6 0 1 1'))}<rect x="-5" y="-18" width="10" height="18" rx="5" class="fi"/><path class="a" d="M0-22l1.5 3 3.2.4-2.3 2.2.6 3.2L0-14.6l-3 1.5.6-3.2-2.3-2.2 3.2-.4z"/></g>`;
 case 'hitbox':return s+P(80,64)+end+`<circle cx="98" cy="52" r="8" class="fa" opacity=".35">${an('r','2;9;9;2',1.6,kt('0;.3;.6;1'))}</circle><rect x="108" y="44" width="14" height="22" rx="7" class="a" stroke-dasharray="2 2"/>${P(115,64,'fd')+end}`;
 case 'iframes':return s+`<g>${mo('M70 64H130',2,kt('0;1','.3 0 .5 1'))}<rect x="-5" y="-18" width="10" height="18" rx="5" class="fi">${an('opacity','1;.2;1',.25)}</rect></g>${P(148,64,'fd')+end}<path class="d" d="M140 52H92" stroke-dasharray="3 3"/>`;
 case 'fd':return s+P(82,64,'fi')+end+P(118,64,'fi')+end+`<circle cx="100" cy="30" r="7" class="d"/><path class="a" d="M93 23l14 14"/>`;
 }
 return s+P(80,64)+end+P(120,64,'fd')+end;
};
M.net=(v)=>{
 let s=`<path class="d" d="M30 32H182M30 72H182"/>${txt(10,35,'client',7,'t td')}${txt(10,75,'server',7,'t td')}`;
 const pk=(x,b,dir=1,c='fd')=>`<path class="d" d="M${x} ${dir>0?32:72}L${x+20} ${dir>0?72:32}" opacity=".35"/><circle r="2.4" class="${c}">${mo(`M${x} ${dir>0?32:72}L${x+20} ${dir>0?72:32}`,3,`begin="${b}s"`)}</circle>`;
 s+=[40,90,140].map((x,i)=>pk(x,-i*.6)).join('')+[64,114].map((x,i)=>pk(x,-i*.9-.3,-1)).join('');
 const cd=(path,d,ex='',c='fi')=>`<circle r="4.5" class="${c}">${mo(path,d,ex)}</circle>`;
 switch(v){
 case 'predict':return s+cd('M40 32H170',3)+`<circle r="4.5" class="fd">${mo('M40 72H170',3,'begin="0.7s"')}</circle>`;
 case 'reconcile':return s+`<circle r="4.5" class="fa">${mo('M40 32H120L112 32H170',3,kt('0;.55;.6;1'))}</circle><path class="a" d="M118 22q-6-6-12 0" opacity=".8"/>`;
 case 'snap':return s+`<circle r="4.5" class="fi">${mo('M40 32H140L104 32',2.6,kt('0;.7;.74'))}</circle><circle cx="140" cy="32" r="4.5" class="d" stroke-dasharray="2 2"/>`;
 case 'interp':return s+[50,80,110,140].map(x=>`<rect x="${x-2}" y="28" width="4" height="8" class="fd"/>`).join('')+cd('M50 32H140',3,'','fa');
 case 'extrap':return s+cd('M40 32H110',2.6)+`<path class="a" d="M110 32H170" stroke-dasharray="3 3"/><circle cx="170" cy="32" r="4.5" class="a" stroke-dasharray="2 2"/>`;
 case 'rewind':return s+`<path class="a" d="M150 62Q120 44 92 62"/><path class="a" d="M96 56l-4 6 7 1"/><circle cx="92" cy="72" r="4" class="fa"/>${cd('M40 72H160',3)}`;
 case 'rollback':return s+`<path class="a" d="M150 22Q124 8 98 22"/><path class="a" d="M102 16l-4 6 7 1"/>`+[98,110,122,134,146].map((x,i)=>`<rect x="${x-4}" y="28" width="8" height="8" rx="2" class="fa" opacity="0">${an('opacity','0;0;1;1;0',3,kt(`0;${f1(.3+i*.08)};${f1(.34+i*.08)};.9;1`))}</rect>`).join('');
 case 'lockstep':return s+[50,80,110,140,170].map((x,i)=>`<path class="a" d="M${x} 32V72" opacity="0">${an('opacity','0;1;.25',3,`begin="${f1(i*.6)}s"`)}</path>`).join('');
 case 'auth':return s+`<path class="a" d="M30 72H182" stroke-width="3"/><path class="i" d="M100 58l9 3v6c0 5-4 8-9 10-5-2-9-5-9-10v-6z" transform="translate(0 -8)"/>`;
 }
 return s;
};
M.wave=(v)=>{
 const rings=(x,y,n=4,r1=60,d=3,c='a')=>Array.from({length:n},(_,k)=>ring(x,y,3,r1,d,f1(-k*d/n),c)).join('');
 const head=(x,y)=>`<circle cx="${x}" cy="${y}" r="10" class="i"/><path class="i" d="M${x-10} ${y-3}h-3v6h3M${x+10} ${y-3}h3v6h-3"/>`;
 const sine=(y,A,L,ph,len=260)=>{let p='';for(let x=-60;x<=len;x+=4)p+=(p?'L':'M')+x+' '+f1(y+A*Math.sin((x+ph)/L*2*Math.PI));return p;};
 switch(v){
 case 'hrtf':return `<circle cx="40" cy="30" r="4" class="fa"/>${rings(40,30,3,70)}${head(110,56)}`;
 case 'occl':return `<defs><clipPath id="U-l"><rect x="0" y="0" width="112" height="100"/></clipPath><clipPath id="U-r"><rect x="118" y="0" width="90" height="100"/></clipPath></defs><circle cx="60" cy="50" r="4" class="fa"/><g clip-path="url(#U-l)">${rings(60,50,4,80)}</g><g clip-path="url(#U-r)" opacity=".3">${rings(60,50,4,80)}</g><rect x="112" y="18" width="6" height="64" rx="2" class="fi"/>${head(156,50)}`;
 case 'reverb':return `<rect x="28" y="16" width="144" height="68" rx="4" class="i"/><circle cx="70" cy="50" r="4" class="fa"/>${rings(70,50,3,70)}${[[28,50],[172,50],[100,16],[100,84]].map(([x,y],k)=>ring(x,y,2,30,3,f1(.8+k*.2),'d')).join('')}`;
 case 'doppler':return `<circle r="4" class="fa">${mo('M30 50H170',4)}</circle>`+Array.from({length:8},(_,k)=>`<circle cx="${30+k*17.5}" cy="50" r="2" class="a" opacity="0">${an('r','2;50',4,`begin="${f1(k*.5)}s"`)}${an('opacity','.8;0',4,`begin="${f1(k*.5)}s"`)}</circle>`).join('');
 case 'bed':return [0,1,2].map(k=>`<path class="${k?'d':'a'}" d="${sine(36+k*14,5-k,70+k*20,k*30)}">${tf('translate',`0 0;-${70+k*20} 0`,6+k*2)}</path>`).join('');
 case 'rand':return Array.from({length:7},(_,k)=>`<rect x="${34+k*20}" width="10" rx="5" class="${k%3?'fi':'fa'}">${an('height',`${20+k%3*8};${36-k%4*6};${16+k%2*12};${20+k%3*8}`,1.8+k*.13)}${an('y',`${40-k%3*4};${32+k%4*3};${42-k%2*6};${40-k%3*4}`,1.8+k*.13)}</rect>`).join('');
 case 'music':return [0,1,2,3].map(k=>`<rect x="30" y="${22+k*15}" width="140" height="9" rx="4.5" class="d"/><rect x="30" y="${22+k*15}" height="9" rx="4.5" class="${k===2?'fa':'fi'}" opacity="${1-k*.18}">${an('width',`140;140;${k<2?140:0};140`,6,kt(`0;${f1(.2+k*.15)};${f1(.25+k*.15)};1`))}</rect>`).join('');
 case 'duck':{const amp=(A,ph)=>{let p='';for(let x=24;x<=176;x+=3)p+=(p?'L':'M')+x+' '+f1(68+A*Math.sin((x+ph)/9)*(.6+.4*Math.sin(x/23)));return p;};return txt(24,24,'voice',7,'t td')+txt(24,58,'music',7,'t td')+`<rect x="24" y="30" height="12" rx="6" class="fa" width="0">${an('width','0;0;150;150;0',4.5,kt('0;.25;.4;.8;1'))}</rect><g>${tf('translate','0 0;0 0;0 0',4.5)}<path class="i" d="${amp(12,0)}">${an('d',[amp(12,0),amp(12,8),amp(3,16),amp(3,24),amp(12,32)].join(';'),4.5,kt('0;.25;.4;.8;1'))}</path></g>`;}
 case 'lod':return [30,80,140].map((x,k)=>`<circle cx="${x}" cy="50" r="${4-k}" class="fa"/>${rings(x,50,3-k,40-k*10,3)}`).join('');
 case 'prio':return Array.from({length:12},(_,k)=>{const x=30+(k%6)*28,y=34+Math.floor(k/6)*30;return `<circle cx="${x}" cy="${y}" r="5" class="fd"/><circle cx="${x}" cy="${y}" r="5" class="fa" opacity="0">${an('opacity','0;1;1;0',4,`begin="${f1(-k*.9)}s" ${kt('0;.1;.3;.4')}`)}</circle>`;}).join('');
 case 'layer':return `<circle cx="100" cy="50" r="6" class="fa"/>${rings(100,50,3,46,1.8)}<path class="i" d="M40 44h6l8-6v24l-8-6h-6z"/><path class="i" d="M148 50c6-8 18-8 24 0-6 8-18 8-24 0z"/><circle cx="160" cy="50" r="3" class="fi"/>`;
 case 'haptic':return `<g>${tf('translate','0 0;-1.5 0;1.5 0;-1.5 0;0 0;0 0',1.2,kt('0;.1;.2;.3;.4;1'))}<rect x="84" y="16" width="32" height="68" rx="8" class="i"/></g>${[-1,1].map(d=>`<path class="a" d="M${100+d*24} 38q${d*6} 12 0 24" opacity="0">${an('opacity','0;1;0;0',1.2,kt('0;.15;.4;1'))}</path><path class="a" d="M${100+d*32} 32q${d*9} 18 0 36" opacity="0">${an('opacity','0;0;1;0;0',1.2,kt('0;.1;.25;.5;1'))}</path>`).join('')}`;
 case 'sr':return [0,1,2].map(k=>`<rect x="30" y="${30+k*14}" width="${80-k*16}" height="7" rx="3.5" class="fi" opacity="${1-k*.25}"/>`).join('')+`<path class="i" d="M126 44h6l8-6v24l-8-6h-6z"/>${[0,1,2].map(k=>`<path class="a" d="M${148+k*7} ${40-k*4}q${5+k*2} ${10+k*4} 0 ${20+k*8}" opacity="0">${an('opacity','0;1;0',1.6,`begin="${f1(k*.25)}s"`)}</path>`).join('')}`;
 }
 return `<circle cx="64" cy="50" r="5" class="fa"/>${rings(64,50,4,70)}${head(150,50)}`;
};
M.hud=(v)=>{
 let s=`<rect x="26" y="12" width="148" height="76" rx="6" class="i"/><path class="d" d="M30 70Q80 56 120 66T170 62"/>`;
 if(v==='prompt')return s+`<rect x="128" y="44" width="16" height="22" rx="2" class="fd"/><circle r="5" class="fi">${mo('M50 62H112H50',4,kt('0;.5;1'))}</circle><g opacity="0">${an('opacity','0;0;1;1;0;0',4,kt('0;.38;.45;.6;.66;1'))}<circle cx="136" cy="34" r="7" class="fa"/>${txt(136,37.5,'A',9,'t tk','text-anchor="middle"')}</g>`;
 if(v==='diegetic')return s+`<g>${mo('M50 60H140H50',5,kt('0;.5;1'))}<rect x="-7" y="-16" width="14" height="22" rx="5" class="fd"/><rect x="-3" y="-13" width="6" height="14" rx="2" class="d"/><rect x="-2" y="-12" width="4" rx="1" class="fa" height="12">${an('height','12;6;12',5)}</rect></g>`;
 return s+`<rect x="34" y="20" width="40" height="5" rx="2.5" class="fa"/><rect x="146" y="74" width="20" height="8" rx="2" class="d"/>`;
};
/* Normalize SMIL timing: hold the last value until the end when keyTimes stop short of 1. */
const fixA=s=>s.replace(/<animate(?:Transform|Motion)?\b[^>]*?\/?>/g,tag=>{
 const g=n=>{const m=tag.match(new RegExp(' '+n+'="([^"]*)"'));return m?m[1]:null;};
 const kts=g('keyTimes');if(!kts)return tag;const t=kts.split(';').map(Number);if(t[t.length-1]>=1||g('calcMode')==='discrete')return tag;
 const set=(n,v)=>{tag=tag.replace(new RegExp(' '+n+'="[^"]*"'),` ${n}="${v}"`);};
 set('keyTimes',kts+';1');
 const kp=g('keyPoints');if(kp){const a=kp.split(';');set('keyPoints',kp+';'+a[a.length-1]);}
 else{const v=g('values');if(v){const a=v.split(';');set('values',v+';'+a[a.length-1]);}}
 const ks=g('keySplines');if(ks)set('keySplines',ks+';0 0 1 1');
 return tag;});
/* Comet trails: every small moving point gets fading ghosts that follow its path a beat behind. */
const trail=s=>s.replace(/<circle([^>]*)>(<animateMotion\b[^>]*\/>)<\/circle>/g,(all,attrs,am)=>{
 const r=+((attrs.match(/ r="([\d.]+)"/)||[])[1]||0);if(!r||r>6.5||!/class="f[ia]"/.test(attrs))return all;
 const dur=+((am.match(/dur="([\d.]+)s"/)||[])[1]||0);if(!dur)return all;const b=+((am.match(/begin="(-?[\d.]+)s"/)||[])[1]||0);
 let g='';[[.78,.32],[.56,.16],[.38,.06]].forEach(([k,o],i)=>{const lag=Math.min(.06*(i+1),dur*.08*(i+1));const nb=f1(b-dur+lag);
  const a2=am.replace(/ begin="[^"]*"/,'').replace('<animateMotion',`<animateMotion begin="${nb}s"`);
  g+=`<circle${attrs.replace(/ r="[\d.]+"/,` r="${f1(r*k)}"`).replace(/ opacity="[^"]*"/,'')} opacity="${o}">${a2}</circle>`;});
 return g+all;});

/* Visual motifs, part 2: graphics, performance, maps. */
M.map=(v,r)=>{
 let s=`<rect x="24" y="12" width="152" height="76" rx="10" class="d"/>`;
 const blob=(cx,cy,R,n=7)=>{const P=[];for(let k=0;k<n;k++){const a=k/n*2*Math.PI,rr=R*(.8+.22*Math.sin(k*2.3+cx*.7));P.push([cx+Math.cos(a)*rr*1.45,cy+Math.sin(a)*rr*.8]);}let p=`M${f1(P[0][0])} ${f1(P[0][1])}`;for(let k=0;k<n;k++){const p0=P[(k-1+n)%n],p1=P[k],p2=P[(k+1)%n],p3=P[(k+2)%n];p+=`C${f1(p1[0]+(p2[0]-p0[0])/6)} ${f1(p1[1]+(p2[1]-p0[1])/6)} ${f1(p2[0]-(p3[0]-p1[0])/6)} ${f1(p2[1]-(p3[1]-p1[1])/6)} ${f1(p2[0])} ${f1(p2[1])}`;}return p+'Z';};
 [[72,44,1],[132,58,.8]].forEach(([cx,cy,sc],h)=>{for(let k=0;k<4;k++){const rx=(10+k*9)*sc,ry=(6+k*5.5)*sc;s+=`<ellipse cx="${cx+k*1.5}" cy="${cy-k}" rx="${f1(rx)}" ry="${f1(ry)}" class="d" opacity="${f1(.75-k*.15)}" transform="rotate(${h?-12:10} ${cx} ${cy})"/>`;}});
 const path='M40 76C66 76 64 56 90 56S120 40 140 32';
 const walker=(p=path,d=5,c='fi')=>`<g>${mo(p,d,'rotate="auto"')}<path d="M5 0L-4 -4L-2 0L-4 4Z" class="${c}"/></g>`;
 switch(v){
 case 'weenie':return s+`<path class="d" d="${path}" stroke-dasharray="2 4"/><path class="i" d="M140 64V26"/><path class="fa" d="M140 14l6 9-6 9-6-9z"/><circle cx="140" cy="23" r="12" class="fa" opacity=".2">${an('r','8;16;8',3)}</circle>${walker(path.replace('140 32','136 60'))}`;
 case 'poi':return s+`<path class="d" d="${path}" stroke-dasharray="2 4"/>`+[[52,74],[80,58],[104,52],[128,38]].map(([x,y],k)=>`<circle cx="${x}" cy="${y}" r="3" class="fa"/>${ring(x,y,3,10,2.4,f1(-k*.6))}`).join('')+walker();
 case 'mini':return `<defs><clipPath id="U-c"><circle cx="100" cy="50" r="34"/></clipPath></defs><g clip-path="url(#U-c)"><g>${tf('rotate','0 100 50;360 100 50',24)}${[0,1,2,3].map(k=>`<path class="d" d="${blob(80+k*14,40+k*7,9+k*3)}"/>`).join('')}<path class="a" d="M60 80L100 50L150 30" stroke-dasharray="3 4"/></g></g><circle cx="100" cy="50" r="34" class="i"/><path d="M100 42l6 14-6-4-6 4z" class="fi"/>`;
 case 'marker':return s+`<path class="fa" d="M70 30c0-6 10-6 10 0 0 5-5 10-5 10s-5-5-5-10z"/><path class="i" d="M110 50c0-6 10-6 10 0 0 5-5 10-5 10s-5-5-5-10z"/><path class="a" d="M168 50l6 0M166 44l8 6-8 6"><animate attributeName="opacity" values="1;.3;1" dur="1.4s" ${R}/></path>${walker('M40 76Q60 60 75 44',4)}`;
 case 'secret':return s+`<circle cx="118" cy="52" r="4" class="fa" opacity="0">${an('opacity','0;0;1;1;0',4,kt('0;.5;.6;.9;1'))}</circle>${ring(118,52,4,16,4,'2')}${walker('M40 76C70 70 90 60 112 54',4)}`;
 case 'story':return s+[0,1,2,3,4,5].map(k=>`<circle cx="${50+k*12}" cy="${72-k*5+(k%2)*4}" r="1.6" class="fd"/>`).join('')+`<path class="i" d="M126 44h14v12h-14zM128 56l-4 8M138 56l4 8"/><path class="a" d="M118 70l14 0" opacity=".7"/>`;
 case 'heat':return `<defs><radialGradient id="U-h"><stop offset="0" stop-color="var(--acc)" stop-opacity=".9"/><stop offset="1" stop-color="var(--acc)" stop-opacity="0"/></radialGradient></defs>`+s+[[70,60,22],[120,40,16],[140,64,12],[90,36,10]].map(([x,y,rr],k)=>`<circle cx="${x}" cy="${y}" r="${rr}" fill="url(#U-h)">${an('r',`${rr};${rr*1.25};${rr}`,3+k)}</circle>`).join('');
 case 'gate':return s+`<path class="d" d="M40 76C70 76 80 50 100 50H160" stroke-dasharray="2 4"/><g>${tf('rotate','0 116 50;-80 116 50;-80 116 50;0 116 50',4,kt('0;.4;.8;1'))}<path class="a" d="M116 50v-16" stroke-width="3"/></g><path class="i" d="M60 36a5 5 0 1 0 0 .1M64 36h10m-4 0v4"/>`;
 case 'loop':return s+`<path class="d" d="M50 70C50 30 150 30 150 50S110 74 70 72"/><path class="a" d="M70 72L50 70" stroke-width="2.4"/>${walker('M50 70C50 30 150 30 150 50S110 74 70 72L50 70',5)}`;
 case 'sight':return s+`<circle cx="70" cy="62" r="4" class="fi"/><path class="fa" opacity=".18" d="M70 62L150 30L160 70Z">${tf('rotate','-12 70 62;10 70 62;-12 70 62',5)}</path><circle cx="140" cy="44" r="4" class="fa"/>`;
 case 'stream':{let t='';for(let i=0;i<7;i++)for(let j=0;j<3;j++){const x=34+i*20,y=20+j*22;const ph=i/7;t+=`<rect x="${x}" y="${y}" width="16" height="18" rx="2" class="fd" opacity="0">${an('opacity','0;.8;.8;0',5,`begin="${f1(ph*5-5)}s" ${kt('0;.08;.5;.6')}`)}</rect>`;}return `<rect x="24" y="12" width="152" height="76" rx="10" class="d"/>`+t+`<circle r="4.5" class="fa">${mo('M40 50H160',5)}</circle>`;}
 case 'biome':return `<rect x="24" y="12" width="152" height="76" rx="10" class="d"/>`+[0,1,2,3].map(k=>`<path class="${k%2?'d':'i'}" opacity="${.3+k*.15}" d="M24 ${30+k*16}Q70 ${24+k*16} 100 ${32+k*16}T176 ${28+k*16}"/>`).join('')+[[40,26],[60,24],[120,44],[150,60],[80,72],[110,78]].map(([x,y],k)=>`<path class="${k<2?'fi':'fa'}" d="M${x} ${y}l4-8 4 8z"/>`).join('');
 case 'interest':{let t=s;const E=[[50,30],[64,70],[86,44],[108,64],[124,28],[140,52],[158,72],[160,30],[96,26]];const N=20;E.forEach(([x,y])=>{const o=[];for(let i=0;i<=N;i++){const t2=i/N,cx=50+100*(t2<.5?t2*2:2-t2*2);o.push(Math.hypot(x-cx,y-50)<34?1:.2);}t+=`<circle cx="${x}" cy="${y}" r="3.5" class="fa">${an('opacity',o.join(';'),6)}</circle>`;});return t+`<g>${an('opacity','1;1',6)}<circle r="34" class="a" stroke-dasharray="3 4" cy="50">${an('cx','50;150;50',6)}</circle><circle r="4" class="fi" cy="50">${an('cx','50;150;50',6)}</circle></g>`;}
 case 'origin':return `<rect x="24" y="12" width="152" height="76" rx="10" class="d"/><g>${tf('translate','0 0;0 0;-60 0;-60 0',5,kt('0;.45;.55;1','0 0 1 1;.4 0 .2 1;0 0 1 1'))}${[0,1,2,3,4,5,6,7,8,9,10].map(k=>`<path class="d" opacity=".5" d="M${30+k*20} 14V86"/>`).join('')}<path class="a" d="M60 44v12M54 50h12"/></g><circle r="4.5" class="fi" cy="50">${an('cx','60;140;140;60',5,kt('0;.45;.55;1'))}</circle>`;
 case 'mask':return `<path class="i" d="M20 26H80L96 40H120L136 26H180M20 74H80L96 60H120L136 74H180"/><circle r="5" class="fi">${mo('M24 50H176',4,`keyPoints="0;.42;.58;1" ${kt('0;.3;.7;1')}`)}</circle><rect x="96" y="40" width="24" height="20" class="fa" opacity=".14"/>`;
 case 'way':return s+`<path class="i" d="M100 76V30"/><path class="i" d="M100 34h26l6 5-6 5h-26zM100 50H76l-6 5 6 5h24z"/><path class="fa" d="M100 34h26l6 5-6 5h-26z" opacity=".3"/>`;
 }
 return s+`<path class="d" d="${path}" stroke-dasharray="2 4"/>`+walker();
};
M.ray=(v,r)=>{
 let s=`<circle cx="36" cy="22" r="7" class="fa"/>${ground(84)}`;
 const photon=(p,d,b=0,c='fi')=>`<path class="d" d="${p}" opacity=".5"/><circle r="2.6" class="${c}">${mo(p,d,`begin="${b}s"`)}</circle>`;
 const eye=`<path class="i" d="M164 46c4-6 14-6 18 0-4 6-14 6-18 0z"/><circle cx="173" cy="46" r="2.4" class="fi"/>`;
 switch(v){
 case 'refract':return `<rect x="84" y="20" width="36" height="64" rx="3" class="d"/><rect x="84" y="20" width="36" height="64" rx="3" class="fa" opacity=".1"/><path class="d" d="M24 30L84 46L120 58L180 74" opacity=".5"/><circle r="2.6" class="fi">${mo('M24 30L84 46L120 58L180 74',2.6,`keyPoints="0;.4;.6;1" ${kt('0;.3;.7;1')}`)}</circle>`;
 case 'ies':return `<path class="i" d="M92 14h16l-3 8h-10z"/><path class="fa" opacity=".16" d="M95 22L54 84H146L105 22z"/><ellipse cx="100" cy="84" rx="30" ry="4" class="fa" opacity=".5"><animate attributeName="rx" values="26;34;26" dur="3s" ${R}/></ellipse><ellipse cx="100" cy="84" rx="14" ry="2.4" class="fi" opacity=".8"/>`;
 case 'gi':return s+`<rect x="150" y="20" width="10" height="64" class="fa" opacity=".8"/><path class="fa" opacity=".12" d="M150 30L60 84H150Z"/>`+photon('M36 22L120 84L150 52L70 84',3);
 case 'ss':return `<rect x="30" y="16" width="140" height="68" rx="4" class="a" stroke-dasharray="3 3"/><circle cx="60" cy="36" r="6" class="fa"/>${ground(76,30,170)}`+photon('M60 36L110 76L150 40',2.6)+photon('M60 36L170 60L200 70',2.6,-1.2,'fd');
 case 'nee':return s+eye+photon('M36 22L84 84L130 50L164 46',3)+`<path class="a" d="M84 84L36 22M130 50L36 22" stroke-dasharray="2 3" opacity=".7"/>`;
 case 'rr':return s+eye+photon('M36 22L80 84L120 40L164 46',3)+`<path class="d" d="M36 22L130 84L150 70" opacity=".5"/><path class="a" d="M146 66l8 8M154 66l-8 8"/>`;
 }
 const n=v==='path'?3:v==='multi'?1:1;
 let bounces=v==='multi'?'M36 22L70 84L120 30L150 84L164 46':v==='rt'?'M164 46L100 70L36 22':'M36 22L96 84L164 46';
 s+=eye+photon(bounces,v==='multi'?4:2.6);
 if(v==='path'){for(let k=0;k<3;k++){const x1=50+r()*60,x2=90+r()*60,y2=24+r()*30;s+=photon(`M36 22L${f1(x1)} 84L${f1(x2)} ${f1(y2)}L164 46`,3,f1(-k),'fd');}}
 if(v==='rt')s+=`<rect x="96" y="40" width="20" height="20" class="d"/><path class="d" d="M106 40v20M96 50h20"/><circle cx="100" cy="70" r="10" class="i"/>`;
 return s;
};
M.shadowcast=(v)=>{
 const g=`<defs><radialGradient id="U-s" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#eee8d5"/><stop offset=".6" stop-color="#93a1a1"/><stop offset="1" stop-color="#073642"/></radialGradient><radialGradient id="U-p"><stop offset="0" stop-color="#002b36" stop-opacity=".75"/><stop offset=".6" stop-color="#002b36" stop-opacity=".45"/><stop offset="1" stop-color="#002b36" stop-opacity="0"/></radialGradient></defs>`;
 let s=g+`<path class="d" d="M18 78H182"/>`;
 const T=5,lx='60;140;60',sx='126;74;126';
 const light=v==='area'?`<rect y="10" width="34" height="6" rx="3" class="fa">${an('x','43;123;43',T,kt('0;.5;1','.45 0 .55 1;.45 0 .55 1'))}</rect>`:`<circle cy="14" r="5" class="fa">${an('cx',lx,T,kt('0;.5;1','.45 0 .55 1;.45 0 .55 1'))}</circle>`;
 const shRx=v==='area'||v==='soft'?30:v==='contact'?12:20,shO=v==='contact'?1:.9;
 const shadow=v==='bias'?`<ellipse cy="78" rx="18" ry="3.5" fill="url(#U-p)">${an('cx',sx.split(';').map(x=>+x+14).join(';'),T,kt('0;.5;1','.45 0 .55 1;.45 0 .55 1'))}</ellipse>`:`<ellipse cy="78" rx="${shRx}" ry="${v==='contact'?2.5:4.5}" fill="url(#U-p)" opacity="${shO}">${an('cx',v==='contact'?'100;100;100':sx,T,kt('0;.5;1','.45 0 .55 1;.45 0 .55 1'))}</ellipse>`;
 const obj=v==='capsule'?`<rect x="90" y="36" width="20" height="40" rx="10" fill="url(#U-s)"/>`:`<circle cx="100" cy="58" r="17" fill="url(#U-s)"/>`;
 s+=shadow+obj+light;
 if(v==='bias')s+=[0,1,2,3,4].map(k=>`<path class="fk" opacity=".5" d="M${88+k*5} 46l4 0l-6 24h-4z"/>`).join('');
 if(v==='rt')s+=`<path class="a" d="M100 14L83 58M100 14L117 58" stroke-dasharray="2 3" opacity=".6"/>`;
 if(v==='map')s+=`<g transform="translate(140 22)">${[0,1,2,3].map(i=>[0,1,2,3].map(j=>`<rect x="${i*7}" y="${j*7}" width="6" height="6" class="${(i==1||i==2)&&(j==1||j==2)?'fa':'fd'}"/>`).join('')).join('')}</g>`;
 return s;
};
M.sphere=(v)=>{
 const id='U-g';
 const stops={pbr:['#eee8d5','#93a1a1','#073642'],coat:['#eee8d5','#d33682','#073642'],sheen:['#073642','#073642','#d33682'],sss:['#eee8d5','#cb4b16','#073642'],emit:['#eee8d5','var(--acc)','var(--acc)'],ibl:['#eee8d5','#93a1a1','#073642'],fresnel:['#073642','#073642','#eee8d5'],trans:['#eee8d5','#2aa198','#073642'],wear:['#93a1a1','#586e75','#073642'],ao:['#eee8d5','#93a1a1','#073642']}[v]||['#eee8d5','#93a1a1','#073642'];
 const surf=(extra)=>`<path class="i" d="M24 78H176"/>${extra}`;
 if(v==='brdf'||v==='ggx'||v==='ms'){
  if(v==='brdf')return surf(`<path class="d" d="M100 78V20" stroke-dasharray="2 3"/><path class="i" d="M40 28L100 78"/><path class="fa" opacity=".22" d="M100 78C120 30 168 20 150 46S118 74 100 78z">${tf('rotate','-8 100 78;8 100 78;-8 100 78',4)}</path><path class="a" d="M100 78L152 30"/>`);
  let z='M24 78';for(let x=24;x<=176;x+=8)z+=`L${x+4} ${70+((x/8)%3)*3}L${x+8} 78`;
  const p=v==='ms'?'M60 20L82 74L94 70L130 20':'M60 20L84 72L140 20';
  return `<path class="i" d="${z}"/><path class="d" d="${p}" opacity=".5"/><circle r="2.6" class="fa">${mo(p,2.4)}</circle>`;
 }
 if(v==='rm'||v==='lookdev'){const xs=v==='rm'?[70,130]:[56,100,144];return `<defs>${xs.map((x,k)=>`<radialGradient id="U-g${k}" cx=".35" cy=".3" r="${k===0?'.9':'.6'}"><stop offset="0" stop-color="#eee8d5"/><stop offset="${k===0?'.5':'.25'}" stop-color="${['#93a1a1','#93a1a1','#586e75'][k]}"/><stop offset="1" stop-color="#002b36"/></radialGradient>`).join('')}</defs>`+xs.map((x,k)=>`<circle cx="${x}" cy="50" r="${v==='rm'?24:18}" fill="url(#U-g${k})"/>`).join('');}
 let s=`<defs><radialGradient id="${id}" cx=".35" cy=".32" r=".75" fx=".3" fy=".3">${an('fx','.25;.6;.25',6)}${an('fy','.28;.4;.28',6)}<stop offset="0" stop-color="${stops[0]}"/><stop offset=".55" stop-color="${stops[1]}"/><stop offset="1" stop-color="${stops[2]}"/></radialGradient></defs>`;
 if(v==='ao')s+=`<path class="d" d="M24 82H176"/><ellipse cx="100" cy="82" rx="30" ry="4" class="fk" opacity=".8"/>`;
 if(v==='specocc')s+=`<path class="i" d="M40 20L80 84H120L160 20"/>`;
 if(v==='emit')s+=`<circle cx="100" cy="50" r="40" class="fa" opacity=".12"/><circle cx="100" cy="50" r="32" class="fa" opacity=".16"/>`;
 s+=`<circle cx="100" cy="50" r="28" fill="url(#${id})"/>`;
 if(v==='coat')s+=`<ellipse cx="90" cy="38" rx="6" ry="3" class="fi" transform="rotate(-30 90 38)"/>`;
 if(v==='aniso')s+=`<ellipse cx="100" cy="50" rx="26" ry="3" class="fi" opacity=".7">${tf('rotate','-20 100 50;20 100 50;-20 100 50',5)}</ellipse>`;
 if(v==='film')s+=`<defs><linearGradient id="U-f" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d33682"/><stop offset=".35" stop-color="#b58900"/><stop offset=".65" stop-color="#2aa198"/><stop offset="1" stop-color="#6c71c4"/>${tf('rotate','0 .5 .5;360 .5 .5',8)}</linearGradient></defs><circle cx="100" cy="50" r="28" fill="url(#U-f)" opacity=".45"/>`;
 if(v==='fresnel'||v==='sheen')s+=`<circle cx="100" cy="50" r="27" class="a" stroke-width="2" opacity=".7"/>`;
 if(v==='wear')s+=`<path class="fk" opacity=".55" d="M84 40l10 4M108 60l8-6M96 66l12 2M78 54l6 6"/>`;
 if(v==='ibl')s+=`<path class="fi" opacity=".6" d="M82 36h8v10h-8zM94 36h8v10h-8z"/>`;
 if(v==='bent')s+=[[-1,0],[-.7,-.7],[0,-1],[.7,-.7],[1,0]].map(([x,y])=>`<path class="a" d="M${f1(100+x*28)} ${f1(50+y*28)}l${f1((x+.4)*10)} ${f1((y-.3)*10)}"/>`).join('');
 if(v==='sss'||v==='trans')s+=`<circle cx="134" cy="22" r="5" class="fa"/>`;
 return s;
};
M.reflect=(v)=>{
 const obj='M60 56V30L72 22L84 30V56M100 56V18H116V56M128 56L142 34L156 56';
 let s=`<path class="i" d="M20 56H180"/><path class="i" d="${obj}"/>`;
 const mir=`<g transform="translate(0 112) scale(1 -1)" opacity=".38"><path class="${v==='gloss'?'d':'i'}" d="${obj}" ${v==='gloss'?'stroke-width="5"':''}/>${tf('translate','0 0;1.5 0;0 0',2.4,'additive="sum"')}</g>`;
 switch(v){
 case 'ssr':return s+`<rect x="40" y="10" width="100" height="84" rx="3" class="a" stroke-dasharray="3 3"/><defs><clipPath id="U-k"><rect x="40" y="56" width="100" height="40"/></clipPath></defs><g clip-path="url(#U-k)">${mir}</g>`;
 case 'wet':return `<path class="d" d="M20 70H180"/><path class="i" d="M90 70V40l12-8 12 8v30"/><ellipse cx="102" cy="80" rx="40" ry="7" class="d"/><defs><clipPath id="U-w"><ellipse cx="102" cy="80" rx="40" ry="7"/></clipPath></defs><g clip-path="url(#U-w)" opacity=".5"><path class="i" d="M90 70V100l12 8 12-8V70"/></g>`;
 case 'box':return `<path class="i" d="M40 20H160V84H40z"/><path class="d" d="M40 20L64 36H136L160 20M64 36V70H136V36M40 84L64 70M160 84L136 70"/><circle cx="100" cy="54" r="5" class="fa"/>${ring(100,54,5,30,3)}`;
 case 'hybrid':return s+mir+[0,1,2].map(k=>`<rect x="${20+k*54}" y="60" width="50" height="4" rx="2" class="${k===1?'fa':'fd'}"/>`).join('');
 case 'planar':return s+mir+`<rect x="20" y="56" width="160" height="34" class="fa" opacity=".06"/>`;
 }
 return s+mir+(v==='rt'?`<path class="a" d="M150 20L120 56L86 30" stroke-dasharray="2 3"/>`:'');
};
M.fog=(v)=>{
 const ridge=(y,a)=>`M0 ${y}Q40 ${y-14+a} 80 ${y-4}T160 ${y-8}T200 ${y}V100H0Z`;
 let s='';
 if(v==='sky'||v==='sun')s+=`<circle cx="140" cy="${v==='sun'?30:62}" r="10" class="fa">${v==='sky'?an('cy','70;30;70',8):''}</circle><circle cx="140" cy="30" r="22" class="fa" opacity=".14">${v==='sky'?an('cy','70;30;70',8):''}</circle>`;
 if(v==='cloud')s+=[0,1,2].map(k=>`<g>${tf('translate',`${-40-k*30} 0;240 0`,14+k*4,`begin="${-k*5}s"`)}<path class="fi" opacity="${.5-k*.12}" d="M0 ${26+k*12}a8 8 0 0 1 14-6a10 10 0 0 1 18 2a7 7 0 0 1 2 14H2a6 6 0 0 1-2-10z"/></g>`).join('');
 if(v==='rays'||v==='media')s+=[0,1,2].map(k=>`<path class="fi" opacity="0" d="M${54+k*26} 0L${70+k*26} 0L${110+k*30} 100L${84+k*30} 100Z">${an('opacity','.05;.18;.05',3+k,`begin="${-k}s"`)}</path>`).join('');
 s+=[0,1,2].map(k=>v==='aerial'?`<path d="${ridge(46+k*16,k*6)}" class="fi" opacity="${[.14,.3,.55][k]}"/><path d="${ridge(46+k*16,k*6)}" class="fk" opacity="${[.55,.45,.3][k]}"/>`:`<path d="${ridge(58+k*14,k*6)}" class="fk" opacity=".7"/>`).join('');
 if(v==='height')s+=`<rect x="0" y="66" width="200" height="34" class="fi" opacity=".12"/><rect x="0" y="78" width="200" height="22" class="fi" opacity=".12"><animate attributeName="y" values="78;74;78" dur="4s" ${R}/></rect>`;
 if(v==='froxel'){s+=`<path class="d" d="M20 50L180 14M20 50L180 86"/>`;for(let k=1;k<5;k++){const x=20+k*40,h=(x-20)/160*36;s+=`<path class="d" d="M${x} ${f1(50-h)}V${f1(50+h)}"/>`;for(let j=-2;j<=2;j++)s+=`<path class="d" opacity=".5" d="M20 50L180 ${f1(50+j*18)}"/>`;}s+=`<rect x="98" y="38" width="22" height="12" class="fa" opacity=".3"><animate attributeName="opacity" values=".1;.4;.1" dur="2.4s" ${R}/></rect>`;}
 
 return s;
};
M.ocean=(v)=>{
 const wave=(y,A,L,ex='')=>{let p='';for(let x=-L;x<=200+L;x+=4)p+=(p?'L':'M')+x+' '+f1(y+A*Math.sin(x/L*2*Math.PI));return `<path class="${ex||'i'}" d="${p}">${tf('translate',`0 0;${-L} 0`,L/14)}</path>`;};
 switch(v){
 case 'rain':{let s=`<path class="d" d="M20 80H180"/>`;for(let k=0;k<14;k++){const x=24+k*11,d=.7+(k%4)*.15;s+=`<path class="fi" opacity=".7" d="M${x} 0l-2 10"><animateTransform attributeName="transform" type="translate" values="0 -10;-12 80" dur="${d}s" ${R} begin="${f1(-k*.11)}s"/></path>`;}for(let k=0;k<4;k++)s+=`<ellipse cx="${40+k*38}" cy="80" rx="2" ry=".8" class="a" opacity="0">${an('rx','2;12',1.2,`begin="${f1(k*.3)}s"`)}${an('opacity','.9;0',1.2,`begin="${f1(k*.3)}s"`)}</ellipse>`;return s;}
 case 'caustic':{let s='';for(let k=0;k<6;k++)s+=`<path class="a" opacity=".55" d="M${10+k*34} 10C${30+k*34} 40 ${-10+k*34} 60 ${14+k*34} 90">${an('d',`M${10+k*34} 10C${30+k*34} 40 ${-10+k*34} 60 ${14+k*34} 90;M${10+k*34} 10C${-6+k*34} 40 ${30+k*34} 60 ${14+k*34} 90;M${10+k*34} 10C${30+k*34} 40 ${-10+k*34} 60 ${14+k*34} 90`,3+k*.4)}</path><path class="d" d="M0 ${16+k*14}C60 ${6+k*14} 120 ${30+k*14} 200 ${12+k*14}">${an('d',`M0 ${16+k*14}C60 ${6+k*14} 120 ${30+k*14} 200 ${12+k*14};M0 ${16+k*14}C60 ${30+k*14} 120 ${4+k*14} 200 ${18+k*14};M0 ${16+k*14}C60 ${6+k*14} 120 ${30+k*14} 200 ${12+k*14}`,3.6+k*.3)}</path>`;return s;}
 case 'cloth':{let s='';for(let k=0;k<7;k++){const x=40+k*20;s+=`<path class="${k%2?'d':'i'}" d="M${x} 16Q${x+6} 50 ${x} 86">${an('d',`M${x} 16Q${x+8} 50 ${x+2} 86;M${x} 16Q${x-8} 50 ${x-2} 86;M${x} 16Q${x+8} 50 ${x+2} 86`,2.4,`begin="${f1(-k*.2)}s"`)}</path>`;}return `<path class="i" d="M36 16H164"/>`+s;}
 case 'erode':return `<path class="i" d="M10 40Q60 30 100 46T190 40"/><path class="d" d="M10 60Q60 52 100 66T190 62"/><path class="a" stroke-width="2.4" d="M30 16C50 40 90 50 100 70S150 88 180 90" stroke-dasharray="190" stroke-dashoffset="190">${an('stroke-dashoffset','190;0;0',4,kt('0;.8;1'))}</path>`;
 case 'shore':return `<path class="fd" opacity=".5" d="M0 60L200 86V100H0Z"/><g>${tf('translate','30 0;0 0;30 0',4,kt('0;.5;1','.45 0 .55 1;.45 0 .55 1'))}<path class="i" d="M-20 50Q30 44 70 54T150 60"/><path class="fa" opacity=".18" d="M70 54Q110 62 150 60L160 74L70 66Z"/></g>`;
 case 'under':return wave(26,3,50)+[0,1,2].map(k=>`<path class="fi" opacity="0" d="M${50+k*40} 28L${62+k*40} 28L${70+k*46} 100L${48+k*46} 100Z">${an('opacity','.04;.16;.04',3+k)}</path>`).join('')+`<circle cx="120" cy="70" r="2" class="fi" opacity=".6">${an('cy','90;30',4)}</circle>`;
 case 'fft':return [3,8,14,10,6,4,2].map((h,k)=>`<rect x="${130+k*7}" y="${30-h}" width="4" height="${h}" class="fa"/>`).join('')+wave(58,6,60)+wave(68,3,24,'d');
 case 'foam':return wave(50,8,70)+`<g>${tf('translate','0 0;-70 0',5)}${[17.5,87.5,157.5,227.5].map(x=>[0,4,8,-4].map(dx=>`<circle cx="${x+dx}" cy="${42-Math.abs(dx)*.3}" r="1.6" class="fi"/>`).join('')).join('')}</g>`+wave(66,4,40,'d');
 }
 return wave(46,7,70)+wave(60,4,42,'d')+wave(72,3,30,'d');
};
M.lens=(v,r)=>{
 switch(v){
 case 'bokeh':return Array.from({length:9},(_,k)=>{const x=30+r()*140,y=20+r()*60,rr=6+r()*12;return `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(rr)}" class="${k%3?'fi':'fa'}" opacity="${f1(.12+r()*.2)}">${an('cy',`${f1(y)};${f1(y-6)};${f1(y)}`,4+k%3)}</circle>`;}).join('');
 case 'bloom':return `<circle cx="100" cy="50" r="38" class="fa" opacity=".1">${an('r','32;42;32',3)}</circle><circle cx="100" cy="50" r="22" class="fa" opacity=".22"/><circle cx="100" cy="50" r="10" class="fi"/>`;
 case 'flare':return `<circle cx="50" cy="28" r="9" class="fi"/><circle cx="50" cy="28" r="20" class="fa" opacity=".15"/>`+[[86,44,6],[110,55,10],[136,67,4],[160,78,14]].map(([x,y,rr],k)=>`<circle cx="${x}" cy="${y}" r="${rr}" class="${k%2?'a':'fa'}" opacity="${k%2?.6:.2}"/>`).join('')+`<path class="fi" opacity=".4" d="M10 28H90"/>`;
 case 'ca':return `<g style="mix-blend-mode:screen"><circle cx="97" cy="50" r="22" fill="#dc3226" opacity=".75"/><circle cx="100" cy="50" r="22" fill="#859900" opacity=".75"/><circle cx="103" cy="50" r="22" fill="#268bd2" opacity=".75">${an('cx','103;106;103',3)}</circle></g>`;
 case 'vig':return `<defs><radialGradient id="U-v"><stop offset=".45" stop-color="#002b36" stop-opacity="0"/><stop offset="1" stop-color="#002b36" stop-opacity=".85"/></radialGradient></defs><path class="i" d="M30 70Q70 40 100 60T170 50"/><circle cx="130" cy="34" r="8" class="fa"/><rect width="200" height="100" fill="url(#U-v)"><animate attributeName="opacity" values=".6;1;.6" dur="4s" ${R}/></rect>`;
 case 'blur':return `<path class="fa" opacity=".25" d="M40 44H120V56H40Z"/><path class="fa" opacity=".4" d="M80 44H124V56H80Z"/><circle cx="128" cy="50" r="6" class="fi"/>`;
 case 'halation':return `<circle cx="100" cy="50" r="26" fill="#dc3226" opacity=".25"/><circle cx="100" cy="50" r="18" fill="#dc3226" opacity=".25"/><rect x="88" y="38" width="24" height="24" rx="3" class="fi"/>`;
 case 'hdr':return `<path class="d" d="M24 80H176"/><path class="a" d="M130 20V84" stroke-dasharray="3 3"/>`+[6,10,16,24,30,26,20,16,14,18,22,14,8].map((h,k)=>`<rect x="${30+k*11}" y="${80-h*1.8}" width="8" height="${h*1.8}" rx="2" class="${30+k*11>130?'fa':'fd'}"/>`).join('');
 case 'exp':return `<rect x="30" y="18" width="140" height="64" rx="6" class="i"/><rect x="30" y="18" width="140" height="64" rx="6" class="fi">${an('opacity','.5;.05;.05;.5',5,kt('0;.3;.7;1'))}</rect><path class="i" d="M40 70Q80 46 110 60T160 50"/>`;
 case 'scan':return `<circle cx="100" cy="56" r="14" class="fd"/>`+[0,1,2,3,4,5,6].map(k=>{const a=Math.PI*(1+k/6);return `<rect x="${f1(100+Math.cos(a)*50-5)}" y="${f1(56+Math.sin(a)*40-3)}" width="10" height="7" rx="2" class="${k===3?'fa':'i'}"><animate attributeName="opacity" values="1;.3;1" dur="3s" begin="${f1(k*.4)}s" ${R}/></rect>`;}).join('');
 case 'photo':return `<path class="i" d="M40 24V16h12M160 24V16h-12M40 76v8h12M160 76v8h-12"/><path class="d" d="M50 70Q90 44 120 60T152 52"/><circle cx="126" cy="36" r="6" class="fa"/><rect width="200" height="100" class="fi" opacity="0">${an('opacity','0;0;.6;0',3,kt('0;.8;.82;.9'))}</rect>`;
 case 'dof':return `<defs><filter id="U-b"><feGaussianBlur stdDeviation="3"/></filter></defs><circle cx="50" cy="56" r="14" class="fd" filter="url(#U-b)"/><circle cx="150" cy="44" r="12" class="fd" filter="url(#U-b)"/><circle cx="100" cy="50" r="16" class="fa"/>`;
 }
 let blades='';for(let k=0;k<6;k++){blades+=`<path class="${k%2?'d':'i'}" d="M100 50L${f1(100+Math.cos(k*Math.PI/3)*30)} ${f1(50+Math.sin(k*Math.PI/3)*30)}L${f1(100+Math.cos((k+1)*Math.PI/3)*30)} ${f1(50+Math.sin((k+1)*Math.PI/3)*30)}"/>`;}
 return `<circle cx="100" cy="50" r="36" class="i"/><g>${tf('rotate','0 100 50;60 100 50',6)}${blades}</g><circle cx="100" cy="50" r="10" class="fa">${an('r','6;14;6',4)}</circle>`;
};
M.pixels=(v,r)=>{
 const G=(x0,y0,cols,rows,sz,fn)=>{let s='';for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){const o=fn(i,j);if(o)s+=`<rect x="${x0+i*sz}" y="${y0+j*sz}" width="${sz-1}" height="${sz-1}" class="${o.c||'fi'}" opacity="${o.o==null?1:o.o}">${o.a||''}</rect>`;}return s;};
 const edge=(i,j,cols,rows)=>(i+.5)/cols-(1-(j+.5)/rows);
 const stair=(x0=20,soft=false)=>G(x0,10,16,8,10,(i,j)=>{const t=edge(i,j,16,8);if(t>.06)return {o:.85};if(soft&&t>-.06)return {o:f1(.25+(t+.06)*5),c:'fa'};if(!soft&&t>0)return {o:.85};return null;});
 const leaf=(cx,hard)=>{let s='';for(let i=0;i<8;i++)for(let j=0;j<8;j++){const x=(i-3.5)/3.5,y=(j-3.5)/3.5,d=x*x/(.9)+y*y/(.45)*(1-.3*x);const inside=d<1;const near=Math.abs(d-1)<.35;if(hard&&inside)s+=`<rect x="${cx-40+i*10}" y="${10+j*10}" width="9" height="9" class="fi" opacity=".85"/>`;if(!hard&&(inside||near))s+=`<rect x="${cx-40+i*10}" y="${10+j*10}" width="9" height="9" class="${inside&&!near?'fi':'fa'}" opacity="${inside&&!near?.85:f1(Math.max(.15,.8-Math.abs(d-1)*2))}"/>`;}return s;};
 const dots=(n,fn)=>{let s='';for(let k=0;k<n;k++)s+=fn(k);return s;};
 switch(v){
 case 'aa':return G(20,10,8,8,10,(i,j)=>edge(i,j,8,8)>0?{o:.85}:null)+`<path class="d" d="M102 10V90"/>`+G(108,10,8,8,10,(i,j)=>{const t=edge(i,j,8,8);if(t>.1)return {o:.85};if(t>-.1)return {o:f1(.2+(t+.1)*3.2),c:'fa'};return null;});
 case 'taa':return stair(20,true)+dots(4,k=>`<path class="a" d="M-3 0h6M0-3v6" transform="translate(${[96,99,97,100][k]} ${[46,48,44,49][k]})"><animate attributeName="opacity" values="0;1;0" dur="1.2s" begin="${f1(k*.3)}s" ${R}/></path>`);
 case 'taau':case 'up':return G(20,10,8,4,20,(i,j)=>({o:f1(.12+((i*7+j*3)%5)*.12),a:an('opacity',`${f1(.12+((i*7+j*3)%5)*.12)};0;0;${f1(.12+((i*7+j*3)%5)*.12)}`,4,kt('0;.4;.9;1'))}))+G(20,10,16,8,10,(i,j)=>({o:0,c:'fa',a:an('opacity',`0;0;${f1(.15+((i*5+j*7)%6)*.13)};0`,4,kt('0;.4;.5;1'))}));
 case 'fill':return stair(20)+`<rect x="20" y="10" width="160" height="10" class="fa" opacity=".35">${an('y','10;80;10',3)}</rect>`;
 case 'stable':return G(20,24,16,2,10,(i,j)=>({o:.85,a:an('opacity',`.85;${(i*3+j)%4?'.85':'.1'};.85`,f1(.3+((i*7)%5)*.1))}))+G(20,60,16,2,10,(i,j)=>({o:.85,c:'fa'}));
 case 'a2c':return leaf(100,false);
 case 'alpha':return leaf(60,true)+leaf(140,false);
 case 'mip':return [40,20,10,5].map((s2,k)=>{const x=24+[0,52,86,108][k];return G(x,20+(40-s2)/2,40/s2,40/s2,s2,(i,j)=>({o:(i+j)%2?.85:.25,c:k===0?'fi':'fa'}));}).join('');
 case 'grain':{const sh=`<defs><linearGradient id="U-gr"><stop offset="0" stop-color="#eee8d5" stop-opacity=".05"/><stop offset="1" stop-color="#eee8d5" stop-opacity=".45"/></linearGradient><filter id="U-gn"><feTurbulence type="fractalNoise" baseFrequency=".95" numOctaves="2" seed="3"><animate attributeName="seed" values="1;9;3;7" dur=".5s" calcMode="discrete" ${R}/></feTurbulence><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .7 0"/><feComposite in2="SourceGraphic" operator="in"/></filter></defs>`;return sh+`<rect x="24" y="14" width="152" height="72" rx="6" fill="url(#U-gr)"/><rect x="24" y="14" width="152" height="72" rx="6" fill="#eee8d5" filter="url(#U-gn)" opacity=".35"/>`;}
 case 'noise':return `<defs><filter id="U-nz"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .9 0"/><feComposite in2="SourceGraphic" operator="in"/></filter></defs><rect x="50" y="20" width="100" height="60" rx="10" fill="#073642"/><rect x="50" y="20" width="100" height="60" rx="10" fill="#eee8d5" filter="url(#U-nz)" opacity=".25"/><rect x="50" y="20" width="100" height="60" rx="10" class="d"/>`;
 case 'blue':return `<path class="d" d="M100 12V88"/>`+dots(70,k=>`<rect x="${f1(22+r()*72)}" y="${f1(14+r()*70)}" width="2" height="2" class="fi" opacity=".8"/>`)+dots(70,k=>{const i=k%10,j=Math.floor(k/10);return `<rect x="${f1(108+i*7+r()*3)}" y="${f1(16+j*10+r()*4)}" width="2" height="2" class="fa"/>`;});
 case 'flicker':return G(30,20,14,6,10,(i,j)=>({o:.25,a:(i*5+j*3)%7===0?an('opacity','.25;.9;.25;.25',f1(.4+((i+j)%4)*.15)):''}));
 case 'spec':return `<circle cx="100" cy="50" r="30" class="fd"/>`+dots(14,k=>{const a=r()*Math.PI*2,d=r()*26;const x=f1(100+Math.cos(a)*d),y=f1(50+Math.sin(a)*d);return `<path class="fi" d="M${x} ${f1(y-3)}L${f1(+x+.8)} ${y}L${x} ${f1(+y+3)}L${f1(x-.8)} ${y}Z"><animate attributeName="opacity" values="0;1;0" dur="${f1(.4+r()*.8)}s" begin="${f1(-r())}s" ${R}/></path>`;});
 case 'vrs':return G(30,10,7,4,20,(i,j)=>((i>=2&&i<=4&&j>=1&&j<=2)?null:{o:.18}))+G(70,30,12,8,5,(i,j)=>({o:.7,c:(i+j)%3?'fi':'fa'}));
 case 'over':return [0,1,2,3].map(k=>`<rect x="${50+k*16}" y="${20+k*6}" width="70" height="46" rx="4" class="fa" opacity=".22"/>`).join('');
 case 'voxel':return G(50,20,10,6,10,(i,j)=>{const d=Math.hypot(i-4.5,(j-2.5)*1.6);return d<4.2?{o:f1(.95-d*.15),c:d<2?'fa':'fi'}:null;});
 case 'hzb':return [32,16,8,4].map((s2,k)=>G(26+[0,72,112,138][k],18,Math.round(64/s2),Math.round(64/s2),s2,(i,j)=>({o:f1(.2+((i+j*3+k)%4)*.18)}))).join('');
 case 'ghost':return [0,1,2,3].map(k=>`<rect y="38" width="22" height="22" rx="4" class="fi" opacity="${f1(.15+k*.25)}">${an('x','30;150;30',4,`begin="${f1(-k*.12)}s"`)}</rect>`).join('');
 case 'disocc':return `<rect x="40" y="30" width="120" height="40" class="fd" opacity=".5"/><rect y="30" width="26" height="40" class="fa" opacity=".45">${an('x','60;94;60',3)}</rect><rect y="26" width="26" height="48" rx="4" class="fi">${an('x','86;120;86',3)}</rect>`;
 case 'mv':{let s='';for(let i=0;i<8;i++)for(let j=0;j<4;j++){const x=36+i*18,y=22+j*18,a=Math.atan2(j-1.5,i-3.5)+1.6;s+=`<path class="${(i+j)%3?'d':'a'}" d="M${x} ${y}l${f1(Math.cos(a)*8)} ${f1(Math.sin(a)*8)}"/>`;}return s;}
 case 'denoise':return `<defs><clipPath id="U-n"><rect x="0" y="0" height="100"><animate attributeName="width" values="0;200;200;0" dur="5s" ${R} ${kt('0;.45;.9;1')}/></rect></clipPath><linearGradient id="U-d"><stop offset="0" stop-color="var(--acc)"/><stop offset="1" stop-color="#eee8d5" stop-opacity=".2"/></linearGradient></defs>`+Array.from({length:80},()=>`<rect x="${f1(30+r()*140)}" y="${f1(20+r()*60)}" width="2" height="2" class="fi" opacity="${f1(r())}"/>`).join('')+`<rect x="30" y="20" width="140" height="60" rx="4" fill="url(#U-d)" clip-path="url(#U-n)"/>`;
 case 'texel':return G(26,24,6,6,8,(i,j)=>({o:(i+j)%2?.85:.2}))+G(110,24,12,12,4,(i,j)=>({o:(i+j)%2?.85:.2,c:'fa'}));
 case 'snap':return `<path class="d" d="M40 34H160" stroke-width="3" opacity=".4"/><path class="i" d="M40 66H160"/><path class="a" d="M30 30v8M30 62v8"/>`;
 }
 return stair();
};
M.mesh=(v,r)=>{
 const globe=(cx,cy,R,n,anim=true,c='i')=>{let s=`<circle cx="${cx}" cy="${cy}" r="${R}" class="${c}"/>`;for(let k=1;k<n;k++){const y=cy-R+2*R*k/n,w=Math.sqrt(R*R-(y-cy)**2);s+=`<path class="d" d="M${f1(cx-w)} ${f1(y)}H${f1(cx+w)}"/>`;}for(let k=0;k<n;k++){const ph=k/n;s+=`<ellipse cx="${cx}" cy="${cy}" ry="${R}" rx="${R}" class="d">${anim?an('rx',`${f1(R*Math.abs(Math.cos(ph*Math.PI)))};${f1(R*Math.abs(Math.cos((ph+.5)*Math.PI)))};${f1(R*Math.abs(Math.cos((ph+1)*Math.PI)))}`,6):''}</ellipse>`;}return s;};
 switch(v){
 case 'lod':return globe(50,50,26,8)+globe(112,50,18,5)+globe(158,50,11,3);
 case 'imp':return globe(64,50,26,7)+`<path class="d" d="M110 50h14" stroke-dasharray="2 3"/><rect x="132" y="24" width="44" height="52" rx="3" class="a"/><circle cx="154" cy="50" r="16" class="fd"/>`;
 case 'inst':return [0,1,2,3,4].map(k=>globe(36+k*32,50,12,4,true,k===2?'a':'i')).join('');
 case 'hlod':return [0,1,2,3,4,5].map(k=>`<rect x="${30+(k%3)*16}" y="${34+Math.floor(k/3)*16}" width="12" height="12" rx="2" class="i"/>`).join('')+`<path class="d" d="M88 50h20" stroke-dasharray="2 3"/><rect x="118" y="34" width="44" height="28" rx="4" class="a"/>`;
 case 'meshlet':case 'ms':{let s='';for(let i=0;i<8;i++)for(let j=0;j<4;j++){const x=36+i*16,y=18+j*16,pi=Math.floor(i/2)+Math.floor(j/2)*4,c=pi%3===0?'fa':'fd',cull=v==='ms'&&pi%4===1;s+=`<g${cull?'':''}>${cull?an('opacity','1;1;.05;.05;1',4,kt('0;.3;.4;.85;1')):''}<path class="${c}" opacity=".5" d="M${x} ${y}h15l-15 15z"/><path class="${c}" opacity=".3" d="M${x+15} ${y}v15h-15z"/></g>`;}return s+`<rect x="36" y="18" width="128" height="64" class="d"/>`;}
 case 'normal':return `<path class="i" d="M24 70H176"/>`+[0,1,2,3,4,5,6,7].map(k=>{const x=34+k*19,a=Math.sin(k*1.2)*.5;return `<path class="a" d="M${x} 70l${f1(Math.sin(a)*16)} ${f1(-Math.cos(a)*16)}"/>`;}).join('')+`<path class="d" d="M24 70Q40 60 52 70T86 68T120 72T176 70" opacity=".6"/>`;
 case 'pom':return [0,1,2,3].map(k=>`<path class="${k?'d':'i'}" opacity="${1-k*.2}" d="M30 ${36+k*10}L170 ${30+k*10}">${tf('translate',`0 0;${-6+k*4} 0;0 0`,4)}</path>`).join('');
 case 'disp':case 'blend':{let s='';for(let j=0;j<5;j++){let p='';for(let i=0;i<=16;i++){const x=20+i*10,y=40+j*10+Math.sin(i*.8+j)*(v==='disp'?6:2);p+=(i?'L':'M')+x+' '+f1(y);}s+=`<path class="${j===2?'a':'d'}" d="${p}"/>`;}return s+(v==='blend'?`<path class="fi" d="M80 58L90 36L114 32L126 58Z"/><path class="fa" opacity=".3" d="M70 58H136V62H70Z"/>`:'');}
 case 'tri':return `<path class="i" d="M100 22L136 40V72L100 90L64 72V40Z"/><path class="d" d="M64 40L100 58L136 40M100 58V90"/><path class="a" d="M100 58V14M100 58L60 80M100 58L148 80"/>`;
 case 'snow':return `<path class="i" d="M20 84L70 30L100 56L130 24L182 84"/><path class="fi" d="M58 43L70 30L84 43L76 41L70 46L64 41Z"/><path class="fi" d="M118 37L130 24L144 38L136 36L130 42L124 37Z"/>`;
 case 'sil':return `<path class="d" d="M100 18L130 30L142 56L126 80L96 86L66 74L58 46L74 24Z"/><circle cx="100" cy="52" r="34" class="a"><animate attributeName="opacity" values="0;1;0" dur="4s" ${R}/></circle>`;
 }
 return globe(100,50,32,8);
};
M.frustum=(v)=>{
 const objs=[[80,40],[110,64],[134,28],[150,56],[170,40],[60,80],[90,18],[176,80],[124,48]];
 let s=`<rect x="16" y="42" width="20" height="16" rx="3" class="i"/><circle cx="38" cy="50" r="5" class="i"/><circle cx="38" cy="50" r="2" class="fa"/>`;
 if(v==='fov')return s+`<path class="fa" opacity=".14" d="M42 50L190 34V66Z">${an('d','M42 50L190 34V66Z;M42 50L190 6V94Z;M42 50L190 34V66Z',5,kt('0;.5;1','.45 0 .55 1;.45 0 .55 1'))}</path><path class="a" d="M42 50L190 34M42 50L190 66">${an('d','M42 50L190 34M42 50L190 66;M42 50L190 6M42 50L190 94;M42 50L190 34M42 50L190 66',5,kt('0;.5;1','.45 0 .55 1;.45 0 .55 1'))}</path><rect x="120" y="44" width="12" height="12" rx="2" class="fi"/><rect x="150" y="22" width="10" height="10" rx="2" class="fd"/>`;
 if(v==='csm')return s+`<path class="d" d="M42 50L180 12M42 50L180 88"/>`+[[42,80,.35],[80,124,.22],[124,180,.12]].map(([a,b,o])=>{const ha=(a-42)/138*38,hb=(b-42)/138*38;return `<path class="fa" opacity="${o}" d="M${a} ${f1(50-ha)}L${b} ${f1(50-hb)}V${f1(50+hb)}L${a} ${f1(50+ha)}Z"/>`;}).join('');
 const N=20,T=6;
 objs.forEach(([x,y])=>{const o=[];for(let i=0;i<=N;i++){const ang=-14*Math.cos(i/N*2*Math.PI)*Math.PI/180;const a=Math.atan2(y-50,x-42)-ang;o.push(Math.abs(a)<.27?1:.15);}s+=`<rect x="${x-4}" y="${y-4}" width="8" height="8" rx="2" class="fi">${an('opacity',o.join(';'),T)}</rect>`;});
 return s+`<g>${tf('rotate',Array.from({length:N+1},(_,i)=>f1(-14*Math.cos(i/N*2*Math.PI))+' 42 50').join(';'),T)}<path class="fa" opacity=".1" d="M42 50L190 10V90Z"/><path class="a" d="M42 50L190 10M42 50L190 90"/></g>`;
};
M.tree=(v,r)=>{
 if(v==='grass'){let s=ground(86);for(let k=0;k<26;k++){const x=22+k*6.2,h=22+r()*30;s+=`<path class="${k%5?'i':'a'}" d="M${f1(x)} 86q2 ${f1(-h/2)} ${f1(r()*8-2)} ${f1(-h)}">${tf('rotate',`-4 ${f1(x)} 86;5 ${f1(x)} 86;-4 ${f1(x)} 86`,f1(2+r()),`begin="${f1(-k*.15)}s"`)}</path>`;}return s;}
 if(v==='hair'){let s='';for(let k=0;k<14;k++){const x=50+k*7;s+=`<path class="${k%4?'i':'a'}" opacity=".8" d="M${x} 16C${x+10} 40 ${x-10} 60 ${x+6} 86">${an('d',`M${x} 16C${x+10} 40 ${x-10} 60 ${x+6} 86;M${x} 16C${x-6} 40 ${x+12} 60 ${x-4} 86;M${x} 16C${x+10} 40 ${x-10} 60 ${x+6} 86`,3,`begin="${f1(-k*.1)}s"`)}</path>`;}return s;}
 let br='',leaves='';
 const grow=(x,y,a,len,d)=>{if(d>5||len<5){leaves+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(2+r()*2.5)}" class="${r()>.7?'fa':'fi'}" opacity="${v==='glow'?f1(.5+r()*.5):.75}"/>`;return;}const x2=x+Math.cos(a)*len,y2=y+Math.sin(a)*len;br+=`<path class="${d<2?'i':'d'}" stroke-width="${f1(Math.max(.8,3-d*.5))}" d="M${f1(x)} ${f1(y)}L${f1(x2)} ${f1(y2)}"/>`;grow(x2,y2,a-.35-r()*.3,len*.72,d+1);grow(x2,y2,a+.3+r()*.3,len*.7,d+1);};
 grow(100,90,-Math.PI/2,26,0);
 const glow=v==='glow'?`<circle cx="130" cy="26" r="10" class="fa"/><circle cx="130" cy="26" r="40" class="fa" opacity=".1"/>`:'';
 if(v==='grow')return `<g stroke-dasharray="60" stroke-dashoffset="60">${an('stroke-dashoffset','60;0;0',5,kt('0;.7;1'))}${br}</g><g opacity="0">${an('opacity','0;0;1;1',5,kt('0;.6;.75;1'))}${leaves}</g>${ground(90)}`;
 return glow+`<g>${tf('rotate','-1.5 100 90;2 100 90;-1.5 100 90',4)}${br}${leaves}</g>${ground(90)}`;
};
M.budget=(v,r)=>{
 const base=`<path class="d" d="M20 82H180"/>`;
 if(v==='dur')return [100,160,240,360].map((ms,k)=>`<rect x="40" y="${22+k*16}" width="${ms/360*120}" height="6" rx="3" class="fd"/><circle cy="${25+k*16}" r="4" class="${k===1?'fa':'fi'}">${an('cx',`40;${40+ms/360*120};${40+ms/360*120}`,f1(ms/1000*4+.8),kt('0;'+f1(ms/1000*4/(ms/1000*4+.8))+';1','.2 .8 .2 1;0 0 1 1'))}</circle>${txt(28,28+k*16,ms,7,'t td','text-anchor="end"')}`).join('');
 if(v==='pace')return `<path class="d" d="M20 34H180M20 70H180"/>`+Array.from({length:9},(_,k)=>`<path class="a" d="M${28+k*18} 28v12"/>`).join('')+[0,12,40,48,80,96,124,130,160].map(x=>`<path class="i" d="M${28+x} 64v12"/>`).join('');
 if(v==='slo')return `<rect x="30" y="40" width="140" height="18" rx="9" class="d"/><rect x="30" y="40" height="18" rx="9" class="fa">${an('width','140;40;140',6,kt('0;.9;1'))}</rect>${txt(30,32,'error budget',8,'t td')}`;
 if(v==='slice')return base+`<rect x="30" y="28" width="120" height="14" rx="4" class="fd" opacity=".45"/>`+[0,1,2,3].map(k=>`<rect x="${30+k*40}" y="54" width="28" height="14" rx="4" class="fa" opacity="0">${an('opacity','0;1;1;0',4,`begin="${f1(k*.5)}s" ${kt('0;.05;.85;1')}`)}</rect>`).join('')+`<path class="a" d="M150 20V76" stroke-dasharray="3 3"/>`;
 const N=14;let bars='';
 for(let k=0;k<N*2;k++){const kk=k%N;let h=24+((kk*37)%17);if(v==='hitch'&&kk===8)h=68;if(v==='frame'||v==='kbps'||v==='prof')h=20+((kk*13)%26);const x=24+k*12;const over=h>46;
  if(v==='prof'){bars+=`<rect x="${x}" y="${82-h}" width="8" height="${h*.5}" class="fa"/><rect x="${x}" y="${82-h*.5}" width="8" height="${h*.5}" class="fi" opacity=".6"/>`;}
  else bars+=`<rect x="${x}" y="${82-h}" width="8" height="${h}" rx="2" class="${over?'fa':'fi'}" opacity="${over?1:.55}"/>`;}
 return base+`<g>${tf('translate','0 0;-168 0',7)}${bars}</g><path class="a" d="M20 36H180" stroke-dasharray="4 3"/>`+(v==='frame'?txt(178,30,'16.7 ms',8,'t','text-anchor="end"'):'');
};
M.hist=(v,r)=>{
 if(v==='anom'||v==='obs'){let p='M24 60';for(let x=30;x<=176;x+=6){const y=v==='anom'&&x>=120&&x<=126?22:56+Math.sin(x*.3)*6+Math.sin(x*.11)*4;p+=`L${x} ${f1(y)}`;}
  if(v==='anom')return `<path class="d" d="M24 82H176"/><path class="i" d="${p}" stroke-dasharray="400" stroke-dashoffset="400">${an('stroke-dashoffset','400;0;0',4,kt('0;.8;1'))}</path><circle cx="123" cy="22" r="8" class="a" opacity="0">${an('opacity','0;0;1;1',4,kt('0;.6;.65;1'))}</circle>`;
  return `<rect x="22" y="18" width="48" height="64" rx="4" class="d"/>`+[0,1,2,3,4].map(k=>`<rect x="28" y="${26+k*10}" width="${30-k%2*10}" height="3" rx="1.5" class="fi" opacity=".6"/>`).join('')+`<rect x="76" y="18" width="48" height="64" rx="4" class="d"/><path class="a" d="M80 64L90 52L100 58L110 36L120 42"/><rect x="130" y="18" width="48" height="64" rx="4" class="d"/>`+[0,1,2,3].map(k=>`<rect x="${136+k*6}" y="${28+k*12}" width="${30-k*6}" height="6" rx="2" class="${k?'fd':'fa'}"/>`).join('');}
 if(v==='prop'){let s='';for(let k=0;k<30;k++){const x=30+r()*140,y=20+r()*60;s+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="2.4" class="fd"><animate attributeName="class" values="fd;fa" dur="4s" begin="${f1(k*.12)}s" fill="freeze"/>${an('opacity','.3;1;1;.3',4,`begin="${f1(k*.12)}s" ${kt('0;.05;.9;1')}`)}</circle>`;}return s;}
 const hs=[4,12,26,40,46,40,30,22,15,10,7,5,4,3,2.5,2];
 const cut=v==='low'?12:12;
 return `<path class="d" d="M20 82H182"/>`+hs.map((h,k)=>`<rect x="${24+k*10}" y="${82-h*1.3}" width="8" height="${h*1.3}" rx="2" class="${k>=cut?'fa':'fi'}" opacity="${k>=cut?1:.5}"/>`).join('')+`<path class="a" d="M142 14V84" stroke-dasharray="3 3"/>${txt(146,22,v==='low'?'1% low':'p99',8,'t')}`;
};
M.lanes=(v,r)=>{
 const lane=(y)=>`<path class="d" d="M24 ${y}H180" opacity=".5"/>`;
 const blocks=(y,n,c,dur,len=[18,30],gap=6,b=0)=>{let s='',x=0;for(let k=0;k<n;k++){const w=len[0]+((k*13)%(len[1]-len[0]));s+=`<rect x="${x}" y="${y-5}" width="${w}" height="10" rx="3" class="${typeof c==='function'?c(k):c}"/>`;x+=w+gap;}return `<g>${tf('translate',`0 0;${-x/2} 0`,dur,`begin="${b}s"`)}<g transform="translate(24 0)">${s}</g></g>`;};
 const clip=`<defs><clipPath id="U-l"><rect x="24" y="0" width="156" height="100"/></clipPath></defs>`;
 switch(v){
 case 'cpu':return clip+lane(36)+lane(66)+txt(10,39,'CPU',7,'t td')+txt(10,69,'GPU',7,'t td')+`<g clip-path="url(#U-l)">${blocks(36,20,'fa',6,[14,24],2)}${blocks(66,12,'fd',6,[10,18],22)}</g>`;
 case 'planes':return clip+`<path class="d" d="M24 30H180"/><path class="d" d="M24 66H180" stroke-width="14" opacity=".15"/>`+txt(24,22,'control',7,'t td')+txt(24,86,'data',7,'t td')+`<circle cx="60" cy="30" r="3" class="fa">${an('opacity','1;.2;1',2)}</circle><path class="a" d="M60 33V58" stroke-dasharray="2 3" opacity=".6"/><g clip-path="url(#U-l)">${blocks(66,30,'fi',4,[4,8],4)}</g>`;
 case 'io':return clip+lane(50)+`<g clip-path="url(#U-l)">${blocks(50,12,k=>k%2?'fa':'d',6,[10,30],1)}</g>`;
 case 'batch':return [0,1,2,3,4].map(k=>`<path class="d" d="M30 ${20+k*15}C80 ${20+k*15} 80 50 120 50"/><circle r="2.4" class="fi">${mo(`M30 ${20+k*15}C80 ${20+k*15} 80 50 120 50`,2,`begin="${f1(-k*.15)}s"`)}</circle>`).join('')+`<rect x="122" y="42" width="40" height="16" rx="5" class="fa"/>`;
 case 'async':return clip+lane(38)+lane(62)+`<g clip-path="url(#U-l)">${blocks(38,14,'fi',6,[16,26],12)}${blocks(62,14,'fa',6,[10,16],18,-1)}</g>`;
 case 'dpor':{let s=`<circle cx="100" cy="16" r="3" class="fi"/>`;const lv=[[60,140],[40,80,120,160]];s+=`<path class="d" d="M100 16L60 46M100 16L140 46"/>`;[[60,40],[60,80],[140,120],[140,160]].forEach(([a,b],k)=>s+=`<path class="${k===3?'d':'i'}" d="M${a} 46L${b} 78" ${k===3?'stroke-dasharray="2 3"':''}/><circle cx="${b}" cy="78" r="3" class="${k===3?'fd':'fi'}"/>`);s+=`<circle cx="60" cy="46" r="3" class="fi"/><circle cx="140" cy="46" r="3" class="fi"/><path class="a" d="M154 72l12 12M166 72l-12 12"/>`;return s;}
 case 'lockfree':return clip+lane(30)+lane(50)+lane(70)+[30,50,70].map((y,k)=>`<circle cy="${y}" r="4" class="${k===1?'fa':'fi'}">${an('cx',k===1?'30;170':k===0?'30;80;80;140':'30;30;110;170',4,k===1?'':kt(k===0?'0;.3;.7;1':'0;.4;.7;1'))}</circle>`).join('');
 case 'rg':return lane(36)+lane(64)+`<path class="a" d="M60 40v20M120 40v20" stroke-dasharray="2 3"/>${txt(64,54,'rely',7,'t td')}${txt(124,54,'guarantee',7,'t td')}<circle cy="36" r="4" class="fi">${an('cx','30;170',4)}</circle><circle cy="64" r="4" class="fa">${an('cx','30;170',4,'begin="-2s"')}</circle>`;
 }
 const n=v==='draw'?40:16,len=v==='draw'?[4,8]:[14,34];
 return clip+[28,46,64,82].map(lane).join('')+`<g clip-path="url(#U-l)">`+[28,46,64,82].map((y,k)=>blocks(y,n,i=>(i+k)%4===0?'fa':'fi',5+k,len,v==='state'?8:4,-k)).join('')+`</g>`;
};
M.cells=(v,r)=>{
 const row=(y,n,w,fn,x0)=>{let s='';const X=x0==null?100-n*w/2:x0;for(let k=0;k<n;k++){const o=fn(k);s+=`<rect x="${f1(X+k*w)}" y="${y}" width="${w-2}" height="${w-2}" rx="2.5" class="${o.c||'fd'}" opacity="${o.o==null?1:o.o}">${o.a||''}</rect>`;}return s;};
 switch(v){
 case 'index':return row(24,1,14,k=>({c:'fa'}),40)+`<path class="d" d="M47 38L36 54M47 38L58 54"/>`+row(54,2,14,k=>({c:'fi',o:.7}),29)+`<path class="a" d="M58 62C90 62 100 72 120 72" stroke-dasharray="2 3"/>`+row(66,6,12,k=>({c:k===2?'fa':'fd',o:k===2?1:.6}),96)+`<circle r="2.6" class="fi">${mo('M47 31L58 54C90 62 100 72 125 72',1.8)}</circle>`;
 case 'mono':return `<rect x="30" y="30" width="40" height="40" rx="8" class="fi" opacity=".85"/><path class="d" d="M80 50h16m-4-4l4 4-4 4"/>`+[0,1,2,3,4,5].map(k=>`<rect x="${106+(k%3)*22}" y="${30+Math.floor(k/3)*22}" width="18" height="18" rx="5" class="${k===2?'fa':'fi'}" opacity="${k===2?1:.6}"><animate attributeName="opacity" values="0;1;1;0" dur="4s" begin="${f1(k*.15)}s" ${R} ${kt('0;.15;.85;1')}/></rect>`).join('');
 case 'shard':return row(18,12,11,k=>({c:['fi','fa','fd'][k%3],o:.85}),34)+[0,1,2].map(b=>`<rect x="${36+b*46}" y="52" width="38" height="32" rx="6" class="gl2"/>`+[0,1,2,3].map(k=>`<rect x="${41+b*46+(k%2)*15}" y="${57+Math.floor(k/2)*13}" width="12" height="10" rx="2" class="${['fi','fa','fd'][b]}" opacity="0"><animate attributeName="opacity" values="0;0;.85;.85;0" dur="4s" ${R} ${kt(`0;${f1(.1+k*.12)};${f1(.16+k*.12)};.9;1`)}/></rect>`).join('')).join('');
 case 'dod':return row(28,12,12,k=>({c:'fi',o:.7}))+row(56,12,12,k=>({c:k%3===0?'fi':k%3===1?'fd':'fa',o:.7}))+`<rect y="26" width="38" height="14" rx="3" class="a">${an('x','26;138;26',4)}</rect>`;
 case 'pool':return row(40,10,14,k=>({c:'fd',a:`<animate attributeName="class" values="fd;fa;fd" dur="3s" begin="${f1(k*.3)}s" ${R}/>`}))+`<path class="d" d="M30 68H170"/>`;
 case 'cache':return row(30,8,16,k=>({c:'fd'}))+row(60,8,16,k=>({c:'fi',o:.4}))+`<rect y="58" width="62" height="16" rx="3" class="a">${an('x','34;98;34',3)}</rect>`;
 case 'zip':return row(30,10,14,k=>({c:'fi',o:.6}))+`<path class="a" d="M100 48v10m-4-4l4 5 4-5"/>`+row(66,4,14,k=>({c:'fa'}));
 case 'reg':return `<rect x="40" y="40" width="120" height="18" rx="4" class="d"/><rect x="40" y="40" height="18" rx="4" class="fa">${an('width','20;110;20',4)}</rect>`+row(70,8,14,k=>({c:'fi',o:k<5?.7:.2}));
 case 'perm':{let s='';for(let i=0;i<6;i++)for(let j=0;j<4;j++)s+=`<rect x="${46+i*18}" y="${16+j*18}" width="14" height="14" rx="3" class="${(i*j)%5===1?'fa':'fd'}" opacity="${f1(.4+((i+j)%3)*.2)}"/>`;return s;}
 case 'hazard':return row(50,8,16,k=>({c:k===4?'fa':'fd'}))+`<path class="i" d="M108 20v24m-4-6l4 6 4-6"/><path class="a" d="M108 76l6 2v4c0 3-3 5-6 6-3-1-6-3-6-6v-4z"/>`;
 case 'atom':return `<rect x="46" y="34" width="108" height="30" rx="8" class="a" stroke-dasharray="3 3"/>`+row(42,6,16,k=>({c:'fd',a:an('class','fd;fa;fa;fd',3,kt('0;.4;.8;1'))}),52);
 case 'float':return row(44,16,9,k=>({c:k===0?'fa':k<9?'fi':'fd',o:f1(.4+((k*7)%5)*.12)}),28);
 case 'compose':return [0,1,2].map(k=>`<rect y="38" width="30" height="24" rx="4" class="${k===1?'fa':'fi'}" opacity="${k===1?1:.7}">${an('x',`${30+k*50};${54+k*32};${54+k*32};${30+k*50}`,4,kt('0;.4;.8;1','.2 .8 .2 1;0 0 1 1;.4 0 .2 1'))}</rect>`).join('');
 case 'do':return `<rect x="70" y="20" width="60" height="44" rx="8" class="i"/><path class="i" d="M82 74h36M90 68v6M110 68v6"/><ellipse cx="100" cy="42" rx="12" ry="4" class="fa"/><path class="a" d="M88 42v8c0 2 5 4 12 4s12-2 12-4v-8"/>`+[30,170].map(x=>`<circle cx="${x}" cy="42" r="3" class="fi"/><path class="d" d="M${x} 42H${x<100?70:130}" stroke-dasharray="2 3"/>`).join('');
 case 'pg':return `<ellipse cx="70" cy="28" rx="20" ry="6" class="i"/><path class="i" d="M50 28v40c0 3 9 6 20 6s20-3 20-6V28"/><path class="a" d="M90 46C120 46 120 30 150 30M90 56C120 56 120 70 150 70"/><circle cx="150" cy="30" r="5" class="fa"/><circle cx="150" cy="70" r="5" class="fd"/>`;
 case 'many':return `<rect x="30" y="38" width="24" height="24" rx="5" class="fi"/><path class="d" d="M58 50H76"/>`+[0,1,2,3].map(k=>`<rect x="90" y="${16+k*18}" width="24" height="14" rx="4" class="fa" opacity="0">${an('opacity','0;1;1;0',4,`begin="${f1(k*.3)}s" ${kt('0;.1;.8;1')}`)}</rect>`).join('')+`<path class="d" d="M76 50L90 23M76 50L90 41M76 50L90 59M76 50L90 77"/>`;
 case 'linear':return `<rect x="40" y="40" width="20" height="20" rx="5" class="fd"/><rect y="40" width="20" height="20" rx="5" class="fa">${an('x','40;140;140;40',4,kt('0;.4;.9;1'))}</rect><rect x="140" y="40" width="20" height="20" rx="5" class="d" stroke-dasharray="2 2"/>`;
 case 'regalloc':return row(22,8,14,k=>({c:'fi',o:.5}))+row(64,4,22,k=>({c:'a'}))+[0,1,2,3].map(k=>`<path class="d" d="M${50+k*28} 34L${60+k*22} 62" stroke-dasharray="2 3"/>`).join('');
 case 'tok':return [0,1,2,3].map(k=>`<rect x="34" y="${18+k*17}" width="14" height="12" rx="3" class="${k===1?'fa':'fi'}" opacity="${1-k*.18}"/><rect x="56" y="${22+k*17}" width="${60-k*8}" height="4" rx="2" class="fd"/>`).join('');
 }
 return row(40,10,14,k=>({c:k===4?'fa':'fi',o:k===4?1:.5}));
};
M.probes=(v,r)=>{
 let s='';
 if(v==='surfel'){let p='M20 76Q100 20 180 76';s+=`<path class="i" d="${p}"/>`;for(let k=0;k<9;k++){const t=(k+.5)/9,x=20+160*t,y=76-56*4*t*(1-t)*.5-0,a=Math.atan2(-56*(1-2*t),80)*180/Math.PI;s+=`<ellipse cx="${f1(x)}" cy="${f1(y-2)}" rx="7" ry="2.4" class="fa" opacity=".6" transform="rotate(${f1(a*.6)} ${f1(x)} ${f1(y-2)})">${an('opacity','.3;.9;.3',3,`begin="${f1(-k*.3)}s"`)}</ellipse>`;}return s;}
 if(v==='scatter'||v==='litter'){for(let k=0;k<26;k++){const x=24+r()*152,y=30+r()*54;s+=v==='litter'?`<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="3" ry="1.4" class="${k%4?'fd':'fa'}" transform="rotate(${f1(r()*180)} ${f1(x)} ${f1(y)})"/>`:`<path class="${k%5?'i':'a'}" d="M${f1(x)} ${f1(y)}l3-6 3 6z" opacity="0">${an('opacity','0;1;1;0',5,`begin="${f1(k*.15)}s" ${kt('0;.05;.9;1')}`)}</path>`;}return ground(86)+s;}
 if(v==='restir'){for(let i=0;i<6;i++)for(let j=0;j<3;j++){const x=40+i*24,y=26+j*24;s+=`<circle cx="${x}" cy="${y}" r="3" class="fi" opacity=".6"/>`;}for(let k=0;k<5;k++){const i=k%5,x=40+i*24,y=50;s+=`<path class="a" d="M${x} ${y}L${x+24} ${y-24}" opacity="0">${an('opacity','0;1;0',2.4,`begin="${f1(k*.4)}s"`)}</path>`;}return s+`<circle cx="160" cy="16" r="5" class="fa"/>`;}
 if(v==='imp'){for(let k=0;k<40;k++){const a=r()*Math.PI*2,d=Math.pow(r(),2)*60;s+=`<circle cx="${f1(140+Math.cos(a)*d*1.2)}" cy="${f1(40+Math.sin(a)*d*.6)}" r="1.6" class="fi" opacity="${f1(.3+(1-d/60)*.7)}"/>`;}return s+`<circle cx="140" cy="40" r="6" class="fa"/>`;}
 s+=`<path class="d" d="M24 84H176M40 84V50H80V84M110 84V36H150V84"/>`;
 for(let i=0;i<7;i++)for(let j=0;j<3;j++){const x=34+i*22,y=26+j*22;s+=`<circle cx="${x}" cy="${y}" r="2.6" class="fa">${an('opacity','.3;1;.3',f1(2+((i+j)%3)*.6),`begin="${f1(-(i+j)*.3)}s"`)}</circle>`;}
 return s;
};
M.bvh=()=>`<rect x="26" y="14" width="148" height="72" rx="4" class="d"/><rect x="32" y="20" width="62" height="60" rx="3" class="d"/><rect x="104" y="20" width="64" height="60" rx="3" class="a"/><rect x="110" y="26" width="24" height="22" rx="2" class="d"/><rect x="138" y="44" width="26" height="30" rx="2" class="a"/><circle cx="150" cy="58" r="7" class="fa"/><circle cx="58" cy="44" r="8" class="fd"/><path class="i" d="M10 92L182 30" stroke-dasharray="3 3"/><circle r="2.6" class="fi">${mo('M10 92L150 41',2.4)}</circle>`;

/* Visual motifs, part 3: interface. */
const card=(x,y,w,h,c='i',rx=6)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" class="${c==='i'?'gl':c==='d'?'gl2':c}"/>`;
const bar=(x,y,w,c='fi',o=1,h=5)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h/2}" class="${c}" opacity="${o}"/>`;
const cursor=(path,d,ex='')=>`<g>${mo(path,d,ex)}<path d="M0 0L0 13L3.5 9.5L6 15L8 14L5.6 8.6L10 8.6Z" class="fi" stroke="#002b36" stroke-width=".8"/></g>`;
const phoneF=(x=76,y=10,w=48,h=80)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" class="gl"/><path d="M${x+9} ${y+.6}H${x+w-9}" stroke="rgba(238,232,213,.45)" stroke-width=".8" fill="none"/>`;
M.latency=(v)=>{
 const marks={limits:[['0.1 s',50],['1 s',100],['10 s',160]],doherty:[['400 ms',110]],felt:[['felt',80],['actual',150]]}[v]||[['',120]];
 let s=`<path class="d" d="M30 64H176"/>`+marks.map(([l,x])=>`<path class="a" d="M${x} 52v24" stroke-dasharray="2 2"/>${l?txt(x,46,l,8,'t td','text-anchor="middle"'):''}`).join('');
 if(v==='cold')s+=`<path class="i" d="M40 22v16M33 26l14 8M47 26l-14 8"/>`;
 if(v==='photon')s+=`<rect x="22" y="22" width="22" height="14" rx="7" class="i"/><rect x="152" y="18" width="30" height="20" rx="3" class="i"/>`;
 const end=v==='doherty'?110:v==='limits'?100:v==='felt'?150:v==='cold'?170:150;
 s+=`<circle cx="30" cy="64" r="4" class="fi"/>${ring(30,64,4,14,3)}<rect x="30" y="61" height="6" rx="3" class="fa">${an('width',`0;${end-30};${end-30}`,3,kt('0;.7;1','.4 0 .2 1;0 0 1 1'))}</rect>`;
 if(v==='felt')s+=`<rect x="30" y="72" height="4" rx="2" class="fi" opacity=".6">${an('width','0;50;50',3,kt('0;.35;1','.2 .8 .2 1;0 0 1 1'))}</rect>`;
 return s;
};
M.skeleton=(v)=>{
 const sh=`<defs><linearGradient id="U-sh" x1="0" x2="1"><stop offset="0" stop-color="#eee8d5" stop-opacity=".06"/><stop offset=".5" stop-color="#eee8d5" stop-opacity=".22"/><stop offset="1" stop-color="#eee8d5" stop-opacity=".06"/>${tf('translate','-1 0;1 0',1.6)}</linearGradient></defs>`;
 const sk=(o=1)=>`<g opacity="${o}"><rect x="52" y="16" width="96" height="36" rx="6" fill="url(#U-sh)"/><rect x="52" y="60" width="70" height="6" rx="3" fill="url(#U-sh)"/><rect x="52" y="72" width="88" height="6" rx="3" fill="url(#U-sh)"/><rect x="52" y="84" width="50" height="6" rx="3" fill="url(#U-sh)"/></g>`;
 switch(v){
 case 'empty':return `<rect x="56" y="18" width="88" height="64" rx="10" class="d" stroke-dasharray="4 4"/><circle cx="100" cy="44" r="10" class="a"/><path class="a" d="M100 39v10M95 44h10"/>`+bar(78,62,44,'fd');
 case 'result':return sh+`<g>${an('opacity','1;1;0;0;1',4,kt('0;.4;.5;.9;1'))}${sk()}</g><g opacity="0">${an('opacity','0;0;1;1;0',4,kt('0;.4;.5;.9;1'))}<rect x="52" y="16" width="96" height="36" rx="6" class="fa" opacity=".3"/><path class="fa" d="M58 52L82 30L100 44L114 34L142 52Z"/>${bar(52,60,70,'fi')}${bar(52,72,88,'fi',.6)}${bar(52,84,50,'fi',.6)}</g>`;
 case 'prog':return [0,1,2,3,4].map(k=>bar(40,16+k*14,120-k*14,k?'fi':'fa',0).replace('/>',`>${an('opacity','0;0;.8;.8;0',5,kt(`0;${f1(k*.12)};${f1(k*.12+.06)};.9;1`))}</rect>`)).join('');
 case 'cls':return `<rect x="52" y="12" width="96" height="76" rx="6" class="d"/><rect x="60" width="80" rx="3" class="fa" opacity=".4" y="20">${an('height','0;0;22;22;0',4,kt('0;.3;.4;.9;1'))}</rect><g>${tf('translate','0 0;0 0;0 24;0 24;0 0',4,kt('0;.3;.4;.9;1'))}${bar(60,24,80)}${bar(60,36,64,'fi',.6)}${bar(60,48,72,'fi',.6)}</g>`;
 case 'img':return `<rect x="50" y="16" width="100" height="56" rx="6" class="d" stroke-dasharray="3 3"/><rect x="50" y="16" width="100" height="56" rx="6" class="fa" opacity="0">${an('opacity','0;0;.35;.35;0',4,kt('0;.4;.55;.9;1'))}</rect>${bar(50,80,70,'fi',.6)}`;
 case 'states':return ['','','','','',''].map((_,k)=>`<rect x="${26+k*26}" y="30" width="22" height="40" rx="4" class="${k===2?'a':'d'}"/>${bar(30+k*26,38,14,k===4?'fa':'fi',.6,3)}`).join('');
 }
 return sh+sk();
};
M.optim=(v)=>{
 if(v==='ok')return `<circle cx="100" cy="50" r="24" class="a"/><path class="a" d="M88 50l8 8 16-17" stroke-width="2.6" stroke-dasharray="40" stroke-dashoffset="40">${an('stroke-dashoffset','40;0;0;40',3,kt('0;.3;.9;1','.2 .8 .2 1;0 0 1 1;0 0 1 1'))}</path>`;
 if(v==='ff')return `<rect x="40" y="58" width="56" height="22" rx="11" class="fi"/>${cursor('M60 20L66 66L60 20',4,kt('0;.5;1'))}<g opacity="0">${an('opacity','0;0;.45;.45;0',4,kt('0;.35;.45;.6;.7'))}<rect x="110" y="24" width="64" height="44" rx="6" class="a" stroke-dasharray="3 3"/>${bar(118,36,40,'fa')}${bar(118,48,30,'fa',.6)}</g>`;
 return `<rect x="34" y="40" width="64" height="22" rx="11" class="fi"/><path class="i" d="M118 50h14" stroke-dasharray="2 3"/>${cursor('M60 18L66 50L60 18',3,kt('0;.25;1'))}<circle cx="66" cy="51" r="11" class="fa" opacity="0">${an('opacity','0;0;1;1;0',3,kt('0;.24;.28;.9;1'))}</circle><path class="tk" d="M60 51l4 4 8-9" stroke="#002b36" stroke-width="2" fill="none" opacity="0">${an('opacity','0;0;1;1;0',3,kt('0;.25;.29;.9;1'))}</path><path class="i" d="M146 58a9 9 0 0 1 0-18a12 12 0 0 1 22 2a8 8 0 0 1 0 16z" opacity=".35">${an('opacity','.35;.35;1;1;.35',3,kt('0;.6;.7;.9;1'))}</path>`;
};
const bez=(p1x,p1y,p2x,p2y)=>`M40 84C${40+p1x*120} ${84-p1y*68} ${40+p2x*120} ${84-p2y*68} 160 16`;
M.curve=(v)=>{
 const ax=`<path class="d" d="M40 16V84H164"/>`;
 const B={out:[.2,.8,.2,1],in:[.4,0,1,1],ease:[.25,.1,.25,1],accel:[.5,0,.9,.4],decel:[.1,.6,.3,1],vel:[.05,.7,.3,1]}[v];
 if(B){return ax+`<path class="d" d="M40 84L160 16" stroke-dasharray="2 3"/><path class="a" d="${bez(...B)}"/><circle r="4" class="fi">${mo(bez(...B),2.4,`keyPoints="0;1;1" ${kt('0;.7;1')} calcMode="linear"`)}</circle><circle cy="94" r="3.5" class="fa">${an('cx','40;160;160',2.4,`keyTimes="0;.7;1" calcMode="spline" keySplines="${B.join(' ')};0 0 1 1"`)}</circle>`;}
 const P={tone:'M40 84C80 84 80 20 160 18',thermal:'M40 20H90C110 20 120 60 160 64',log:'M40 84C50 40 90 24 160 18',wave:'M40 80L70 56L80 70L110 40L120 56L150 22L160 36',clamp:'M40 70H70L130 30H160',retain:'M40 16C60 70 90 62 160 64',peak:'M40 60L70 52L90 22L110 58L140 50L160 30',hyst:'M40 76H110V24M150 24H80V76',sct:'M40 20H70V36H100V52H130V68H160V84',kano:'M40 84C80 84 120 70 160 16'}[v]||'M40 84L160 16';
 let s=ax+`<path class="a" d="${P}"/>`;
 if(v==='kano')s+=`<path class="d" d="M40 84L160 16"/><path class="i" d="M40 60C80 22 120 18 160 16" opacity=".6"/>`;
 if(v==='peak')s+=`<circle cx="90" cy="22" r="4" class="fa"/><circle cx="160" cy="30" r="4" class="fa"/>`;
 if(v==='hyst')s+=`<path class="a" d="M110 46l0 6m-3-3l3 4 3-4"/><path class="a" d="M80 56l0-6m-3 3l3-4 3 4"/>`;
 return s+`<circle r="4" class="fi">${mo(P,3)}</circle>`;
};
M.spring=(v)=>{
 const N=40,xs=[];for(let i=0;i<=N;i++){const t=i/N*3;xs.push(f1(130+(v==='int'&&i>N*.5?-20:0)-60*Math.exp(-t*1.6)*Math.cos(t*6.2)));}
 const zig=(x)=>{let p='M34 50';const n=10;for(let k=1;k<n;k++)p+=`L${f1(34+(x-40)*k/n)} ${k%2?44:56}`;return p+`L${x-10} 50`;};
 if(v==='over'){const ys=[];for(let i=0;i<=N;i++){const t=i/N*3;ys.push(f1(130-70*Math.exp(-t*2.2)*Math.cos(t*4.2)));}return `<path class="a" d="M130 20V80" stroke-dasharray="3 3"/>${ground(70,30,170)}<rect y="46" width="20" height="24" rx="5" class="fi">${an('x',ys.map(x=>f1(x-10)).join(';'),3)}</rect>`;}
 return `<path class="i" d="M30 30V70"/><path class="d" d="M${v==='int'?110:130} 24V76" stroke-dasharray="3 3"/>${v==='int'?'<path class="a" d="M130 24V76" stroke-dasharray="3 3"/>':''}<path class="i" d="${zig(130)}">${an('d',xs.map(zig).join(';'),3)}</path><circle cy="50" r="9" class="fa">${an('cx',xs.join(';'),3)}</circle>`;
};
M.stack=(v)=>{
 const panel=(y,h,c='i')=>card(46,y,108,h,c,6);
 switch(v){
 case 'tests':return [[30,14,140,72,'gl2'],[48,26,104,48,'gl'],[68,38,64,24,'a']].map(([x,y,w,h,c],k)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${8-k*2}" class="${c}"/><path class="a" d="M${x+w-14} ${y+8}l3 3 6-7" opacity="0">${an('opacity','0;0;1;1;0',4.5,kt(`0;${f1(.2+(2-k)*.2)};${f1(.25+(2-k)*.2)};.92;1`))}</path>`).join('')+txt(40,24,'end-to-end',7,'t td')+txt(56,36,'integration',7,'t td')+txt(100,53,'unit',8,'t','text-anchor="middle"');
 case 'hatch':return panel(20,40)+bar(56,30,60)+bar(56,42,40,'fi',.5)+`<g>${tf('rotate','0 132 60;-70 132 60;-70 132 60;0 132 60',4,kt('0;.3;.8;1'))}<path class="a" d="M112 60H132"/></g><rect x="112" y="62" width="20" height="22" rx="3" class="a" stroke-dasharray="2 2"/>`;
 case 'enh':case 'degrade':{const on=v==='enh';return [0,1,2].map(k=>`<rect x="${56-k*6}" y="${66-k*20}" width="${88+k*12}" height="16" rx="5" class="${k===0?'fi':'fa'}" opacity="${k===0?.8:.5}">${k?an('opacity',on?`0;0;.6;.6;0`:`.6;.6;0;0;.6`,5,kt(`0;${f1(.2+k*.15)};${f1(.3+k*.15)};.9;1`)):''}</rect>`).join('');}
 case 'acc':return [0,1,2].map(k=>`<g>${k?tf('translate',`0 0;0 0;0 22;0 22;0 0`,4,kt('0;.3;.4;.85;1')):''}${panel(16+k*22,18)}<path class="i" d="M142 ${23+k*22}l4 4 4-4"/></g>`).join('')+`<g opacity="0">${an('opacity','0;0;1;1;0',4,kt('0;.32;.42;.85;.95'))}${bar(56,40,60,'fa')}${bar(56,50,40,'fi',.5)}</g>`;
 case 'ctx':return panel(14,72,'d')+cursor('M80 40L80 40',4)+`<g opacity="0">${an('opacity','0;0;1;1;0',4,kt('0;.2;.28;.85;.95'))}<rect x="88" y="44" width="60" height="38" rx="6" class="fk"/><rect x="88" y="44" width="60" height="38" rx="6" class="i"/>${[0,1,2].map(k=>bar(96,52+k*10,40-k*8,k?'fi':'fa',.8)).join('')}</g>`;
 case 'offload':return `<circle cx="60" cy="40" r="16" class="d"/>${[0,1,2].map(k=>`<circle r="3" class="fa">${mo(`M60 40Q100 ${10+k*10} 130 ${40+k*12}`,2.4,`begin="${f1(-k*.6)}s"`)}</circle>`).join('')}${card(120,30,50,48)}`;
 case 'context':return [0,1,2].map(k=>`${card(24,18+k*24,40,16,'d',4)}<path class="d" d="M64 ${26+k*24}C90 ${26+k*24} 90 50 112 50"/><circle r="2.4" class="fa">${mo(`M64 ${26+k*24}C90 ${26+k*24} 90 50 112 50`,2,`begin="${f1(-k*.4)}s"`)}</circle>`).join('')+card(112,34,40,32,'a',8)+`<path class="d" d="M152 50h20"/>`;
 }
 return `<g>${tf('translate','0 0;0 0;0 26;0 26;0 0',4,kt('0;.3;.4;.85;1'))}${panel(56,18)}</g>${panel(14,18)}${bar(56,21,50)}${panel(34,18,'a')}${bar(56,41,40)}<g opacity="0">${an('opacity','0;0;1;1;0',4,kt('0;.32;.45;.85;.92'))}${bar(66,58,60,'fa')}${bar(66,68,40,'fi',.5)}</g>`;
};
M.scent=(v)=>{
 const ends=[[170,18],[170,40],[170,62],[170,84]];
 const P=e=>`M30 50C80 50 90 ${e[1]} ${e[0]} ${e[1]}`;
 let s=`<circle cx="30" cy="50" r="5" class="fi"/>`;
 switch(v){
 case 'golden':return s+ends.map((e,k)=>`<path class="${k===1?'a':'d'}" d="${P(e)}" ${k===1?'stroke-width="3"':''}/>`).join('')+`<circle r="3" class="fi">${mo(P(ends[1]),2.6)}</circle>`;
 case 'crumbs':{const p=P(ends[2]);let t=s+`<path class="d" d="${p}"/>`;for(let k=1;k<7;k++){t+=`<circle r="2.4" class="fa"><animateMotion path="${p}" dur="1s" fill="freeze" keyPoints="${f1(k/7)};${f1(k/7)}" keyTimes="0;1" calcMode="linear"/>${an('opacity','.2;1;.2',2.8,`begin="${f1(k*.25)}s"`)}</circle>`;}return t;}
 case 'jtbd':return `<circle cx="40" cy="60" r="8" class="d"/><path class="fa" d="M160 30l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/><path class="a" d="M50 58C90 50 110 40 150 34" stroke-dasharray="3 4"/><circle r="4" class="fi">${mo('M40 60C90 50 110 40 156 34',3)}</circle>`;
 case 'exec':case 'eval':return `<path class="i" d="M20 64H82V92M118 92V64H180"/><path class="a" d="M82 64Q100 ${v==='exec'?52:76} 118 64" stroke-dasharray="40" stroke-dashoffset="40">${an('stroke-dashoffset','40;0;0;40',4,kt('0;.5;.85;1'))}</path><circle cx="50" cy="58" r="5" class="fi"/><circle cx="150" cy="58" r="5" class="${v==='exec'?'fa':'fd'}"/>`;
 case 'forage':return [[50,30],[110,64],[160,30]].map(([x,y])=>[0,1,2,3].map(k=>`<circle cx="${x+(k%2)*8-4}" cy="${y+Math.floor(k/2)*8-4}" r="2.6" class="fa" opacity=".7"/>`).join('')).join('')+`<path class="d" d="M24 70C40 40 50 30 50 30S80 70 110 64S150 30 160 30" stroke-dasharray="2 4"/><circle r="4" class="fi">${mo('M24 70C40 40 50 30 50 30S80 70 110 64S150 30 160 30',5)}</circle>`;
 }
 const hi=v==='agency'||v==='choice'?-1:1;
 s+=ends.map((e,k)=>`<path class="d" d="${P(e)}"/><circle cx="${e[0]}" cy="${e[1]}" r="3.5" class="${k===1?'fa':'fd'}"/>`).join('');
 if(hi<0)return s+ends.map((e,k)=>`<path class="a" d="${P(e)}" opacity="0">${an('opacity','0;1;1;0;0',6,`begin="${f1(k*1.5)}s" ${kt('0;.05;.2;.25;1')}`)}</path>`).join('');
 return s+`<path class="a" d="${P(ends[1])}" stroke-dasharray="4 6">${an('stroke-dashoffset','20;0',1)}</path>`;
};
M.fitts=(v)=>{
 switch(v){
 case 'target':case 'touch':return `<rect x="72" y="22" width="56" height="56" rx="10" class="a" stroke-dasharray="3 3"/><rect x="72" y="22" width="56" height="56" rx="10" class="fa" opacity=".08"/><circle cx="100" cy="50" r="9" class="fi"/>${v==='touch'?`<circle r="12" class="fd" opacity=".7">${mo('M150 84L118 60L150 84',3,kt('0;.5;1'))}</circle>`:txt(100,92,'44 pt',8,'t td','text-anchor="middle"')}`;
 case 'steer':return `<path class="d" d="M24 30H120V70H176" stroke-width="16" opacity=".22"/><path class="d" d="M24 30H120V70H176"/>${cursor('M24 26H116V66H172',3.6)}`;
 case 'prefetch':return `${bar(40,30,60,'fi')}${cursor('M60 80L66 34L66 34L60 80',4,kt('0;.3;.8;1'))}<rect x="120" y="22" width="56" height="56" rx="6" class="d"/><rect x="120" y="22" height="56" rx="6" class="fa" opacity=".25">${an('width','0;0;56;56;0',4,kt('0;.3;.6;.9;1'))}</rect>`;
 case 'intent':return `${card(30,20,50,60,'d')}${bar(38,30,34,'fa')}${card(86,20,70,50,'i')}<path class="fa" opacity=".14" d="M72 34L86 20V70Z"/>${cursor('M60 32L100 40',2.6)}`;
 case 'pointer':return `<circle cx="66" cy="50" r="18" class="fd"/><circle cx="66" cy="50" r="5" class="fa"/>${cursor('M134 44L134 44',2)}<circle cx="138" cy="50" r="3" class="fa" opacity=".5"/>`;
 }
 return `<circle cx="30" cy="50" r="4" class="fi"/><circle cx="84" cy="50" r="16" class="fa" opacity=".35"/><circle cx="170" cy="50" r="5" class="fa"/>${cursor('M30 50L80 46L30 50L166 46L30 50',4,kt('0;.18;.45;.82;1','.2 .8 .2 1;.4 0 .2 1;.5 0 .3 1;.4 0 .2 1'))}`;
};
M.hick=(v)=>{
 if(v==='seven')return [0,1,2].map(g=>`<rect x="${30+g*50}" y="36" width="42" height="28" rx="7" class="d"/>`+[0,1,2].slice(0,g===1?2:3).map(k=>`<circle cx="${42+g*50+k*9}" cy="50" r="3.2" class="${g===1&&k===0?'fa':'fi'}"/>`).join('')).join('');
 if(v==='serial')return [0,1,2,3,4,5].map(k=>bar(60,16+k*12,80,(k===0||k===5)?'fa':'fi',(k===0||k===5)?1:.25,6)).join('');
 if(v==='load')return [0,1,2,3,4,5,6].map(k=>`<rect x="${70+(k%2)*6}" y="${78-k*10}" width="60" height="8" rx="4" class="${k>4?'fa':'fi'}" opacity="${k>4?1:.6}">${k>4?tf('rotate',`0 100 ${82-k*10};${k%2?3:-3} 100 ${82-k*10};0 100 ${82-k*10}`,1.6):''}</rect>`).join('');
 const n=6;let s=`<circle cx="36" cy="50" r="5" class="fi"/>`;for(let k=0;k<n;k++){const y=16+k*13.6;s+=`<path class="d" d="M41 50C80 50 90 ${y} 130 ${f1(y)}"/><circle cx="134" cy="${f1(y)}" r="4" class="fd"/><circle cx="134" cy="${f1(y)}" r="4" class="fa" opacity="0">${an('opacity','0;1;0',3,`begin="${f1(k*.5)}s" ${kt('0;.08;.16')}`)}</circle>`;}
 return s;
};
M.grid=(v,r)=>{
 const cols=(n=6,x0=30,w=140,o=.12)=>{let s='';const cw=w/n;for(let k=0;k<n;k++)s+=`<rect x="${f1(x0+k*cw+2)}" y="12" width="${f1(cw-4)}" height="76" class="fa" opacity="${o}"/>`;return s;};
 switch(v){
 case 'eight':return [8,16,24,32].map((g,k)=>`<rect x="${40}" y="${16+k*18}" width="${g*3}" height="10" rx="3" class="${k===1?'fa':'fi'}" opacity=".8"/>`).join('')+`<path class="d" d="M40 12V88"/>`+[0,1,2,3,4,5,6,7,8,9,10,11,12].map(k=>`<path class="d" d="M${40+k*12} 88v-${k%2?3:6}"/>`).join('');
 case 'space':return card(30,14,140,72,'d')+card(76,38,48,24,'fi',5);
 case 'align':return `<path class="a" d="M50 10V90" stroke-dasharray="3 3"/>`+[0,1,2,3].map(k=>`<rect y="${16+k*18}" width="${100-k*18}" height="10" rx="3" class="fi" opacity=".75">${an('x',`${50+(k%2?10:-6)};50;50;${50+(k%2?10:-6)}`,4,kt('0;.3;.8;1','.2 .8 .2 1;0 0 1 1;.4 0 .2 1'))}</rect>`).join('');
 case 'rhythm':return [0,1,2,3,4].map(k=>card(30+k*30,30,22,40,k===2?'a':'i',4)).join('');
 case 'stable':return [0,1,2,3].map(k=>`<g>${tf('translate',k===1?'0 0;0 0;0 0':'0 0;0 0;0 0',3)}${card(40,14+k*18,120,14,k===1?'a':'d',4)}${bar(48,18+k*18,40+k*10,'fi',.6)}</g>`).join('')+`<rect x="128" width="24" height="6" rx="3" class="fa" y="22">${an('opacity','.3;1;.3',1.2)}</rect>`;
 case 'dense':return cols(3,24,70,.0)+[0,1,2,3].map(k=>bar(28,20+k*18,60,'fi',.6,8)).join('')+[0,1,2,3,4,5,6,7,8,9].map(k=>bar(110,14+k*7.4,60,'fi',.6,4)).join('');
 case 'max':return `<rect x="16" y="14" width="168" height="72" rx="4" class="d"/><path class="a" d="M60 20H140M60 16v8M140 16v8"/>`+[0,1,2,3].map(k=>bar(60,36+k*12,80-k%2*20,'fi',.7)).join('');
 case 'gutter':return cols(4,30,140,.2)+[1,2,3].map(k=>`<rect x="${30+k*35-2}" y="12" width="4" height="76" class="fa" opacity=".9"/>`).join('');
 case 'bento':return card(30,14,64,72,'fa',8).replace('class="fa"','class="fa" opacity=".35"')+card(100,14,70,34,'i',8)+card(100,52,32,34,'i',8)+card(138,52,32,34,'d',8);
 case 'table':return [0,1,2,3,4].map(k=>`<path class="d" d="M30 ${22+k*14}H170"/>`).join('')+[0,1,2,3].map(j=>[0,1,2].map(i=>bar(36+i*46,27+j*14,30-((i+j)%3)*6,i===2?'fa':'fi',j===0?1:.5,4)).join('')).join('');
 case 'layout':case 'flip':{const A=[[30,14],[100,14],[30,52],[100,52]],B=[[100,52],[30,14],[100,14],[30,52]];return A.map((a,k)=>`<rect width="64" height="32" rx="6" class="${k===0?'fa':'i'}" opacity="${k===0?.5:1}">${an('x',`${a[0]};${a[0]};${B[k][0]};${B[k][0]};${a[0]}`,5,kt('0;.3;.45;.85;1','0 0 1 1;.2 .8 .2 1;0 0 1 1;.4 0 .2 1'))}${an('y',`${a[1]};${a[1]};${B[k][1]};${B[k][1]};${a[1]}`,5,kt('0;.3;.45;.85;1','0 0 1 1;.2 .8 .2 1;0 0 1 1;.4 0 .2 1'))}</rect>`).join('')+(v==='flip'?`<rect x="100" y="52" width="64" height="32" rx="6" class="a" stroke-dasharray="2 3"/>`:'');}
 case 'facet':return [0,1,2].map(k=>`<rect x="${30+k*36}" y="14" width="30" height="12" rx="6" class="${k===1?'fa':'d'}"/>`).join('')+[0,1,2,3,4,5].map(k=>`<rect x="${30+(k%3)*48}" y="${34+Math.floor(k/3)*28}" width="42" height="22" rx="4" class="i">${k%2?an('opacity','1;1;.15;.15;1',4,kt('0;.3;.4;.9;1')):''}</rect>`).join('');
 case 'md':return card(26,14,52,72,'d')+[0,1,2,3].map(k=>bar(32,22+k*16,36,k===1?'fa':'fi',k===1?1:.5,6)).join('')+card(84,14,90,72,'i')+`<rect x="92" y="22" width="74" height="28" rx="4" class="fa" opacity=".3"/>`+bar(92,58,60)+bar(92,68,44,'fi',.5);
 case 'map':return [0,1,2,3].map(k=>`<circle cx="${60+(k%2)*28}" cy="${34+Math.floor(k/2)*28}" r="10" class="${k===2?'a':'d'}"/>`).join('')+[0,1,2,3].map(k=>`<circle cx="${128+(k%2)*18}" cy="${38+Math.floor(k/2)*18}" r="5" class="${k===2?'fa':'fi'}"/>`).join('');
 case 'explain':return card(30,14,64,72,'d')+card(106,14,64,72,'d')+bar(40,24,40,'fa')+[0,1,2,3,4,5].map(k=>bar(40,36+k*7,44-((k*7)%12),'fi',.5,3)).join('')+bar(116,24,30,'fa')+`<rect x="116" y="38" width="44" height="22" rx="4" class="fi" opacity=".6"/>`+bar(116,68,30,'fi',.5,3);
 case 'rtable':return `<g>${an('opacity','1;1;0;0;1',5,kt('0;.4;.5;.9;1'))}${[0,1,2].map(j=>[0,1,2,3].map(i=>bar(30+i*36,26+j*16,28,i?'fi':'fa',.6,5)).join('')).join('')}</g><g opacity="0">${an('opacity','0;0;1;1;0',5,kt('0;.4;.5;.9;1'))}${[0,1].map(j=>card(70,14+j*38,60,32,'i',5)+[0,1,2].map(i=>bar(78,22+j*38+i*8,40-i*8,i?'fi':'fa',.6,4)).join('')).join('')}</g>`;
 case 'cluster':return cols(0)+[0,1,2,3,4,5].map(i=>[0,1,2].map(j=>{const n=(i*3+j*5)%5;return `<rect x="${30+i*24}" y="${18+j*22}" width="22" height="20" rx="2" class="fa" opacity="${f1(.06+n*.12)}"/>`;}).join('')).join('')+[[60,30],[120,60],[150,26]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" class="fi"/>`).join('');
 case 'vsm':case 'vt':return [0,1,2,3,4,5,6,7].map(i=>[0,1,2,3].map(j=>`<rect x="${30+i*18}" y="${16+j*18}" width="16" height="16" rx="2" class="${(i>2&&i<6&&j>0&&j<3)?'fa':'fd'}" opacity="${(i>2&&i<6&&j>0&&j<3)?.6:.25}"/>`).join('')).join('');
 case 'detail':case 'tile':case 'decal':{let s='';for(let i=0;i<5;i++)for(let j=0;j<3;j++){const rot=v==='tile'?((i*3+j*7)%4)*90:0;s+=`<g transform="translate(${36+i*28} ${22+j*26}) rotate(${rot})"><path class="d" d="M-10-10h20v20h-20zM-10 0Q0-8 10 0"/></g>`;}if(v==='decal')s+=`<g>${tf('translate','0 0;20 0;0 0',4)}<rect x="80" y="34" width="34" height="30" rx="4" class="fa" opacity=".5"/></g>`;return s;}
 case 'distort':{let s='';for(let k=0;k<7;k++){const x=40+k*20,b=(k-3)*4;s+=`<path class="d" d="M${x} 14Q${x+b} 50 ${x} 86">${an('d',`M${x} 14Q${x+b} 50 ${x} 86;M${x} 14Q${x-b} 50 ${x} 86;M${x} 14Q${x+b} 50 ${x} 86`,4)}</path>`;}for(let k=0;k<4;k++){const y=20+k*20,b=(k-1.5)*5;s+=`<path class="d" d="M30 ${y}Q100 ${y+b} 170 ${y}"/>`;}return s;}
 case 'aniso':{let s='';for(let k=0;k<8;k++)s+=`<path class="d" d="M100 20L${10+k*26} 90"/>`;for(let k=0;k<5;k++){const y=24+k*k*3.2;s+=`<path class="${k===4?'a':'d'}" d="M${f1(100-(y-20)*1.3)} ${f1(y)}H${f1(100+(y-20)*1.3)}"/>`;}return s;}
 case 'rls':return [0,1,2,3,4].map(k=>`<rect x="40" y="${16+k*14}" width="120" height="10" rx="3" class="${k%2?'fd':'fi'}" opacity="${k%2?.3:.7}"/>${k%2?`<path class="a" d="M166 ${18+k*14}h6v6h-6zM167 ${18+k*14}v-2a2 2 0 0 1 4 0v2"/>`:''}`).join('');
 case 'icon':return `<rect x="70" y="20" width="60" height="60" class="d"/><path class="d" d="M70 20L130 80M130 20L70 80M100 20V80M70 50H130"/><circle cx="100" cy="50" r="24" class="d"/><path class="a" stroke-width="3" d="M86 52l10 10 18-22"/>`;
 }
 return cols()+`<rect x="34" y="18" width="62" height="24" rx="4" class="fi" opacity=".7"/><rect x="104" y="18" width="62" height="24" rx="4" class="fi" opacity=".4"/><rect x="34" y="50" width="132" height="30" rx="4" class="fa" opacity=".35"/>`;
};
M.spec=(v)=>{
 const big=(s2,x=100,y=64,sz=44,c='t',ex='')=>txt(x,y,s2,sz,c,`text-anchor="middle" ${ex}`);
 const guides=`<path class="d" d="M24 64H176M24 32H176" stroke-dasharray="2 3"/>`;
 switch(v){
 case 'kern':return guides+txt(84,64,'A',46,'t','text-anchor="middle"')+`<text y="64" class="t" font-size="46" text-anchor="middle">V${an('x','124;108;108;124',3,kt('0;.4;.85;1','.2 .8 .2 1;0 0 1 1;.4 0 .2 1'))}</text>`;
 case 'track':return guides+`<text x="100" y="62" class="t" font-size="26" text-anchor="middle">tracking${an('letter-spacing','0;6;0',4)}</text>`;
 case 'scale':return [12,18,26,38].map((sz,k)=>txt(30+[0,20,48,88][k],70,'Aa',sz,k===3?'t ta':'t')).join('')+`<path class="d" d="M24 70H176"/>`;
 case 'pair':return txt(60,62,'Aa',42,'t')+txt(108,62,'Aa',42,'t ts')+`<path class="d" d="M100 24V76"/>`;
 case 'weight':return [300,400,500,600,800].map((w,k)=>txt(36+k*32,62,'a',36,k===4?'t ta':'t',`font-weight="${w}" text-anchor="middle"`)).join('');
 case 'tnum':return [['1111','8088'],['1234','9101']].map((p,c)=>p.map((n,k)=>txt(c?150:56,42+k*24,n,18,c?'t ta':'t',`text-anchor="end" style="font-variant-numeric:${c?'tabular':'proportional'}-nums"`)).join('')).join('')+`<path class="d" d="M100 20V80"/>`;
 case 'opsz':return txt(56,64,'Ag',18,'t',`font-weight="600"`)+txt(104,66,'Ag',48,'t ts',`font-weight="300"`);
 case 'var':return `<text x="100" y="66" class="t" font-size="50" text-anchor="middle">a${an('font-weight','200;800;200',3)}</text>`;
 case 'caps':return txt(40,36,'SECTION',9,'t ta','letter-spacing="2"')+bar(40,46,110,'fi',.9,10)+bar(40,64,80,'fi',.4)+bar(40,74,96,'fi',.4);
 case 'overshoot':return `<path class="d" d="M30 30H170M30 70H170"/><path class="a" d="M30 27H170M30 73H170" opacity=".6" stroke-dasharray="1 3"/>`+txt(76,70,'H',54,'t','text-anchor="middle"')+txt(124,71.8,'O',57,'t','text-anchor="middle"');
 case 'baseline':return `<path class="a" d="M24 66H176"/>`+txt(40,66,'Big',40,'t')+txt(116,66,'small',16,'t');
 case 'hang':return `<path class="d" d="M60 16V86" stroke-dasharray="2 3"/>`+txt(52,42,'"',26,'t ta')+bar(60,30,100,'fi')+bar(60,44,90,'fi',.6)+bar(60,58,104,'fi',.6)+bar(60,72,70,'fi',.6);
 case 'fout':return `<g>${an('opacity','1;1;0;0;1',4,kt('0;.4;.5;.9;1'))}${txt(100,62,'Hello',36,'t ts','text-anchor="middle"')}</g><g opacity="0">${an('opacity','0;0;1;1;0',4,kt('0;.4;.5;.9;1'))}${txt(100,62,'Hello',36,'t','text-anchor="middle" font-weight="600"')}</g>`;
 case 'tenft':return `<rect x="108" y="16" width="74" height="46" rx="5" class="i"/>${txt(145,45,'Play',14,'t','text-anchor="middle" font-weight="600"')}<path class="i" d="M140 62v6m-12 0h24"/><path class="gl" d="M18 84V72a6 6 0 0 1 6-6h40a6 6 0 0 1 6 6v12z"/><path class="gl" d="M14 84V76a4 4 0 0 1 8 0v8M66 84V76a4 4 0 0 1 8 0v8"/><circle cx="44" cy="58" r="5" class="fi"/><path class="a" d="M52 56L104 40" stroke-dasharray="2 4"/>`;
 case 'kbd':return [['⌘',60],['K',112]].map(([k,x])=>`<rect x="${x-20}" y="28" width="40" height="40" rx="8" class="i"/><rect x="${x-20}" y="28" width="40" height="40" rx="8" class="fa" opacity="0">${an('opacity','0;.5;0',1.6,`begin="${x>100?.2:0}s"`)}</rect>${txt(x,56,k,20,'t','text-anchor="middle"')}`).join('');
 case 'sentence':return txt(100,42,'Save your draft',16,'t','text-anchor="middle" font-weight="600"')+txt(100,72,'Save Your Draft',16,'t td','text-anchor="middle"')+`<path class="d" d="M60 70L140 76" opacity=".7"/>`;
 case 'dyn':return `<text x="40" y="58" class="t">Aa${an('font-size','16;40;16',4)}</text>${bar(40,70,120,'fi',.4)}`;
 }
 return guides+big('Aa');
};
M.ramp=(v,r)=>{
 const sw=(cols,y=36,h=28,w=18,gap=2,x0)=>{const X=x0==null?100-cols.length*(w+gap)/2:x0;return cols.map((c,k)=>`<rect x="${f1(X+k*(w+gap))}" y="${y}" width="${w}" height="${h}" rx="4" fill="${c}"/>`).join('');};
 const grays=n=>Array.from({length:n},(_,k)=>`#073642`);
 switch(v){
 case 'neutral':return sw(Array.from({length:8},(_,k)=>`#073642`));
 case 'tint':return sw(Array.from({length:8},(_,k)=>`#073642`),26,22)+sw(Array.from({length:8},(_,k)=>`#073642`),54,22);
 case 'six':return `<rect x="30" y="34" width="84" height="32" rx="6" fill="#073642"/><rect x="116" y="34" width="42" height="32" rx="6" fill="#93a1a1"/><rect x="160" y="34" width="14" height="32" rx="6" class="fa"/>`;
 case 'oklch':return sw(['#b58900','#859900','#2aa198','#268bd2','#6c71c4','#dc3226'],22,22,22)+sw(['oklch(.7 .15 90)','oklch(.7 .15 150)','oklch(.7 .15 200)','oklch(.7 .15 260)','oklch(.7 .15 320)','oklch(.7 .15 20)'],56,22,22);
 case 'cvd':return [['#268bd2','M0 0'],['#b58900','M-4 4l8-8'],['#d33682','M-4 0h8'],['#859900','M0-4v8']].map(([c,p],k)=>`<rect x="${40+k*32}" y="34" width="26" height="32" rx="5" fill="${c}"/><path d="${p}" stroke="#002b36" stroke-width="2" transform="translate(${53+k*32} 50)"/>`).join('');
 case 'mesh':return `<defs><filter id="U-m"><feGaussianBlur stdDeviation="10"/></filter></defs><g filter="url(#U-m)">${[['#d33682',70,40],['#b58900',130,36],['#6c71c4',100,70],['#2aa198',60,74]].map(([c,x,y],k)=>`<circle cx="${x}" cy="${y}" r="26" fill="${c}" opacity=".8">${an('cx',`${x};${x+(k%2?-14:14)};${x}`,5+k)}</circle>`).join('')}</g>`;
 case 'sat':return sw(['#586e75','#586e75','#586e75','#d33682','#586e75','#586e75']);
 case 'linear':return `<defs><linearGradient id="U-a"><stop offset="0" stop-color="#002b36"/><stop offset="1" stop-color="#eee8d5"/></linearGradient><linearGradient id="U-b2"><stop offset="0" stop-color="#002b36"/><stop offset=".22" stop-color="#586e75"/><stop offset="1" stop-color="#eee8d5"/></linearGradient></defs><rect x="30" y="28" width="140" height="16" rx="4" fill="url(#U-a)"/><rect x="30" y="56" width="140" height="16" rx="4" fill="url(#U-b2)"/>`;
 case 'lut':{let s=`<path class="i" d="M70 30L100 18L130 30V64L100 76L70 64Z"/><path class="d" d="M70 30L100 42L130 30M100 42V76"/>`;const cs=['#d33682','#b58900','#2aa198','#6c71c4','#859900','#d33682'];cs.forEach((c,k)=>{s+=`<circle cx="${80+(k%3)*10+(k>2?10:0)}" cy="${40+Math.floor(k/3)*14}" r="3.4" fill="${c}"/>`;});return s;}
 case 'wb':return `<defs><linearGradient id="U-t"><stop offset="0" stop-color="#cb4b16"/><stop offset=".5" stop-color="#eee8d5"/><stop offset="1" stop-color="#268bd2"/></linearGradient></defs><rect x="30" y="44" width="140" height="12" rx="6" fill="url(#U-t)"/><circle cy="50" r="9" class="fi" stroke="#002b36" stroke-width="2">${an('cx','60;140;60',5)}</circle>`;
 case 'signal':return [['#859900','M-4 0l3 3 5-6'],['#b58900','M0-4v4M0 3v.5'],['#dc3226','M-3-3l6 6M3-3l-6 6']].map(([c,p],k)=>`<rect x="${34+k*46}" y="40" width="40" height="20" rx="10" fill="${c}" opacity=".9"/><path d="${p}" stroke="#002b36" stroke-width="2" fill="none" transform="translate(${46+k*46} 50)"/>${bar(54+k*46,48,14,'fk',.8,4)}`).join('');
 case 'tokens':return ['#eee8d5','var(--acc)','#073642','#dc3226'].map((c,k)=>`<rect x="34" y="${16+k*18}" width="14" height="14" rx="4" fill="${c}"/>`+bar(56,20+k*18,[50,40,60,36][k],'fd')).join('');
 }
 return sw(grays(8));
};
M.contrast=(v)=>{
 switch(v){
 case 'scrim':return `<defs><linearGradient id="U-s" x1="0" y1="0" x2="0" y2="1"><stop offset=".3" stop-color="#002b36" stop-opacity="0"/><stop offset="1" stop-color="#002b36" stop-opacity=".85"/></linearGradient></defs><rect x="30" y="12" width="140" height="76" rx="6" class="fa" opacity=".5"/><path class="fi" opacity=".5" d="M30 70L70 40L100 60L130 30L170 64V88H30Z"/><rect x="30" y="12" width="140" height="76" rx="6" fill="url(#U-s)">${an('opacity','.2;1;.2',4)}</rect>${bar(42,68,80,'fi')}${bar(42,78,50,'fi',.7,4)}`;
 case 'dark':return `<rect x="30" y="16" width="68" height="68" rx="6" fill="#eee8d5"/><rect x="102" y="16" width="68" height="68" rx="6" fill="#002b36" stroke="rgba(238,232,213,.3)"/>${bar(40,30,40,'fk')}${bar(40,42,30,'fk',.5,4)}<rect x="40" y="56" width="48" height="16" rx="8" fill="#002b36"/>${bar(112,30,40,'fi')}${bar(112,42,30,'fi',.5,4)}<rect x="112" y="56" width="48" height="16" rx="8" fill="#eee8d5"/>`;
 case 'hc':return `<rect x="50" y="20" width="100" height="60" rx="6" class="i" stroke-width="2.4"/><rect x="62" y="56" width="50" height="16" rx="8" class="a" stroke-width="2.4"/>${bar(62,32,60,'fi')}`;
 }
 const lab=v==='apca'?['Lc 30','Lc 75']:['1.9:1','7.2:1'];
 return `<rect x="30" y="20" width="66" height="60" rx="6" fill="#073642"/><text x="63" y="56" font-size="22" text-anchor="middle" fill="#073642" font-weight="600">Aa</text><rect x="104" y="20" width="66" height="60" rx="6" fill="#073642"/><text x="137" y="56" font-size="22" text-anchor="middle" fill="#eee8d5" font-weight="600">Aa</text>${txt(63,74,lab[0],8,'t td','text-anchor="middle"')}${txt(137,74,lab[1],8,'t ta','text-anchor="middle"')}`;
};
M.elev=(v)=>{
 const shadows=(k)=>v==='dark'?'':`<rect x="${52+k*14}" y="${30-k*8+6}" width="70" height="44" rx="8" fill="#002b36" opacity="${.18+k*.1}" filter="url(#U-e)"/>`;
 let s=`<defs><filter id="U-e" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="${v==='shadow'?5:3}"/></filter><filter id="U-gl"><feGaussianBlur stdDeviation="6"/></filter></defs>`;
 if(v==='glass')return s+`<circle cx="76" cy="44" r="20" class="fa"><animate attributeName="cx" values="70;130;70" dur="6s" ${R}/></circle><circle cx="130" cy="60" r="14" class="fi" opacity=".7"/><rect x="60" y="24" width="80" height="52" rx="10" fill="#eee8d5" opacity=".14"/><rect x="60" y="24" width="80" height="52" rx="10" class="d"/>`;
 if(v==='oit')return [['#d33682',70,36],['#b58900',96,46],['#2aa198',122,36]].map(([c,x,y])=>`<rect x="${x-20}" y="${y-14}" width="44" height="40" rx="6" fill="${c}" opacity=".45"/>`).join('');
 if(v==='border')return card(34,26,58,48,'i',8)+s.replace('','')+`<rect x="112" y="30" width="58" height="48" rx="8" fill="#002b36" opacity=".5" filter="url(#U-e)"/><rect x="108" y="26" width="58" height="48" rx="8" fill="#073642"/>`;
 if(v==='z')return [0,1,2].map(k=>`<rect x="${50+k*20}" y="${50-k*16}" width="70" height="36" rx="6" fill="#${['073642','073642','073642'][k]}" stroke="rgba(238,232,213,.25)"/>${txt(58+k*20,64-k*16,(k+1)*10,9,k===2?'t ta':'t td')}`).join('');
 if(v==='layers')return [0,1,2].map(k=>`<path d="M40 ${60-k*14}L100 ${44-k*14}L160 ${60-k*14}L100 ${76-k*14}Z" class="${k===2?'fa':'fi'}" opacity="${.25+k*.2}">${tf('translate',`0 0;0 ${-k*3};0 0`,4)}</path>`).join('');
 for(let k=0;k<3;k++){const fill=v==='dark'?['#002b36','#073642','#073642'][k]:'#073642';s+=`<g>${tf('translate',`0 0;0 ${-k*3};0 0`,4,kt('0;.5;1','.45 0 .55 1;.45 0 .55 1'))}${shadows(k)}<rect x="${48+k*14}" y="${30-k*8}" width="70" height="44" rx="8" fill="${fill}" stroke="rgba(238,232,213,${.1+k*.08})"/></g>`;}
 return s;
};
M.radius=(v)=>{
 switch(v){
 case 'squircle':{let p='';for(let k=0;k<=64;k++){const a=k/64*2*Math.PI,c=Math.cos(a),s2=Math.sin(a),x=100+34*Math.sign(c)*Math.pow(Math.abs(c),.5),y=50+34*Math.sign(s2)*Math.pow(Math.abs(s2),.5);p+=(k?'L':'M')+f1(x)+' '+f1(y);}return `<rect x="66" y="16" width="68" height="68" rx="18" class="d"/><path class="a" d="${p}Z"/>`;}
 case 'scale':return [[30,14,8],[60,10,20],[94,8,30],[134,6,40]].map(([x,rr,sz])=>`<rect x="${x}" y="${50-sz/2}" width="${sz}" height="${sz}" rx="${rr*sz/40}" class="i"/>`).join('');
 case 'inset':return `<rect x="50" y="26" width="100" height="48" rx="12" fill="#073642"/><path d="M62 27H138" stroke="#eee8d5" stroke-opacity=".5"/>`;
 case 'hair':return `<rect x="34" y="26" width="58" height="48" rx="8" class="i" stroke-width="2"/><rect x="108" y="26" width="58" height="48" rx="8" class="i" stroke-width=".5"/>`;
 case 'bevel':return `<path class="i" d="M60 40L100 22L140 40V70L100 88L60 70Z"/><path class="a" d="M62 40L100 24L138 40" stroke-width="2.4" opacity=".8"/><path class="d" d="M60 40L100 58L140 40M100 58V88"/>`;
 case 'avatar':return [0,1,2].map(k=>`<circle cx="${70+k*30}" cy="50" r="18" class="${k===1?'fa':'fd'}" stroke="#002b36" stroke-width="3"/>${txt(70+k*30,55,['AL','KP','JS'][k],12,k===1?'t tk':'t','text-anchor="middle" font-weight="600"')}`).join('');
 case 'og':return `<rect x="40" y="18" width="120" height="64" rx="8" class="i"/><rect x="40" y="18" width="120" height="40" rx="8" class="fa" opacity=".3"/><rect x="50" y="64" width="10" height="10" rx="3" class="fa"/>${bar(66,66,60,'fi')}`;
 case 'aes':return card(34,24,56,52,'d',2)+`<rect x="110" y="24" width="56" height="52" rx="14" class="fa" opacity=".35"/><rect x="110" y="24" width="56" height="52" rx="14" class="i"/>`;
 case 'conc':return `<rect x="56" y="18" width="88" height="64" rx="20" class="i"/><rect x="66" y="28" width="68" height="44" rx="10" class="a"/><path class="d" d="M56 38H66" stroke-dasharray="1 2"/>`;
 }
 return `<rect x="56" y="18" width="88" height="64" rx="20" class="i"/><rect x="66" y="28" width="68" height="44" rx="10" class="a"/>`;
};
M.states=(v)=>{
 const pill=(x,y,w,c,o=1,h=20)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h/2}" class="${c}" opacity="${o}"/>`;
 switch(v){
 case 'press':case 'scale':return `<g transform="translate(100 50)"><g>${tf('scale','1;1;.92;1;1',2.4,kt('0;.4;.45;.6;1'))}${pill(-36,-12,72,'fi',1,24)}</g></g>${ring(100,50,10,40,2.4,'.95')}`;
 case 'hier':return pill(40,24,120,'fi',1,20)+pill(40,50,120,'i',1,18).replace('class="i"','class="i" fill="none"')+txt(100,84,'Not now',9,'t td','text-anchor="middle"');
 case 'error':return `<g>${tf('translate','0 0;0 0;-4 0;4 0;-2 0;0 0;0 0',3,kt('0;.4;.45;.5;.55;.6;1'))}<rect x="40" y="34" width="120" height="24" rx="12" class="i"><animate attributeName="class" values="i;i;a;a" dur="3s" ${kt('0;.4;.41;1')} ${R}/></rect></g><g opacity="0">${an('opacity','0;0;1;1',3,kt('0;.4;.45;1'))}${bar(44,66,70,'fa',.9,4)}</g>`;
 case 'valid':return `<rect x="40" y="38" width="120" height="24" rx="12" class="i"/>${bar(52,48,50,'fi',.8,4)}<path class="a" d="M140 50l4 4 8-9" stroke-width="2" stroke-dasharray="20" stroke-dashoffset="20">${an('stroke-dashoffset','20;20;0;0',3,kt('0;.4;.55;1'))}</path>`;
 case 'seg':return `<rect x="40" y="38" width="120" height="24" rx="12" class="d"/><rect y="40" width="38" height="20" rx="10" class="fi">${an('x','42;81;120;81;42',5,kt('0;.25;.5;.75;1','.2 .8 .2 1;.2 .8 .2 1;.2 .8 .2 1;.2 .8 .2 1'))}</rect>`;
 case 'chip':return [0,1,2,3].map(k=>`<rect x="${30+k*36}" y="40" width="32" height="20" rx="10" class="d"/><rect x="${30+k*36}" y="40" width="32" height="20" rx="10" class="fa" opacity="0">${an('opacity','0;1;1;0',4,`begin="${f1(k*.8)}s" ${kt('0;.05;.4;.45')}`)}</rect>`).join('');
 case 'variants':return pill(30,40,36,'fi',1,14)+pill(76,37,48,'fi',1,20)+pill(134,34,40,'fa',1,26);
 case 'verb':return `<rect x="30" y="36" width="60" height="26" rx="13" class="d"/>${txt(60,53,'OK',10,'t td','text-anchor="middle"')}<rect x="104" y="36" width="70" height="26" rx="13" class="fi"/>${txt(139,53,'Save draft',10,'t tk','text-anchor="middle" font-weight="600"')}`;
 case 'one':{const L=['Remove','Delete','Trash'];return L.map((l,k)=>`<rect x="${34+k*46}" y="38" width="40" height="24" rx="12" class="gl"/><text x="${54+k*46}" y="54" class="t" font-size="8" text-anchor="middle">${l}${k!==1?an('opacity','1;1;0;0;1',5,kt('0;.35;.45;.9;1')):''}</text>${k!==1?`<text x="${54+k*46}" y="54" class="t ta" font-size="8" text-anchor="middle" opacity="0">Delete${an('opacity','0;0;1;1;0',5,kt('0;.35;.45;.9;1'))}</text>`:''}`).join('');}
 case 'consist':return [0,1].map(k=>card(34+k*70,20,62,60,'d')+bar(42+k*70,30,30,'fd')+pill(42+k*70,56,46,'fa',1,14)).join('');
 case 'afford':return `<rect x="60" y="42" width="80" height="26" rx="13" fill="#002b36" opacity=".5"/><rect x="60" width="80" height="26" rx="13" class="fi">${an('y','36;36;41;36',2.4,kt('0;.4;.5;.7'))}</rect>`;
 case 'sign':return `<rect x="50" y="38" width="100" height="26" rx="13" class="i"/>${bar(64,49,40,'fi',.8,4)}<path class="a" d="M128 51h10m-4-4l4 4-4 4"/>`;
 }
 const lab=['rest','hover','press','off'];
 return [0,1,2,3].map(k=>`<rect x="${26+k*38}" y="38" width="34" height="22" rx="11" class="${['fd','fi','fa','fd'][k]}" opacity="${[.6,.85,1,.25][k]}"/>${txt(43+k*38,72,lab[k],7,'t td','text-anchor="middle"')}`).join('')+cursor('M40 44L78 44L116 44L154 44L40 44',5,kt('0;.25;.5;.75;1'));
};
M.toast=(v)=>{
 if(v==='tip')return `<rect x="76" y="58" width="48" height="22" rx="11" class="fi"/>${cursor('M110 96L104 70L110 96',4,kt('0;.3;1'))}<g opacity="0">${an('opacity','0;0;1;1;0',4,kt('0;.4;.48;.85;.9'))}<rect x="62" y="26" width="76" height="20" rx="6" class="fi"/><path class="fi" d="M96 46l4 5 4-5z"/>${bar(70,34,54,'fk',.8,4)}</g>`;
 if(v==='help')return `<circle cx="70" cy="50" r="11" class="a"/>${txt(70,54.5,'?',13,'t ta','text-anchor="middle" font-weight="600"')}<g opacity="0">${an('opacity','0;1;1;0',4,kt('0;.15;.8;.9'))}<rect x="88" y="30" width="80" height="40" rx="8" class="fi"/>${bar(96,40,56,'fk',.8,4)}${bar(96,50,48,'fk',.4,4)}${bar(96,58,38,'fk',.4,4)}</g>`;
 return `<rect x="46" y="12" width="108" height="76" rx="10" class="d"/><g>${tf('translate','0 26;0 0;0 0;0 26',4,kt('0;.15;.8;1','.2 .8 .2 1;0 0 1 1;.6 0 1 1'))}<rect x="62" y="62" width="76" height="18" rx="9" class="fi"/><circle cx="72" cy="71" r="4" class="fa"/>${bar(80,69,40,'fk',.8,4)}</g>`;
};
M.sheet=(v)=>{
 const ph=phoneF();
 switch(v){
 case 'shared':return `<rect x="40" y="20" width="120" height="64" rx="8" class="d"/><rect class="fa" opacity=".5">${an('x','52;40;40;52',4,kt('0;.4;.85;1','.2 .8 .2 1;0 0 1 1;.4 0 .2 1'))}${an('y','30;20;20;30',4,kt('0;.4;.85;1','.2 .8 .2 1;0 0 1 1;.4 0 .2 1'))}${an('width','28;120;120;28',4,kt('0;.4;.85;1','.2 .8 .2 1;0 0 1 1;.4 0 .2 1'))}${an('height','20;64;64;20',4,kt('0;.4;.85;1','.2 .8 .2 1;0 0 1 1;.4 0 .2 1'))}${an('rx','4;8;8;4',4,kt('0;.4;.85;1'))}</rect>`;
 case 'vt':return `<g>${an('opacity','1;1;0;0;1',4,kt('0;.4;.55;.9;1'))}${card(40,20,54,60,'i')}${card(104,20,54,28,'i')}</g><g opacity="0">${an('opacity','0;0;1;1;0',4,kt('0;.4;.55;.9;1'))}${card(40,20,118,26,'a')}${card(40,52,118,28,'i')}</g>`;
 case 'origin':return `<rect x="40" y="70" width="34" height="16" rx="8" class="fi"/><g transform="translate(46 70)"><g>${tf('scale','.2;1;1;.2',4,kt('0;.25;.85;1','.2 .8 .2 1;0 0 1 1;.6 0 1 1'))}${an('opacity','0;1;1;0',4,kt('0;.2;.85;1'))}<rect x="0" y="-60" width="100" height="56" rx="8" class="i"/></g></g>`;
 case 'perm':return [0,1,2].map(k=>bar(40,22+k*14,60,'fd',.6,8)).join('')+`<path class="i" d="M150 30h20l-3 14h-14z"/><rect width="12" height="8" rx="3" class="fa">${an('x','64;154;154;64',4,kt('0;.5;.9;1','.4 0 .2 1;0 0 1 1;0 0 1 1'))}${an('y','36;30;30;36',4,kt('0;.5;.9;1','.4 0 .2 1;0 0 1 1;0 0 1 1'))}</rect>`;
 case 'nav':return [[24,'tab'],[76,'side'],[128,'top']].map(([x],k)=>`<rect x="${x}" y="18" width="46" height="64" rx="6" class="i"/>${k===0?`<rect x="${x}" y="70" width="46" height="12" class="fd"/><circle cx="${x+12}" cy="76" r="2.6" class="fa"/>`:k===1?`<rect x="${x}" y="18" width="12" height="64" class="fd"/><rect x="${x+2}" y="30" width="8" height="5" rx="2" class="fa"/>`:`<rect x="${x}" y="18" width="46" height="10" class="fd"/><rect x="${x+6}" y="21" width="10" height="4" rx="2" class="fa"/>`}`).join('');
 }
 return ph+`<rect x="77" y="11" width="46" height="78" rx="8" fill="#002b36" opacity="0">${an('opacity','0;0;.4;.4;0',4,kt('0;.15;.3;.85;1'))}</rect><defs><clipPath id="U-p"><rect x="76" y="10" width="48" height="80" rx="9"/></clipPath></defs><g clip-path="url(#U-p)"><g>${tf('translate','0 50;0 50;0 0;0 0;0 50',4,kt('0;.15;.32;.85;1','0 0 1 1;.32 .72 0 1;0 0 1 1;.6 0 1 1'))}<rect x="76" y="46" width="48" height="50" rx="9" class="fi"/><rect x="94" y="50" width="12" height="3" rx="1.5" class="fk"/>${bar(84,60,30,'fk',.6,4)}${bar(84,70,22,'fk',.3,4)}</g></g>`;
};
M.drag=(v)=>{
 switch(v){
 case 'gesture':return `<path class="d" d="M50 70Q100 20 150 40" stroke-dasharray="2 4"/>`+[0,1,2,3,4].map(k=>`<circle r="${6-k}" class="fi" opacity="${1-k*.18}">${mo('M50 70Q100 20 150 40',2.4,`begin="${f1(-k*.06)}s"`)}</circle>`).join('');
 case 'which':return [[50,'tap'],[100,'drag'],[150,'scroll']].map(([x],k)=>`<g opacity=".25">${an('opacity','.25;1;1;.25;.25',4.5,`begin="${f1(k*1.5)}s" ${kt('0;.05;.3;.35;1')}`)}${k===0?`<circle cx="${x}" cy="50" r="10" class="a"/>`:k===1?`<path class="a" d="M${x-14} 58L${x+14} 42"/><circle cx="${x+14}" cy="42" r="4" class="fa"/>`:`<path class="a" d="M${x} 34V66M${x-5} 39l5-5 5 5M${x-5} 61l5 5 5-5"/>`}</g>`).join('');
 case 'capture':return `<rect x="40" y="30" width="60" height="40" rx="6" class="d" stroke-dasharray="3 3"/><rect x="60" y="42" width="20" height="16" rx="4" class="fa"/>${cursor('M70 50L170 30L70 50',3,kt('0;.5;1'))}<path class="a" d="M80 50Q120 40 170 30" stroke-dasharray="2 3" opacity=".6"/>`;
 case 'cancel':return `<rect x="60" y="38" width="80" height="24" rx="12" class="fi"><animate attributeName="opacity" values="1;.6;.6;1" dur="3s" ${kt('0;.2;.7;1')} ${R}/></rect>${cursor('M100 48L100 48L160 20L100 48',3,kt('0;.2;.6;1'))}<path class="a" d="M156 14l8 8M164 14l-8 8" opacity="0">${an('opacity','0;0;1;0',3,kt('0;.55;.6;.8'))}</path>`;
 }
 const P='M44 50L44 50L150 50L150 50L44 50';
 return `<rect x="136" y="34" width="30" height="32" rx="6" class="a" stroke-dasharray="3 3"/><g>${mo(P,4,kt('0;.15;.55;.85;1','0 0 1 1;.4 0 .2 1;0 0 1 1;.4 0 .2 1'))}<rect x="-15" y="-16" width="30" height="32" rx="6" fill="#002b36" opacity=".4" transform="translate(3 4)"/><rect x="-15" y="-16" width="30" height="32" rx="6" class="fi"/>${v==='dnd'?'<path d="M-4-6h0M4-6h0M-4 0h0M4 0h0M-4 6h0M4 6h0" stroke="#002b36" stroke-width="3" stroke-linecap="round"/>':''}</g>${cursor('M50 54L50 54L156 54L156 54L50 54',4,kt('0;.15;.55;.85;1','0 0 1 1;.4 0 .2 1;0 0 1 1;.4 0 .2 1'))}`;
};
M.scroll=(v)=>{
 const rows=(n=10,h=14,c=k=>k%3===0?'fa':'fi')=>Array.from({length:n},(_,k)=>`<rect x="82" y="${14+k*h}" width="36" height="${h-4}" rx="3" class="${c(k)}" opacity="${c(k)==='fa'?.8:.35}"/>`).join('');
 const clip=`<defs><clipPath id="U-c"><rect x="76" y="10" width="48" height="80" rx="9"/></clipPath></defs>`;
 const moveV=(vals,keys,d=4)=>tf('translate',vals,d,keys);
 switch(v){
 case 'snap':return clip+phoneF()+`<g clip-path="url(#U-c)"><g>${moveV('0 0;0 -40;0 -40;0 -80;0 -80;0 0',kt('0;.15;.45;.6;.9;1','.2 .8 .2 1;0 0 1 1;.2 .8 .2 1;0 0 1 1;.4 0 .2 1'),5)}${[0,1,2,3].map(k=>`<rect x="82" y="${16+k*40}" width="36" height="34" rx="5" class="${k===1?'fa':'fi'}" opacity="${k===1?.7:.35}"/>`).join('')}</g></g>`;
 case 'band':return clip+phoneF()+`<g clip-path="url(#U-c)"><g>${moveV('0 0;0 18;0 0;0 0',kt('0;.3;.6;1','.2 .8 .2 1;.3 1.4 .5 1;0 0 1 1'))}${rows(6)}</g></g>`;
 case 'sticky':return clip+phoneF()+`<g clip-path="url(#U-c)"><g>${moveV('0 0;0 -60;0 0',kt('0;.5;1','.45 0 .55 1;.45 0 .55 1'),5)}${rows(10).replace(/y="14"/,'y="200"')}</g><rect x="76" y="10" width="48" height="14" class="fa" opacity=".85"/></g>`;
 case 'anchor':return clip+phoneF()+`<g clip-path="url(#U-c)"><rect x="82" y="40" width="36" height="12" rx="3" class="a"/>${rows(2,14,()=>'fi')}<g>${an('opacity','1;1;1',4)}${Array.from({length:3},(_,k)=>`<rect x="82" y="${56+k*14}" width="36" height="10" rx="3" class="fi" opacity=".35"/>`).join('')}</g></g><path class="a" d="M130 46h8" />`;
 case 'fold':return `<rect x="56" y="10" width="88" height="140" rx="6" class="i"/><path class="a" d="M40 66H160" stroke-dasharray="4 3"/>`+[0,1,2].map(k=>bar(66,22+k*12,60-k*8,'fi',.7)).join('')+bar(66,74,50,'fi',.2);
 case 'linked':return clip+phoneF()+`<rect x="80" y="14" height="3" rx="1.5" class="fa">${an('width','4;40;4',5,kt('0;.5;1','.45 0 .55 1;.45 0 .55 1'))}</rect><g clip-path="url(#U-c)"><g>${moveV('0 0;0 -70;0 0',kt('0;.5;1','.45 0 .55 1;.45 0 .55 1'),5)}${rows(10).replace(/y="14"/,'y="22"')}</g></g>`;
 case 'infinite':return clip+phoneF()+`<g clip-path="url(#U-c)"><g>${moveV('0 0;0 -84',kt('0;1'),6)}${rows(14)}</g></g><circle cx="100" cy="82" r="4" class="a" stroke-dasharray="6 4">${tf('rotate','0 100 82;360 100 82',1)}</circle>`;
 case 'restore':return `<rect x="34" y="16" width="56" height="68" rx="6" class="i"/><rect x="40" y="46" width="44" height="10" rx="3" class="fa"/><path class="d" d="M98 50h14m-4-4l4 4-4 4"/><rect x="118" y="16" width="56" height="68" rx="6" class="i"/><rect x="124" y="46" width="44" height="10" rx="3" class="fa"><animate attributeName="opacity" values="0;0;1;1" dur="3s" ${kt('0;.4;.5;1')} ${R}/></rect>`;
 }
 return clip+phoneF()+`<g clip-path="url(#U-c)"><g>${moveV('0 0;0 -80;0 -80;0 0',kt('0;.45;.7;1',v==='inertia'?'.1 .8 .2 1;0 0 1 1;.4 0 .2 1':'.45 0 .55 1;0 0 1 1;.45 0 .55 1'))}${rows(12)}</g></g>`;
};
M.focus=(v)=>{
 if(v==='trap')return `<rect x="20" y="12" width="160" height="76" rx="6" class="d" opacity=".5"/><rect x="50" y="22" width="100" height="56" rx="8" class="i"/>`+[0,1,2].map(k=>`<rect x="${60+k*28}" y="56" width="24" height="12" rx="6" class="fi" opacity=".5"/>`).join('')+`<rect y="53" width="30" height="18" rx="9" class="a" stroke-width="2">${an('x','57;85;113;57',3,kt('0;.33;.66;1','.2 .8 .2 1;.2 .8 .2 1;.2 .8 .2 1'))}</rect>`;
 if(v==='skip')return `<rect x="24" y="14" width="152" height="14" rx="4" class="d"/><rect x="24" y="34" width="152" height="52" rx="4" class="d"/><rect x="30" y="17" width="34" height="8" rx="4" class="fa" opacity="0">${an('opacity','0;1;1;0;0',4,kt('0;.1;.4;.45;1'))}</rect><rect x="28" y="38" width="144" height="44" rx="4" class="a" stroke-width="2" opacity="0">${an('opacity','0;0;1;1;0',4,kt('0;.45;.5;.9;1'))}</rect>`;
 if(v==='pad')return [0,1,2].map(i=>[0,1].map(j=>`<rect x="${50+i*34}" y="${24+j*28}" width="28" height="22" rx="4" class="fd"/>`).join('')).join('')+`<rect width="34" height="28" rx="7" class="a" stroke-width="2">${an('x','47;81;115;115;81;47;47',6,kt('0;.16;.33;.5;.66;.83;1','.2 .8 .2 1;.2 .8 .2 1;.2 .8 .2 1;.2 .8 .2 1;.2 .8 .2 1;.2 .8 .2 1'))}${an('y','21;21;21;49;49;49;21',6,kt('0;.16;.33;.5;.66;.83;1','.2 .8 .2 1;.2 .8 .2 1;.2 .8 .2 1;.2 .8 .2 1;.2 .8 .2 1;.2 .8 .2 1'))}</rect>`;
 return [0,1,2,3].map(k=>`<rect x="${30+k*36}" y="40" width="30" height="20" rx="${k===3?10:4}" class="fd"/>`).join('')+`<rect y="36" width="38" height="28" rx="8" class="a" stroke-width="2">${an('x','26;62;98;134;26',4,kt('0;.25;.5;.75;1','.2 .8 .2 1;.2 .8 .2 1;.2 .8 .2 1;.4 0 .2 1'))}</rect>`;
};
M.attention=(v,r)=>{
 const field=(odd)=>{let s='';for(let i=0;i<11;i++)for(let j=0;j<5;j++){const x=30+i*14,y=22+j*14,o=odd&&i===odd[0]&&j===odd[1];s+=`<circle cx="${x}" cy="${y}" r="${o?4.5:2.4}" class="${o?'fa':'fd'}"/>`;}return s;};
 switch(v){
 case 'odd':case 'salient':return field([7,2]);
 case 'capture':return field()+`<circle r="4.5" class="fa">${mo('M30 22H170V78H30Z',6)}</circle>`;
 case 'change':return field([4,3])+`<rect width="200" height="100" class="fk" opacity="0">${an('opacity','0;0;1;0;0',3,kt('0;.48;.5;.52;1'))}</rect><circle cx="86" cy="64" r="4.5" class="fa" opacity="0">${an('opacity','0;0;1;1',3,kt('0;.5;.51;1'))}</circle>`;
 case 'inatt':return field()+`<circle r="3" class="fi">${mo('M40 70Q100 10 160 70',1.6)}</circle><rect x="20" y="30" width="18" height="30" rx="8" class="fa" opacity=".5">${an('x','10;180',6)}</rect>`;
 case 'hier':return bar(40,22,100,'fi',1,14)+bar(40,44,70,'fi',.6,8)+[0,1,2].map(k=>bar(40,60+k*8,110,'fi',.25,4)).join('')+`<circle r="4" class="fa" opacity=".9">${mo('M60 29L140 29L50 48L50 64',3)}</circle>`;
 case 'f':return [0,1,2,3,4,5].map(k=>bar(36,16+k*12,k<2?120:80-k*6,'fi',.25,5)).join('')+`<path class="a" d="M36 18H150M36 30H140M36 18V86M36 50H100" stroke-width="3" opacity=".5"/>`;
 case 'squint':return `<defs><filter id="U-q"><feGaussianBlur stdDeviation="0">${an('stdDeviation','0;4;4;0',4,kt('0;.3;.7;1'))}</feGaussianBlur></filter></defs><g filter="url(#U-q)">${bar(40,22,100,'fi',1,14)}${bar(40,44,60,'fa',1,10)}${[0,1,2].map(k=>bar(40,62+k*8,110,'fi',.3,4)).join('')}</g>`;
 case 'weight':return `<rect x="40" y="26" width="40" height="48" rx="6" class="fi"/>`+[0,1,2,3,4,5].map(k=>`<rect x="${96+(k%3)*24}" y="${30+Math.floor(k/3)*24}" width="18" height="16" rx="3" class="d"/>`).join('');
 case 'test':case 'play':return `<rect x="36" y="14" width="128" height="72" rx="6" class="d"/>`+[[60,34],[120,30],[90,60],[140,70]].map(([x,y],k)=>`<circle cx="${x}" cy="${y}" r="${6+(k%3)*3}" class="fa" opacity="0">${an('opacity','0;.5;.5;0',5,`begin="${f1(k*.6)}s" ${kt('0;.05;.6;.7')}`)}</circle>`).join('')+`<path class="a" d="M60 34C90 24 120 22 120 30S96 54 90 60S130 64 140 70" stroke-dasharray="2 3" opacity=".6"/>`;
 case 'situ':return phoneF()+bar(84,24,28,'fi',.6)+bar(84,34,20,'fi',.4)+`<defs><linearGradient id="U-sun" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eee8d5" stop-opacity="0"/><stop offset=".5" stop-color="#eee8d5" stop-opacity=".7"/><stop offset="1" stop-color="#eee8d5" stop-opacity="0"/></linearGradient></defs><rect x="40" y="0" width="60" height="100" fill="url(#U-sun)">${an('x','30;130;30',5)}</rect><circle cx="170" cy="20" r="8" class="fa"/>`;
 }
 return field([5,2]);
};
M.gestalt=(v)=>{
 if(v==='fig')return `<path class="fi" d="M70 16H130C130 30 116 34 116 44S128 56 128 66 114 84 100 84 72 76 72 66 84 56 84 44 70 30 70 16Z">${an('opacity','.9;.9;0;0;.9',5,kt('0;.4;.5;.9;1'))}</path><path class="fi" fill-rule="evenodd" d="M40 12H160V88H40ZM70 16H130C130 30 116 34 116 44S128 56 128 66 114 84 100 84 72 76 72 66 84 56 84 44 70 30 70 16Z" opacity="0">${an('opacity','0;0;.9;.9;0',5,kt('0;.4;.5;.9;1'))}</path><rect x="40" y="12" width="120" height="76" rx="4" class="d"/>`;
 const groups=[[[0,0],[1,0],[0,1],[1,1]],[[4,0],[5,0],[4,1],[5,1]],[[8,0],[9,0],[8,1],[9,1]]];
 let s='';for(let i=0;i<10;i++)for(let j=0;j<3;j++){const gx=Math.floor(i/3.4);s+=`<circle cy="${32+j*16}" r="4" class="${v==='prox'?'fi':(i%3===0?'fa':'fi')}">${an('cx',`${40+i*13};${34+i*13+Math.floor(i/3.4)*10};${34+i*13+Math.floor(i/3.4)*10};${40+i*13}`,4,kt('0;.35;.75;1','.4 0 .2 1;0 0 1 1;.4 0 .2 1'))}</circle>`;}
 return s;
};
M.text=(v,r)=>{
 const para=(x,y,ws,lh=10,o=.6,c='fi',h=5)=>ws.map((w,k)=>bar(x,y+k*lh,w,c,k===0&&o<1?o:o,h)).join('');
 switch(v){
 case 'dce':return [0,1,2,3,4].map(k=>`<g>${k%2?an('opacity','1;1;0;0;1',4.5,kt('0;.3;.45;.9;1')):''}${bar(48,22+k*12,[70,90,60,84,52][k],k%2?'fd':'fi',k%2?.9:.6)}</g>`).join('')+`<path class="a" d="M40 34h96M40 58h96" opacity="0">${an('opacity','0;.9;0;0',4.5,kt('0;.25;.4;1'))}</path>`;
 case 'leading':return `<g>${[0,1,2,3,4].map(k=>`<rect x="50" width="${100-(k%2)*16}" height="5" rx="2.5" class="fi" opacity=".6">${an('y',`${30+k*8};${20+k*14};${30+k*8}`,4,kt('0;.5;1','.45 0 .55 1;.45 0 .55 1'))}</rect>`).join('')}</g>`;
 case 'measure':return `<path class="a" d="M50 18V84M150 18V84" stroke-dasharray="2 3"/>`+para(50,24,[100,96,100,88,100,60]);
 case 'balance':return `<g>${an('opacity','1;1;0;0;1',4,kt('0;.4;.5;.9;1'))}${bar(40,36,120,'fi',.8,8)}${bar(40,52,22,'fa',.8,8)}</g><g opacity="0">${an('opacity','0;0;1;1;0',4,kt('0;.4;.5;.9;1'))}${bar(50,36,100,'fi',.8,8)}${bar(58,52,84,'fi',.8,8)}</g>`;
 case 'widow':return para(40,24,[120,116,120,112])+`<rect x="40" y="64" width="20" height="5" rx="2.5" class="fa"/>`+`<circle cx="50" cy="66.5" r="10" class="a" opacity=".6"/>`;
 case 'clamp':return para(40,30,[120,116,90])+`<circle cx="136" cy="52.5" r="1.6" class="fa"/><circle cx="142" cy="52.5" r="1.6" class="fa"/><circle cx="148" cy="52.5" r="1.6" class="fa"/>`;
 case 'rhythm':return [0,1,2,3,4,5,6].map(k=>`<path class="a" d="M36 ${20+k*10}H164" opacity=".25"/>`).join('')+para(40,16,[110,100,108],10,.6,'fi',4)+bar(40,48,70,'fi',.9,8)+para(40,66,[110,96],10,.6,'fi',4);
 case 'front':return [0,1,2,3].map(k=>`<rect x="40" y="${24+k*14}" width="30" height="6" rx="3" class="fa"/><rect x="74" y="${24+k*14}" width="${80-k*10}" height="6" rx="3" class="fi" opacity=".3"/>`).join('');
 case 'label':return `<rect x="40" y="40" width="120" height="28" rx="8" class="i"/><rect x="50" width="30" height="4" rx="2" class="fa">${an('y','52;34;34;52',4,kt('0;.2;.85;1','.2 .8 .2 1;0 0 1 1;.4 0 .2 1'))}</rect><rect x="50" y="52" height="5" rx="2.5" class="fi">${an('width','0;0;60;60;0',4,kt('0;.25;.6;.85;1'))}</rect>`;
 case 'helper':return `<rect x="40" y="30" width="120" height="26" rx="8" class="i"/>${bar(50,41,50,'fi',.7)}${bar(42,64,90,'fd',1,4)}`;
 case 'error':return `<rect x="40" y="30" width="120" height="26" rx="8" class="a"/>${bar(50,41,50,'fi',.7)}<circle cx="46" cy="66" r="3.5" class="fa"/>${bar(54,64,80,'fa',.9,4)}`;
 case 'plain':return `<g>${an('opacity','1;1;0;0;1',4,kt('0;.4;.5;.9;1'))}${para(36,24,[128,120,128,116,90],10,.4)}</g><g opacity="0">${an('opacity','0;0;1;1;0',4,kt('0;.4;.5;.9;1'))}${para(36,30,[80,64,72],12,.9,'fi',6)}</g>`;
 case 'recog':return card(30,22,60,56,'d')+bar(38,32,40,'fi',.2)+`<rect x="40" y="46" width="2" height="12" class="fi">${an('opacity','1;0;1',1)}</rect>`+card(110,22,60,56,'i')+[0,1,2].map(k=>bar(118,32+k*14,40-k*6,k===1?'fa':'fi',k===1?1:.5,6)).join('');
 case 'postel':return [0,1,2].map(k=>`<path class="d" d="M30 ${26+k*24}C70 ${26+k*24} 80 50 110 50"/>${bar(30,23+k*24,20+k*6,'fi',.4)}`).join('')+`<rect x="114" y="42" width="56" height="16" rx="8" class="fa"/>`;
 case 'mask':return `<rect x="34" y="36" width="132" height="28" rx="8" class="i"/>`+[0,1,2].map(k=>`<rect x="${44+k*40}" y="47" width="30" height="6" rx="3" class="fi" opacity="0">${an('opacity','0;0;.9;.9;0',4,kt(`0;${f1(k*.2)};${f1(k*.2+.08)};.9;1`))}</rect>`).join('');
 case 'forgive':return ['2026-12-14','12/14/26','Dec 14'].map((t,k)=>txt(30,32+k*18,t,8,'t td')).join('')+`<path class="d" d="M90 50h20m-4-4l4 4-4 4"/>${txt(120,53,'Dec 14, 2026',9,'t ta')}`;
 case 'overflow':return `<rect x="40" y="38" width="120" height="24" rx="8" class="i"/><defs><linearGradient id="U-o"><stop offset=".7" stop-color="#eee8d5"/><stop offset="1" stop-color="#eee8d5" stop-opacity="0"/></linearGradient><mask id="U-om"><rect x="40" y="38" width="112" height="24" fill="url(#U-o)"/></mask></defs><g mask="url(#U-om)"><rect x="50" y="47" width="160" height="6" rx="3" class="fi" opacity=".8">${an('width','40;160;40',5)}</rect></g>`;
 case 'cmd':return `<rect x="40" y="16" width="120" height="68" rx="10" class="i"/><path class="d" d="M40 34H160"/>${bar(50,23,40,'fi',.8)}`+[0,1,2].map(k=>`<rect x="46" y="${40+k*13}" width="108" height="11" rx="4" class="${k===0?'fa':'fd'}" opacity="${k===0?.3:0}"/>${bar(52,43+k*13,60-k*10,'fi',.6,4)}`).join('');
 case 'combo':return `<rect x="40" y="18" width="120" height="22" rx="8" class="i"/><rect x="50" y="27" height="4" rx="2" class="fi">${an('width','0;40;40',3,kt('0;.4;1'))}</rect><rect x="40" y="44" width="120" height="40" rx="8" class="d"/>`+[0,1,2].map(k=>`<rect x="48" y="${50+k*11}" width="${80-k*14}" height="5" rx="2.5" class="${k===0?'fa':'fi'}" opacity=".7">${k?an('opacity','.7;.7;0',3,kt('0;.4;.5')):''}</rect>`).join('');
 case 'html':return txt(40,38,'&lt;nav&gt;',10,'t ta')+bar(60,46,70,'fi',.5)+txt(40,70,'&lt;main&gt;',10,'t ta')+bar(60,78,90,'fi',.5);
 case 'aria':return `<rect x="70" y="40" width="40" height="22" rx="11" class="fi"/><path class="a" d="M110 51H130"/><rect x="130" y="42" width="44" height="18" rx="4" class="a"/>${bar(136,49,30,'fa',.8,4)}`;
 case 'alt':return `<rect x="40" y="16" width="70" height="50" rx="6" class="d"/><path class="fd" d="M44 62L64 40L80 54L92 44L106 62Z"/><circle cx="94" cy="28" r="5" class="fd"/>${bar(40,74,90,'fa',.9,5)}${bar(40,84,60,'fa',.5,4)}`;
 case 'rtl':return [0,1,2,3].map(k=>bar(160-(110-k*16),24+k*12,110-k*16,'fi',.6)).join('')+`<path class="a" d="M70 78H40m4-4l-4 4 4 4"/>`;
 case 'expand':return `<rect x="40" y="38" height="24" rx="12" class="fi">${an('width','50;110;50',4,kt('0;.5;1','.45 0 .55 1;.45 0 .55 1'))}</rect>`+txt(40,80,'EN',8,'t td')+txt(140,80,'DE +30%',8,'t ta','text-anchor="end"');
 case 'cc':return `<rect x="30" y="14" width="140" height="72" rx="6" class="i"/><path class="d" d="M40 60Q80 40 110 52T160 46"/><rect x="58" y="66" width="84" height="12" rx="3" class="fk" opacity=".8"/>${bar(64,69.5,56,'fi',.9,5)}`;
 case 'ctx':return Array.from({length:16},(_,k)=>`<rect x="${20+k*10}" y="44" width="8" height="12" rx="2" class="fi" opacity=".45"/>`).join('')+`<rect y="38" width="90" height="24" rx="6" class="a">${an('x','16;96;16',6)}</rect>`;
 case 'redact':return [0,1,2,3].map(k=>bar(40,24+k*14,110-k*12,'fi',.4)+`<rect x="${70+k*6}" y="${23+k*14}" width="0" height="7" rx="2" class="fk">${an('width',`0;${30-k*3};${30-k*3}`,3,`begin="${f1(k*.2)}s" ${kt('0;.4;1')}`)}</rect>`).join('');
 case 'pm':case 'check':case 'log':case 'cut':return [0,1,2,3].map(k=>`<rect x="40" y="${22+k*15}" width="10" height="10" rx="3" class="${v==='cut'?'a':'d'}"/><path class="a" d="M42 ${27+k*15}l3 3 5-6" opacity="0">${an('opacity','0;0;1;1;0',5,kt(`0;${f1(.1+k*.18)};${f1(.14+k*.18)};.9;1`))}</path>${bar(58,24.5+k*15,90-k*12,'fi',.5)}`).join('');
 case 'divide':return card(30,16,64,68,'d')+[0,1,2].map(k=>bar(38,24+k*20,44,'fi',.6)+`<path class="d" d="M38 ${36+k*20}H86"/>`).join('')+card(106,16,64,68,'d')+[0,1,2].map(k=>bar(114,24+k*20,44,'fi',.6)).join('');
 case 'micro':return `<rect x="56" y="54" width="88" height="24" rx="12" class="fi"/>${txt(100,70,'Send invite',10,'t tk','text-anchor="middle" font-weight="600"')}${bar(56,32,70,'fi',.4)}${bar(56,42,50,'fi',.25,4)}`;
 case 'voice':return `<rect x="30" y="22" width="80" height="22" rx="11" class="fd"/><rect x="90" y="54" width="80" height="22" rx="11" class="fa" opacity=".5"/>${bar(40,30.5,50,'fi',.8)}${bar(100,62.5,50,'fi',.9)}`;
 }
 return para(40,26,[120,110,116,80]);
};
M.chat=(v)=>{
 const user=(y,w)=>`<rect x="${170-w}" y="${y}" width="${w}" height="16" rx="8" class="fd"/>`;
 const ai=(y,w,c='d',ex='')=>`<rect x="30" y="${y}" width="${w}" height="16" rx="8" class="${c}" ${ex}/>`;
 const dots=(x,y)=>[0,1,2].map(k=>`<circle cx="${x+k*7}" cy="${y}" r="2" class="fi">${an('opacity','.2;1;.2',1,`begin="${f1(k*.2)}s"`)}</circle>`).join('');
 switch(v){
 case 'stream':return user(16,60)+`<rect x="30" y="40" height="10" rx="5" class="fi" opacity=".7">${an('width','0;120;120',4,kt('0;.6;1'))}</rect><rect x="30" y="56" height="10" rx="5" class="fi" opacity=".5">${an('width','0;0;90;90',4,kt('0;.5;.9;1'))}</rect><rect y="40" width="2" height="10" class="fa">${an('x','30;150;150',4,kt('0;.6;1'))}</rect>`;
 case 'hitl':return user(14,56)+ai(36,110,'d')+bar(38,42,70,'fi',.6,4)+`<rect x="30" y="60" width="54" height="18" rx="9" class="fa">${an('opacity','.5;1;.5',1.6)}</rect><rect x="90" y="60" width="44" height="18" rx="9" class="d"/>`;
 case 'cite':return user(14,56)+ai(36,130,'d')+bar(38,42,100,'fi',.6,4)+[0,1].map(k=>`<rect x="${30+k*28}" y="60" width="22" height="14" rx="7" class="a"/>${txt(41+k*28,70,k+1,8,'t ta','text-anchor="middle"')}`).join('');
 case 'stop':return user(14,56)+`<rect x="30" y="38" height="10" rx="5" class="fi" opacity=".7">${an('width','0;90;90;0',4,kt('0;.5;.9;1'))}</rect><rect x="88" y="62" width="24" height="24" rx="12" class="fi"/><rect x="95" y="69" width="10" height="10" rx="2" class="fk"/>${ring(100,74,12,22,4,'2')}`;
 case 'halluc':return user(14,56)+ai(36,130,'d')+bar(38,42,40,'fi',.6,4)+`<rect x="82" y="40" width="56" height="8" rx="3" class="fa" opacity=".4"/>${txt(148,48,'?',11,'t ta','font-weight="600"')}`;
 case 'inject':return `<rect x="24" y="18" width="70" height="64" rx="6" class="d"/>`+[0,1,2,3].map(k=>bar(32,28+k*12,50,k===2?'fa':'fi',k===2?.9:.4,4)).join('')+`<path class="a" d="M94 54C120 54 120 40 140 40" stroke-dasharray="2 3"/><rect x="140" y="30" width="40" height="20" rx="10" class="d"/><path class="a" d="M160 58l8 14h-16z"/>${txt(160,70.5,'!',8,'t tk','text-anchor="middle" font-weight="700"')}`;
 case 'mixed':return user(14,60)+ai(36,90,'d')+`<g opacity="0">${an('opacity','0;0;1;1;0',5,kt('0;.4;.5;.9;1'))}<rect x="30" y="60" width="80" height="18" rx="9" class="a"/>${bar(40,66.5,50,'fa',.9)}</g>`;
 }
 return user(16,60)+ai(40,50,'d')+dots(42,48);
};
M.phone=(v)=>{
 const dev=(x,y,w,h,c='i',rx=5)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" class="${c}"/>`;
 switch(v){
 case 'bp':return `<rect x="30" y="16" height="68" rx="6" class="i">${an('width','60;140;60',6,kt('0;.5;1','.45 0 .55 1;.45 0 .55 1'))}</rect><path class="a" d="M110 10V90" stroke-dasharray="3 3"/><g>${an('opacity','1;1;0;0;1',6,kt('0;.3;.35;.7;1'))}${bar(38,26,44,'fi',.7,8)}${bar(38,40,44,'fi',.4,8)}${bar(38,54,44,'fi',.4,8)}</g><g opacity="0">${an('opacity','0;0;1;1;0',6,kt('0;.3;.35;.7;1'))}<rect x="38" y="26" width="30" height="50" rx="3" class="fd"/>${bar(76,26,80,'fi',.7,8)}${bar(76,40,80,'fi',.4,8)}</g>`;
 case 'cq':return dev(20,16,60,68,'d')+dev(90,16,90,68,'d')+`<rect x="26" y="22" width="48" height="40" rx="4" class="a"/><rect x="30" y="26" width="40" height="16" rx="3" class="fa" opacity=".4"/><rect x="96" y="22" width="78" height="24" rx="4" class="a"/><rect x="100" y="26" width="24" height="16" rx="3" class="fa" opacity=".4"/>`;
 case 'thumb':return `<defs><radialGradient id="U-t" cx=".75" cy="1" r="1"><stop offset="0" stop-color="var(--acc)" stop-opacity=".6"/><stop offset=".6" stop-color="var(--acc)" stop-opacity=".1"/><stop offset="1" stop-color="var(--acc)" stop-opacity="0"/></radialGradient></defs>${phoneF(70,8,60,86)}<rect x="71" y="9" width="58" height="84" rx="9" fill="url(#U-t)"/>`;
 case 'safe':return phoneF(70,8,60,86)+`<rect x="90" y="12" width="20" height="6" rx="3" class="fi"/><rect x="76" y="22" width="48" height="62" rx="4" class="a" stroke-dasharray="3 3"/><rect x="88" y="88" width="24" height="2.4" rx="1.2" class="fi"/>`;
 case 'adapt':return `<g>${an('opacity','1;1;0;0;1',6,kt('0;.4;.5;.9;1'))}${phoneF(76,10,48,80)}<rect x="77" y="76" width="46" height="13" class="fd"/>${[0,1,2,3].map(k=>`<circle cx="${84+k*11}" cy="82" r="2.4" class="${k?'fi':'fa'}"/>`).join('')}</g><g opacity="0">${an('opacity','0;0;1;1;0',6,kt('0;.4;.5;.9;1'))}${dev(30,14,140,72)}<rect x="31" y="15" width="26" height="70" class="fd"/>${[0,1,2,3].map(k=>`<rect x="36" y="${24+k*10}" width="16" height="5" rx="2.5" class="${k?'fi':'fa'}" opacity="${k?.5:1}"/>`).join('')}</g>`;
 case 'mobile':return dev(20,20,110,64,'d')+dev(140,28,40,56,'i',6)+bar(146,38,28,'fa',1,6)+bar(146,50,22,'fi',.5,4)+bar(146,58,26,'fi',.5,4)+bar(28,30,60,'fi',.3,6)+`<path class="a" d="M136 56h-6m3-3l-3 3 3 3" opacity=".8"/>`;
 }
 return dev(20,22,84,58)+dev(112,28,40,52)+dev(160,36,24,44,'i',4)+[[26,30,72],[118,34,28],[164,42,16]].map(([x,y,w])=>bar(x,y,w,'fa',.8,6)+bar(x,y+10,w,'fi',.4,4)).join('');
};
M.undo=(v)=>{
 if(v==='deploy')return [['v1',40],['v2',90],['v3',140]].map(([l,x],k)=>`<rect x="${x-20}" y="38" width="40" height="24" rx="12" class="${k===2?'a':k===1?'gl':'gl2'}"/>${txt(x,54,l,10,k===2?'t ta':'t','text-anchor="middle"')}`).join('')+`<path class="a" d="M146 34l8-8M154 34l-8-8"/><path class="i" d="M138 70Q115 86 92 70"/><path class="i" d="M96 66l-4 4 5 2"/><circle r="3" class="fa">${mo('M138 70Q115 86 92 70',2.4)}</circle>`;
 if(v==='back')return `<rect x="56" y="14" width="88" height="72" rx="8" class="i"/><g>${tf('translate','0 0;0 0;-100 0;-100 0;0 0',5,kt('0;.3;.45;.85;1','0 0 1 1;.4 0 .2 1;0 0 1 1;.4 0 .2 1'))}<g>${[0,1,2,3].map(k=>bar(64,22+k*14,60,k===2?'fa':'fi',k===2?1:.4,8)).join('')}</g></g><path class="a" d="M48 50h-14m5-5l-5 5 5 5"/>`;
 if(v==='restore')return `<rect x="56" y="16" width="88" height="66" rx="8" class="i"><animate attributeName="opacity" values="1;1;.15;.15;1" dur="5s" ${kt('0;.3;.4;.6;.7')} ${R}/></rect><rect x="64" y="40" width="50" height="10" rx="3" class="fa"/>`;
 return [0,1,2].map(k=>`<g>${k===1?an('opacity','1;1;0;0;1',5,kt('0;.2;.3;.7;.8')):''}${k===2?tf('translate','0 0;0 0;0 -16;0 -16;0 0',5,kt('0;.25;.35;.7;.8','0 0 1 1;.4 0 .2 1;0 0 1 1;.4 0 .2 1')):''}${card(50,18+k*16,100,12,k===1?'a':'d',4)}${bar(56,22+k*16,50,'fi',.5,4)}</g>`).join('')+`<g opacity="0">${an('opacity','0;0;1;1;0',5,kt('0;.25;.32;.65;.7'))}<rect x="64" y="70" width="72" height="18" rx="9" class="fi"/>${txt(100,82,'Undo',9,'t tk','text-anchor="middle" font-weight="600"')}</g>`;
};
M.toggle=(v)=>{
 const sw=(x,y,b=0,big=false,c='fa')=>{const w=big?60:34,h=big?30:18;return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h/2}" class="d"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h/2}" class="${c}" opacity="0">${an('opacity','0;0;1;1;0',4,`begin="${b}s" ${kt('0;.3;.4;.8;.9')}`)}</rect><circle cx="${x+h/2}" cy="${y+h/2}" r="${h/2-3}" class="fi">${an('cx',`${x+h/2};${x+h/2};${x+w-h/2};${x+w-h/2};${x+h/2}`,4,`begin="${b}s" ${kt('0;.3;.4;.8;.9','0 0 1 1;.2 .8 .2 1;0 0 1 1;.2 .8 .2 1')}`)}</circle>`;};
 switch(v){
 case 'a11y':return [0,1,2].map(k=>bar(40,26+k*20,70,'fi',.5,5)+sw(126,22+k*20,k*.6)).join('');
 case 'micro':return `<g transform="translate(100 50)"><g>${tf('scale','1;1;1.2;1;1',2,kt('0;.4;.5;.6;1'))}<path class="fa" transform="translate(-100 -50)" d="M100 66C84 54 78 46 78 38a10 10 0 0 1 22-4a10 10 0 0 1 22 4c0 8-6 16-22 28z"/></g></g>${ring(100,48,10,34,2,'.8')}`;
 case 'switch':return sw(40,40,0)+`<rect x="130" y="40" width="20" height="20" rx="5" class="i"/><path class="a" d="M134 50l4 4 8-9" stroke-width="2" opacity="0">${an('opacity','0;0;1;1;0',4,kt('0;.3;.4;.8;.9'))}</path><rect x="118" y="70" width="44" height="14" rx="7" class="d"/>${txt(140,80,'Save',8,'t td','text-anchor="middle"')}`;
 case 'mode':return `<rect x="50" y="36" width="100" height="28" rx="14" class="d"/><rect y="38" width="48" height="24" rx="12" class="fa">${an('x','52;100;52',4,kt('0;.5;1','.2 .8 .2 1;.2 .8 .2 1'))}</rect>${txt(76,54,'Edit',9,'t','text-anchor="middle"')}${txt(124,54,'View',9,'t','text-anchor="middle"')}`;
 case 'auto':return `<rect x="40" y="46" width="120" height="6" rx="3" class="d"/><rect x="40" y="46" height="6" rx="3" class="fa">${an('width','20;100;20',5)}</rect><circle cy="49" r="8" class="fi">${an('cx','60;140;60',5)}</circle>${txt(40,72,'ask',8,'t td')}${txt(160,72,'act',8,'t td','text-anchor="end"')}`;
 case 'breaker':return `<path class="i" d="M30 50H76M124 50H170"/><circle cx="76" cy="50" r="3" class="fi"/><circle cx="124" cy="50" r="3" class="fi"/><g>${tf('rotate','0 76 50;-34 76 50;-34 76 50;0 76 50',4,kt('0;.2;.7;.9'))}<path class="a" d="M76 50H124" stroke-width="3"/></g><circle r="3" class="fi">${mo('M30 50H76',1.2)}</circle>`;
 case 'gate':case 'regress':return `<path class="d" d="M24 50H176"/><circle r="4" class="fi">${mo('M24 50H96L96 50H176',4,kt('0;.3;.7;1'))}</circle><g>${tf('rotate','0 100 70;0 100 70;-80 100 70;-80 100 70;0 100 70',4,kt('0;.3;.4;.9;1'))}<path class="a" d="M100 70V30" stroke-width="3"/></g>${v==='gate'?`<circle cx="100" cy="22" r="7" class="a"/><path class="a" d="M96 22l3 3 5-6"/>`:''}`;
 case 'kill':return sw(60,34,0,true,'fa')+`<path class="a" d="M140 34v14m-6-10a10 10 0 1 0 12 0"/>`;
 case 'flag':return `<path class="i" d="M50 76V22M50 24h28l-6 8 6 8H50"/>`+sw(100,40,0);
 case 'rm':return `<path class="d" d="M40 40h40M46 50h34M40 60h40" stroke-dasharray="4 4">${an('stroke-dashoffset','0;-16',.8)}</path>`+sw(110,41,0);
 case 'default':return [0,1,2].map(k=>`<rect x="${40+k*42}" y="34" width="36" height="32" rx="8" class="${k===1?'a':'d'}"/>${k===1?`<path class="a" d="M${50+k*42} 50l5 5 9-10"/>`:''}`).join('');
 }
 return sw(83,41);
};
M.funnel=(v)=>{
 const star=(x,y,s=1,c='fa')=>`<path class="${c}" transform="translate(${x} ${y}) scale(${s})" d="M0-8l2.4 5 5.6.8-4 3.9 1 5.5L0 4.6l-5 2.6 1-5.5-4-3.9 5.6-.8z"/>`;
 switch(v){
 case 'pit':return `<path class="i" d="M24 26Q100 120 176 26"/><circle r="6" class="fa">${mo('M30 20Q60 60 100 66',3,kt('0;1','.6 0 .4 1'))}</circle>`;
 case 'goal':return `<rect x="30" y="44" width="140" height="12" rx="6" class="d"/><rect x="30" y="44" height="12" rx="6" class="fa">${an('width','0;140;140',4,kt('0;.85;1','.7 0 .9 .4;0 0 1 1'))}</rect>${star(176,30,1)}`;
 case 'zeig':return `<circle cx="100" cy="50" r="24" class="d"/><path class="a" d="M100 26A24 24 0 1 1 78 60" stroke-width="3"/><circle cx="78" cy="60" r="4" class="fa">${an('opacity','1;.2;1',1.4)}</circle>`;
 case 'star':return star(100,24,1.6)+[30,70,130,170].map(x=>`<path class="d" d="M${x} 86L100 30"/><circle r="2.4" class="fi">${mo(`M${x} 86L100 32`,3,`begin="${f1(-x/60)}s"`)}</circle>`).join('');
 case 'ftue':return `<path class="d" d="M30 74H170"/>`+[40,80,120].map((x,k)=>`<circle cx="${x}" cy="74" r="5" class="${k===2?'fa':'fi'}"/>`).join('')+star(160,58,1.2)+`<circle r="4" class="fa">${mo('M40 66H120Q140 40 160 58',4)}</circle>`;
 }
 return `<path class="d" d="M30 80H170"/><path class="i" d="M30 80C60 80 80 76 100 40"/>${star(100,32,1.3)}<path class="d" d="M100 40C120 30 150 28 170 26" stroke-dasharray="2 3"/><circle r="4" class="fi">${mo('M30 80C60 80 80 76 100 40',3)}</circle>`;
};
M.stagger=(v)=>{
 if(v==='chor')return [[-30,0],[0,-20],[30,0],[0,20]].map(([dx,dy],k)=>`<rect x="${40+k*32}" y="38" width="26" height="24" rx="6" class="${k===0?'fa':'fi'}" opacity="0">${an('opacity','0;0;1;1;0',4,kt(`0;${f1(k*.1)};${f1(k*.1+.15)};.85;1`))}${tf('translate',`${dx} ${dy};${dx} ${dy};0 0;0 0;0 0`,4,kt(`0;${f1(k*.1)};${f1(k*.1+.15)};.85;1`,'0 0 1 1;.2 .8 .2 1;0 0 1 1;0 0 1 1'))}</rect>`).join('');
 return [0,1,2,3,4].map(k=>`<rect x="56" y="${16+k*14}" width="88" height="10" rx="5" class="${k===0?'fa':'fi'}" opacity="0">${an('opacity','0;0;.8;.8;0',4,kt(`0;${f1(k*.07)};${f1(k*.07+.12)};.85;1`))}${tf('translate',`0 8;0 8;0 0;0 0;0 0`,4,kt(`0;${f1(k*.07)};${f1(k*.07+.12)};.85;1`,'0 0 1 1;.2 .8 .2 1;0 0 1 1;0 0 1 1'))}</rect>`).join('');
};
M.optical=()=>`<circle cx="100" cy="50" r="30" class="i"/><path class="d" d="M100 14V86M64 50H136" stroke-dasharray="2 3"/><path class="fa" d="M-10-14L16 0L-10 14Z">${tf('translate','100 50;104 50;104 50;100 50',4,kt('0;.3;.8;1','.2 .8 .2 1;0 0 1 1;.4 0 .2 1'))}</path>`;
M.split=(v)=>{
 const L=`<rect x="30" y="16" width="140" height="68" rx="6" class="d"/>`;
 const left=`<path class="d" d="M34 70L64 44L86 60L104 50L126 70" opacity=".8"/>`;
 const right=`<path class="fa" opacity=".5" d="M34 80L64 44L86 60L104 50L166 80Z"/><circle cx="140" cy="34" r="6" class="fa"/>`;
 const handle=`<g>${tf('translate','-30 0;30 0;-30 0',5,kt('0;.5;1','.45 0 .55 1;.45 0 .55 1'))}<path class="fi" d="M100 12V88" stroke="#eee8d5" stroke-width="2"/><circle cx="100" cy="50" r="7" class="fi"/><path d="M97 47l-3 3 3 3M103 47l3 3-3 3" stroke="#002b36" stroke-width="1.4" fill="none"/></g>`;
 const clip=`<defs><clipPath id="U-sp"><rect x="0" y="0" height="100" width="100">${an('width','70;130;70',5,kt('0;.5;1','.45 0 .55 1;.45 0 .55 1'))}</rect></clipPath></defs>`;
 switch(v){
 case 'ab':case 'blind':{const l=v==='ab'?['A','B']:['?','?'];return L+`<path class="d" d="M100 16V84"/>${txt(65,56,l[0],22,'t','text-anchor="middle" font-weight="600"')}${txt(135,56,l[1],22,'t ta','text-anchor="middle" font-weight="600"')}`;}
 case 'jakob':return [0,1].map(k=>card(34+k*70,18,62,64,'d')+`<rect x="${40+k*70}" y="24" width="50" height="8" rx="3" class="fd"/><rect x="${40+k*70}" y="38" width="22" height="38" rx="3" class="fd"/><rect x="${66+k*70}" y="38" width="24" height="18" rx="3" class="${k?'fa':'fd'}" opacity="${k?.6:1}"/>`).join('');
 case 'diff':return L+left+`<rect x="100" y="38" width="24" height="20" class="fa" opacity=".5"><animate attributeName="opacity" values=".1;.6;.1" dur="1.6s" ${R}/></rect>`;
 case 'golden':return card(34,24,56,52,'d')+bar(42,34,40,'fi',.6)+bar(42,46,30,'fi',.6)+card(110,24,56,52,'d')+bar(118,34,40,'fi',.6)+bar(118,46,30,'fi',.6)+`<path class="a" d="M94 50h12"/><circle cx="138" cy="66" r="7" class="fa"/><path d="M134.5 66l2.5 2.5 4.5-5" stroke="#002b36" stroke-width="1.6" fill="none"/>`;
 case 'tv':case 'fa':return card(30,26,52,48,'d')+card(118,26,52,48,'d')+txt(56,55,v==='tv'?'src':'M',12,'t','text-anchor="middle"')+txt(144,55,v==='tv'?'asm':'C',12,'t','text-anchor="middle"')+`<path class="a" d="M92 46h16M92 54h16"/>`;
 }
 return clip+L+left+`<g clip-path="url(#U-sp)" transform="translate(0 0)"><rect x="30" y="16" width="140" height="68" rx="6" class="fk"/>${right}</g>`+handle;
};

/* Visual motifs, part 4: engineering and theory. */
M.nodes=(v,r)=>{
 let N=[[40,30],[70,64],[100,24],[118,56],[150,30],[160,72],[84,86],[40,74]];
 const E=[[0,1],[0,2],[1,3],[2,3],[2,4],[3,4],[3,5],[4,5],[1,6],[6,3],[7,1],[7,0]];
 const node=(p,c='fi',rr=5)=>`<circle cx="${p[0]}" cy="${p[1]}" r="${rr}" class="${c}"/>`;
 const edge=(a,b,c='d',ex='')=>`<path class="${c}" d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" ${ex}/>`;
 const pkt=(a,b,d,bg,c='fa')=>`<circle r="2.4" class="${c}">${mo(`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`,d,`begin="${bg}s"`)}</circle>`;
 const base=(hi=[])=>E.map(([a,b])=>edge(N[a],N[b])).join('')+N.map((p,k)=>node(p,hi.includes(k)?'fa':'fi')).join('');
 switch(v){
 case 'health':return [40,100,160].map((x,k)=>`<rect x="${x-18}" y="20" width="36" height="26" rx="5" class="${k===2?'gl2':'gl'}"/><circle cx="${x+12}" cy="27" r="2.4" class="${k===2?'fd':'fa'}"/>`).join('')+`<path class="a" d="M14 72H48l5-14 6 26 6-18 4 6H108l5-14 6 26 6-18 4 6H186" stroke-dasharray="260" stroke-dashoffset="260">${an('stroke-dashoffset','260;0;0',3.2,kt('0;.55;1'))}</path><path class="d" d="M160 50v10" stroke-dasharray="2 3"/>`;
 case 'quorum':return base()+`<ellipse cx="70" cy="48" rx="46" ry="38" class="a" stroke-dasharray="3 3"/><ellipse cx="124" cy="48" rx="46" ry="36" class="a" stroke-dasharray="3 3" opacity=".6"/>`+node(N[3],'fa',6)+node(N[1],'fa',6);
 case 'raft':return base()+`<path class="fa" d="M93 12l3 4 4-6 4 6 3-4v8h-14z"/>`+[0,1,3,4].map((k,i)=>pkt(N[2],N[k],1.6,f1(-i*.2))).join('');
 case 'cap':return base()+`<path class="a" d="M108 8L92 96" stroke-width="2" stroke-dasharray="5 4"/><g>${an('opacity','1;.2;1',1.6)}${pkt(N[2],N[3],1.6,0,'fi')}</g>`;
 case 'flp':return base()+`<path class="a" d="M112 50l12 12M124 50l-12 12" stroke-width="2"/>`+[0,1,2].map(k=>`<circle cx="${N[k][0]}" cy="${N[k][1]-12}" r="1.6" class="fi">${an('opacity','.2;1;.2',1.2,`begin="${f1(k*.3)}s"`)}</circle>`).join('');
 case 'chaos':return E.map(([a,b])=>edge(N[a],N[b])).join('')+N.map((p,k)=>`<circle cx="${p[0]}" cy="${p[1]}" r="5" class="fi">${an('opacity',k%3===1?'1;1;.12;.12;1':'1',4,`begin="${f1(-k*.7)}s" ${k%3===1?kt('0;.4;.45;.7;.75'):''}`)}</circle>`).join('');
 case 'social':return [[60,40],[100,30],[140,44],[80,70],[124,72]].map(([x,y],k)=>`<circle cx="${x}" cy="${y}" r="10" class="fd"/><circle cx="${x+7}" cy="${y-7}" r="3" class="fa">${an('opacity','1;.3;1',1.6+k*.3)}</circle>`).join('')+`<path class="d" d="M60 40L100 30L140 44L124 72L80 70Z" stroke-dasharray="2 4"/>`;
 case 'model':return `<g opacity=".5">${base()}</g><g transform="translate(6 4)">${E.slice(0,8).map(([a,b])=>edge(N[a],N[b],'a')).join('')}</g>`;
 case 'ia':{const T=[[100,18],[56,46],[100,46],[144,46],[40,78],[72,78],[128,78],[160,78]],L=[[0,1],[0,2],[0,3],[1,4],[1,5],[3,6],[3,7]];return L.map(([a,b])=>`<path class="d" d="M${T[a][0]} ${T[a][1]}V${(T[a][1]+T[b][1])/2}H${T[b][0]}V${T[b][1]}"/>`).join('')+T.map((p,k)=>`<rect x="${p[0]-9}" y="${p[1]-6}" width="18" height="12" rx="3" class="${k===0?'fa':'fi'}" opacity="${k?.7:1}"/>`).join('');}
 case 'sea':return E.map(([a,b],k)=>edge(N[a],N[b],k%3?'d':'a',k%3?'':'stroke-dasharray="3 3"')).join('')+N.map(p=>`<rect x="${p[0]-5}" y="${p[1]-5}" width="10" height="10" rx="2" class="fi"/>`).join('');
 case 'egraph':return base()+`<rect x="26" y="18" width="56" height="58" rx="10" class="a" stroke-dasharray="3 3"/><rect x="92" y="14" width="70" height="50" rx="10" class="a" stroke-dasharray="3 3"/>`;
 case 'dist':return `<circle cx="50" cy="50" r="10" class="fi"/><circle cx="150" cy="50" r="10" class="fa"/><path class="d" d="M60 50H140" stroke-dasharray="3 3"/><circle cy="50" r="6" class="fd">${an('cx','100;80;120;100',4)}</circle>`;
 case 'edge':{let s=`<circle cx="100" cy="50" r="34" class="d"/><circle cx="100" cy="50" r="6" class="fd"/>`;for(let k=0;k<8;k++){const a=k/8*2*Math.PI,x=100+Math.cos(a)*34,y=50+Math.sin(a)*34*.9,ux=100+Math.cos(a)*50,uy=50+Math.sin(a)*48;s+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="3.5" class="fa"/><circle cx="${f1(ux)}" cy="${f1(uy)}" r="2" class="fi" opacity=".6"/><circle r="1.6" class="fi">${mo(`M${f1(ux)} ${f1(uy)}L${f1(x)} ${f1(y)}`,1.2,`begin="${f1(-k*.15)}s"`)}</circle>`;}return s;}
 case 'canary':return `<circle cx="36" cy="50" r="6" class="fi"/>`+[[150,26,'fi'],[150,50,'fi'],[150,74,'fa']].map(([x,y,c],k)=>`<path class="d" d="M42 50C90 50 100 ${y} ${x-8} ${y}"/><rect x="${x-8}" y="${y-8}" width="16" height="16" rx="4" class="${c}"/>`+[0,1,2].map(j=>k<2||j===0?`<circle r="2.2" class="${k===2?'fa':'fi'}">${mo(`M42 50C90 50 100 ${y} ${x-8} ${y}`,2,`begin="${f1(-j*.66-k*.2)}s"`)}</circle>`:'').join('')).join('');
 case 'sys':return base([2,3])+[N[2],N[3]].map(p=>`<path class="fa" d="M${p[0]} ${p[1]-14}c4 4 6 8 0 12-6-4-4-8 0-12z">${an('opacity','.4;1;.4',1)}</path>`).join('');
 }
 return base()+E.slice(0,6).map(([a,b],k)=>pkt(N[a],N[b],2,f1(-k*.4))).join('');
};
M.pipe=(v)=>{
 const labels={mda:['M','D','A'],four:['ki','sho','ten','ketsu'],ssa:['x1','x2','x3'],cqrs:null,pso:['src','compile','cache'],steps:null,crumbs:null}[v];
 const boxes=(n,lab)=>{const w=n>3?28:34,gap=(150-n*w)/(n-1);let s='';for(let k=0;k<n;k++){const x=25+k*(w+gap);s+=`<rect x="${f1(x)}" y="38" width="${w}" height="24" rx="6" class="${k===n-1?'a':'i'}"/>`+(lab?txt(f1(x+w/2),53.5,lab[k],8,'t','text-anchor="middle"'):'')+(k<n-1?`<path class="d" d="M${f1(x+w+2)} 50H${f1(x+w+gap-2)}"/>`:'');}return s;};
 const tok=(d=3)=>`<circle r="3" class="fa">${mo('M25 50H175',d)}</circle>`;
 switch(v){
 case 'mda':return boxes(3,labels)+`<path class="d" d="M42 72C70 86 130 86 158 72" stroke-dasharray="2 3"/><path class="a" d="M42 28C70 14 130 14 158 28"/>`;
 case 'steps':return `<path class="d" d="M40 50H160"/><path class="a" d="M40 50H160" stroke-dasharray="120" stroke-dashoffset="120">${an('stroke-dashoffset','120;0;0',4,kt('0;.8;1'))}</path>`+[40,80,120,160].map((x,k)=>`<circle cx="${x}" cy="50" r="7" class="fd"/><circle cx="${x}" cy="50" r="7" class="fa" opacity="0">${an('opacity','0;0;1;1',4,kt(`0;${f1(k*.26)};${f1(k*.26+.02)};1`))}</circle>`).join('');
 case 'crumbs':return [0,1,2,3].map(k=>`${bar(30+k*38,46,26,k===3?'fa':'fi',k===3?1:.5,8)}${k<3?`<path class="d" d="M${60+k*38} 46l4 4-4 4"/>`:''}`).join('');
 case 'link':return `<rect x="24" y="40" width="70" height="20" rx="10" class="i"/>${bar(34,47.5,46,'fa',.9)}<path class="d" d="M98 50h12m-4-4l4 4-4 4"/>${phoneF(124,14,44,72)}<rect x="130" y="36" width="32" height="20" rx="4" class="fa" opacity=".5"/>`;
 case 'cqrs':return `<rect x="24" y="22" width="40" height="20" rx="6" class="i"/><rect x="24" y="58" width="40" height="20" rx="6" class="i"/><rect x="136" y="22" width="40" height="20" rx="6" class="a"/><rect x="136" y="58" width="40" height="20" rx="6" class="d"/><path class="d" d="M64 32H136M136 68H64M156 42V58"/><circle r="2.6" class="fa">${mo('M64 32H136',2)}</circle><circle r="2.6" class="fi">${mo('M136 68H64',2,'begin="-1s"')}</circle>`;
 case 'flow':return boxes(4)+`<path class="a" d="M118 36C118 20 86 20 86 36" stroke-dasharray="2 3"/>`+tok(4);
 case 'bisect':return `<path class="d" d="M24 50H176"/>`+Array.from({length:16},(_,k)=>`<circle cx="${28+k*9.6}" cy="50" r="2.4" class="${k===10?'fa':'fi'}" opacity="${k===10?1:.6}"/>`).join('')+[[24,176,0],[100,176,1],[100,138,2],[119,138,3]].map(([a,b,k])=>`<path class="a" d="M${a} 36H${b}M${a} 32v8M${b} 32v8" opacity="0">${an('opacity','0;1;1;0',5,`begin="${f1(k*1.1)}s" ${kt('0;.05;.2;.22')}`)}</path>`).join('');
 case 'inline':return `<rect x="30" y="40" width="40" height="20" rx="6" class="i"/><rect y="26" width="40" height="20" rx="6" class="a">${an('x','130;70;70;130',4,kt('0;.4;.85;1','.2 .8 .2 1;0 0 1 1;.4 0 .2 1'))}${an('y','26;40;40;26',4,kt('0;.4;.85;1','.2 .8 .2 1;0 0 1 1;.4 0 .2 1'))}</rect>`;
 case 'jit':return boxes(3,['run','hot','fast'])+`<path class="fa" d="M100 24c4 4 6 8 0 12-6-4-4-8 0-12z">${an('opacity','.3;1;.3',.8)}</path>`+tok(2.4);
 case 'det':return [0,1].map(k=>`<rect x="30" y="${24+k*32}" width="26" height="20" rx="6" class="fi"/><path class="d" d="M56 ${34+k*32}H90"/><rect x="90" y="${24+k*32}" width="30" height="20" rx="6" class="i"/><path class="d" d="M120 ${34+k*32}H144"/><rect x="144" y="${24+k*32}" width="26" height="20" rx="6" class="fa"/>`).join('')+`<path class="a" d="M178 34v32" stroke-dasharray="2 2"/>`;
 case 'eff':return `<rect x="40" y="20" width="120" height="60" rx="8" class="a" stroke-dasharray="3 3"/><rect x="58" y="44" width="40" height="20" rx="6" class="i"/>${txt(48,32,'handler',8,'t ta')}<circle r="3" class="fa">${mo('M98 54C120 54 130 30 150 30',2)}</circle>`;
 case 'effect':return boxes(3,['E','R','A'])+tok(3);
 case 'cps':return boxes(3)+`<path class="a" d="M42 66C42 84 158 84 158 66" stroke-dasharray="2 3"/><circle r="3" class="fa">${mo('M42 66C42 84 158 84 158 66',3)}</circle>`;
 }
 return boxes(labels?labels.length:3,labels)+tok();
};
M.pulse=(v,r)=>{
 const lane=y=>`<path class="d" d="M24 ${y}H180"/>`;
 const tick=(x,y,c='i',b=0,d=4)=>`<path class="${c}" d="M${x} ${y-7}v14" opacity="0">${an('opacity','0;1;.25',d,`begin="${f1(b)}s"`)}</path>`;
 const ins=[30,36,40,46,52,90,94,100,140,146,150,156];
 switch(v){
 case 'debounce':return lane(34)+lane(70)+ins.map(x=>`<path class="i" d="M${x} 27v14"/>`).join('')+[64,116,170].map(x=>`<path class="a" d="M${x} 62v16" stroke-width="2.4"/>`).join('')+`<path class="i" d="M0 20V82" opacity=".6">${tf('translate','24 0;180 0',4)}</path>`;
 case 'tick':return lane(50)+Array.from({length:9},(_,k)=>`<path class="${k%4?'i':'a'}" d="M${32+k*18} 42v16"/>`).join('')+`<circle cy="50" r="4" class="fa"><animate attributeName="cx" values="32;50;68;86;104;122;140;158;176" calcMode="discrete" dur="2.4s" ${R}/></circle>`;
 case 'jitter':return lane(34)+lane(70)+[30,44,50,78,82,110,132,160].map(x=>`<path class="i" d="M${x} 27v14"/>`).join('')+Array.from({length:8},(_,k)=>`<path class="a" d="M${44+k*18} 62v16"/>`).join('')+`<rect x="80" y="44" width="40" height="12" rx="4" class="d"/>`;
 case 'freq':return [0,1,2].map(k=>`<circle cx="${50+k*50}" cy="50" r="${12-k*3}" class="${k?'fi':'fa'}" opacity="${1-k*.3}">${an('r',`${12-k*3};${15-k*3};${12-k*3}`,[3,1.4,.6][k])}</circle>${txt(50+k*50,80,['rare','often','constant'][k],8,'t td','text-anchor="middle"')}`).join('');
 case 'bp':return `<circle cx="34" cy="50" r="8" class="fi"/><rect x="70" y="38" width="60" height="24" rx="6" class="i"/><rect x="72" y="40" height="20" rx="4" class="fa" opacity=".5">${an('width','4;56;56;4',5,kt('0;.5;.8;1'))}</rect><circle cx="166" cy="50" r="8" class="fd"/>`+[0,1,2].map(k=>`<circle r="2.4" class="fi">${mo('M42 50H70',1.2,`begin="${f1(k*.4)}s"`)}${an('opacity','1;1;.2;1',5,kt('0;.45;.5;1'))}</circle>`).join('');
 case 'rate':return `<path class="i" d="M80 26h40l-6 50h-28z"/><rect x="88" width="24" rx="2" class="fa" opacity=".6" y="50">${an('y','40;64;40',4)}${an('height','34;10;34',4)}</rect>`+[0,1,2,3].map(k=>`<circle r="2.6" class="fi">${mo('M30 50H80',1.6,`begin="${f1(k*.4)}s"`)}</circle>`).join('');
 case 'backoff':return lane(50)+[30,40,58,92,156].map((x,k)=>`<path class="${k===4?'a':'i'}" d="M${x} 42v16"/>`).join('')+[[30,40],[40,58],[58,92],[92,156]].map(([a,b])=>`<path class="d" d="M${a} 36Q${(a+b)/2} ${30-(b-a)*.2} ${b} 36"/>`).join('');
 case 'fuzz':return `<rect x="120" y="30" width="50" height="40" rx="6" class="i"/>`+['#','%','?','~','@'].map((c,k)=>`<text class="t ta" font-size="11" y="${40+(k%3)*10}">${c}${an('x','20;116',1.8,`begin="${f1(-k*.36)}s"`)}</text>`).join('');
 case 'fixed':return lane(34)+lane(70)+Array.from({length:9},(_,k)=>`<path class="a" d="M${32+k*18} 27v14"/>`).join('')+[32,46,72,84,112,128,150,176].map(x=>`<path class="i" d="M${x} 63v14"/>`).join('');
 }
 return lane(50)+ins.map((x,k)=>tick(x,50,'i',k*.3)).join('');
};
M.log=(v)=>{
 const row=(y,w,c='fi',o=.55)=>`<circle cx="44" cy="${y+3}" r="2.6" class="${c==='fa'?'fa':'fd'}"/>${bar(54,y,w,c,o)}`;
 let s=`<defs><clipPath id="U-lg"><rect x="30" y="14" width="140" height="72"/></clipPath></defs><g clip-path="url(#U-lg)"><g>${tf('translate','0 0;0 -14',1.6)}`;
 for(let k=0;k<7;k++)s+=row(18+k*14,[70,96,84,60,90,76,88][k],k===5?'fa':'fi',k===5?1:.55);
 s+='</g></g>';
 switch(v){
 case 'audit':return s+`<path class="a" d="M160 22h12v10h-12zM162 22v-3a4 4 0 0 1 8 0v3"/>`;
 case 'event':return s+`<rect x="150" y="62" width="30" height="22" rx="6" class="a"/><path class="a" d="M150 30C170 30 170 50 165 60" stroke-dasharray="2 3"/>`;
 case 'delta':return `<rect x="34" y="20" width="56" height="60" rx="6" class="d"/><rect x="110" y="20" width="56" height="60" rx="6" class="d"/>`+[0,1,2,3].map(k=>bar(40,28+k*12,40,'fi',.5)+bar(116,28+k*12,40,k===2?'fa':'fi',k===2?1:.15)).join('');
 case 'crash':return s+`<circle cx="166" cy="26" r="8" class="a"/><path class="a" d="M162 22l8 8M170 22l-8 8"/>`;
 case 'save':return s+`<path class="a" d="M156 32a8 8 0 0 1 0-16a10 10 0 0 1 18 2a6 6 0 0 1 0 14z"/><path class="a" d="M161 24l3 3 5-6">${an('opacity','.2;1;.2',1.6)}</path>`;
 case 'ver':return `<rect x="30" y="34" width="44" height="32" rx="6" class="i"/>${txt(52,54,'v1',11,'t','text-anchor="middle"')}<path class="d" d="M74 50H126"/><circle r="3" class="fa">${mo('M74 50H126',2)}</circle><rect x="126" y="34" width="44" height="32" rx="6" class="a"/>${txt(148,54,'v2',11,'t ta','text-anchor="middle"')}`;
 }
 return s;
};
M.sync=(v)=>{
 const lap=(x,c='i')=>`<rect x="${x}" y="26" width="48" height="34" rx="4" class="${c}"/><path class="${c}" d="M${x-6} 66H${x+54}"/>`;
 const ph=(x,c='i')=>`<rect x="${x}" y="22" width="26" height="46" rx="6" class="${c}"/>`;
 const cloud=(x,y,c='d')=>`<path class="${c}" d="M${x} ${y}a9 9 0 0 1 0-18a12 12 0 0 1 22 2a8 8 0 0 1 0 16z"/>`;
 switch(v){
 case 'offline':return lap(26)+ph(146)+cloud(89,30)+`<path class="a" d="M86 14l30 26"><animate attributeName="opacity" values="1;1;0;0" dur="5s" ${kt('0;.5;.55;1')} ${R}/></path>`+[0,1,2].map(k=>`<circle cx="${40+k*8}" cy="74" r="2.4" class="fa">${an('opacity','1;1;0;0',5,kt(`0;${f1(.55+k*.05)};${f1(.6+k*.05)};1`))}</circle>`).join('');
 case 'swr':return `<rect x="56" y="22" width="88" height="56" rx="8" class="i"/>`+bar(66,34,50,'fi',.4)+`<rect x="66" y="48" width="68" height="20" rx="4" class="fi" opacity=".25"><animate attributeName="class" values="fd;fa;fa" dur="4s" ${kt('0;.6;1')} ${R}/></rect><circle cx="134" cy="32" r="5" class="a" stroke-dasharray="7 4">${tf('rotate','0 134 32;360 134 32',1)}${an('opacity','1;1;0;0',4,kt('0;.55;.6;1'))}</circle>`;
 case 'clock':return [60,140].map((x,k)=>`<circle cx="${x}" cy="50" r="20" class="i"/><path class="${k?'a':'i'}" d="M${x} 50V36">${tf('rotate',k?`40 ${x} 50;0 ${x} 50;0 ${x} 50`:`0 ${x} 50;0 ${x} 50`,4,k?kt('0;.6;1','.2 .8 .2 1;0 0 1 1'):'')}</path><path class="d" d="M${x} 50h9"/>`).join('')+`<path class="d" d="M84 50h32" stroke-dasharray="2 3"/>`;
 case 'persist':return `<rect x="56" y="18" width="88" height="64" rx="8" class="i"/>`+[0,1].map(k=>`<rect x="66" y="${30+k*20}" width="68" height="14" rx="4" class="d"/>`+bar(72,35+k*20,40-k*10,'fa',.9,4)).join('')+`<path class="d" d="M150 26a8 8 0 1 1-2-6m2-4v5h-5"/>`;
 case 'cache':return `<rect x="30" y="34" width="40" height="32" rx="6" class="i"/><rect x="130" y="30" width="40" height="40" rx="8" class="d"/>${txt(150,54,'db',9,'t td','text-anchor="middle"')}<rect x="38" y="44" width="24" height="12" rx="3" class="fa"><animate attributeName="opacity" values="1;1;.2;1" dur="4s" ${kt('0;.5;.6;1')} ${R}/></rect><path class="a" d="M70 50H130" stroke-dasharray="3 3" opacity="0">${an('opacity','0;0;1;0',4,kt('0;.55;.65;.85'))}</path>`;
 case 'ev':return [[40,50],[100,24],[160,50]].map(([x,y],k)=>`<rect x="${x-14}" y="${y-10}" width="28" height="20" rx="5" class="fi"><animate attributeName="class" values="${['fa','fd','fi'][k]};fa;fa" dur="5s" ${kt(`0;${f1(.3+k*.2)};1`)} ${R}/></rect>`).join('')+`<path class="d" d="M54 46L86 30M114 30L146 46M54 54H146" stroke-dasharray="2 3"/>`;
 case 'crdt':return `<rect x="26" y="20" width="44" height="26" rx="6" class="i"/><rect x="26" y="54" width="44" height="26" rx="6" class="i"/>${bar(32,30,20,'fa')}${bar(32,64,26,'fi',.7)}<path class="d" d="M70 33C100 33 100 50 126 50M70 67C100 67 100 50 126 50"/><rect x="126" y="34" width="48" height="32" rx="6" class="a"/>${bar(132,42,20,'fa')}${bar(132,52,26,'fi',.7)}`;
 case 'local':return lap(36,'a')+ph(146,'d')+cloud(98,30)+`<circle r="2.6" class="fa">${mo('M84 42L100 22',2)}</circle><circle cx="60" cy="43" r="5" class="fa">${an('opacity','.5;1;.5',1.4)}</circle>`;
 }
 return lap(26)+ph(146)+`<path class="d" d="M82 40H140M140 50H82"/><circle r="2.6" class="fa">${mo('M82 40H140',2)}</circle><circle r="2.6" class="fi">${mo('M140 50H82',2,'begin="-1s"')}</circle>`;
};
M.shield=(v)=>{
 const sh=(x=100,y=50,s=1,c='i')=>`<path class="${c}" transform="translate(${x} ${y}) scale(${s})" d="M0-26L22-18V0c0 14-10 22-22 28C-12 22-22 14-22 0V-18Z"/>`;
 switch(v){
 case 'authn':return `<rect x="30" y="30" width="48" height="36" rx="6" class="i"/><circle cx="46" cy="44" r="5" class="fi"/>${bar(56,42,16,'fi',.6,4)}${bar(38,56,34,'fi',.4,4)}<path class="d" d="M86 48h20m-4-4l4 4-4 4"/><circle cx="130" cy="48" r="9" class="a"/><path class="a" d="M139 48H170M160 48v8M168 48v6"/>`;
 case 'pq':{let s=sh();for(let i=0;i<5;i++)for(let j=0;j<5;j++){const x=88+i*6,y=36+j*6+(i%2)*3;s+=`<circle cx="${x}" cy="${y}" r="1.3" class="fa"/>`;}return s;}
 case 'least':return [0,1,2].map(k=>`<rect x="${50+k*36}" y="30" width="26" height="44" rx="3" class="${k===1?'a':'d'}"/>`).join('')+`<g>${tf('rotate','-6 91 54;6 91 54;-6 91 54',3)}<circle cx="91" cy="20" r="6" class="fa"/></g>`;
 case 'zt':return [0,1,2].map(k=>`<circle r="3" class="fi">${mo(`M24 ${30+k*20}H100`,2,`begin="${f1(-k*.6)}s"`)}</circle>`).join('')+sh(110,50,.9,'a')+`<path class="a" d="M103 50l5 5 9-10"/><path class="d" d="M132 50H176"/>`;
 case 'poka':return `<path class="i" d="M40 36h30v10h-6v8h6v10H40z"/><path class="a" d="M130 36h30v28h-30v-10h6v-8h-6z"/><g>${tf('translate','0 0;54 0;54 0;0 0',4,kt('0;.4;.8;1','.4 0 .2 1;0 0 1 1;.4 0 .2 1'))}<path class="fi" d="M70 46h6v8h-6z"/></g>`;
 case 'inv':return `<path class="a" d="M24 30H176M24 70H176" stroke-dasharray="3 3"/><path class="i" d="M24 50C60 36 80 64 110 44S150 60 176 50"/><circle r="4" class="fa">${mo('M24 50C60 36 80 64 110 44S150 60 176 50',4)}</circle>`;
 case 'safe':return `<circle cx="70" cy="50" r="16" class="i"/><circle cx="130" cy="50" r="16" class="d" stroke-dasharray="3 3"/><path class="a" d="M120 40l20 20M140 40l-20 20"/><path class="d" d="M86 50H112"/>`;
 case 'pcc':return `<rect x="50" y="18" width="60" height="64" rx="6" class="i"/>`+[0,1,2,3].map(k=>bar(58,28+k*10,40-k*5,'fi',.5,4)).join('')+`<circle cx="114" cy="70" r="14" class="fa"/><path d="M107 70l5 5 9-10" stroke="#002b36" stroke-width="2" fill="none"/>`;
 case 'prevent':return sh()+`<path class="a" d="M90 50l7 7 13-14" stroke-width="2"/>`;
 case 'cheat':return sh(100,50,1,'a')+`<path class="d" d="M28 50H70"/><circle r="3" class="fi">${mo('M28 50H76',1.6)}</circle><path class="a" d="M92 42l16 16M108 42l-16 16"/>`;
 }
 return sh();
};
M.fsm=(v)=>{
 const S=[[50,50],[100,24],[150,50],[100,76]];
 const arc=(a,b,bend=12)=>{const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);return `M${a[0]} ${a[1]}Q${f1(mx-dy/l*bend)} ${f1(my+dx/l*bend)} ${b[0]} ${b[1]}`;};
 const tr=[[0,1],[1,2],[2,3],[3,0]];
 const tp='M'+S[0][0]+' '+S[0][1]+tr.map(([a,b])=>{const p=arc(S[a],S[b]);return p.slice(p.indexOf('Q'));}).join('');
 let s=tr.map(([a,b])=>`<path class="d" d="${arc(S[a],S[b])}"/>`).join('');
 const st=(k,c='i',rr=11)=>`<circle cx="${S[k][0]}" cy="${S[k][1]}" r="${rr}" class="fk"/><circle cx="${S[k][0]}" cy="${S[k][1]}" r="${rr}" class="${c}"/>`;
 switch(v){
 case 'buchi':s+=S.map((_,k)=>st(k,k===2?'a':'i')).join('')+`<circle cx="150" cy="50" r="7.5" class="a"/>`;break;
 case 'parity':s+=S.map((_,k)=>st(k)+txt(S[k][0],S[k][1]+3.5,k+1,9,k===1?'t ta':'t','text-anchor="middle"')).join('');break;
 case 'mn':return `<circle cx="50" cy="50" r="11" class="i"/><circle r="11" class="a" cy="30">${an('cx','120;120;100;100;120',5,kt('0;.3;.5;.9;1'))}${an('cy','30;30;50;50;30',5,kt('0;.3;.5;.9;1'))}</circle><circle r="11" class="a" cy="70">${an('cx','120;120;100;100;120',5,kt('0;.3;.5;.9;1'))}${an('cy','70;70;50;50;70',5,kt('0;.3;.5;.9;1'))}</circle><path class="d" d="M61 50H89"/><circle cx="160" cy="50" r="11" class="i"/>`;
 case 'bisim':return [40,120].map(x0=>[0,1,2].map(k=>`<circle cx="${x0+k*20}" cy="${30+(k%2)*40}" r="8" class="i"/>`).join('')+`<path class="d" d="M${x0+6} 36L${x0+15} 64M${x0+26} 64L${x0+35} 36"/>`).join('')+[0,1,2].map(k=>`<path class="a" d="M${48+k*20} ${30+(k%2)*40}H${112+k*20}" stroke-dasharray="2 4" opacity=".6"/>`).join('');
 case 'mc':{const T=[[100,16],[70,40],[130,40],[50,66],[90,66],[110,66],[150,66],[70,88],[130,88]];const L=[[0,1],[0,2],[1,3],[1,4],[2,5],[2,6],[4,7],[5,8]];return L.map(([a,b])=>`<path class="d" d="M${T[a][0]} ${T[a][1]}L${T[b][0]} ${T[b][1]}"/>`).join('')+T.map((p,k)=>`<circle cx="${p[0]}" cy="${p[1]}" r="5" class="fd"/><circle cx="${p[0]}" cy="${p[1]}" r="5" class="${k===8?'fa':'fi'}" opacity="0">${an('opacity','0;0;1;1;0',6,kt(`0;${f1(k*.09)};${f1(k*.09+.02)};.95;1`))}</circle>`).join('');}
 case 'game':s+=S.map((p,k)=>k%2?`<rect x="${p[0]-10}" y="${p[1]-10}" width="20" height="20" rx="3" class="fk"/><rect x="${p[0]-10}" y="${p[1]-10}" width="20" height="20" rx="3" class="a"/>`:st(k)).join('');break;
 default:s+=S.map((_,k)=>st(k,k===0?'a':'i')).join('');
 }
 return s+`<circle r="4" class="fa">${mo(tp,4,`keyPoints="0;.25;.25;.5;.5;.75;.75;1;1" ${kt('0;.17;.25;.42;.5;.67;.75;.92;1')}`)}</circle>`;
};
M.deadlock=(v)=>{
 if(v==='live')return `<path class="d" d="M30 34H170M30 66H170"/><circle cx="80" r="7" class="fi">${an('cy','42;58;42',1.2)}</circle><circle cx="120" r="7" class="fa">${an('cy','42;58;42',1.2)}</circle>`;
 if(v==='starve')return `<rect x="140" y="38" width="30" height="24" rx="6" class="i"/>`+[0,1,2].map(k=>`<circle r="6" class="fi" cy="50" cx="${40+k*20}">${an('cx',`${40+k*20};124;${40+k*20}`,2.4,`begin="${f1(k*.8)}s" ${kt('0;.4;1')}`)}</circle>`).join('')+`<circle cx="40" cy="78" r="6" class="fa"><animate attributeName="opacity" values="1;.4;1" dur="2s" ${R}/></circle>`;
 return `<circle cx="50" cy="30" r="10" class="fi"/><circle cx="150" cy="70" r="10" class="fi"/><rect x="140" y="20" width="20" height="20" rx="4" class="i"/><rect x="40" y="60" width="20" height="20" rx="4" class="i"/><path class="i" d="M60 30H140"/><path class="i" d="M150 40V60"/><path class="a" d="M140 70H60" stroke-dasharray="4 4">${an('stroke-dashoffset','0;-16',1)}</path><path class="a" d="M50 60V40" stroke-dasharray="4 4">${an('stroke-dashoffset','0;-16',1)}</path>`;
};
M.race=(v)=>`<rect x="88" y="38" width="24" height="24" rx="6" class="i"/><circle r="5" class="fi">${mo('M30 30Q70 30 88 46',2.4,kt('0;1','.5 0 .5 1'))}</circle><circle r="5" class="fa">${mo('M30 70Q70 70 88 54',2.2,kt('0;1','.5 0 .5 1'))}</circle><rect x="92" y="42" width="16" height="16" rx="3" class="fi"><animate attributeName="class" values="fi;fa;fi" dur="2.4s" ${R}/></rect>`+(v==='lww'?`<path class="d" d="M120 50H170"/><path class="a" d="M140 30l14 14M154 30l-14 14"/>`:`<path class="d" d="M112 50H170" stroke-dasharray="2 3"/>`);
M.ops=(v)=>{
 const L=[30,50,70];
 let s=L.map(y=>`<path class="d" d="M24 ${y}H180"/>`).join('');
 if(v==='ser')return `${[[30,40,70,'i'],[50,60,90,'a'],[70,40,60,'d']].map(([y,x,w,c])=>`<rect x="${x}" y="${y-6}" width="${w}" height="12" rx="4" class="${c}"/>`).join('')}<path class="d" d="M24 86H180"/><g>${[[0,'i'],[1,'a'],[2,'d']].map(([k,c])=>`<rect y="81" width="40" height="10" rx="3" class="${c}" x="${30+k*48}"/>`).join('')}</g>`;
 if(v==='vc')return s+[[30,50,'1,0'],[50,90,'1,1'],[30,130,'2,1']].map(([y,x,t])=>`<circle cx="${x}" cy="${y}" r="4" class="fa"/>${txt(x,y-8,t,7,'t td','text-anchor="middle"')}`).join('')+`<path class="a" d="M50 30L90 50L130 30" stroke-dasharray="2 3"/>`;
 if(v==='stutter')return `<path class="d" d="M24 36H180M24 68H180"/>`+[40,80,120,160].map(x=>`<circle cx="${x}" cy="36" r="4" class="fi"/>`).join('')+[40,60,80,100,120,140,160].map((x,k)=>`<circle cx="${x}" cy="68" r="4" class="${k%2?'fd':'fi'}"/>`).join('');
 const ops=[[30,40,90,70],[50,70,130,100],[70,100,160,120]];
 s+=ops.map(([y,a,b,p])=>`<rect x="${a}" y="${y-5}" width="${b-a}" height="10" rx="5" class="fd"/><circle cx="${p}" cy="${y}" r="4" class="fa"/>`).join('');
 return s+`<path class="a" d="M0 20V80" opacity=".7">${tf('translate','60 0;170 0',4)}</path>`;
};
M.lattice=(v)=>{
 const P={top:[100,14],l:[60,40],m:[100,40],rr:[140,40],l2:[70,66],r2:[130,66],bot:[100,88]};
 const E=[['top','l'],['top','m'],['top','rr'],['l','l2'],['m','l2'],['m','r2'],['rr','r2'],['l2','bot'],['r2','bot']];
 const base=()=>E.map(([a,b])=>`<path class="d" d="M${P[a][0]} ${P[a][1]}L${P[b][0]} ${P[b][1]}"/>`).join('')+Object.entries(P).map(([k,p])=>`<circle cx="${p[0]}" cy="${p[1]}" r="4" class="fi"/>`).join('');
 switch(v){
 case 'galois':return [50,150].map((x,k)=>`<path class="d" d="M${x} 16L${x-24} 50L${x} 84L${x+24} 50Z"/>`+[[x,16],[x-24,50],[x+24,50],[x,84]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="3.5" class="${k?'fa':'fi'}"/>`).join('')).join('')+`<path class="a" d="M80 40Q100 30 120 40"/><path class="i" d="M120 60Q100 70 80 60"/>`;
 case 'oct':return `<path class="d" d="M24 50H176M100 10V90"/><path class="fa" opacity=".25" d="M80 22H120L140 40V60L120 78H80L60 60V40Z"/><path class="a" d="M80 22H120L140 40V60L120 78H80L60 60V40Z"/><circle r="3" class="fi">${mo(ell(100,50,28,18),5)}</circle>`;
 case 'interval':return `<path class="d" d="M24 50H176"/>`+[[60,110,'fa',38],[80,150,'fi',62]].map(([a,b,c,y])=>`<rect x="${a}" y="${y-5}" width="${b-a}" height="10" rx="5" class="${c}" opacity=".7"/>`).join('')+Array.from({length:9},(_,k)=>`<path class="d" d="M${30+k*18} 47v6"/>`).join('');
 case 'sound':return `<circle cx="100" cy="50" r="22" class="fi" opacity=".4"/><circle cx="100" cy="50" r="34" class="a" stroke-dasharray="3 3"/><circle cx="90" cy="46" r="3" class="fa"/><circle cx="128" cy="62" r="3" class="fd"/>`;
 case 'cegar':return `<rect x="40" y="18" width="120" height="64" rx="6" class="d"/><path class="a" d="M100 18V82" stroke-dasharray="64" stroke-dashoffset="64">${an('stroke-dashoffset','64;0;0;64',5,kt('0;.3;.9;1'))}</path><path class="a" d="M100 50H160" stroke-dasharray="60" stroke-dashoffset="60">${an('stroke-dashoffset','60;60;0;0;60',5,kt('0;.4;.6;.9;1'))}</path><circle cx="130" cy="66" r="3" class="fa"/>`;
 case 'widen':return base()+`<circle r="5" class="fa">${mo(`M100 88L70 66L60 40L100 14`,3,`keyPoints="0;.3;1;1" ${kt('0;.4;.5;1')}`)}</circle>`;
 case 'mu':return base()+`<circle cx="100" cy="40" r="9" class="a">${an('r','16;9;16',3)}</circle>`;
 }
 return base()+`<circle r="5" class="fa">${mo('M100 88L130 66L140 40L100 14',4)}</circle>`;
};
M.proof=(v)=>{
 const rule=(x,y,w)=>`<path class="i" d="M${x} ${y}H${x+w}"/>`;
 switch(v){
 case 'hoare':return txt(100,56,'{P} C {Q}',20,'t','text-anchor="middle" font-weight="600"')+`<path class="a" d="M48 66H72M128 66H152"/>`;
 case 'vac':return txt(100,60,'&#073642;',34,'t','text-anchor="middle"')+`<circle cx="140" cy="34" r="9" class="fa"/><path d="M136 34l3 3 5-6" stroke="#002b36" stroke-width="1.8" fill="none"/>`;
 case 'sep':return `<rect x="40" y="30" width="48" height="40" rx="6" class="i"/><rect x="112" y="30" width="48" height="40" rx="6" class="a"/>${txt(100,56,'&#073642;',22,'t','text-anchor="middle"')}`;
 case 'smt':return [0,1,2].map(k=>bar(40,26+k*14,70-k*10,'fi',.5,6)).join('')+`<path class="d" d="M118 46h12m-4-4l4 4-4 4"/><rect x="136" y="36" width="36" height="20" rx="10" class="fa"/>${txt(154,50,'SAT',8,'t tk','text-anchor="middle" font-weight="700"')}`;
 case 'tla':return txt(40,40,'&#586e75;',18,'t ta')+bar(62,30,90,'fi',.6,6)+txt(40,66,'&#586e75;',18,'t ta')+bar(62,56,70,'fi',.6,6);
 case 'ch':return `<rect x="30" y="34" width="54" height="32" rx="6" class="i"/>${txt(57,55,'A&#859900;B',10,'t','text-anchor="middle"')}<path class="a" d="M92 44h16M108 56H92"/><rect x="116" y="34" width="54" height="32" rx="6" class="a"/>${txt(143,55,'&#586e75;x.f',10,'t ta','text-anchor="middle"')}`;
 case 'pi':return txt(100,30,'Vec 3',12,'t ta','text-anchor="middle" font-weight="600"')+[0,1,2].map(k=>`<rect x="${64+k*26}" y="44" width="22" height="22" rx="5" class="gl"/>`).join('')+`<rect x="142" y="44" width="22" height="22" rx="5" class="a" stroke-dasharray="3 3">${an('opacity','0;0;1;0;0',4,kt('0;.4;.5;.7;1'))}</rect><path class="a" d="M145 47l16 16M161 47l-16 16" opacity="0">${an('opacity','0;0;0;1;0',4,kt('0;.4;.55;.65;1'))}</path>`+txt(100,84,'length is part of the type',7,'t td','text-anchor="middle"');
 }
 return `${bar(40,72,40,'fi',.6,6)}${bar(100,72,50,'fi',.6,6)}${rule(36,64,118)}${bar(60,52,70,'fi',.8,6)}${rule(52,44,96)}${bar(76,32,50,'fa',1,6)}${txt(166,48,'&#586e75;',16,'t ta')}`;
};
M.infinity=(v)=>{
 const P='M100 50C80 26 40 26 40 50S80 74 100 50S160 26 160 50S120 74 100 50';
 if(v==='coind')return Array.from({length:8},(_,k)=>`<rect x="${30+k*20}" y="40" width="16" height="20" rx="4" class="fi" opacity="${f1(1-k*.11)}"/>`).join('')+`<g>${tf('translate','0 0;-20 0',1.2)}</g><path class="a" d="M180 50h12m-4-4l4 4-4 4"/>`;
 if(v==='ltl')return `<path class="d" d="M24 60H176"/>`+[40,70,100,130,160].map((x,k)=>`<circle cx="${x}" cy="60" r="4" class="${k===3?'fa':'fi'}"/>`).join('')+txt(40,40,'&#586e75;',14,'t')+txt(130,40,'&#586e75;',14,'t ta');
 return `<path class="d" d="${P}"/>`+(v==='live'?`<path class="fa" d="M160 22l2 4 4 .6-3 2.8.8 4.2-3.8-2-3.8 2 .8-4.2-3-2.8 4-.6z"/>`:'')+`<circle r="4.5" class="fa">${mo(P,4)}</circle>`;
};

