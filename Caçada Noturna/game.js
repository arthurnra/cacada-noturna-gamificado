(()=>{'use strict';
const CONFIG={threshold:12,maxPull:72,gravity:180,minSpeed:760,maxSpeed:1100,lives:3,reload:.2,stoneRadius:7,slingSize:0.5};
const $=id=>document.getElementById(id),canvas=$('gameCanvas'),ctx=canvas.getContext('2d'),shell=$('game-shell');
const dirs=['N','NNE','NE','ENE','E','ESE','SE','SSE','S','SSW','SW','WSW','W','WNW','NW','NNW'];
const META={
  "bats": {
    "bat_front_0": {
      "width": 320,
      "height": 320,
      "head": [
        160,
        160
      ],
      "sourceHead": [
        132,
        80
      ]
    },
    "bat_front_1": {
      "width": 320,
      "height": 320,
      "head": [
        160,
        160
      ],
      "sourceHead": [
        509,
        112
      ]
    },
    "bat_front_2": {
      "width": 320,
      "height": 320,
      "head": [
        160,
        160
      ],
      "sourceHead": [
        920,
        137
      ]
    },
    "bat_right_0": {
      "width": 320,
      "height": 320,
      "head": [
        160,
        160
      ],
      "sourceHead": [
        184,
        489
      ]
    },
    "bat_right_1": {
      "width": 320,
      "height": 320,
      "head": [
        160,
        160
      ],
      "sourceHead": [
        560,
        472
      ]
    },
    "bat_right_2": {
      "width": 320,
      "height": 320,
      "head": [
        160,
        160
      ],
      "sourceHead": [
        949,
        448
      ]
    },
    "bat_left_0": {
      "width": 320,
      "height": 320,
      "head": [
        160,
        160
      ],
      "sourceHead": [
        79,
        817
      ]
    },
    "bat_left_1": {
      "width": 320,
      "height": 320,
      "head": [
        160,
        160
      ],
      "sourceHead": [
        455,
        800
      ]
    },
    "bat_left_2": {
      "width": 320,
      "height": 320,
      "head": [
        160,
        160
      ],
      "sourceHead": [
        858,
        776
      ]
    }
  },
  "slings": {
    "N": {
      "width": 126,
      "height": 176,
      "pivot": [
        63,
        127
      ],
      "fork": [
        [
          44,
          18
        ],
        [
          111,
          16
        ]
      ],
      "pouch": [
        40,
        107
      ],
      "sourceBox": [
        437,
        32,
        126,
        176
      ]
    },
    "NNE": {
      "width": 112,
      "height": 200,
      "pivot": [
        43,
        147
      ],
      "fork": [
        [
          32,
          24
        ],
        [
          96,
          43
        ]
      ],
      "pouch": [
        75,
        118
      ],
      "sourceBox": [
        609,
        52,
        112,
        200
      ]
    },
    "NE": {
      "width": 137,
      "height": 199,
      "pivot": [
        47,
        143
      ],
      "fork": [
        [
          64,
          22
        ],
        [
          113,
          54
        ]
      ],
      "pouch": [
        102,
        138
      ],
      "sourceBox": [
        716,
        135,
        137,
        199
      ]
    },
    "ENE": {
      "width": 168,
      "height": 178,
      "pivot": [
        50,
        102
      ],
      "fork": [
        [
          122,
          22
        ],
        [
          148,
          75
        ]
      ],
      "pouch": [
        46,
        69
      ],
      "sourceBox": [
        780,
        270,
        168,
        178
      ]
    },
    "E": {
      "width": 210,
      "height": 126,
      "pivot": [
        142,
        80
      ],
      "fork": [
        [
          23,
          29
        ],
        [
          34,
          106
        ]
      ],
      "pouch": [
        105,
        63
      ],
      "sourceBox": [
        799,
        444,
        210,
        126
      ]
    },
    "ESE": {
      "width": 192,
      "height": 145,
      "pivot": [
        126,
        91
      ],
      "fork": [
        [
          30,
          27
        ],
        [
          29,
          104
        ]
      ],
      "pouch": [
        102,
        73
      ],
      "sourceBox": [
        777,
        580,
        192,
        145
      ]
    },
    "SE": {
      "width": 160,
      "height": 159,
      "pivot": [
        92,
        100
      ],
      "fork": [
        [
          17,
          20
        ],
        [
          61,
          17
        ]
      ],
      "pouch": [
        69,
        74
      ],
      "sourceBox": [
        714,
        699,
        160,
        159
      ]
    },
    "SSE": {
      "width": 140,
      "height": 184,
      "pivot": [
        60,
        108
      ],
      "fork": [
        [
          19,
          29
        ],
        [
          72,
          20
        ]
      ],
      "pouch": [
        66,
        102
      ],
      "sourceBox": [
        609,
        776,
        140,
        184
      ]
    },
    "S": {
      "width": 165,
      "height": 183,
      "pivot": [
        70,
        116
      ],
      "fork": [
        [
          46,
          28
        ],
        [
          105,
          23
        ]
      ],
      "pouch": [
        127,
        148
      ],
      "sourceBox": [
        436,
        804,
        165,
        183
      ]
    },
    "SSW": {
      "width": 142,
      "height": 184,
      "pivot": [
        70,
        110
      ],
      "fork": [
        [
          66,
          24
        ],
        [
          121,
          35
        ]
      ],
      "pouch": [
        62,
        96
      ],
      "sourceBox": [
        277,
        777,
        142,
        184
      ]
    },
    "SW": {
      "width": 162,
      "height": 162,
      "pivot": [
        65,
        104
      ],
      "fork": [
        [
          100,
          20
        ],
        [
          144,
          34
        ]
      ],
      "pouch": [
        85,
        79
      ],
      "sourceBox": [
        150,
        697,
        162,
        162
      ]
    },
    "WSW": {
      "width": 192,
      "height": 146,
      "pivot": [
        75,
        94
      ],
      "fork": [
        [
          133,
          25
        ],
        [
          167,
          46
        ]
      ],
      "pouch": [
        93,
        75
      ],
      "sourceBox": [
        51,
        580,
        192,
        146
      ]
    },
    "W": {
      "width": 214,
      "height": 125,
      "pivot": [
        65,
        79
      ],
      "fork": [
        [
          182,
          28
        ],
        [
          185,
          107
        ]
      ],
      "pouch": [
        100,
        60
      ],
      "sourceBox": [
        14,
        445,
        214,
        125
      ]
    },
    "WNW": {
      "width": 173,
      "height": 174,
      "pivot": [
        124,
        100
      ],
      "fork": [
        [
          48,
          24
        ],
        [
          18,
          73
        ]
      ],
      "pouch": [
        129,
        67
      ],
      "sourceBox": [
        73,
        273,
        173,
        174
      ]
    },
    "NW": {
      "width": 134,
      "height": 201,
      "pivot": [
        89,
        143
      ],
      "fork": [
        [
          68,
          23
        ],
        [
          20,
          62
        ]
      ],
      "pouch": [
        38,
        137
      ],
      "sourceBox": [
        176,
        134,
        134,
        201
      ]
    },
    "NNW": {
      "width": 116,
      "height": 200,
      "pivot": [
        71,
        146
      ],
      "fork": [
        [
          21,
          42
        ],
        [
          81,
          23
        ]
      ],
      "pouch": [
        37,
        116
      ],
      "sourceBox": [
        300,
        53,
        116,
        200
      ]
    },
    "center": {
      "width": 329,
      "height": 319,
      "pivot": [
        122,
        246
      ],
      "fork": [
        [
          91,
          38
        ],
        [
          215,
          29
        ]
      ],
      "pouch": [
        237,
        267
      ],
      "sourceBox": [
        352,
        344,
        329,
        319
      ]
    }
  }
};
const images={},names=['background_clean',...['front','right','left'].flatMap(d=>[0,1,2].map(i=>'bat_'+d+'_'+i)),...dirs.concat('center').flatMap(d=>['sling_'+d,'sling_'+d+'_tension'])];
let state='loading',w=960,h=600,bats=[],stones=[],sparks=[],gesture=null,score=0,lives=3,wave=1,hits=0,shots=0,spawned=0,resolved=0,spawnTime=0,transition=0,time=0,cooldown=0,last=0,acc=0,pose='center',best=0,sound=true,audio=null;
try{best=Number(localStorage.getItem('night-best'))||0;sound=localStorage.getItem('night-sound')!=='off'}catch{}
function save(){try{localStorage.setItem('night-best',best);localStorage.setItem('night-sound',sound?'on':'off')}catch{}}
function tone(freq=400,duration=.08){if(!sound)return;try{audio ||= new (window.AudioContext||window.webkitAudioContext)();audio.resume();let o=audio.createOscillator(),g=audio.createGain();o.type='triangle';o.frequency.setValueAtTime(freq,audio.currentTime);o.frequency.exponentialRampToValueAtTime(freq*.4,audio.currentTime+duration);g.gain.setValueAtTime(.07,audio.currentTime);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+duration);o.connect(g).connect(audio.destination);o.start();o.stop(audio.currentTime+duration)}catch{}}
function cancel(){let g=gesture;gesture=null;if(g&&canvas.hasPointerCapture(g.id))canvas.releasePointerCapture(g.id);pose='center'}
function screen(s){cancel();state=s;shell.dataset.state=s;document.querySelectorAll('[data-screen]').forEach(e=>e.hidden=e.dataset.screen!==s);$('hud').hidden=!['playing','paused'].includes(s);$('game-hint').hidden=s!=='playing';$('announcement').textContent='';$('record-value').textContent=best;document.querySelectorAll('[data-sound-label]').forEach(e=>e.textContent=sound?'Som ligado':'Som desligado');if(s!=='playing')audio?.suspend();let b=document.querySelector('[data-screen="'+s+'"] button:not([hidden])');b?.focus();}
function hud(){$('score-value').textContent=score;$('wave-value').textContent=wave;$('lives-value').textContent='♥ '.repeat(lives)+'♡ '.repeat(3-lives);$('wave-progress').textContent=resolved+' / '+total();}
function total(){return Math.min(30,10+(wave-1)*2)}
function start(){bats=[];stones=[];sparks=[];score=hits=shots=spawned=resolved=time=cooldown=transition=0;lives=CONFIG.lives;wave=1;spawnTime=.5;screen('playing');hud();tone()}
function finish(){best=Math.max(best,score);save();screen('gameover');for(let [id,v]of Object.entries({'result-score':score,'result-record':best,'result-hits':hits,'result-shots':shots,'result-accuracy':(shots?Math.round(hits/shots*100):0)+'%','result-wave':wave}))$(id).textContent=v;}
function resize(){cancel();let r=canvas.getBoundingClientRect();w=r.width;h=r.height;let d=Math.min(devicePixelRatio||1,2);canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);ctx.imageSmoothingEnabled=false;bats.forEach(b=>{b.y=Math.min(b.y,h*.65);b.base=b.y});}
// Use the original discrete poses, with opposite visual sectors.
function selectPose(dx,dy){
 if(Math.hypot(dx,dy)<CONFIG.threshold){pose='center';return}
 const a=aim(dx,dy);
 const index=Math.round((Math.atan2(a.vx,-a.vy)+Math.PI*2)/(Math.PI/8))%16;
 pose=dirs[(index+8)%16];
}
function sling(){
 const m=META.slings[pose]||META.slings.center;
 const length=m=>Math.hypot((m.fork[0][0]+m.fork[1][0])/2-m.pivot[0],(m.fork[0][1]+m.fork[1][1])/2-m.pivot[1]);
 const scale=Math.min(w<600?1:1.2,h/500)*.95*CONFIG.slingSize*length(META.slings.center)/length(m);
 const x=w/2-m.pivot[0]*scale,y=h-48-m.pivot[1]*scale;
 const f=m.fork.map(p=>({x:x+p[0]*scale,y:y+p[1]*scale}));
 return {m,scale,x,y,f,origin:{x:(f[0].x+f[1].x)/2,y:(f[0].y+f[1].y)/2}};
}
function aim(dx,dy){let len=Math.hypot(dx,dy),speed=(CONFIG.minSpeed+(CONFIG.maxSpeed-CONFIG.minSpeed)*Math.min(len/72,1))*Math.max(.65,h/700);return {vx:-dx/(len||1)*speed,vy:-dy/(len||1)*speed,len}}
canvas.addEventListener('pointerdown',e=>{if(state!=='playing'||gesture||e.button!==0)return;gesture={id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,dy:0};canvas.setPointerCapture(e.pointerId);e.preventDefault()});
canvas.addEventListener('pointermove',e=>{if(!gesture||gesture.id!==e.pointerId)return;gesture.dx=e.clientX-gesture.x;gesture.dy=e.clientY-gesture.y;selectPose(gesture.dx,gesture.dy)});
canvas.addEventListener('pointerup',e=>{if(!gesture||gesture.id!==e.pointerId)return;gesture.dx=e.clientX-gesture.x;gesture.dy=e.clientY-gesture.y;selectPose(gesture.dx,gesture.dy);let a=aim(gesture.dx,gesture.dy),o=sling().origin;cancel();if(state==='playing'&&a.len>=12&&cooldown<=0){stones.push({...o,px:o.x,py:o.y,vx:a.vx,vy:a.vy,age:0});shots++;cooldown=.2;tone(260);}});
canvas.addEventListener('pointercancel',cancel);canvas.addEventListener('lostpointercapture',cancel);
function pause(){if(state==='playing')screen('paused')}
window.addEventListener('resize',resize);window.addEventListener('blur',pause);document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(state==='playing')pause();else if(state==='paused')screen('playing');else if(state==='help')screen('menu')}});
document.querySelectorAll('[data-action]').forEach(b=>b.addEventListener('click',()=>{switch(b.dataset.action){case'start':case'restart':start();break;case'help':screen('help');break;case'back':case'menu':screen('menu');break;case'pause':pause();break;case'resume':screen('playing');tone();break;case'sound':sound=!sound;save();document.querySelectorAll('[data-sound-label]').forEach(e=>e.textContent=sound?'Som ligado':'Som desligado');if(!sound)audio?.suspend();else tone();break;case'retry':load();}}));
function segment(x,y,dx,dy,r){let a=dx*dx+dy*dy,b=2*(x*dx+y*dy),c=x*x+y*y-r*r;if(c<=0)return 0;let d=b*b-4*a*c;if(!a||d<0)return Infinity;let t=(-b-Math.sqrt(d))/(2*a);return t>=0&&t<=1?t:Infinity}
// Collision covers the head, torso and useful wing area behind the head.
// All centers are relative to the head anchor used by the aligned sprites.
function batImpact(s,b){
 let dx=(s.x-s.px)-(b.x-b.px),dy=(s.y-s.py)-(b.y-b.py);
 let zones=[[0,0,18],[-b.dir*18,9,23],[-b.dir*32,-13,22],[-b.dir*27,28,18]];
 return Math.min(...zones.map(([x,y,r])=>segment(s.px-b.px-x,s.py-b.py-y,dx,dy,r+CONFIG.stoneRadius)));
}
// A small hand-pixelled rock, lit by the violet moon. Cached once at native resolution.
const rock=document.createElement('canvas');rock.width=rock.height=9;
const rockCtx=rock.getContext('2d'),rockPalette={'1':'#201b35','2':'#635774','3':'#a99ab0','4':'#e0ced6','5':'#423950'};
['000111000','001443100','014433210','143332251','133322251','012222551','015555510','001551100','000110000'].forEach((row,y)=>[...row].forEach((c,x)=>{if(rockPalette[c]){rockCtx.fillStyle=rockPalette[c];rockCtx.fillRect(x,y,1,1)}}));
function drawStone(x,y){ctx.drawImage(rock,Math.round(x)-9,Math.round(y)-9,18,18)}
function update(dt){time+=dt;cooldown-=dt;spawnTime-=dt;let max=Math.min(6,3+Math.floor(wave/3));if(spawned<total()&&bats.length<max&&spawnTime<=0){let dir=Math.random()<.5?1:-1,base=h*(.18+Math.random()*.34);bats.push({x:dir>0?-55:w+55,y:base,base,dir,speed:(w+110)/(9-Math.min(4,(wave-1)*.3))*(.85+Math.random()*.3),phase:Math.random()*6,age:0,entered:false});spawned++;spawnTime=1.6;}
for(let b of bats){b.px=b.x;b.py=b.y;b.age+=dt;b.x+=b.dir*b.speed*dt;b.y=b.base+Math.sin(b.age*1.6+b.phase)*Math.min(38,h*.05);if(b.x>0&&b.x<w)b.entered=true;}
for(let s of stones){s.px=s.x;s.py=s.y;s.x+=s.vx*dt;s.y+=s.vy*dt+.5*CONFIG.gravity*dt*dt;s.vy+=CONFIG.gravity*dt;s.age+=dt;let hit=null,t=Infinity;for(let b of bats){if(b.dead)continue;let z=batImpact(s,b);if(z<t){t=z;hit=b}}if(hit){hit.dead=true;s.dead=true;score+=100;hits++;resolved++;tone(700);for(let i=0;i<12;i++)sparks.push({x:hit.x,y:hit.y,vx:(Math.random()-.5)*180,vy:(Math.random()-.5)*180,life:.45});hud();}}
for(let b of bats)if(!b.dead&&b.entered&&(b.x<-65||b.x>w+65)){b.dead=true;resolved++;lives--;hud();$('announcement').textContent='Um morcego escapou!';tone(100,.2);if(lives<=0){finish();return}}
bats=bats.filter(b=>!b.dead);stones=stones.filter(s=>!s.dead&&s.age<4&&s.x>-80&&s.x<w+80&&s.y>-100&&s.y<h+80);sparks=sparks.filter(p=>(p.life-=dt)>0);sparks.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt});if(resolved===total()){transition+=dt;$('announcement').textContent='Onda '+wave+' concluída';if(transition>2){wave++;resolved=spawned=transition=0;spawnTime=.5;$('announcement').textContent='';hud()}}$('game-hint').hidden=time>7;}
function draw(){ctx.clearRect(0,0,w,h);let bg=images.background_clean;if(bg){let scale=Math.max(w/bg.width,h/bg.height);ctx.drawImage(bg,(w-bg.width*scale)/2,(h-bg.height*scale)/2,bg.width*scale,bg.height*scale)}if(!['playing','paused','gameover'].includes(state))return;for(let b of bats){let frame=[0,1,2,1][Math.floor(b.age*10+b.phase)%4],im=images['bat_'+(b.dir>0?'right':'left')+'_'+frame];if(im)ctx.drawImage(im,b.x-64,b.y-64,128,128)}for(let s of stones)drawStone(s.x,s.y);for(let p of sparks){ctx.fillStyle='#e8b7ff';ctx.fillRect(p.x,p.y,4,4)}let sl=sling(),im=images['sling_'+pose+(gesture?'_tension':'')];if(im)ctx.drawImage(im,sl.x,sl.y,sl.m.width*sl.scale,sl.m.height*sl.scale);if(gesture){let a=aim(gesture.dx,gesture.dy),o=sl.origin,p={x:o.x+gesture.dx*.25,y:o.y+gesture.dy*.25};ctx.strokeStyle='#c395c1';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(sl.f[0].x,sl.f[0].y);ctx.lineTo(p.x,p.y);ctx.lineTo(sl.f[1].x,sl.f[1].y);ctx.stroke();drawStone(p.x,p.y);if(a.len>=12){ctx.fillStyle='#ead7bc';for(let t=.05;t<.36;t+=.045)ctx.fillRect(o.x+a.vx*t-2,o.y+a.vy*t+.5*CONFIG.gravity*t*t-2,4,4)}}}
function loop(now){let dt=Math.min((now-last)/1000,.05);last=now;if(state==='playing'){acc+=dt;while(acc>=1/120){update(1/120);acc-=1/120;if(state!=='playing'){acc=0;break}}}else acc=0;draw();requestAnimationFrame(loop)}
async function load(){screen('loading');$('retry-loading').hidden=true;let count=0;try{await Promise.all(names.map(n=>new Promise((resolve,reject)=>{let im=new Image();im.onload=()=>{images[n]=im;$('loading-progress').value=++count/names.length;$('loading-status').textContent='Preparando a noite… '+Math.round(count/names.length*100)+'%';resolve()};im.onerror=()=>reject(new Error(n));im.src='assets/'+n+'.png'})));screen('menu')}catch{$('loading-status').textContent='Não foi possível carregar a arte. Tente novamente.';$('retry-loading').hidden=false}}
window.__nightHunt={CONFIG,segment,aim,batImpact,snapshot:()=>({state,score,lives,wave,hits,shots,bats:bats.length})};resize();load();requestAnimationFrame(loop);
})();


