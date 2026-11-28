const $=s=>document.querySelector(s),msg=t=>$('#msg').textContent=t;
const N=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'],LO=60,HI=84;
const isB=m=>[1,3,6,8,10].includes(m%12),nm=m=>N[m%12]+(Math.floor(m/12)-1),pc=m=>N[m%12];
const whites=[];for(let m=LO;m<=HI;m++)if(!isB(m))whites.push(m);const W=whites.length;
const pos=m=>isB(m)?[(whites.indexOf(m-1)+.7)/W,.6/W]:[whites.indexOf(m)/W,1/W];

/* keyboard */
const kb=$('#kb'),K={};
for(let m=LO;m<=HI;m++){const e=document.createElement('div'),[x,w]=pos(m);e.className=isB(m)?'b':'w';e.style.left=x*100+'%';e.style.width=w*100+'%';if(m%12==0)e.innerHTML='<i>'+nm(m)+'</i>';e.dataset.m=m;kb.appendChild(e);K[m]=e}
kb.addEventListener('pointerdown',e=>{const k=e.target.closest('[data-m]');if(k){e.preventDefault();press(+k.dataset.m)}});
const fl=(m,c,ms=c=='p'?160:260)=>{const e=K[m];if(!e)return;e.classList.add(c);setTimeout(()=>e.classList.remove(c),ms)};
const mark=(c,a)=>{for(const m in K)K[m].classList.remove(c);a.forEach(m=>K[m]&&K[m].classList.add(c))};

/* sound */
let ac;function snd(m,d=.9){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state=='suspended')ac.resume();const t=ac.currentTime,f=440*2**((m-69)/12),g=ac.createGain();g.connect(ac.destination);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.3,t+.012);g.gain.exponentialRampToValueAtTime(.001,t+Math.max(.3,d));[['triangle',1,1],['sine',2,.3]].forEach(([ty,mu,v])=>{const o=ac.createOscillator(),h=ac.createGain();o.type=ty;o.frequency.value=f*mu;h.gain.value=v;o.connect(h);h.connect(g);o.start(t);o.stop(t+Math.max(.3,d)+.05)})}catch(e){}}

/* staff */
function staff(ms){const L='CDEFGAB',y=s=>100-(s-30)*6;let h='',prev=-9;
for(let i=0;i<5;i++)h+=`<line x1="4" x2="216" y1="${52+i*12}" y2="${52+i*12}" stroke="currentColor"/>`;
h+='<text x="8" y="94" font-size="62" fill="currentColor" font-family="serif">𝄞</text>';
[...ms].sort((a,b)=>a-b).forEach(m=>{const sh=isB(m),s=Math.floor(m/12-1)*7+L.indexOf(N[sh?m%12-1:m%12][0]),x=120+(s-prev==1?17:0),cy=y(s);prev=s;
if(s<=28)for(let k=28;k>=s;k-=2)h+=`<line x1="${x-15}" x2="${x+15}" y1="${y(k)}" y2="${y(k)}" stroke="currentColor"/>`;
if(s>=40)for(let k=40;k<=s;k+=2)h+=`<line x1="${x-15}" x2="${x+15}" y1="${y(k)}" y2="${y(k)}" stroke="currentColor"/>`;
h+=`<ellipse cx="${x}" cy="${cy}" rx="8" ry="6" fill="currentColor"/>`;if(sh)h+=`<text x="${x-27}" y="${cy+8}" font-size="22" fill="currentColor">♯</text>`});
$('#st').innerHTML=h}

/* songs */
function mk(str){let t=0;return str.trim().split(/\s+/).map(x=>{const[a,d]=x.split(':'),r=a.match(/^([A-G]#?)(\d)$/);if(!r)throw 1;const m=N.indexOf(r[1])+(+r[2]+1)*12;if(m<LO||m>HI)throw 1;const n={m,d:d?+d:1,s:t};t+=n.d;return n})}
const SONGS=[
['Classical','Ode to Joy (Beethoven)',100,'E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 E4:1.5 D4:.5 D4:2 E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 D4:1.5 C4:.5 C4:2'],
['Classical','Twinkle Twinkle (Mozart theme)',100,'C4 C4 G4 G4 A4 A4 G4:2 F4 F4 E4 E4 D4 D4 C4:2 G4 G4 F4 F4 E4 E4 D4:2 G4 G4 F4 F4 E4 E4 D4:2 C4 C4 G4 G4 A4 A4 G4:2 F4 F4 E4 E4 D4 D4 C4:2'],
['Classical','Für Elise (opening, Beethoven)',110,'E5:.5 D#5:.5 E5:.5 D#5:.5 E5:.5 B4:.5 D5:.5 C5:.5 A4:1.5 C4:.5 E4:.5 A4:.5 B4:1.5 E4:.5 G#4:.5 B4:.5 C5:1.5 E4:.5 E5:.5 D#5:.5 E5:.5 D#5:.5 E5:.5 B4:.5 D5:.5 C5:.5 A4:1.5 C4:.5 E4:.5 A4:.5 B4:1.5 E4:.5 C5:.5 B4:.5 A4:2'],
['Classical','Minuet in G (Petzold)',110,'D5:1 G4:.5 A4:.5 B4:.5 C5:.5 D5:1 G4:1 G4:1 E5:1 C5:.5 D5:.5 E5:.5 F#5:.5 G5:1 G4:1 G4:1'],
['Classical','Canon in D theme (Pachelbel, in C)',70,'E5:2 D5:2 C5:2 B4:2 A4:2 G4:2 A4:2 B4:2 C5:4'],
['Classical','Greensleeves (traditional)',90,'A4:1 C5:2 D5:1 E5:1.5 F5:.5 E5:1 D5:2 B4:1 G4:1.5 A4:.5 B4:1 C5:2 A4:1 A4:1.5 G#4:.5 A4:1 B4:2 G#4:1 E4:2'],
['Classical','Symphony No. 5 motif (Beethoven)',90,'G4:.5 G4:.5 G4:.5 D#4:3 F4:.5 F4:.5 F4:.5 D4:3'],
['Classical','Eine kleine Nachtmusik (Mozart)',110,'G4:1 D4:.5 G4:1 D4:.5 G4:.5 D4:.5 G4:.5 B4:.5 D5:2 C5:1 A4:.5 C5:1 A4:.5 C5:.5 A4:.5 F#4:.5 A4:.5 D4:2'],
['Classical','Prelude in C (Bach, opening)',100,'C4:.5 E4:.5 G4:.5 C5:.5 E5:.5 G4:.5 C5:.5 E5:.5 C4:.5 E4:.5 G4:.5 C5:.5 E5:.5 G4:.5 C5:.5 E5:.5 C4:.5 D4:.5 A4:.5 D5:.5 F5:.5 A4:.5 D5:.5 F5:.5 C4:.5 D4:.5 A4:.5 D5:.5 F5:.5 A4:.5 D5:.5 F5:.5 C5:4'],
['Classical','Rondo alla Turca (Mozart, opening)',120,'B4:.5 A4:.5 G#4:.5 A4:.5 C5:2 D5:.5 C5:.5 B4:.5 C5:.5 E5:2 F5:.5 E5:.5 D#5:.5 E5:.5 B4:.5 A4:.5 G#4:.5 A4:.5 B4:.5 A4:.5 G#4:.5 A4:.5 C5:2'],
['Classical','Amazing Grace (traditional)',80,'G4:1 C5:2 E5:.5 C5:.5 E5:2 D5:1 C5:2 A4:1 G4:3 G4:1 C5:2 E5:.5 C5:.5 E5:2 D5:1 G5:3'],
['Cinematic (original)','Heroic Horizon (blockbuster style)',96,'C5:1 G4:1 C5:1 E5:2 D5:1 B4:1 G4:3 A4:1 C5:1 F5:2 E5:1 C5:1 G4:3 C5:1 E5:1 G5:2 F5:1 E5:1 D5:2 C5:4'],
['Cinematic (original)','Midnight Sky (sci-fi, A minor)',80,'A4:2 C5:1 E5:1 D5:2 C5:1 B4:1 A4:2 E4:2 F4:1 A4:1 C5:2 B4:1 A4:1 G#4:2 A4:2 E5:3 D5:1 C5:2 B4:2 A4:4']
].map(([c,n,b,s])=>({c,n,b,notes:mk(s)}));
const sg=$('#sg');
function fillSongs(){sg.innerHTML='';let g,last;SONGS.forEach((s,i)=>{if(s.c!=last){g=document.createElement('optgroup');g.label=s.c;sg.appendChild(g);last=s.c}const o=new Option(s.n,i);g.appendChild(o)})}
fillSongs();$('#ca').onclick=()=>{try{const n=mk($('#cs').value);SONGS.push({c:'My songs',n:'My song '+(SONGS.filter(s=>s.c=='My songs').length+1),b:90,notes:n});fillSongs();sg.value=SONGS.length-1;$('#cs').value='';$('#bpm').value=90;$('#bv').textContent=90;msg('Song added. Notes must be C4 to C6, like C4 D4 E4:2 (the number is beats).')}catch(e){msg('Could not read that. Use note names from C4 to C6, like C4 D4 F#4:2.')}};
sg.onchange=()=>{const b=SONGS[sg.value].b;$('#bpm').value=b;$('#bv').textContent=b};
$('#bpm').oninput=e=>{$('#bv').textContent=e.target.value;if(S)S.bpm=+e.target.value};

const cv=$('#cv'),cx=cv.getContext('2d');let S=null;
function size(){const r=devicePixelRatio||1;cv.width=cv.clientWidth*r;cv.height=cv.clientHeight*r;cx.setTransform(r,0,0,r,0,0)}
addEventListener('resize',()=>{size();if(S)draw()});
function draw(){const w=cv.clientWidth,h=cv.clientHeight,ppb=h/6;cx.clearRect(0,0,w,h);
cx.fillStyle='rgba(255,255,255,.04)';whites.forEach((m,i)=>{if(i%2)cx.fillRect(i/W*w,0,w/W,h)});
S.n.forEach((n,j)=>{if((S.mode=='learn'&&j<S.i)||n.s+n.d<S.t-.01)return;const b=h-(n.s-S.t)*ppb,tp=b-n.d*ppb;if(tp>h||b<0)return;const[x,k]=pos(n.m),act=n.s<=S.t+.01;
cx.fillStyle=`hsl(${n.m%12*30},${act?90:70}%,${act?68:56}%)`;cx.beginPath();cx.roundRect(x*w+1,tp+1,k*w-2,Math.max(8,b-tp-2),5);cx.fill();
if(act){cx.strokeStyle='#fff';cx.lineWidth=2;cx.stroke()}
if($('#lb').checked&&b-tp>14){cx.fillStyle='#0b0d1e';cx.font='600 11px sans-serif';cx.textAlign='center';cx.fillText(pc(n.m),(x+k/2)*w,b-6)}});
cx.fillStyle='rgba(255,255,255,.5)';cx.fillRect(0,h-2,w,2)}
function showT(){if(S.mode=='learn'&&S.i<S.n.length){const m=S.n[S.i].m;mark('t',[m]);staff([m]);msg(`Play ${nm(m)}. Hits ${S.hit}, misses ${S.miss}`)}else{mark('t',[])}}
function fin(){S.run=false;mark('t',[]);const a=S.hit+S.miss?Math.round(S.hit/(S.hit+S.miss)*100):100;msg(S.mode=='learn'?`Song complete. Accuracy ${a}% (${S.hit} hits, ${S.miss} misses). Try a faster tempo.`:'Finished. Switch to Learn mode and play it yourself.');draw()}
function loop(now){if(!S||!S.run)return;const dt=Math.min((now-S.last)/1000,.1),adv=dt*S.bpm/60;S.last=now;const nx=S.n[S.i];
if(S.mode=='learn'){S.t=nx&&S.t+adv>=nx.s?Math.max(S.t,nx.s):S.t+adv}
else{S.t+=adv;while(S.f<S.n.length&&S.n[S.f].s<=S.t){const n=S.n[S.f++];play(n.m,n.d*60/S.bpm+.2);fl(n.m,'ok');staff([n.m])}const l=S.n[S.n.length-1];if(S.t>l.s+l.d+.5){fin();return}}
draw();requestAnimationFrame(loop)}
function startSong(){const s=SONGS[sg.value];S={n:s.notes,i:0,f:0,t:-5,mode:$('#md').value,run:true,hit:0,miss:0,last:performance.now(),bpm:+$('#bpm').value};mark('t',[]);if(S.mode=='learn')showT();else msg(`Listen to ${s.n}.`);size();requestAnimationFrame(loop)}
$('#go').onclick=startSong;

/* scales */
const SC={'Major':[0,2,4,5,7,9,11,12],'Natural minor':[0,2,3,5,7,8,10,12],'Harmonic minor':[0,2,3,5,7,8,11,12],'Dorian':[0,2,3,5,7,9,10,12],'Major pentatonic':[0,2,4,7,9,12],'Minor pentatonic':[0,3,5,7,10,12],'Blues':[0,3,5,6,7,10,12]};
const CT={maj:[[0,4,7],''],min:[[0,3,7],'m'],dim:[[0,3,6],'dim'],aug:[[0,4,8],'aug'],sus4:[[0,5,7],'sus4'],maj7:[[0,4,7,11],'maj7'],min7:[[0,3,7,10],'m7'],dom7:[[0,4,7,10],'7']};
const PG={'One chord':null,'I–V–vi–IV (pop)':[[0,'maj'],[7,'maj'],[9,'min'],[5,'maj']],'vi–IV–I–V':[[9,'min'],[5,'maj'],[0,'maj'],[7,'maj']],'ii–V–I (jazz)':[[2,'min7'],[7,'dom7'],[0,'maj7']],'i–VI–III–VII (cinematic)':[[0,'min'],[8,'maj'],[3,'maj'],[10,'maj']]};
const fillSel=(id,arr)=>{$(id).innerHTML=arr.map(([v,t])=>`<option value="${v}">${t}</option>`).join('')};
fillSel('#sr',N.map((n,i)=>[i,n]));fillSel('#cr',N.map((n,i)=>[i,n]));fillSel('#sc',Object.keys(SC).map(k=>[k,k]));fillSel('#cp',Object.keys(PG).map(k=>[k,k]));fillSel('#ct',Object.keys(CT).map(k=>[k,k]));
let Q=null;
function startScale(){const r=+$('#sr').value,up=SC[$('#sc').value].map(x=>60+r+x);Q={k:'scale',up,seq:up.concat(up.slice(0,-1).reverse()),i:0,miss:0,t0:0};mark('s',up);scTarget()}
function scTarget(){const m=Q.seq[Q.i];mark('t',[m]);staff([m]);msg(`${N[+$('#sr').value]} ${$('#sc').value}: ${Q.up.map(pc).join(' ')}. Play up and back down. Next: ${pc(m)}. Misses: ${Q.miss}`)}
$('#sh').onclick=()=>{if(!Q||Q.k!='scale')return;Q.seq.forEach((m,i)=>setTimeout(()=>{play(m,.5);fl(m,'ok',300)},i*380))};
['#sr','#sc'].forEach(s=>$(s).onchange=startScale);$('#sx').onclick=startScale;

/* chords */
function startChord(){const p=PG[$('#cp').value],list=p||[[0,$('#ct').value]];Q={k:'chord',list,i:0,hits:{},root:+$('#cr').value};chShow()}
function chShow(){const[off,ty]=Q.list[Q.i],r=(Q.root+off)%12;Q.notes=CT[ty][0].map(x=>60+r+x);Q.hits={};mark('s',[]);mark('t',Q.notes);staff(Q.notes);msg(`Play ${N[r]+CT[ty][1]} together: ${Q.notes.map(pc).join(' ')}. Chord ${Q.i+1} of ${Q.list.length}`)}
['#cr','#cp','#ct'].forEach(s=>$(s).onchange=startChord);$('#cx').onclick=startChord;

/* reading */
function startRead(){Q={k:'read',ok:0,bad:0,st:0,best:0,cur:0};rNext()}
function rNext(){let m;do m=whites[Math.random()*W|0];while(m==Q.cur);Q.cur=m;mark('t',[]);staff([m]);msg(`Which key is this note? Correct ${Q.ok}, wrong ${Q.bad}, streak ${Q.st} (best ${Q.best})`)}
$('#rx').onclick=startRead;$('#rh').onclick=()=>{if(Q&&Q.k=='read'){mark('t',[Q.cur]);setTimeout(()=>mark('t',[]),1200)}};

/* input routing */
const H={
song(m){if(!S||!S.run||S.mode!='learn')return;if(m==S.n[S.i].m){S.hit++;S.i++;fl(m,'ok');if(S.i>=S.n.length)fin();else showT()}else{S.miss++;fl(m,'bad');showT()}},
scale(m){if(!Q||Q.k!='scale')return;if(!Q.t0)Q.t0=Date.now();if(m==Q.seq[Q.i]){fl(m,'ok');if(++Q.i>=Q.seq.length){mark('t',[]);msg(`Scale complete in ${((Date.now()-Q.t0)/1000).toFixed(1)} s with ${Q.miss} misses. Press Restart to beat it.`)}else scTarget()}else{Q.miss++;fl(m,'bad')}},
chord(m){if(!Q||Q.k!='chord'||Q.i>=Q.list.length)return;if(!Q.notes.includes(m)){fl(m,'bad');return}Q.hits[m]=Date.now();if(Q.notes.every(n=>Q.hits[n]&&Date.now()-Q.hits[n]<2500)){Q.notes.forEach(n=>fl(n,'ok',500));if(++Q.i>=Q.list.length){mark('t',[]);msg('Nice. Every chord played. Pick another key or progression.')}else setTimeout(chShow,450)}},
read(m){if(!Q||Q.k!='read')return;if(m==Q.cur){Q.ok++;Q.st++;Q.best=Math.max(Q.best,Q.st);fl(m,'ok');rNext()}else{Q.bad++;Q.st=0;fl(m,'bad');msg(`That was ${nm(Q.cur)}, you played ${nm(m)}. Streak reset. Try again.`)}}};
let tab='song';
function press(m,ext){if(!(ext&&$('#mu').checked))snd(m);fl(m,'p');H[tab]&&H[tab](m)}
const INIT={song(){msg('Choose a song. Learn mode pauses each note until you play it. Press Start.');staff([])},scale:startScale,chord:startChord,read:startRead};
document.querySelectorAll('#tabs button').forEach(b=>b.onclick=()=>{tab=b.dataset.t;document.querySelectorAll('#tabs button').forEach(x=>x.classList.toggle('on',x==b));document.querySelectorAll('.p').forEach(p=>p.hidden=p.id!=tab&&p.id!='midi');cv.hidden=tab!='song';if(S)S.run=false;S=null;Q=null;mark('t',[]);mark('s',[]);staff([]);if(tab=='song')size();INIT[tab]()});
const KM="awsedftgyhujkolp;'";
addEventListener('keydown',e=>{if(e.repeat||e.ctrlKey||e.metaKey||e.target.matches('input,select,textarea'))return;const i=KM.indexOf(e.key.toLowerCase());if(i>=0)press(60+i)});
/* MIDI */
let MA=null,MOUT=null;const ms=t=>$('#ms').textContent=t,CAS=/casio|ct-s|cts/i;
async function midiConnect(){
if(!navigator.requestMIDIAccess){ms('This browser has no Web MIDI. Use Chrome or Edge on a computer or Android phone. iPhone and iPad browsers do not support it.');return}
try{MA=await navigator.requestMIDIAccess();MA.onstatechange=midiList;midiList()}catch(e){ms('MIDI access was blocked. Allow MIDI when the browser asks (or in site settings). If the page is embedded, open its link in its own tab, then press Connect again.')}}
function midiList(){const ins=[...MA.inputs.values()],cur=$('#mi').value;
$('#mi').innerHTML=ins.length?ins.map(i=>`<option value="${i.id}">${i.name}</option>`).join(''):'<option value="">No device found</option>';
const p=ins.find(i=>i.id==cur)||ins.find(i=>CAS.test(i.name))||ins[0];if(p)$('#mi').value=p.id;midiPick()}
function midiPick(){MA.inputs.forEach(i=>i.onmidimessage=null);const inp=MA.inputs.get($('#mi').value),outs=[...MA.outputs.values()];
MOUT=inp?(outs.find(o=>o.name==inp.name)||outs.find(o=>CAS.test(o.name))||null):null;
if(inp){inp.onmidimessage=midiMsg;ms('Connected to '+inp.name+(MOUT?' (can also send sound back).':'.')+' Play any key.')}else ms('No MIDI keyboard found. Check the USB cable and that the CT-S300 is on, then press Connect.')}
function midiMsg(e){const[s,n,v]=e.data;if((s&240)==144&&v){let m=n+12*(+$('#mo').value);while(m<LO)m+=12;while(m>HI)m-=12;press(m,true)}}
function mout(m,d){MOUT.send([144,m,90]);setTimeout(()=>MOUT.send([128,m,0]),d*1000)}
function play(m,d){if(MOUT&&$('#mq').checked)mout(m,d);else snd(m,d)}
$('#mc').onclick=midiConnect;$('#mi').onchange=midiPick;
try{navigator.permissions&&navigator.permissions.query({name:'midi'}).then(p=>{if(p.state=='granted')midiConnect()}).catch(()=>{})}catch(e){}
size();INIT.song();
