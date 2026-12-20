"use strict";
const $=id=>document.getElementById(id);
function placedCount(){return EXPERIMENTS.filter(e=>state.captured.includes(e.id)).length;}
function firstMissing(){const i=EXPERIMENTS.findIndex(e=>!state.captured.includes(e.id));return i<0?EXPERIMENTS.length:i;}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const lerp=(a,b,t)=>a+(b-a)*t;
const dist2D=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const EXPERIMENTS=[
 {id:513,name:"Richter",chapter:"Capítulo 1 — Richter",episode:"Episódio da série: Richter",power:"Terremoto com o rabo",home:"barraca de aluguel da praia, sacudindo milk-shakes",homePos:[-28,-14],pos:[-24,-8],track:[[-8,-2],[-16,-8],[-21,-5]],hp:150,gantuHp:130,color:"#a855f7",desc:"Roxo, quadrúpede e parecido com um anquilossauro. Bate o rabo enorme no chão e causa terremotos."},
 {id:177,name:"Clip",chapter:"Capítulo 2 — Clip",episode:"Episódio da série: Clip",power:"Comer cabelo e cortar com garras de tesoura",home:"salão de beleza da vila, fazendo cortes perfeitos",homePos:[29,25],pos:[22,17],track:[[11,14],[15,15],[19,12]],hp:160,gantuHp:145,color:"#facc15",desc:"Bolinha amarela de cabelo, laço rosa, olhos azul-escuros e garras longas de tesoura. Cresce quando come cabelo; xampu e condicionador acalmam."},
 {id:520,name:"Cannonball",chapter:"Capítulo 3 — Cannonball",episode:"Episódio da série: Cannonball",power:"Criar ondas gigantes pulando na água",home:"praia dos surfistas, criando ondas do tamanho certo",homePos:[-35,7],pos:[-29,2],track:[[-8,4],[-18,1],[-25,6]],hp:175,gantuHp:160,color:"#f9a8d4",desc:"Rosa, com traseiro enorme e rabo curto. Ao pular na água cria ondas enormes, mas sabe controlar o tamanho."},
 {id:501,name:"Yin",chapter:"Capítulo 4 — Yin e Yang",episode:"Episódio da série: Yin-Yang",power:"Jatos de água",home:"nova ilha criada junto com Yang, o Experimento 502",homePos:[-16,29],pos:[-20,21],track:[[-6,16],[-13,19],[-17,15]],hp:185,gantuHp:175,color:"#14b8a6",desc:"Azul-esverdeada, parecida com polvo e lula, com oito tentáculos-mangueira que lançam água sob pressão."},
 {id:221,name:"Sparky",chapter:"Capítulo 5 — Sparky",episode:"Filme piloto: Stitch! O Filme",power:"Choque elétrico",home:"farol de Kīlauea, gerando energia para o farol",homePos:[26,-20],pos:[22,-15],track:[[8,-6],[15,-11],[19,-8]],hp:200,gantuHp:190,color:"#facc15",desc:"Amarelo-claro, antenas longas bifurcadas e rabo em Z. Vira corrente elétrica e dispara raios."},
 {id:624,name:"Angel",chapter:"Capítulo 6 — Angel",episode:"Episódio da série: Angel",power:"Canto de reversão",home:"junto da ohana, como a namorada do Stitch",homePos:[5,15],pos:[18,24],track:[[7,18],[12,21],[15,18]],hp:215,gantuHp:215,color:"#f472b6",desc:"Rosa, parecida com uma versão feminina do Stitch, antenas longas e cílios. O canto dela reverte experimentos ao mal; cantado ao contrário, desfaz o efeito."},
 {id:629,name:"Leroy",chapter:"Capítulo final — Leroy",episode:"Filme final: Leroy & Stitch",power:"Força, velocidade e clones",home:"contenção da Federação Galáctica",homePos:[0,-35],pos:[0,-29],track:[[0,-8],[3,-18],[-3,-24]],hp:300,gantuHp:260,color:"#ef4444",desc:"Clone vermelho e mais forte do Stitch, dentes amarelos e orelhas franzidas. Não pode ser reabilitado; a trava dele é ouvir “Aloha ʻOe”."}
];
const CHARACTERS=[
 ["626","Stitch","#38bdf8","Azul, orelhas enormes com interior rosa, olhos pretos, nariz azul-marinho, barriga azul-clara, garras, rabo curto, antenas, espinhos e braços extras retráteis. Forte, rápido e capaz de virar bola."],
 ["Lilo","Lilo Pelekai","#fca5a5","Menina havaiana de cabelo preto comprido e olhos castanhos. Usa muʻumuʻu vermelho com desenhos claros, sandálias e flor no cabelo. Acalma e encontra o lugar certo de cada primo."],
 ...EXPERIMENTS.map(e=>[String(e.id),e.name+" — Experimento "+e.id,e.color,e.desc+" Poder: "+e.power+". Lugar certo: "+e.home+"."]),
 ["502","Yang","#fb923c","Parceiro da Yin. Laranja, parecido com lagarto, lança lava pelas crateras das costas. Água e lava juntos criam terra nova."],
 ["Jumba","Dr. Jumba Jookiba","#c4b5fd","Cientista alienígena criador dos experimentos. Ajuda Lilo e Stitch com informações e invenções."],
 ["Pleakley","Pleakley","#86efac","Alienígena de um olho só, parceiro do Jumba e especialista — nem sempre confiável — nos costumes da Terra."],
 ["Nani","Nani Pelekai","#fda4af","Irmã mais velha e responsável pela Lilo. Trabalha duro para cuidar da família."],
 ["David","David Kawena","#7dd3fc","Surfista, namorado da Nani e amigo da ohana."],
 ["Gantu","Capitão Gantu","#94a3b8","Alienígena enorme parecido com tubarão, antigo capitão que tentava capturar os experimentos para Hämsterviel."],
 ["625","Reuben","#fde68a","Tem os poderes do Stitch, mas prefere fazer sanduíches e evitar esforço."]
];
const SLIDES=[
 ["🌺","Bem-vindo a Kauai","Explore a ilha com Lilo e Stitch, siga a seta dourada e encontre cada experimento no lugar onde ele está causando confusão."],
 ["🎮","Controle, toque ou teclado","No controle: analógico esquerdo move, A pula, X age, Y troca de personagem, B chama o primo, RT corre e Start pausa. No celular, use o analógico flutuante e os botões transparentes."],
 ["💙","Stitch enfraquece, Lilo resgata","Com o Stitch, chegue perto e aperte Ação para cansar o experimento. Quando a barra ficar baixa, troque para a Lilo e aperte Ação para acalmar e resgatar."],
 ["🎵","Capítulos como na série","Em cada capítulo: siga 3 pistas do pod, enfraqueça com o Stitch, acalme com a Lilo, lute com o Gantu que tenta roubar o primo e leve cada um ao lugar certo dele. O próximo capítulo só libera depois."]
];
let save={version:3,index:0,unlocked:0,captured:[],cousin:null,onboarding:false,sound:true,wins:0};
function loadSave(){try{let raw=null;if(window.AndroidBridge&&AndroidBridge.loadSave)raw=AndroidBridge.loadSave();if(!raw)raw=localStorage.getItem("kauai-ohana-save");if(raw){const parsed=JSON.parse(raw);if(parsed.version===3)save=Object.assign(save,parsed);else{save.onboarding=!!parsed.onboarding;save.sound=parsed.sound!==false;save.wins=parsed.wins||0;}}}catch(e){}}
function persist(){try{const raw=JSON.stringify(save);if(window.AndroidBridge&&AndroidBridge.saveSave)AndroidBridge.saveSave(raw);localStorage.setItem("kauai-ohana-save",raw);}catch(e){}}
loadSave();
const state={screen:save.onboarding?"menu":"onboarding",slide:0,active:"stitch",index:clamp(save.index||0,0,EXPERIMENTS.length),unlocked:clamp(save.unlocked||0,0,EXPERIMENTS.length-1),captured:Array.isArray(save.captured)?save.captured.slice():[],cousin:save.cousin||null,phase:"track",trackIndex:0,gantuHp:0,gantuPowerCd:2,panic:0,peakPanic:0,raining:false,bossHp:100,attackCd:0,supportCd:0,bossPowerCd:3,captureTimer:0,captureMode:"",startedAt:0,elapsed:0,menuIndex:0,sound:save.sound!==false,clonesSpawned:false,shake:0,actionAnim:0,supportAnim:0};
function vibrate(ms){try{if(window.AndroidBridge&&AndroidBridge.vibrate)AndroidBridge.vibrate(ms);else if(navigator.vibrate)navigator.vibrate(ms);}catch(e){}}
let toastTimer=0;
function toast(msg,ms){const el=$("toast");el.textContent=msg;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),ms||3200);}
/* Áudio 100% sintetizado: melodia instrumental original inspirada no clima havaiano da série, sem gravação nem voz. */
const AudioSys={ctx:null,master:null,musicGain:null,sfxGain:null,rainGain:null,step:0,nextNote:0,timer:0,noiseBuffer:null,
 init(){if(this.ctx){if(this.ctx.state==="suspended")this.ctx.resume().catch(()=>{});return true;}try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;this.ctx=new AC();this.master=this.ctx.createGain();this.master.gain.value=state.sound?0.9:0;this.master.connect(this.ctx.destination);this.musicGain=this.ctx.createGain();this.musicGain.gain.value=0.34;this.musicGain.connect(this.master);this.sfxGain=this.ctx.createGain();this.sfxGain.gain.value=0.75;this.sfxGain.connect(this.master);const len=this.ctx.sampleRate*2;this.noiseBuffer=this.ctx.createBuffer(1,len,this.ctx.sampleRate);const d=this.noiseBuffer.getChannelData(0);for(let i=0;i<len;i++)d[i]=Math.random()*2-1;this.startRain();this.nextNote=this.ctx.currentTime+0.08;this.timer=setInterval(()=>this.schedule(),90);return true;}catch(e){return false;}},
 setEnabled(on){state.sound=!!on;save.sound=state.sound;persist();if(this.master)this.master.gain.setTargetAtTime(on?0.9:0,this.ctx.currentTime,0.03);if(on)this.init();},
 tone(freq,dur,type,vol,when,dest,slideTo){if(!this.ctx||!state.sound)return;const t=when||this.ctx.currentTime;const o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type=type||"sine";o.frequency.setValueAtTime(freq,t);if(slideTo)o.frequency.exponentialRampToValueAtTime(Math.max(20,slideTo),t+dur);g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol||0.15,t+0.012);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);o.connect(g);g.connect(dest||this.sfxGain);o.start(t);o.stop(t+dur+0.03);},
 pluck(freq,when,vol){this.tone(freq,0.42,"triangle",vol||0.16,when,this.musicGain);this.tone(freq*2,0.18,"sine",0.035,when,this.musicGain);},
 schedule(){if(!this.ctx||!state.sound)return;const menuScreens=["menu","onboarding","characters","controls","win"];if(!menuScreens.includes(state.screen)){this.nextNote=Math.max(this.nextNote,this.ctx.currentTime+0.1);return;}const chords=[[261.63,329.63,392,493.88],[220,261.63,329.63,392],[174.61,220,261.63,329.63],[196,246.94,293.66,392]];const melody=[659.25,587.33,523.25,587.33,659.25,783.99,659.25,587.33,523.25,440,523.25,587.33,659.25,587.33,523.25,0];while(this.nextNote<this.ctx.currentTime+0.35){const s=this.step%16,ch=chords[Math.floor(this.step/4)%4];if(s%4===0){this.tone(ch[0]/2,0.85,"sine",0.13,this.nextNote,this.musicGain);ch.forEach((f,i)=>this.pluck(f,this.nextNote+i*0.045,0.07));}if(s%2===0&&melody[s])this.pluck(melody[s],this.nextNote,0.13);if(s%2===1)this.noise(0.045,0.018,6500,this.nextNote,this.musicGain);this.nextNote+=0.31;this.step++;}},
 noise(dur,vol,filterFreq,when,dest){if(!this.ctx||!state.sound||!this.noiseBuffer)return;const t=when||this.ctx.currentTime;const src=this.ctx.createBufferSource();src.buffer=this.noiseBuffer;src.loop=true;const f=this.ctx.createBiquadFilter();f.type="bandpass";f.frequency.value=filterFreq||1200;f.Q.value=0.7;const g=this.ctx.createGain();g.gain.setValueAtTime(vol||0.12,t);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);src.connect(f);f.connect(g);g.connect(dest||this.sfxGain);src.start(t,Math.random());src.stop(t+dur+0.03);},
 startRain(){if(!this.ctx||this.rainGain)return;const src=this.ctx.createBufferSource();src.buffer=this.noiseBuffer;src.loop=true;const f=this.ctx.createBiquadFilter();f.type="lowpass";f.frequency.value=900;this.rainGain=this.ctx.createGain();this.rainGain.gain.value=0;src.connect(f);f.connect(this.rainGain);this.rainGain.connect(this.master);src.start();},
 setRain(on){if(this.rainGain)this.rainGain.gain.setTargetAtTime(on&&state.sound?0.055:0,this.ctx.currentTime,0.4);},
 sfx(name){if(!this.init()||!state.sound)return;const t=this.ctx.currentTime;switch(name){
  case "move":this.tone(660,0.07,"sine",0.06,t);break;
  case "confirm":this.tone(523.25,0.12,"triangle",0.12,t);this.tone(783.99,0.18,"triangle",0.12,t+0.07);break;
  case "back":this.tone(392,0.14,"triangle",0.1,t,undefined,261.63);break;
  case "jump":this.tone(330,0.22,"sine",0.13,t,undefined,720);break;
  case "swap":this.tone(880,0.12,"sine",0.1,t);this.tone(1174.66,0.16,"sine",0.09,t+0.08);break;
  case "attack":this.noise(0.16,0.16,900,t);this.tone(180,0.16,"sawtooth",0.07,t,undefined,70);break;
  case "hit":this.tone(140,0.2,"square",0.1,t,undefined,65);this.noise(0.18,0.14,500,t);break;
  case "heart":this.tone(1046.5,0.18,"sine",0.1,t);this.tone(1318.5,0.24,"sine",0.09,t+0.1);break;
  case "capture":[523.25,659.25,783.99,1046.5].forEach((f,i)=>this.tone(f,0.32,"triangle",0.13,t+i*0.11));break;
  case "electric":this.tone(1400,0.28,"sawtooth",0.08,t,undefined,180);this.noise(0.25,0.12,4200,t);break;
  case "quake":this.tone(58,0.75,"sine",0.28,t,undefined,34);this.noise(0.65,0.18,180,t);break;
  case "water":this.noise(0.55,0.17,1800,t);this.tone(420,0.4,"sine",0.05,t,undefined,180);break;
  case "song":[880,987.77,1174.66,987.77].forEach((f,i)=>this.tone(f,0.34,"sine",0.1,t+i*0.16));break;
  case "aloha":[392,523.25,659.25,587.33,523.25,440,392].forEach((f,i)=>this.pluck(f,t+i*0.28,0.18));break;
  case "growl":this.tone(96,0.5,"sawtooth",0.13,t,undefined,58);this.tone(144,0.42,"square",0.06,t+0.05,undefined,72);break;
  case "thunder":this.noise(0.9,0.2,260,t);this.tone(52,0.8,"sine",0.18,t,undefined,36);break;
  case "win":[523.25,659.25,783.99,1046.5,783.99,1046.5].forEach((f,i)=>this.tone(f,0.42,"triangle",0.14,t+i*0.16));break;
 }}
};
document.addEventListener("pointerdown",()=>AudioSys.init(),{passive:true});
document.addEventListener("keydown",()=>AudioSys.init());
/* Entrada unificada: teclado, toque, Gamepad API e ponte nativa Android. */
const Input={keys:{},touch:{x:0,y:0,run:false},native:{connected:false,name:"",axes:[0,0,0,0],buttons:{}},web:{connected:false,name:"",axes:[0,0],buttons:[]},pressed:new Set(),held:new Set(),lastMenuAxis:0,lastMenuTime:0,
 press(action){this.pressed.add(action);this.held.add(action);AudioSys.init();},
 release(action){this.held.delete(action);},
 consume(action){const v=this.pressed.has(action);this.pressed.delete(action);return v;},
 axis(){let x=0,y=0;if(this.keys.KeyA||this.keys.ArrowLeft)x-=1;if(this.keys.KeyD||this.keys.ArrowRight)x+=1;if(this.keys.KeyW||this.keys.ArrowUp)y-=1;if(this.keys.KeyS||this.keys.ArrowDown)y+=1;x+=this.touch.x;y+=this.touch.y;const dz=v=>Math.abs(v)<0.18?0:(v-Math.sign(v)*0.18)/0.82;x+=dz(this.native.axes[0]||0)+dz(this.web.axes[0]||0);y+=dz(this.native.axes[1]||0)+dz(this.web.axes[1]||0);const len=Math.hypot(x,y);if(len>1){x/=len;y/=len;}return{x,y};},
 running(){return !!(this.keys.ShiftLeft||this.keys.ShiftRight||this.touch.run||this.held.has("run"));},
 gamepadConnected(){return this.native.connected||this.web.connected;},
 gamepadName(){return this.native.name||this.web.name||"";}
};
const KEY_ACTIONS={Space:"jump",KeyF:"action",KeyQ:"swap",KeyE:"support",KeyR:"weather",Escape:"pause",KeyP:"pause",Enter:"confirm",NumpadEnter:"confirm",Backspace:"back"};
window.addEventListener("keydown",e=>{if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.code))e.preventDefault();if(e.repeat)return;Input.keys[e.code]=true;const a=KEY_ACTIONS[e.code];if(a)Input.press(a);if(state.screen!=="playing")handleMenuKey(e.code);});
window.addEventListener("keyup",e=>{Input.keys[e.code]=false;const a=KEY_ACTIONS[e.code];if(a)Input.release(a);});
window.addEventListener("blur",()=>{Input.keys={};Input.held.clear();Input.touch.x=Input.touch.y=0;Input.touch.run=false;});
document.addEventListener("visibilitychange",()=>{if(document.hidden&&state.screen==="playing")pauseGame();});
window.addEventListener("gamepadconnected",e=>{Input.web.connected=true;Input.web.name=e.gamepad.id||"Controle";toast("Controle conectado: "+Input.web.name);updateGamepadStatus();refreshTouchVisibility();});
window.addEventListener("gamepaddisconnected",()=>{Input.web.connected=false;Input.web.name="";Input.web.axes=[0,0];toast("Controle desconectado. Toque e teclado continuam funcionando.");updateGamepadStatus();refreshTouchVisibility();});
const PAD_BUTTONS={0:"jump",1:"support",2:"action",3:"swap",5:"run",6:"run",7:"run",8:"weather",9:"pause",12:"up",13:"down",14:"left",15:"right"};
function pollWebGamepad(){let gp=null;try{const pads=navigator.getGamepads?navigator.getGamepads():[];for(const p of pads)if(p&&p.connected){gp=p;break;}}catch(e){}if(!gp){if(Input.web.connected){Input.web.connected=false;Input.web.name="";Input.web.axes=[0,0];updateGamepadStatus();refreshTouchVisibility();}return;}if(!Input.web.connected){Input.web.connected=true;Input.web.name=gp.id||"Controle";updateGamepadStatus();refreshTouchVisibility();}Input.web.connected=true;Input.web.name=gp.id||"Controle";Input.web.axes=[gp.axes[0]||0,gp.axes[1]||0];gp.buttons.forEach((b,i)=>{const was=!!Input.web.buttons[i],now=!!(b&&(b.pressed||b.value>0.45));Input.web.buttons[i]=now;const action=PAD_BUTTONS[i];if(!action)return;if(now&&!was){AudioSys.init();if(state.screen!=="playing")handlePadMenu(action);else Input.press(action);}if(!now&&was)Input.release(action);});}
window.__nativeGamepad=function(payload){try{const data=typeof payload==="string"?JSON.parse(payload):payload;AudioSys.init();if(data.type==="connected"){Input.native.connected=true;Input.native.name=data.name||"Controle Android";toast("Controle conectado: "+Input.native.name);updateGamepadStatus();refreshTouchVisibility();return;}if(data.type==="disconnected"){Input.native.connected=false;Input.native.name="";Input.native.axes=[0,0,0,0];toast("Controle desconectado. Toque e teclado continuam funcionando.");updateGamepadStatus();refreshTouchVisibility();return;}if(data.type==="axes"){Input.native.connected=true;Input.native.name=data.name||Input.native.name||"Controle Android";Input.native.axes=[data.x||0,data.y||0,data.hatX||0,data.hatY||0];if(state.screen!=="playing")handlePadAxis(Input.native.axes[0]+Input.native.axes[2],Input.native.axes[1]+Input.native.axes[3]);return;}if(data.type==="button"){Input.native.connected=true;Input.native.name=data.name||Input.native.name||"Controle Android";const action=data.action;if(data.down){if(state.screen!=="playing")handlePadMenu(action);else Input.press(action);}else Input.release(action);updateGamepadStatus();refreshTouchVisibility();}}catch(e){}};
window.__androidBack=function(){if(state.screen==="playing")pauseGame();else if(state.screen==="paused")resumeGame();else if(state.screen!=="menu")showMenu();else toast("Use o botão Sair do menu para fechar o jogo.");};
window.__androidPause=function(){if(state.screen==="playing")pauseGame();};
function handleMenuKey(code){if(code==="ArrowDown"||code==="KeyS")moveMenuSpatial(0,1);else if(code==="ArrowUp"||code==="KeyW")moveMenuSpatial(0,-1);else if(code==="ArrowRight"||code==="KeyD")moveMenuSpatial(1,0);else if(code==="ArrowLeft"||code==="KeyA")moveMenuSpatial(-1,0);else if(code==="Enter"||code==="NumpadEnter"||code==="Space")activateMenu();else if(code==="Escape"||code==="Backspace")menuBack();}
function handlePadMenu(action){AudioSys.init();if(state.screen==="playing")return;if(action==="down")moveMenuSpatial(0,1);else if(action==="up")moveMenuSpatial(0,-1);else if(action==="right")moveMenuSpatial(1,0);else if(action==="left")moveMenuSpatial(-1,0);else if(action==="jump"||action==="action")activateMenu();else if(action==="support"||action==="pause")menuBack();}
function handlePadAxis(x,y){const now=performance.now();const dir=Math.abs(y)>0.62?Math.sign(y):0;if(dir&&now-Input.lastMenuTime>260){Input.lastMenuTime=now;moveMenuSpatial(0,dir);}const webY=Input.web.axes[1]||0;if(Math.abs(webY)>0.62&&now-Input.lastMenuTime>260){Input.lastMenuTime=now;moveMenuSpatial(0,Math.sign(webY));}}
function menuButtons(){return Array.from(document.querySelectorAll("#overlay button:not([disabled])"));}
function selectMenu(i){const btns=menuButtons();if(!btns.length)return;state.menuIndex=(i+btns.length)%btns.length;btns.forEach((b,j)=>b.classList.toggle("selected",j===state.menuIndex));const sel=btns[state.menuIndex],r=sel.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)sel.scrollIntoView({block:"nearest"});}
function moveMenu(dir){const btns=menuButtons();if(!btns.length)return;AudioSys.sfx("move");selectMenu(state.menuIndex+dir);}
function moveMenuSpatial(dx,dy){const btns=menuButtons();if(!btns.length)return;const current=btns[state.menuIndex];let cols=1;try{const parent=current.parentElement;if(parent&&(parent.classList.contains("menu")||parent.classList.contains("row")))cols=Math.max(1,getComputedStyle(parent).gridTemplateColumns.split(" ").filter(Boolean).length);}catch(e){}const next=clamp(state.menuIndex+dx+dy*cols,0,btns.length-1);AudioSys.sfx("move");selectMenu(next);}
function activateMenu(){const btns=menuButtons();if(btns[state.menuIndex]){AudioSys.sfx("confirm");btns[state.menuIndex].click();}}
function menuBack(){AudioSys.sfx("back");if(state.screen==="paused")resumeGame();else if(state.screen!=="menu")showMenu();}
function bindOverlayButtons(){menuButtons().forEach((b,i)=>{b.addEventListener("click",()=>{AudioSys.init();const a=b.dataset.action;if(a)handleUiAction(a);});});selectMenu(0);}
function gamepadStatusText(){return Input.gamepadConnected()?"🎮 Controle conectado: "+Input.gamepadName():"🎮 Nenhum controle detectado ainda — conecte e aperte qualquer botão.";}
function updateGamepadStatus(){document.querySelectorAll(".gamepad-status").forEach(el=>el.textContent=gamepadStatusText());const live=$("pad-live");if(live)live.textContent="Eixos: X "+(Input.native.axes[0]||Input.web.axes[0]||0).toFixed(2)+" · Y "+(Input.native.axes[1]||Input.web.axes[1]||0).toFixed(2);}
function stickHome(){return{x:88,y:Math.max(150,innerHeight-104)};}
function placeStickHome(){const base=$("stick-base"),knob=$("stick-knob");if(!base||!knob)return;const h=stickHome();base.style.display="block";base.style.left=h.x+"px";base.style.top=h.y+"px";knob.style.transform="translate(-50%,-50%)";}
function refreshTouchVisibility(){const show=state.screen==="playing"&&!Input.gamepadConnected();$("touch").style.display=show?"block":"none";if(show)placeStickHome();}
function showOverlay(html){const o=$("overlay");o.innerHTML=html;o.classList.remove("hidden");bindOverlayButtons();updateGamepadStatus();}
function hideOverlay(){$("overlay").classList.add("hidden");$("overlay").innerHTML="";}
function showMenu(){state.screen="menu";$("hud").style.display="none";$("boss-hud").style.display="none";refreshTouchVisibility();const contIdx=firstMissing();const hasProgress=contIdx>0&&contIdx<EXPERIMENTS.length;const done=contIdx>=EXPERIMENTS.length;showOverlay(`<div class="card"><div class="kicker">Versão 4 · Capítulos da série</div><h1><span class="pink">Lilo</span> &amp; <span class="blue">Stitch</span> 3D</h1><p class="subtitle">Sete capítulos longos: rastreie o pod, pegue cada primo um por um, lute com o Gantu em todo episódio e leve cada experimento ao lugar certo dele.</p><div class="menu">
${hasProgress?`<button data-action="continue">Continuar capítulo <small>${EXPERIMENTS[contIdx].chapter} · ${placedCount()}/${EXPERIMENTS.length} no lugar certo</small></button>`:""}
<button data-action="new">${hasProgress||done?"Começar do Capítulo 1":"Jogar Capítulo 1"} <small>Richter · rastrear, resgatar e enfrentar o Gantu</small></button>
<button data-action="chapters">Capítulos <small>${state.unlocked+1} de ${EXPERIMENTS.length} liberados</small></button>
<button data-action="how">Como jogar <small>4 telas rápidas</small></button>
<button data-action="characters">Personagens da série <small>aparência, poderes e lugar certo</small></button>
<button data-action="controls">Controles e teste do controle <small>menu e gameplay</small></button>
<button data-action="sound">Som: ${state.sound?"ligado":"desligado"} <small>música e efeitos</small></button>
<button data-action="exit">Sair <small>fechar o aplicativo</small></button></div>
<div class="status gamepad-status"></div><p class="hint">Controle: D-pad ou analógico para navegar · A confirma · B volta. Toque e teclado também funcionam.</p></div>`);}
function showChapters(){state.screen="chapters";$("hud").style.display="none";$("boss-hud").style.display="none";refreshTouchVisibility();showOverlay(`<div class="card"><div class="kicker">Progresso por capítulos</div><h1 style="font-size:36px">Episódios de Kauai</h1><p class="subtitle">Um capítulo só libera depois de colocar o primo anterior no lugar certo e derrotar o Gantu.</p><div class="menu">${EXPERIMENTS.map((e,i)=>`<button data-action="chapter-${i}" ${i>state.unlocked?"disabled":""}>${i<=state.unlocked?"▶":"🔒"} ${e.chapter} <small>${i>state.unlocked?"termine o capítulo anterior":e.episode+" · lugar certo: "+e.home}</small></button>`).join("")}<button data-action="menu">Voltar ao menu <small>B no controle</small></button></div><div class="status gamepad-status"></div></div>`);}
function showChapterComplete(){state.screen="chapter-complete";$("hud").style.display="none";$("boss-hud").style.display="none";refreshTouchVisibility();const e=EXPERIMENTS[state.index-1],next=EXPERIMENTS[state.index];showOverlay(`<div class="card"><div class="kicker">Capítulo concluído</div><div class="slide-icon">🌺</div><h1 style="font-size:40px">${e.name} está no lugar certo!</h1><p class="subtitle">${e.name} ficou em: ${e.home}. O Gantu foi derrotado neste episódio. Progresso: ${placedCount()} de ${EXPERIMENTS.length} primos no lugar certo.</p><div class="menu"><button data-action="next-chapter">Próximo capítulo <small>${next.chapter} · ${next.episode}</small></button><button data-action="chapters">Ver capítulos <small>progresso salvo</small></button><button data-action="menu">Voltar ao menu <small>continuar depois</small></button></div><div class="status gamepad-status"></div></div>`);}
function showOnboarding(){state.screen="onboarding";const s=SLIDES[state.slide];showOverlay(`<div class="card"><div class="kicker">Como jogar · ${state.slide+1} de 4</div><div class="slide-icon">${s[0]}</div><div class="slide-title">${s[1]}</div><p class="slide-text">${s[2]}</p><div class="dots">${SLIDES.map((_,i)=>i===state.slide?"●":"○").join("")}</div><div class="row"><button data-action="prev" ${state.slide===0?"disabled":""}>Anterior</button><button data-action="next">${state.slide===3?"Ir ao menu":"Próximo"}</button></div><div class="menu"><button data-action="skip">Pular apresentação <small>menu principal</small></button></div><div class="status gamepad-status"></div></div>`);}
function showCharacters(){state.screen="characters";showOverlay(`<div class="card"><div class="kicker">Guia da ohana</div><h1 style="font-size:36px">Personagens da série</h1><p class="subtitle">Modelos 3D feitos a partir das características da série: cores, orelhas, antenas, tentáculos, poderes e lugar certo de cada experimento.</p><div class="char-list">${CHARACTERS.map(c=>`<div class="char"><div class="badge" style="background:${c[2]}">${c[0]}</div><div><b>${c[1]}</b><p>${c[3]}</p></div></div>`).join("")}</div><div class="menu"><button data-action="menu">Voltar ao menu <small>B no controle</small></button></div></div>`);}
function showControls(){state.screen="controls";showOverlay(`<div class="card"><div class="kicker">Teste de entrada</div><h1 style="font-size:36px">Controles</h1><div class="status gamepad-status"></div><p class="hint" id="pad-live"></p><div class="map">
<div><b>Controle — menu</b><br>D-pad/analógico: navegar<br>A: confirmar · B: voltar</div>
<div><b>Controle — jogo</b><br>Analógico/D-pad: mover<br>A: pular · X: ação<br>Y: trocar · B: primo<br>RT/RB: correr · Start: pausa<br>Select: chuva</div>
<div><b>Toque</b><br>Analógico flutuante onde tocar na metade esquerda. Botões transparentes à direita. Some quando o controle conecta.</div>
<div><b>Teclado</b><br>WASD/setas: mover<br>Espaço: pular · F: ação<br>Q: trocar · E: primo<br>Shift: correr · R: chuva<br>Esc/P: pausa</div></div>
<div class="menu"><button data-action="menu">Voltar ao menu <small>B no controle</small></button></div></div>`);updateGamepadStatus();}
function showPause(){state.screen="paused";refreshTouchVisibility();showOverlay(`<div class="card"><div class="kicker">Pausa</div><h1 style="font-size:40px">Respira, ohana</h1><p class="subtitle">${EXPERIMENTS[state.index]?EXPERIMENTS[state.index].chapter:"Aventura concluída"}</p><div class="menu">
<button data-action="resume">Continuar <small>Start ou B</small></button>
<button data-action="restart-act">Reiniciar este capítulo <small>volta para as pistas do pod</small></button>
<button data-action="weather">Chuva tropical: ${state.raining?"ligada":"desligada"} <small>Select ou R</small></button>
<button data-action="sound-pause">Som: ${state.sound?"ligado":"desligado"} <small>música e efeitos</small></button>
<button data-action="how-pause">Como jogar <small>rever apresentação</small></button>
<button data-action="menu">Voltar ao menu <small>progresso salvo</small></button></div><div class="status gamepad-status"></div></div>`);}
function showWin(){state.screen="win";$("hud").style.display="none";$("boss-hud").style.display="none";refreshTouchVisibility();const mins=Math.floor(state.elapsed/60),secs=Math.floor(state.elapsed%60);showOverlay(`<div class="card"><div class="kicker">Todos os capítulos concluídos</div><div class="slide-icon">🌺</div><h1 style="font-size:42px">Ohana completa!</h1><p class="subtitle">Richter, Clip, Cannonball, Yin, Sparky e Angel estão no lugar certo. Leroy foi contido com “Aloha ʻOe” e o Gantu perdeu em todos os episódios. Tempo: ${mins}min ${String(secs).padStart(2,"0")}s · Pânico máximo: ${Math.round(state.peakPanic)}%.</p><div class="menu"><button data-action="new">Jogar novamente <small>começar do Capítulo 1</small></button><button data-action="chapters">Ver capítulos <small>todos liberados</small></button><button data-action="characters">Ver personagens <small>guia da ohana</small></button><button data-action="menu">Voltar ao menu <small>principal</small></button></div><div class="status gamepad-status"></div></div>`);}
function handleUiAction(a){AudioSys.init();if(a==="continue"){state.index=firstMissing();startGame(false);}else if(a==="new")startGame(true);else if(a==="chapters")showChapters();else if(a==="next-chapter")startGame(false);else if(a.startsWith("chapter-"))startChapter(parseInt(a.slice(8),10));else if(a==="how"||a==="how-pause"){state.slide=0;showOnboarding();}else if(a==="characters")showCharacters();else if(a==="controls")showControls();else if(a==="menu")showMenu();else if(a==="sound"){AudioSys.setEnabled(!state.sound);showMenu();}else if(a==="sound-pause"){AudioSys.setEnabled(!state.sound);showPause();}else if(a==="next"){if(state.slide<3){state.slide++;showOnboarding();}else{save.onboarding=true;persist();showMenu();}}else if(a==="prev"){if(state.slide>0){state.slide--;showOnboarding();}}else if(a==="skip"){save.onboarding=true;persist();showMenu();}else if(a==="resume")resumeGame();else if(a==="restart-act")restartAct();else if(a==="weather"){toggleWeather();showPause();}else if(a==="exit"){if(window.AndroidBridge&&AndroidBridge.exitApp)AndroidBridge.exitApp();else toast("No navegador, feche a aba para sair.");}}
/* Toque: analógico flutuante + botões simultâneos. */
(function setupTouch(){const zone=$("stick-zone"),base=$("stick-base"),knob=$("stick-knob");let pointerId=null,origin={x:0,y:0};
 function setStick(e){const dx=e.clientX-origin.x,dy=e.clientY-origin.y;const len=Math.hypot(dx,dy),max=52;const s=len>max?max/len:1;const kx=dx*s,ky=dy*s;knob.style.transform=`translate(calc(-50% + ${kx}px),calc(-50% + ${ky}px))`;Input.touch.x=clamp(dx/max,-1,1);Input.touch.y=clamp(dy/max,-1,1);const l=Math.hypot(Input.touch.x,Input.touch.y);if(l>1){Input.touch.x/=l;Input.touch.y/=l;}}
 zone.addEventListener("pointerdown",e=>{AudioSys.init();pointerId=e.pointerId;origin={x:clamp(e.clientX,76,Math.max(76,innerWidth*0.44)),y:clamp(e.clientY,150,Math.max(150,innerHeight-96))};base.style.display="block";base.style.left=origin.x+"px";base.style.top=origin.y+"px";try{zone.setPointerCapture(e.pointerId);}catch(err){}setStick(e);e.preventDefault();});
 zone.addEventListener("pointermove",e=>{if(e.pointerId===pointerId)setStick(e);});
 const end=e=>{if(e.pointerId!==pointerId)return;pointerId=null;Input.touch.x=Input.touch.y=0;placeStickHome();};
 zone.addEventListener("pointerup",end);zone.addEventListener("pointercancel",end);window.addEventListener("resize",()=>{if(pointerId===null)placeStickHome();});placeStickHome();
 document.querySelectorAll("[data-touch]").forEach(btn=>{const action=btn.dataset.touch;btn.addEventListener("pointerdown",e=>{e.preventDefault();AudioSys.init();btn.classList.add("pressed");try{btn.setPointerCapture(e.pointerId);}catch(err){}if(action==="run")Input.touch.run=true;else Input.press(action);});const release=e=>{btn.classList.remove("pressed");if(action==="run")Input.touch.run=false;else Input.release(action);};btn.addEventListener("pointerup",release);btn.addEventListener("pointercancel",release);btn.addEventListener("contextmenu",e=>e.preventDefault());});
})();
/* Cena 3D e modelos originais inspirados nas características pesquisadas. */
if(!window.THREE){$("error").style.display="flex";$("error-text").textContent="A biblioteca 3D não carregou. Feche e abra o aplicativo novamente.";throw new Error("THREE ausente");}
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:"high-performance"});
let pixelRatioCap=Math.min(window.devicePixelRatio||1,1.8);renderer.setPixelRatio(pixelRatioCap);
renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
if("outputColorSpace" in renderer)renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.16;renderer.shadowMap.autoUpdate=true;
$("game").appendChild(renderer.domElement);
const scene=new THREE.Scene();scene.background=new THREE.Color(0x72c7f2);scene.fog=new THREE.Fog(0x72c7f2,55,150);
const camera=new THREE.PerspectiveCamera(55,innerWidth/innerHeight,0.1,260);camera.position.set(0,10,20);
scene.add(new THREE.HemisphereLight(0xd9f3ff,0x356b3d,1.45));
const fillLight=new THREE.DirectionalLight(0x9fd8ff,0.55);fillLight.position.set(-30,24,-28);scene.add(fillLight);
const warmLight=new THREE.PointLight(0xffd9a0,0.55,70,1.6);warmLight.position.set(0,14,8);scene.add(warmLight);
const sun=new THREE.DirectionalLight(0xfff2cf,2.6);sun.position.set(38,58,28);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=-46;sun.shadow.camera.right=46;sun.shadow.camera.top=46;sun.shadow.camera.bottom=-46;sun.shadow.camera.near=8;sun.shadow.camera.far=150;sun.shadow.bias=-0.00035;sun.shadow.normalBias=0.035;sun.shadow.radius=4;scene.add(sun);scene.add(sun.target);
const MAT={};
function mat(color,rough,extra){return new THREE.MeshStandardMaterial(Object.assign({color,roughness:rough===undefined?0.72:rough,metalness:0.02},extra||{}));}
const GEO_CACHE={};
function cachedGeo(key,make){if(!GEO_CACHE[key])GEO_CACHE[key]=make();return GEO_CACHE[key];}
function mesh(geo,color,x,y,z,parent,extra){const m=new THREE.Mesh(geo,typeof color==="object"?color:mat(color,0.72,extra));m.position.set(x||0,y||0,z||0);m.castShadow=true;m.receiveShadow=true;if(parent)parent.add(m);return m;}
function ball(parent,color,x,y,z,sx,sy,sz,extra){const m=mesh(cachedGeo("sphere",()=>new THREE.SphereGeometry(1,14,10)),color,x,y,z,parent,extra);m.scale.set(sx,sy,sz);return m;}
function box(parent,color,x,y,z,sx,sy,sz,extra){const m=mesh(cachedGeo("box",()=>new THREE.BoxGeometry(1,1,1)),color,x,y,z,parent,extra);m.scale.set(sx,sy,sz);return m;}
function cyl(parent,color,x,y,z,r1,r2,h,extra){const key="cyl"+r1.toFixed(2)+"_"+r2.toFixed(2)+"_"+h.toFixed(2);return mesh(cachedGeo(key,()=>new THREE.CylinderGeometry(r1,r2,h,9)),color,x,y,z,parent,extra);}
function cone(parent,color,x,y,z,r,h,extra){const key="cone"+r.toFixed(2)+"_"+h.toFixed(2);return mesh(cachedGeo(key,()=>new THREE.ConeGeometry(r,h,10)),color,x,y,z,parent,extra);}
function limb(parent,color,x,y,z,len,r){const g=new THREE.Group();g.position.set(x,y,z);parent.add(g);const m=cyl(g,color,0,-len/2,0,r,r*0.82,len);ball(g,color,0,-len,0,r*1.25,r*1.05,r*1.35);return g;}
function eye(parent,x,y,z,s,color){const e=ball(parent,color||0x09090b,x,y,z,s,s*1.28,s*0.55);ball(parent,0xffffff,x-s*0.28,y+s*0.34,z+s*0.48,s*0.2,s*0.2,s*0.1);return e;}
function ear(parent,palette,side,frilly){const g=new THREE.Group();g.position.set(side*0.48,1.72,0);g.rotation.z=side*-0.72;parent.add(g);const outer=ball(g,palette.body,side*0.42,0.28,0,0.62,0.28,0.16);outer.rotation.z=side*0.18;const inner=ball(g,palette.earInner,side*0.45,0.28,0.1,0.47,0.18,0.07);inner.rotation.z=side*0.18;ball(g,palette.dark,side*0.94,0.42,0,0.2,0.17,0.15);if(frilly)for(let i=0;i<5;i++)ball(g,palette.body,side*(0.25+i*0.16),0.02+Math.sin(i*1.7)*0.07,0.02,0.13,0.13,0.12);return g;}
function stitchLike(kind){const palettes={
 stitch:{body:0x2f7de1,belly:0x9fd8f7,dark:0x173a7a,nose:0x1e3a8a,earInner:0xf9a8d4,claw:0x1e3a8a,tooth:0xffffff},
 angel:{body:0xf472b6,belly:0xfbcfe8,dark:0x8b5cf6,nose:0x7e22ce,earInner:0xfde2f3,claw:0x7e22ce,tooth:0xffffff},
 leroy:{body:0xdc2626,belly:0xf2c49b,dark:0x991b1b,nose:0x6d2b1f,earInner:0xd8b4fe,claw:0x111827,tooth:0xfde68a}};
 const p=palettes[kind],g=new THREE.Group(),u=g.userData;u.kind=kind;
 ball(g,p.body,0,0.78,0,0.58,0.68,0.5);ball(g,p.belly,0,0.72,0.39,0.38,0.52,0.2);
 ball(g,p.body,0,1.48,0.08,0.62,0.52,0.52);ball(g,p.belly,-0.3,1.55,0.47,0.24,0.27,0.12);ball(g,p.belly,0.3,1.55,0.47,0.24,0.27,0.12);
 ball(g,p.dark,0,1.83,-0.28,0.34,0.2,0.3);ball(g,p.dark,0,1.05,-0.45,0.36,0.42,0.16);
 u.earL=ear(g,p,-1,kind==="leroy");u.earR=ear(g,p,1,kind==="leroy");
 eye(g,-0.29,1.58,0.55,0.14,kind==="angel"?0x3b0764:0x05070d);eye(g,0.29,1.58,0.55,0.14,kind==="angel"?0x3b0764:0x05070d);
 if(kind==="angel")[-1,1].forEach(s=>{for(let i=0;i<3;i++){const l=box(g,0x3b0764,s*(0.34+i*0.05),1.78+i*0.025,0.58,0.16,0.025,0.025);l.rotation.z=s*(0.55-i*0.22);}});
 ball(g,p.nose,0,1.42,kind==="angel"?0.58:0.62,kind==="angel"?0.15:0.19,0.13,0.13);
 const mouth=box(g,0x3b0a1e,0,1.22,0.53,0.52,0.13,0.08);mouth.rotation.x=0.08;
 for(let i=0;i<6;i++){const t=cone(g,p.tooth,-0.22+i*0.09,1.17,0.59,0.035,0.11);t.rotation.x=Math.PI;}
 if(kind==="leroy")[-1,1].forEach(s=>{const f=cone(g,p.tooth,s*0.3,1.13,0.58,0.055,0.2);f.rotation.x=Math.PI;});
 u.armL=limb(g,p.body,-0.58,1.05,0.08,0.62,0.16);u.armR=limb(g,p.body,0.58,1.05,0.08,0.62,0.16);
 u.legL=limb(g,p.body,-0.3,0.42,0.08,0.42,0.19);u.legR=limb(g,p.body,0.3,0.42,0.08,0.42,0.19);
 [u.armL,u.armR,u.legL,u.legR].forEach((limbG,idx)=>{for(let i=-1;i<=1;i++){const c=cone(limbG,p.claw,i*0.09,idx<2?-0.72:-0.52,0.13,0.035,0.14);c.rotation.x=Math.PI/2.4;}});
 u.extraArms=new THREE.Group();g.add(u.extraArms);
 const eaL=limb(u.extraArms,p.body,-0.52,0.82,-0.08,0.55,0.13),eaR=limb(u.extraArms,p.body,0.52,0.82,-0.08,0.55,0.13);eaL.rotation.z=0.65;eaR.rotation.z=-0.65;
 u.antennae=new THREE.Group();g.add(u.antennae);
 [-1,1].forEach(s=>{const a=cyl(u.antennae,p.dark,s*0.28,2.08,-0.05,0.035,0.05,kind==="angel"?0.95:0.55);a.rotation.z=s*(kind==="angel"?-0.42:-0.28);ball(u.antennae,p.dark,s*(kind==="angel"?0.48:0.36),kind==="angel"?2.5:2.34,-0.05,0.075,0.075,0.075);});
 u.spines=new THREE.Group();g.add(u.spines);for(let i=0;i<3;i++){const sp=cone(u.spines,p.dark,0,1.32-i*0.34,-0.5,0.1,0.34);sp.rotation.x=-0.75;}
 const tail=ball(g,p.body,0,0.52,-0.58,0.2,0.16,0.3);u.tail=tail;
 if(kind==="angel"){g.scale.setScalar(0.94);ball(g,0xc084fc,0,1.02,-0.52,0.2,0.26,0.08);ball(g,0xc084fc,-0.16,1.16,-0.5,0.16,0.18,0.08);ball(g,0xc084fc,0.16,1.16,-0.5,0.16,0.18,0.08);u.extraArms.visible=false;u.spines.visible=false;const v=box(g,0xffffff,0,1.08,0.58,0.08,0.3,0.03);v.rotation.z=0.5;const v2=box(g,0xffffff,0.09,1.08,0.58,0.08,0.3,0.03);v2.rotation.z=-0.5;}
 else{u.extraArms.visible=false;u.antennae.visible=false;u.spines.visible=false;}
 if(kind==="leroy"){u.extraArms.visible=true;u.antennae.visible=true;u.spines.visible=true;}
 g.traverse(o=>{if(o.isMesh)o.castShadow=true;});return g;}
function makeLilo(){const g=new THREE.Group(),u=g.userData;u.kind="lilo";const skin=0xb96f3f,hair=0x111827,dress=0xdc2626;
 const skirt=cone(g,dress,0,0.78,0,0.58,1.15);skirt.scale.z=0.78;ball(g,dress,0,1.28,0,0.42,0.42,0.34);
 for(let i=0;i<14;i++){const a=i/14*Math.PI*2;const leaf=ball(g,0xffffff,Math.sin(a)*0.43,0.62+(i%3)*0.28,Math.cos(a)*0.36,0.09,0.045,0.025);leaf.rotation.y=a;}
 ball(g,skin,0,1.78,0.04,0.4,0.44,0.38);ball(g,hair,0,1.9,-0.14,0.45,0.52,0.42);box(g,hair,0,1.15,-0.34,0.72,1.25,0.22);
 [-1,1].forEach(s=>{box(g,hair,s*0.39,1.42,-0.08,0.18,0.95,0.3);eye(g,s*0.16,1.83,0.4,0.065,0x2b1608);ball(g,0xfda4af,s*0.27,1.66,0.38,0.09,0.055,0.03);});
 ball(g,0x8a4b2a,0,1.68,0.43,0.07,0.055,0.05);const mouth=box(g,0x7f1d1d,0,1.55,0.41,0.18,0.035,0.025);
 for(let i=0;i<6;i++){const a=i/6*Math.PI*2;ball(g,i%2?0xffffff:0xfacc15,0.38+Math.cos(a)*0.09,2.18+Math.sin(a)*0.09,0.28,0.07,0.07,0.04);}
 u.armL=limb(g,skin,-0.45,1.38,0.05,0.62,0.11);u.armR=limb(g,skin,0.45,1.38,0.05,0.62,0.11);
 u.legL=limb(g,skin,-0.22,0.48,0.05,0.45,0.12);u.legR=limb(g,skin,0.22,0.48,0.05,0.45,0.12);
 [u.legL,u.legR].forEach(l=>box(l,0x2563eb,0,-0.5,0.1,0.24,0.07,0.38));
 g.traverse(o=>{if(o.isMesh)o.castShadow=true;});return g;}
function makeSparky(){const g=new THREE.Group(),u=g.userData;u.kind="sparky";const body=0xfde047,pale=0xfef9c3,brown=0x92400e;
 ball(g,body,0,0.72,0,0.48,0.62,0.42);ball(g,pale,0,0.68,0.34,0.32,0.46,0.17);ball(g,body,0,1.48,0.05,0.58,0.62,0.5);ball(g,pale,0,1.28,0.43,0.42,0.32,0.18);
 [-1,1].forEach(s=>{const e=cone(g,body,s*0.56,1.62,0,0.2,0.42);e.rotation.z=s*-1.15;eye(g,s*0.27,1.62,0.5,0.15,0x172554);});
 ball(g,brown,0,1.43,0.58,0.16,0.13,0.12);box(g,0x155e75,0,1.2,0.52,0.55,0.16,0.08);
 for(let i=0;i<6;i++){const t=box(g,0xffffff,-0.22+i*0.09,1.14,0.58,0.07,0.13,0.04);t.rotation.z=(i%2?0.18:-0.18);}
 u.antennae=new THREE.Group();g.add(u.antennae);[-1,1].forEach(s=>{const a=cyl(u.antennae,body,s*0.48,1.95,0.18,0.035,0.055,0.95);a.rotation.z=s*-0.55;const f1=cyl(u.antennae,brown,s*0.72,2.42,0.18,0.025,0.035,0.34);f1.rotation.z=s*-0.95;const f2=cyl(u.antennae,brown,s*0.62,2.46,0.18,0.025,0.035,0.34);f2.rotation.z=s*-0.15;});
 u.armL=limb(g,body,-0.48,1.0,0.08,0.68,0.1);u.armR=limb(g,body,0.48,1.0,0.08,0.68,0.1);
 u.legL=limb(g,body,-0.26,0.4,0.05,0.4,0.14);u.legR=limb(g,body,0.26,0.4,0.05,0.4,0.14);
 u.tail=new THREE.Group();u.tail.position.set(0,0.58,-0.42);g.add(u.tail);const t1=cyl(u.tail,body,0.18,0.05,-0.3,0.07,0.1,0.72);t1.rotation.x=1.15;t1.rotation.z=-0.5;const t2=cyl(u.tail,body,-0.05,0.28,-0.68,0.055,0.075,0.62);t2.rotation.x=0.55;t2.rotation.z=0.65;cone(u.tail,brown,-0.28,0.55,-0.82,0.1,0.3).rotation.x=-0.7;
 return g;}
function makeRichter(){const g=new THREE.Group(),u=g.userData;u.kind="richter";const body=0x8b5cf6,lav=0xd8b4fe,dark=0x5b21b6;
 ball(g,body,0,0.82,-0.1,0.82,0.68,1.05);ball(g,lav,0,0.62,0.55,0.58,0.5,0.55);ball(g,body,0,1.02,0.78,0.62,0.55,0.55);
 ball(g,lav,-0.34,1.14,1.18,0.27,0.27,0.14);ball(g,lav,0.34,1.14,1.18,0.27,0.27,0.14);eye(g,-0.34,1.16,1.3,0.14);eye(g,0.34,1.16,1.3,0.14);
 ball(g,0x9a3412,0,0.94,1.34,0.2,0.16,0.14);box(g,0x3b0764,0,0.72,1.28,0.62,0.14,0.08);[-0.18,0.18].forEach(x=>box(g,0xffffff,x,0.66,1.36,0.11,0.18,0.05));
 cone(g,lav,0,1.62,0.72,0.16,0.48);[-1,1].forEach(s=>{const e=cone(g,dark,s*0.58,1.38,0.62,0.16,0.42);e.rotation.z=s*-0.8;});
 for(let i=0;i<6;i++)ball(g,dark,0,1.42-i*0.08,0.35-i*0.28,0.13,0.13,0.13);
 ball(g,dark,0,1.28,-0.48,0.48,0.24,0.72);
 u.legL=limb(g,body,-0.52,0.62,0.58,0.58,0.2);u.legR=limb(g,body,0.52,0.62,0.58,0.58,0.2);u.armL=limb(g,body,-0.52,0.62,-0.72,0.58,0.2);u.armR=limb(g,body,0.52,0.62,-0.72,0.58,0.2);
 u.tail=new THREE.Group();u.tail.position.set(0,0.82,-1.0);g.add(u.tail);const tail=box(u.tail,body,0,0.12,-0.72,0.62,0.28,1.45);tail.rotation.x=0.12;const tip=cone(u.tail,dark,0,0.18,-1.62,0.48,0.72);tip.rotation.x=-Math.PI/2;tip.scale.y=1;tip.scale.x=1.25;
 return g;}
function makeYin(){const g=new THREE.Group(),u=g.userData;u.kind="yin";const body=0x14b8a6,light=0x99f6e4;
 ball(g,body,0,0.28,0,0.62,0.3,0.62);cyl(g,body,0,0.95,0,0.34,0.5,1.25);ball(g,body,0,1.78,0.02,0.48,0.62,0.46);ball(g,light,0,1.42,0.36,0.3,0.42,0.16);
 eye(g,-0.22,1.9,0.42,0.11);eye(g,0.22,1.9,0.42,0.11);ball(g,0x0f766e,0,1.68,0.47,0.11,0.09,0.08);box(g,0x134e4a,0,1.5,0.44,0.3,0.07,0.05);
 u.tendrils=[];for(let i=-1;i<=1;i++){const t=cyl(g,body,i*0.2,2.48,0,0.035,0.06,0.55);t.rotation.z=i*-0.32;ball(g,light,i*0.29,2.76,0,0.08,0.08,0.08);u.tendrils.push(t);}
 u.armL=limb(g,body,-0.42,1.35,0.12,0.5,0.09);u.armR=limb(g,body,0.42,1.35,0.12,0.5,0.09);
 u.tentacles=[];for(let i=0;i<8;i++){const a=i/8*Math.PI*2;const pivot=new THREE.Group();pivot.position.set(Math.sin(a)*0.42,0.48,Math.cos(a)*0.42);pivot.rotation.y=a;g.add(pivot);const seg=cyl(pivot,body,0,-0.08,0.42,0.09,0.13,0.9);seg.rotation.x=Math.PI/2.25;ball(pivot,light,0,0.12,0.84,0.12,0.1,0.12);u.tentacles.push(pivot);}
 return g;}
function makeYang(){const g=new THREE.Group();g.userData.kind="yang";const body=0xf97316;ball(g,body,0,0.72,0,0.55,0.55,0.9);ball(g,body,0,1.05,0.72,0.48,0.42,0.48);eye(g,-0.24,1.16,1.1,0.11);eye(g,0.24,1.16,1.1,0.11);ball(g,0x7c2d12,0,0.94,1.18,0.15,0.12,0.11);for(let i=0;i<3;i++){const crater=cyl(g,0x7c2d12,0,1.28,0.28-i*0.42,0.18,0.24,0.24);ball(g,0xfacc15,0,1.42,0.28-i*0.42,0.12,0.05,0.12);}[-1,1].forEach(s=>{limb(g,body,s*0.48,0.55,0.45,0.5,0.15);limb(g,body,s*0.48,0.55,-0.55,0.5,0.15);});const tail=cone(g,body,0,0.72,-1.18,0.28,1.0);tail.rotation.x=-Math.PI/2.2;return g;}

function makeClip(){const g=new THREE.Group(),u=g.userData;u.kind="clip";const hair=0xfacc15,dark=0x172554;
 ball(g,hair,0,0.82,0,0.72,0.78,0.68);for(let i=0;i<28;i++){const a=i/28*Math.PI*2;const strand=cone(g,i%2?0xfde047:0xeab308,Math.sin(a)*0.62,0.82+Math.cos(i*2.3)*0.35,Math.cos(a)*0.58,0.11,0.52);strand.rotation.z=Math.sin(a)*0.9;strand.rotation.x=-Math.cos(a)*0.7;}
 eye(g,-0.24,0.98,0.62,0.13,dark);eye(g,0.24,0.98,0.62,0.13,dark);ball(g,0x92400e,0,0.78,0.68,0.11,0.09,0.08);box(g,0x451a03,0,0.58,0.64,0.34,0.09,0.06);
 [-1,1].forEach(side=>{ball(g,0xf472b6,side*0.22,1.62,0.18,0.22,0.13,0.1);const claw=cone(g,0xdbeafe,side*0.82,0.62,0.28,0.09,0.72);claw.rotation.z=side*1.25;const claw2=cone(g,0xdbeafe,side*0.82,0.42,0.28,0.08,0.62);claw2.rotation.z=side*1.7;});
 ball(g,0xf472b6,0,1.58,0.24,0.12,0.12,0.1);u.armL=limb(g,hair,-0.55,0.72,0.1,0.45,0.1);u.armR=limb(g,hair,0.55,0.72,0.1,0.45,0.1);u.legL=limb(g,hair,-0.28,0.34,0.05,0.34,0.11);u.legR=limb(g,hair,0.28,0.34,0.05,0.34,0.11);return g;}
function makeCannonball(){const g=new THREE.Group(),u=g.userData;u.kind="cannonball";const body=0xf9a8d4,light=0xfce7f3;
 ball(g,body,0,0.72,-0.18,0.72,0.72,0.78);ball(g,light,0,0.68,0.48,0.48,0.55,0.28);ball(g,body,0,1.42,0.28,0.48,0.44,0.44);
 eye(g,-0.2,1.52,0.68,0.11);eye(g,0.2,1.52,0.68,0.11);ball(g,0xbe185d,0,1.34,0.72,0.13,0.1,0.1);box(g,0x500724,0,1.14,0.68,0.42,0.1,0.06);
 [-1,1].forEach(side=>{const ear=cone(g,body,side*0.48,1.68,0.18,0.16,0.4);ear.rotation.z=side*-0.9;});
 u.armL=limb(g,body,-0.62,1.02,0.22,0.52,0.14);u.armR=limb(g,body,0.62,1.02,0.22,0.52,0.14);u.legL=limb(g,body,-0.34,0.42,0.18,0.42,0.17);u.legR=limb(g,body,0.34,0.42,0.18,0.42,0.17);
 u.tail=cone(g,body,0,0.82,-1.02,0.18,0.48);u.tail.rotation.x=-Math.PI/2.2;return g;}
function makeGantu(){const g=new THREE.Group(),u=g.userData;u.kind="gantu";const skin=0x9db2c8,dark=0x334155,uniform=0x2b4c7e;
 ball(g,uniform,0,2.15,0,1.05,1.25,0.78);ball(g,0xdbeafe,0,2.0,0.68,0.72,0.95,0.28);box(g,0xfacc15,0,1.28,0.72,1.35,0.22,0.12);
 ball(g,skin,0,3.72,0.12,0.72,0.68,0.82);const snout=cone(g,skin,0,3.48,0.92,0.42,1.05);snout.rotation.x=Math.PI/2.15;ball(g,0x475569,0,3.62,1.42,0.18,0.14,0.14);
 eye(g,-0.34,3.92,0.72,0.13,0x111827);eye(g,0.34,3.92,0.72,0.13,0x111827);box(g,0x111827,0,3.28,0.86,0.72,0.16,0.1);
 for(let i=0;i<7;i++){const tooth=cone(g,0xffffff,-0.3+i*0.1,3.16,0.94,0.04,0.16);tooth.rotation.x=Math.PI;}
 const fin=cone(g,skin,0,4.55,-0.18,0.34,0.95);fin.scale.z=0.28;fin.rotation.x=-0.25;
 [-1,1].forEach(side=>{const ear=cone(g,skin,side*0.72,3.82,0,0.2,0.62);ear.rotation.z=side*-1.15;});
 u.armL=limb(g,skin,-1.12,2.95,0.08,1.45,0.3);u.armR=limb(g,skin,1.12,2.95,0.08,1.45,0.3);
 u.legL=limb(g,uniform,-0.52,1.25,0.05,1.2,0.34);u.legR=limb(g,uniform,0.52,1.25,0.05,1.2,0.34);
 const blaster=new THREE.Group();blaster.position.set(0,-1.5,0.25);u.armR.add(blaster);box(blaster,dark,0,0,0.35,0.28,0.34,1.05);cyl(blaster,0x94a3b8,0,0.08,1.05,0.11,0.14,0.55).rotation.x=Math.PI/2;ball(blaster,0x38bdf8,0,0.08,1.38,0.13,0.13,0.13,{emissive:0x0284c7,emissiveIntensity:1.4});
 const tank=cyl(g,0x64748b,0,2.55,-0.82,0.52,0.52,1.25);tank.rotation.x=0.08;ball(g,0x38bdf8,0,3.05,-0.9,0.3,0.3,0.18,{emissive:0x0369a1,emissiveIntensity:0.8});
 g.traverse(o=>{if(o.isMesh)o.castShadow=true;});return g;}
function makeExperiment(id){if(id===221)return makeSparky();if(id===513)return makeRichter();if(id===177)return makeClip();if(id===520)return makeCannonball();if(id===501)return makeYin();if(id===624)return stitchLike("angel");if(id===629)return stitchLike("leroy");return stitchLike("stitch");}
const colliders=[];
function addCollider(x,z,r){colliders.push({x,z,r});}
const oceanGeo=new THREE.PlaneGeometry(340,340,18,18);const ocean=new THREE.Mesh(oceanGeo,mat(0x0284c7,0.22,{transparent:true,opacity:0.9,metalness:0.12}));ocean.rotation.x=-Math.PI/2;ocean.position.y=-0.42;ocean.receiveShadow=true;scene.add(ocean);
const oceanBase=oceanGeo.attributes.position.array.slice();
const sand=cyl(scene,0xe7c795,0,-0.45,0,49,57,1.5);sand.castShadow=false;sand.receiveShadow=true;
const grass=cyl(scene,0x2f7d4f,0,0.08,0,40,44,0.75);grass.castShadow=false;grass.receiveShadow=true;
function groundTexture(base,speck){const c=document.createElement("canvas");c.width=c.height=256;const x=c.getContext("2d");x.fillStyle=base;x.fillRect(0,0,256,256);for(let i=0;i<2600;i++){x.fillStyle=speck[i%speck.length];x.globalAlpha=0.16+Math.random()*0.3;x.fillRect(Math.random()*256,Math.random()*256,2,5);}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(18,18);if("colorSpace" in t)t.colorSpace=THREE.SRGBColorSpace;return t;}
grass.material=new THREE.MeshStandardMaterial({map:groundTexture("#2f7d4f",["#1e5c38","#46a35e","#7ac74f","#256b42"]),roughness:0.95});
sand.material=new THREE.MeshStandardMaterial({map:groundTexture("#e7c795",["#d9b47c","#f4dcb2","#c9a468"]),roughness:0.95});
const skyDome=new THREE.Mesh(new THREE.SphereGeometry(180,24,12),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:{top:{value:new THREE.Color(0x2f9be8)},bottom:{value:new THREE.Color(0xcfefff)}},vertexShader:"varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:"varying vec3 vP;uniform vec3 top;uniform vec3 bottom;void main(){float h=clamp(normalize(vP).y*1.6+0.25,0.0,1.0);gl_FragColor=vec4(mix(bottom,top,h),1.0);}"}));scene.add(skyDome);
for(let i=0;i<14;i++){const a=i/14*Math.PI*2;const puff=ball(scene,0xffffff,Math.sin(a)*(58+((i*13)%38)),36+((i*7)%14),Math.cos(a)*(58+((i*11)%38)),7.5,1.7,3.4);puff.castShadow=false;puff.receiveShadow=false;puff.material=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.82});}
{const stemGeo=new THREE.CylinderGeometry(0.03,0.04,0.42,5),headGeo=new THREE.SphereGeometry(0.14,8,6);const stems=new THREE.InstancedMesh(stemGeo,mat(0x1e7a3c,0.9),44),heads=new THREE.InstancedMesh(headGeo,new THREE.MeshStandardMaterial({roughness:0.8}),44);const dummy=new THREE.Object3D(),cols=[0xff6b9d,0xffd166,0xffffff,0xc084fc];let placed=0,guard=0;while(placed<44&&guard++<300){const a=Math.random()*Math.PI*2,r=6+Math.random()*32,fx=Math.sin(a)*r,fz=Math.cos(a)*r;if(Math.abs(fx)<3||Math.abs(fz-8)<2.4)continue;dummy.position.set(fx,0.68,fz);dummy.scale.set(1,1,1);dummy.rotation.set(0,0,0);dummy.updateMatrix();stems.setMatrixAt(placed,dummy.matrix);dummy.position.y=0.95;dummy.scale.set(1,0.72,1);dummy.updateMatrix();heads.setMatrixAt(placed,dummy.matrix);heads.setColorAt(placed,new THREE.Color(cols[placed%4]));placed++;}stems.count=heads.count=placed;stems.castShadow=heads.castShadow=false;scene.add(stems,heads);}
const path=box(scene,0xd6b77c,0,0.5,-4,4.4,0.08,62);path.receiveShadow=true;
const path2=box(scene,0xd6b77c,0,0.51,8,58,0.08,3.6);path2.receiveShadow=true;
function palm(x,z,s){const g=new THREE.Group();g.position.set(x,0.45,z);g.scale.setScalar(s||1);scene.add(g);const trunk=cyl(g,0x7c4a2d,0,2.6,0,0.22,0.36,5.2);trunk.rotation.z=(Math.sin(x*3+z)*0.08);for(let i=0;i<8;i++){const a=i/8*Math.PI*2;const leaf=ball(g,i%2?0x15803d:0x22c55e,Math.sin(a)*1.35,5.45,Math.cos(a)*1.35,1.45,0.16,0.42);leaf.rotation.y=a;leaf.rotation.z=Math.cos(a)*0.28;leaf.castShadow=false;}ball(g,0x92400e,0.25,5.05,0.2,0.24,0.24,0.24);ball(g,0x92400e,-0.25,5.0,-0.15,0.22,0.22,0.22);addCollider(x,z,0.65);return g;}
[[-11,3],[11,4],[-15,-7],[16,1],[-24,12],[24,11],[-31,-3],[32,5],[7,-17],[-9,-23],[18,-11],[-17,18],[30,-16],[-34,16],[35,18]].forEach(p=>palm(p[0],p[1],0.9+((p[0]+p[1])%3)*0.12));
function house(){const g=new THREE.Group();g.position.set(0,0.45,10);scene.add(g);[-2.7,2.7].forEach(x=>[-2,2].forEach(z=>cyl(g,0x5b3a24,x,0.8,z,0.18,0.22,1.6)));box(g,0x9a5a32,0,3.0,0,7,3.2,5.6);box(g,0xb77945,0,2.1,3.15,7.4,0.28,1.2);const roof=cone(g,0x365f46,0,5.45,0,5.5,2.5);roof.rotation.y=Math.PI/4;roof.scale.z=0.82;box(g,0x5b3a24,0,2.75,2.86,1.25,2.3,0.14);[-2.2,2.2].forEach(x=>{box(g,0xbae6fd,x,3.35,2.86,1.25,1.05,0.1);box(g,0xffffff,x,3.35,2.94,0.1,1.05,0.05);});box(g,0xfacc15,0,4.55,2.9,2.6,0.42,0.1);addCollider(0,10,4.6);return g;}house();
function lighthouse(){const g=new THREE.Group();g.position.set(29,0.45,-23);scene.add(g);cyl(g,0xf8fafc,0,5,0,1.25,2.0,10);[2.2,5.2,8.2].forEach(y=>cyl(g,0xdc2626,0,y,0,1.72-(y*0.045),1.82-(y*0.045),0.85));cyl(g,0x334155,0,10.25,0,1.25,1.25,0.45);const beacon=ball(g,0xfacc15,0,10.95,0,0.82,0.82,0.82,{emissive:0x554400,emissiveIntensity:0.7});cone(g,0x991b1b,0,12.05,0,1.45,1.25);addCollider(29,-23,2.3);return beacon;}const beacon=lighthouse();
function shack(){const g=new THREE.Group();g.position.set(-31,0.45,-17);g.rotation.y=0.35;scene.add(g);box(g,0xf59e0b,0,1.7,0,6.5,3.4,4.5);const roof=box(g,0x0e7490,0,3.75,0,7.4,0.35,5.4);roof.rotation.z=0.06;box(g,0xffffff,0,2.0,2.32,4.8,1.35,0.12);[-1.5,0,1.5].forEach((x,i)=>ball(g,[0xf9a8d4,0xffffff,0x93c5fd][i],x,2.05,2.48,0.38,0.5,0.2));box(g,0x7c2d12,0,3.25,2.36,4.6,0.55,0.12);addCollider(-31,-17,4.2);}shack();
function town(){const colors=[0xfda4af,0xfde68a,0x93c5fd,0xa7f3d0,0xfbcfe8];for(let i=0;i<5;i++){const x=25+i*3.2,z=27-(i%2)*3;const g=new THREE.Group();g.position.set(x,0.45,z);scene.add(g);box(g,colors[i],0,1.55,0,2.7,3.1,2.7);const r=cone(g,0x7c2d12,0,3.75,0,2.25,1.35);r.rotation.y=Math.PI/4;box(g,0xffffff,0,1.65,1.4,1.0,1.25,0.1);addCollider(x,z,2.0);}}town();
const volcano=cone(scene,0x52796f,-58,13,-72,34,30);volcano.castShadow=false;cone(scene,0x84a98c,-58,25,-72,13,10).castShadow=false;
const gantuShip=new THREE.Group();gantuShip.position.set(-18,24,-52);scene.add(gantuShip);box(gantuShip,0x334155,0,0,0,9,2.6,15);box(gantuShip,0x64748b,0,0.3,0,19,0.7,5.5);ball(gantuShip,0x7dd3fc,0,1.7,4.5,2.4,1.1,2.4,{emissive:0x0c4a6e,emissiveIntensity:0.7});[-5,5].forEach(x=>ball(gantuShip,0xfacc15,x,-1.1,-6.5,0.55,0.55,0.55,{emissive:0x713f12,emissiveIntensity:1.4}));
{const decor=new THREE.InstancedMesh(new THREE.SphereGeometry(0.45,9,7),new THREE.MeshStandardMaterial({roughness:0.85}),42);const dummy=new THREE.Object3D();for(let i=0;i<42;i++){const a=i/42*Math.PI*2,r=35+Math.sin(i*7)*3;dummy.position.set(Math.sin(a)*r,0.75,Math.cos(a)*r);dummy.scale.set(1,0.78,1);dummy.rotation.set(0,a,0);dummy.updateMatrix();decor.setMatrixAt(i,dummy.matrix);decor.setColorAt(i,new THREE.Color(i%3?0x16a34a:0xf472b6));}decor.castShadow=false;scene.add(decor);}
const rainCount=1100,rainPos=new Float32Array(rainCount*3);for(let i=0;i<rainCount;i++){rainPos[i*3]=(Math.random()-0.5)*105;rainPos[i*3+1]=Math.random()*42;rainPos[i*3+2]=(Math.random()-0.5)*105;}
const rainGeo=new THREE.BufferGeometry();rainGeo.setAttribute("position",new THREE.BufferAttribute(rainPos,3));const rain=new THREE.Points(rainGeo,new THREE.PointsMaterial({color:0xa5f3fc,size:0.22,transparent:true,opacity:0.68}));rain.visible=false;scene.add(rain);
const stitch=stitchLike("stitch"),lilo=makeLilo();stitch.position.set(7.5,0.45,10);lilo.position.set(4.8,0.45,10);scene.add(stitch,lilo);
const yang=makeYang();yang.position.set(-15,0.45,27);yang.rotation.y=-0.6;yang.visible=false;scene.add(yang);
const marker=new THREE.Mesh(new THREE.TorusGeometry(0.95,0.07,10,36),new THREE.MeshBasicMaterial({color:0xfde68a}));marker.rotation.x=Math.PI/2;marker.position.y=0.56;scene.add(marker);
let boss=null,bossHome=new THREE.Vector3(),bossVel=new THREE.Vector3(),clones=[];
const gantu=makeGantu();gantu.visible=false;scene.add(gantu);
const objectiveMarker=new THREE.Group();scene.add(objectiveMarker);
const objectiveRing=new THREE.Mesh(new THREE.TorusGeometry(1.45,0.1,10,44),new THREE.MeshBasicMaterial({color:0xfde68a,transparent:true,opacity:0.95}));objectiveRing.rotation.x=Math.PI/2;objectiveRing.position.y=0.62;objectiveMarker.add(objectiveRing);
const objectiveBeam=new THREE.Mesh(new THREE.CylinderGeometry(0.32,0.55,7,16,1,true),new THREE.MeshBasicMaterial({color:0xfde68a,transparent:true,opacity:0.28,depthWrite:false,side:THREE.DoubleSide}));objectiveBeam.position.y=3.8;objectiveMarker.add(objectiveBeam);
const podMarker=ball(objectiveMarker,0x38bdf8,0,1.05,0,0.42,0.55,0.42,{emissive:0x0369a1,emissiveIntensity:0.9});
const effects=[],projectiles=[];
function disposeObject(obj){obj.traverse(o=>{if(o.geometry&&!Object.values(GEO_CACHE).includes(o.geometry))o.geometry.dispose();if(o.material){(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>{if(m.map)m.map.dispose();m.dispose();});}});}
function spawnBurst(pos,color,count,speed,life,size,gravity){if(effects.length>36)return;const n=count||28,positions=new Float32Array(n*3),vel=[];for(let i=0;i<n;i++){positions[i*3]=pos.x;positions[i*3+1]=pos.y;positions[i*3+2]=pos.z;const a=Math.random()*Math.PI*2,up=Math.random()*0.9+0.15,sp=(speed||4)*(0.35+Math.random()*0.85);vel.push([Math.cos(a)*sp,up*(speed||4)*0.55,Math.sin(a)*sp]);}const geo=new THREE.BufferGeometry();geo.setAttribute("position",new THREE.BufferAttribute(positions,3));const points=new THREE.Points(geo,new THREE.PointsMaterial({color,size:size||0.22,transparent:true,opacity:0.95,depthWrite:false}));scene.add(points);effects.push({obj:points,vel,life:life||0.8,max:life||0.8,gravity:gravity===undefined?-5:gravity,type:"points"});}
function spawnRing(pos,color,maxR,life){if(effects.length>40)return;const m=new THREE.Mesh(new THREE.TorusGeometry(1,0.09,8,32),new THREE.MeshBasicMaterial({color,transparent:true,opacity:0.9}));m.rotation.x=Math.PI/2;m.position.set(pos.x,0.62,pos.z);scene.add(m);effects.push({obj:m,life:life||0.8,max:life||0.8,type:"ring",maxR:maxR||6});}
function textSprite(text,color,pos,scale){const c=document.createElement("canvas");c.width=c.height=128;const ctx=c.getContext("2d");ctx.font="900 88px system-ui";ctx.textAlign="center";ctx.textBaseline="middle";ctx.shadowColor="rgba(0,0,0,.45)";ctx.shadowBlur=8;ctx.fillStyle=color;ctx.fillText(text,64,68);const tex=new THREE.CanvasTexture(c);const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,depthWrite:false}));sp.position.copy(pos);sp.scale.setScalar(scale||1.1);scene.add(sp);effects.push({obj:sp,life:1.25,max:1.25,type:"float"});return sp;}
function lightning(from,to){const pts=[];for(let i=0;i<=7;i++){const t=i/7;const p=from.clone().lerp(to,t);if(i>0&&i<7){p.x+=(Math.random()-0.5)*0.8;p.y+=(Math.random()-0.5)*0.8;p.z+=(Math.random()-0.5)*0.8;}pts.push(p);}const line=new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0xfde047,transparent:true,opacity:1}));scene.add(line);effects.push({obj:line,life:0.28,max:0.28,type:"fade"});spawnBurst(to,0xfacc15,22,4.5,0.55,0.2,-2);}
function updateEffects(dt){for(let i=effects.length-1;i>=0;i--){const e=effects[i];e.life-=dt;const k=clamp(e.life/e.max,0,1);if(e.type==="points"){const arr=e.obj.geometry.attributes.position.array;for(let j=0;j<e.vel.length;j++){e.vel[j][1]+=e.gravity*dt;arr[j*3]+=e.vel[j][0]*dt;arr[j*3+1]+=e.vel[j][1]*dt;arr[j*3+2]+=e.vel[j][2]*dt;if(arr[j*3+1]<0.5)arr[j*3+1]=0.5;}e.obj.geometry.attributes.position.needsUpdate=true;e.obj.material.opacity=k;}else if(e.type==="ring"){const s=1+(1-k)*(e.maxR-1);e.obj.scale.set(s,s,s);e.obj.material.opacity=k*0.9;}else if(e.type==="float"){e.obj.position.y+=dt*1.25;e.obj.material.opacity=k;}else if(e.type==="fade"){e.obj.material.opacity=k;}if(e.life<=0){scene.remove(e.obj);disposeObject(e.obj);effects.splice(i,1);}}}
function spawnProjectile(from,to,color,speed,kind){const m=ball(scene,color,from.x,from.y,from.z,0.28,0.28,0.28,{emissive:color,emissiveIntensity:0.85});const vel=to.clone().sub(from).normalize().multiplyScalar(speed||11);projectiles.push({obj:m,vel,life:3,kind});}
const player={velY:0,grounded:true,facing:Math.PI,speed:0};
function activeModel(){return state.active==="stitch"?stitch:lilo;}
function followerModel(){return state.active==="stitch"?lilo:stitch;}
function currentData(){return EXPERIMENTS[state.index]||null;}
function saveProgress(){save.version=3;save.index=firstMissing();save.unlocked=state.unlocked;save.captured=state.captured.slice();save.cousin=state.cousin;save.sound=state.sound;persist();}
function calmThreshold(){const d=currentData();return d?Math.max(24,Math.round(d.hp*0.22)):35;}
function objectivePos(){const d=currentData();if(!d)return null;if(state.phase==="track"){const t=d.track[state.trackIndex];return{x:t[0],z:t[1]};}if(state.phase==="deliver")return{x:d.homePos[0],z:d.homePos[1]};if(state.phase==="gantu")return{x:gantu.position.x,z:gantu.position.z};return boss?{x:boss.position.x,z:boss.position.z}:null;}
function setupChapter(){const d=currentData();clones.forEach(c=>{scene.remove(c);disposeObject(c);});clones=[];state.clonesSpawned=false;state.phase="track";state.trackIndex=0;state.captureTimer=0;state.captureMode="";state.gantuHp=d?d.gantuHp:0;gantu.visible=false;if(boss){scene.remove(boss);disposeObject(boss);boss=null;}if(!d){objectiveMarker.visible=false;$("boss-hud").style.display="none";return;}boss=makeExperiment(d.id);bossHome.set(d.pos[0],0.45,d.pos[1]);boss.position.copy(bossHome);boss.visible=false;scene.add(boss);state.bossHp=d.hp;state.bossPowerCd=3.2;objectiveMarker.visible=true;updateHud();}
function spawnBoss(){setupChapter();}
function updateHud(){const data=currentData();$("char-label").textContent=state.active==="stitch"?"Jogando com Stitch · Exp. 626":"Jogando com Lilo · acalmar e resgatar";$("panic-fill").style.width=clamp(state.panic,0,100)+"%";$("weather-label").textContent=state.raining?"Clima: tempestade tropical":"Clima: ensolarado em Kauai";$("ohana-label").textContent="No lugar certo: "+placedCount()+" de "+EXPERIMENTS.length;const cousin=EXPERIMENTS.find(e=>e.id===state.cousin);$("cousin-label").textContent="Primo de apoio: "+(cousin?cousin.name+" · "+cousin.power:"nenhum");if(!data)return;$("act-label").textContent=data.chapter;
 let quest="";if(state.phase==="track")quest="Parte 1/5 · Rastreie o pod: siga a luz dourada e pegue a pista "+(state.trackIndex+1)+" de 3 de "+data.name+".";
 else if(state.phase==="experiment")quest=state.bossHp<=calmThreshold()?"Parte 3/5 · "+data.name+" cansou: troque para a Lilo e aperte Ação para acalmar.":"Parte 2/5 · Com o Stitch, enfraqueça "+data.name+" ("+data.power+"). Depois a Lilo acalma.";
 else if(state.phase==="gantu")quest="Parte 4/5 · O Gantu roubou "+data.name+"! Lute com o Stitch e esvazie a barra do Gantu para libertar o primo.";
 else if(state.phase==="deliver")quest="Parte 5/5 · Leve "+data.name+" ao lugar certo: "+data.home+". Siga a luz dourada e aperte Ação ao chegar.";
 $("quest-label").textContent=quest;
 if(state.phase==="gantu"){$("boss-name").textContent="Capitão Gantu — quer levar "+data.name;$("boss-fill").style.width=clamp(state.gantuHp/data.gantuHp*100,0,100)+"%";$("boss-state").textContent="Energia do Gantu: "+Math.ceil(state.gantuHp)+" / "+data.gantuHp;}
 else{$("boss-name").textContent="Experimento "+data.id+" — "+data.name;$("boss-fill").style.width=clamp(state.bossHp/data.hp*100,0,100)+"%";$("boss-state").textContent=state.phase==="track"?"Ainda escondido no pod":state.phase==="deliver"?"Resgatado · falta o lugar certo":state.bossHp<=calmThreshold()?"Pronto para a Lilo":"Energia de confusão: "+Math.ceil(state.bossHp)+" / "+data.hp;}}
function startChapter(i){if(i>state.unlocked){toast("Capítulo bloqueado: termine o anterior primeiro.");return;}state.index=i;startGame(false);}
function validCousin(){const ok=EXPERIMENTS.slice(0,state.index).filter(e=>state.captured.includes(e.id));if(!ok.some(e=>e.id===state.cousin))state.cousin=ok.length?ok[ok.length-1].id:null;}
function startGame(fresh){AudioSys.init();if(fresh){state.index=0;state.unlocked=0;state.captured=[];state.cousin=null;state.panic=0;state.peakPanic=0;state.elapsed=0;yang.visible=false;beacon.material.emissiveIntensity=0.7;saveProgress();}else{state.index=clamp(state.index,0,EXPERIMENTS.length);if(state.index>=EXPERIMENTS.length)state.index=0;state.unlocked=clamp(Math.max(state.unlocked,state.index),0,EXPERIMENTS.length-1);yang.visible=state.captured.includes(501);beacon.material.emissiveIntensity=state.captured.includes(221)?2.6:0.7;}
 state.screen="playing";state.active="stitch";state.startedAt=performance.now();stitch.position.set(7.5,0.45,10);lilo.position.set(4.8,0.45,10);stitch.rotation.y=lilo.rotation.y=Math.PI;player.velY=0;player.grounded=true;hideOverlay();$("hud").style.display="flex";camera.position.set(stitch.position.x,stitch.position.y+(innerWidth>innerHeight?6.9:10.5),stitch.position.z+(innerWidth>innerHeight?9.8:14));camera.lookAt(stitch.position.x,stitch.position.y+1.1,stitch.position.z-3.5);validCousin();setupChapter();saveProgress();refreshTouchVisibility();const data=currentData();toast(data.chapter+" · "+data.episode+". Siga as 3 pistas do pod.",5200);AudioSys.sfx("confirm");}
function pauseGame(){if(state.screen!=="playing")return;saveProgress();showPause();}
function resumeGame(){state.screen="playing";hideOverlay();$("hud").style.display="flex";refreshTouchVisibility();AudioSys.sfx("confirm");}
function restartAct(){state.screen="playing";state.panic=Math.max(0,state.panic-35);stitch.position.set(7.5,0.45,10);lilo.position.set(4.8,0.45,10);hideOverlay();$("hud").style.display="flex";setupChapter();refreshTouchVisibility();toast("Capítulo reiniciado. Siga as pistas do pod.");}
function toggleWeather(){state.raining=!state.raining;rain.visible=state.raining;scene.background.set(state.raining?0x475569:0x72c7f2);scene.fog.color.set(state.raining?0x475569:0x72c7f2);sun.intensity=state.raining?1.25:2.6;AudioSys.setRain(state.raining);if(state.raining)AudioSys.sfx("thunder");toast(state.raining?"Tempestade tropical em Kauai.":"A chuva passou e o sol voltou.");updateHud();}
function swapCharacter(){if(state.captureTimer>0)return;state.active=state.active==="stitch"?"lilo":"stitch";AudioSys.sfx("swap");spawnBurst(activeModel().position.clone().add(new THREE.Vector3(0,1.4,0)),state.active==="stitch"?0x38bdf8:0xf9a8d4,18,3,0.6,0.18,-1);toast(state.active==="stitch"?"Agora você controla o Stitch.":"Agora você controla a Lilo.");updateHud();}
function damageBoss(amount,source){const data=currentData();if(!data||!boss||state.captureTimer>0||state.phase!=="experiment")return;state.bossHp=Math.max(0,state.bossHp-amount);state.panic=clamp(state.panic+(source==="support"?2:5),0,100);spawnBurst(boss.position.clone().add(new THREE.Vector3(0,1.3,0)),0xffffff,20,4.5,0.6,0.2,-4);
 if(data.id===629&&!state.clonesSpawned&&state.bossHp<=170){state.clonesSpawned=true;for(let i=0;i<2;i++){const c=stitchLike("leroy");c.scale.setScalar(0.82);c.position.copy(boss.position).add(new THREE.Vector3(i?3:-3,0,i?2:-2));scene.add(c);clones.push(c);spawnBurst(c.position.clone().add(new THREE.Vector3(0,1.2,0)),0xef4444,26,5,0.8,0.22,-2);}AudioSys.sfx("growl");toast("Leroy chamou clones! Continue com o Stitch e depois use a Lilo.",4200);}
 if(state.bossHp<=calmThreshold()&&state.bossHp+amount>calmThreshold())toast(data.id===629?"Leroy cansou! Troque para a Lilo e use “Aloha ʻOe”.":data.name+" cansou! Troque para a Lilo e aperte Ação para acalmar.",4500);updateHud();}
function damageGantu(amount,source){const data=currentData();if(!data||state.phase!=="gantu"||state.captureTimer>0)return;state.gantuHp=Math.max(0,state.gantuHp-amount);state.panic=clamp(state.panic+(source==="support"?1:4),0,100);spawnBurst(gantu.position.clone().add(new THREE.Vector3(0,2.6,0)),0x93c5fd,24,5,0.65,0.22,-4);AudioSys.sfx("hit");vibrate(45);
 if(state.gantuHp<=0){state.phase="deliver";gantu.visible=false;boss.visible=true;boss.scale.setScalar(1);boss.position.copy(gantu.position).add(new THREE.Vector3(2.2,0,2.2));boss.position.y=0.45;objectiveMarker.visible=true;state.panic=Math.max(0,state.panic-25);AudioSys.sfx("capture");spawnRing(boss.position,0xfde68a,8,1.1);toast("Gantu fugiu para a nave! Agora leve "+data.name+" ao lugar certo: "+data.home+".",6200);}
 else toast("Gantu recuou! Continue lutando para libertar "+data.name+".");updateHud();}
function performAction(){const data=currentData();if(!data||state.captureTimer>0)return;const actor=activeModel();
 if(state.phase==="deliver"){const home={x:data.homePos[0],z:data.homePos[1]},d=dist2D(actor.position,home);if(d>6){toast("Leve "+data.name+" ao lugar certo. Faltam "+Math.ceil(d-6)+" m até "+data.home+".");return;}finishChapter();return;}
 if(state.attackCd>0)return;
 if(state.phase==="track"){toast("Siga a luz dourada até a pista "+(state.trackIndex+1)+" de 3 do pod de "+data.name+".");return;}
 const target=state.phase==="gantu"?gantu:boss;if(!target)return;const d=dist2D(actor.position,target.position);
 if(d>9.5){toast("Chegue mais perto de "+(state.phase==="gantu"?"Gantu":data.name)+" para usar a ação. Faltam "+Math.ceil(d-9.5)+" m.");return;}
 if(d>3.1){const step=Math.min(d-2.7,3.8);actor.position.x+=(target.position.x-actor.position.x)/d*step;actor.position.z+=(target.position.z-actor.position.z)/d*step;resolveCollisions(actor.position);}
 state.attackCd=0.5;state.actionAnim=0.45;actor.rotation.y=Math.atan2(target.position.x-actor.position.x,target.position.z-actor.position.z);
 if(state.phase==="gantu"){
   if(state.active==="stitch"){AudioSys.sfx("attack");vibrate(40);if(stitch.userData.extraArms)stitch.userData.extraArms.visible=true;if(stitch.userData.antennae)stitch.userData.antennae.visible=true;if(stitch.userData.spines)stitch.userData.spines.visible=true;damageGantu(22,"attack");}
   else{AudioSys.sfx("heart");textSprite("♥","#f9a8d4",boss.position.clone().add(new THREE.Vector3(0,2.8,0)),1.1);toast(data.name+" está preso com o Gantu. Troque para o Stitch e lute!");damageGantu(7,"lilo");}
   return;
 }
 if(state.active==="stitch"){AudioSys.sfx("attack");vibrate(35);if(stitch.userData.extraArms)stitch.userData.extraArms.visible=true;if(stitch.userData.antennae)stitch.userData.antennae.visible=true;if(stitch.userData.spines)stitch.userData.spines.visible=true;damageBoss(20,"attack");toast("Stitch cansou "+data.name+" um pouco.");}
 else{if(state.bossHp<=calmThreshold())beginCapture();else{AudioSys.sfx("heart");textSprite("♥","#f9a8d4",boss.position.clone().add(new THREE.Vector3(0,2.7,0)),1.0);state.panic=Math.max(0,state.panic-10);toast(data.name+" ainda está agitado. Use o Stitch para cansar primeiro.");updateHud();}}}
function beginCapture(){const data=currentData();state.captureMode=data.id===629?"aloha":"capture";state.captureTimer=data.id===629?3.4:1.6;
 if(data.id===629){AudioSys.sfx("aloha");toast("Lilo e Stitch cantam “Aloha ʻOe”… os Leroys estão desligando!",4200);for(let i=0;i<7;i++)setTimeout(()=>{if(boss)textSprite("♪","#fde68a",boss.position.clone().add(new THREE.Vector3((Math.random()-0.5)*3,2.8+Math.random(),(Math.random()-0.5)*3)),1.15);},i*380);}
 else{AudioSys.sfx("heart");textSprite("♥","#f9a8d4",boss.position.clone().add(new THREE.Vector3(0,2.8,0)),1.25);toast("Lilo acalmou "+data.name+"… mas olha o céu!",3400);}vibrate(70);}
function finishCapture(){const data=currentData();if(!data)return;state.captureTimer=0;state.captureMode="";state.phase="gantu";state.gantuHp=data.gantuHp;state.gantuPowerCd=1.6;
 gantu.position.set(boss.position.x+4.5,0.45,boss.position.z-3.5);resolveCollisions(gantu.position);gantu.rotation.y=Math.atan2(activeModel().position.x-gantu.position.x,activeModel().position.z-gantu.position.z);gantu.visible=true;
 boss.scale.setScalar(0.72);boss.position.copy(gantu.position).add(new THREE.Vector3(-1.7,1.15,0.4));objectiveMarker.visible=false;
 clones.forEach(c=>{scene.remove(c);disposeObject(c);});clones=[];
 AudioSys.sfx("growl");vibrate(140);state.shake=Math.max(state.shake,0.55);spawnRing(gantu.position,0x38bdf8,8,1.0);
 toast("O Gantu desceu da nave e roubou "+data.name+" para Hämsterviel! Lute com o Stitch para libertar o primo!",6500);updateHud();}
function finishChapter(){const data=currentData();if(!data||state.phase!=="deliver")return;if(!state.captured.includes(data.id))state.captured.push(data.id);if(data.id===501&&!state.captured.includes(502))state.captured.push(502);state.cousin=data.id===629?state.cousin:data.id;state.panic=Math.max(0,state.panic-38);AudioSys.sfx("capture");vibrate(120);spawnBurst(boss.position.clone().add(new THREE.Vector3(0,1.5,0)),0xfde68a,52,6,1.1,0.24,-3);spawnRing(boss.position,0xf9a8d4,7,1.0);
 if(data.id===221)beacon.material.emissiveIntensity=2.8;if(data.id===501)yang.visible=true;
 state.index++;state.unlocked=clamp(Math.max(state.unlocked,state.index),0,EXPERIMENTS.length-1);state.phase="done";objectiveMarker.visible=false;saveProgress();
 if(state.index>=EXPERIMENTS.length){save.wins=(save.wins||0)+1;save.index=EXPERIMENTS.length;save.unlocked=EXPERIMENTS.length-1;persist();AudioSys.sfx("win");showWin();}
 else{AudioSys.sfx("win");showChapterComplete();}}
function useSupport(){const data=currentData();if(!data||state.supportCd>0||state.captureTimer>0)return;if(!state.cousin){toast("Resgate um primo em um capítulo anterior para chamar apoio.");return;}if(state.phase==="track"||state.phase==="deliver"){toast("Guarde o apoio do primo para a luta.");return;}
 const actor=activeModel(),target=state.phase==="gantu"?gantu:boss,d=dist2D(actor.position,target.position);if(d>18){toast("O primo de apoio precisa que você esteja mais perto da luta.");return;}state.supportCd=4;state.supportAnim=0.8;const from=actor.position.clone().add(new THREE.Vector3(0,2.2,0)),to=target.position.clone().add(new THREE.Vector3(0,state.phase==="gantu"?2.6:1.35,0));
 if(state.cousin===513){AudioSys.sfx("quake");spawnRing(target.position,0xa855f7,8,0.9);state.shake=Math.max(state.shake,0.45);}else if(state.cousin===177){AudioSys.sfx("attack");spawnBurst(to,0xfacc15,44,5,0.8,0.2,-3);}else if(state.cousin===520){AudioSys.sfx("water");spawnRing(target.position,0x38bdf8,10,1.0);spawnBurst(to,0x7dd3fc,55,6,0.9,0.24,-5);}else if(state.cousin===501){AudioSys.sfx("water");spawnBurst(to,0x38bdf8,55,6,0.9,0.24,-5);}else if(state.cousin===221){AudioSys.sfx("electric");lightning(from,to);}else if(state.cousin===624){AudioSys.sfx("song");for(let i=0;i<5;i++)textSprite("♪","#f9a8d4",to.clone().add(new THREE.Vector3((Math.random()-0.5)*2.4,0.7+i*0.25,(Math.random()-0.5)*2.4)),1.0);spawnRing(target.position,0xf472b6,7,1.1);}else spawnBurst(to,0xfde68a,36,5,0.8,0.22,-3);
 if(state.phase==="gantu")damageGantu(34,"support");else damageBoss(32,"support");toast("Apoio do primo atingiu "+(state.phase==="gantu"?"o Gantu":data.name)+"!");}
function bossPower(){const data=currentData();if(!data||!boss||state.captureTimer>0||state.phase!=="experiment")return;const actor=activeModel(),from=boss.position.clone().add(new THREE.Vector3(0,1.7,0)),to=actor.position.clone().add(new THREE.Vector3(0,1.1,0));
 if(data.id===513){AudioSys.sfx("quake");spawnRing(boss.position,0xa855f7,11,1.0);state.shake=Math.max(state.shake,0.65);if(dist2D(actor.position,boss.position)<9)hurtPlayer(15,"O terremoto do Richter sacudiu vocês!");}
 else if(data.id===177){AudioSys.sfx("attack");spawnProjectile(from,to,0xfacc15,12,"clip");spawnBurst(from,0xfde047,28,4,0.7,0.2,-3);}
 else if(data.id===520){AudioSys.sfx("water");spawnRing(boss.position,0x38bdf8,12,1.1);spawnProjectile(from,to,0x38bdf8,12,"water");if(dist2D(actor.position,boss.position)<8)hurtPlayer(12,"A onda do Cannonball empurrou vocês!");}
 else if(data.id===501){AudioSys.sfx("water");spawnProjectile(from,to,0x38bdf8,12,"water");spawnBurst(from,0x7dd3fc,28,4,0.7,0.22,-4);}
 else if(data.id===221){AudioSys.sfx("electric");lightning(from,to);hurtPlayer(13,"Sparky soltou um choque!");}
 else if(data.id===624){AudioSys.sfx("song");for(let i=0;i<6;i++)textSprite("♪","#f472b6",from.clone().add(new THREE.Vector3((Math.random()-0.5)*3,0.5+i*0.22,(Math.random()-0.5)*3)),1.05);state.panic=clamp(state.panic+13,0,100);toast("Angel cantou o canto de reversão! O pânico subiu.");}
 else if(data.id===629){AudioSys.sfx("growl");spawnProjectile(from,to,0xef4444,13,"leroy");clones.forEach(c=>spawnBurst(c.position.clone().add(new THREE.Vector3(0,1.2,0)),0xef4444,14,3.5,0.55,0.18,-2));}
 updateHud();}
function gantuPower(){const data=currentData();if(!data||state.phase!=="gantu"||state.captureTimer>0)return;const actor=activeModel(),from=gantu.position.clone().add(new THREE.Vector3(0,2.7,0)),to=actor.position.clone().add(new THREE.Vector3(0,1.1,0));
 if(Math.random()<0.45){AudioSys.sfx("electric");spawnProjectile(from,to,0x38bdf8,14,"gantu");toast("Gantu atirou com a arma de plasma! Pule ou corra para desviar.");}
 else{AudioSys.sfx("attack");spawnRing(actor.position,0x93c5fd,4.5,0.8);if(dist2D(actor.position,gantu.position)<6)hurtPlayer(16,"Gantu tentou prender vocês na rede!");else toast("Gantu jogou a rede de captura e errou!");}}
function hurtPlayer(amount,msg){state.panic=clamp(state.panic+amount,0,100);state.shake=Math.max(state.shake,0.32);AudioSys.sfx("hit");vibrate(55);if(msg)toast(msg);if(state.panic>=100){state.panic=42;stitch.position.set(7.5,0.45,10);lilo.position.set(4.8,0.45,10);toast("Pânico demais! Lilo e Stitch voltaram para perto de casa para respirar.",4500);}updateHud();}
function resolveCollisions(pos){const r=Math.hypot(pos.x,pos.z);if(r>41){pos.x*=41/r;pos.z*=41/r;}colliders.forEach(c=>{const dx=pos.x-c.x,dz=pos.z-c.z,d=Math.hypot(dx,dz),min=c.r+0.55;if(d>0.001&&d<min){pos.x=c.x+dx/d*min;pos.z=c.z+dz/d*min;}});}
function animateModel(model,t,speed,action){const u=model.userData;const swing=clamp(speed/8,0,1.25);const s=Math.sin(t*11)*0.62*swing;if(u.armL)u.armL.rotation.x=s+(action>0?-1.15:0);if(u.armR)u.armR.rotation.x=-s+(action>0?-1.35:0);if(u.legL)u.legL.rotation.x=-s*0.85;if(u.legR)u.legR.rotation.x=s*0.85;if(u.earL)u.earL.rotation.z=0.72+Math.sin(t*5)*0.06;if(u.earR)u.earR.rotation.z=-0.72-Math.sin(t*5+1)*0.06;if(u.tail)u.tail.rotation.y=Math.sin(t*6)*0.28;if(u.antennae)u.antennae.rotation.z=Math.sin(t*4.2)*0.08;if(u.tentacles)u.tentacles.forEach((p,i)=>{p.rotation.x=Math.sin(t*5+i)*0.22;p.rotation.z=Math.cos(t*4+i)*0.14;});if(u.tendrils)u.tendrils.forEach((p,i)=>p.rotation.x=Math.sin(t*5+i)*0.18);model.position.y=(model===boss?0.45+Math.sin(t*3.2)*0.08:model.position.y);}
let lastTime=performance.now(),menuAngle=0,hudTimer=0,distTimer=0;
const _v1=new THREE.Vector3(),_v2=new THREE.Vector3(),_v3=new THREE.Vector3();
function updatePlaying(dt,t){state.elapsed+=dt;state.attackCd=Math.max(0,state.attackCd-dt);state.supportCd=Math.max(0,state.supportCd-dt);state.actionAnim=Math.max(0,state.actionAnim-dt);state.supportAnim=Math.max(0,state.supportAnim-dt);state.panic=Math.max(0,state.panic-dt*1.15);state.peakPanic=Math.max(state.peakPanic,state.panic);
 if(Input.consume("pause")){pauseGame();return;}
 if(Input.consume("swap"))swapCharacter();
 if(Input.consume("action"))performAction();
 if(Input.consume("support"))useSupport();
 if(Input.consume("weather"))toggleWeather();
 const actor=activeModel(),follower=followerModel(),axis=Input.axis(),axisLen=Math.hypot(axis.x,axis.y),moving=axisLen>0.08;
 const baseSpeed=state.active==="stitch"?9.2:7.4;
 const targetSpeed=moving?baseSpeed*(Input.running()?1.48:1)*Math.min(1,axisLen):0;
 /* Aceleração suave: correr não dá tranco nem trava o primeiro frame. */
 const accel=targetSpeed>player.speed?26:34;
 player.speed+=clamp(targetSpeed-player.speed,-accel*dt,accel*dt);
 if(player.speed>0.05&&state.captureTimer<=0){const nx=axisLen>0.01?axis.x/axisLen:Math.sin(actor.rotation.y),nz=axisLen>0.01?axis.y/axisLen:Math.cos(actor.rotation.y);actor.position.x+=nx*player.speed*dt;actor.position.z+=nz*player.speed*dt;if(moving)actor.rotation.y=Math.atan2(axis.x,axis.y);player.facing=actor.rotation.y;resolveCollisions(actor.position);}
 if(Input.consume("jump")&&player.grounded&&state.captureTimer<=0){player.velY=state.active==="stitch"?10.5:8.2;player.grounded=false;AudioSys.sfx("jump");}
 if(!player.grounded){player.velY-=24*dt;actor.position.y+=player.velY*dt;if(actor.position.y<=0.45){actor.position.y=0.45;player.velY=0;player.grounded=true;spawnBurst(_v1.set(actor.position.x,actor.position.y+0.15,actor.position.z),0xd6b77c,8,2.2,0.45,0.14,-3);}}
 else actor.position.y=0.45+Math.abs(Math.sin(t*11))*0.055*clamp(player.speed/8,0,1);
 _v1.set(actor.position.x-Math.sin(actor.rotation.y)*2.5,0.45,actor.position.z-Math.cos(actor.rotation.y)*2.5);const fd=dist2D(follower.position,_v1);
 if(fd>18)follower.position.copy(_v1);else if(fd>0.25){const step=Math.min(fd,dt*(6+fd*1.4));follower.position.x+=(_v1.x-follower.position.x)/fd*step;follower.position.z+=(_v1.z-follower.position.z)/fd*step;follower.rotation.y=Math.atan2(_v1.x-follower.position.x,_v1.z-follower.position.z);resolveCollisions(follower.position);}
 follower.position.y=0.45+Math.abs(Math.sin(t*10+1))*0.045*(fd>0.4?1:0.25);
 animateModel(stitch,t,state.active==="stitch"?player.speed:(fd>0.4?6:0),state.active==="stitch"?state.actionAnim:0);
 animateModel(lilo,t,state.active==="lilo"?player.speed:(fd>0.4?6:0),state.active==="lilo"?state.actionAnim:0);
 if(state.actionAnim<=0&&stitch.userData.extraArms){stitch.userData.extraArms.visible=false;stitch.userData.antennae.visible=false;stitch.userData.spines.visible=false;}
 marker.position.x=actor.position.x;marker.position.z=actor.position.z;marker.scale.setScalar(1+Math.sin(t*6)*0.07);
 const data=currentData(),obj=objectivePos();
 if(data&&obj){
  const dObj=Math.hypot(actor.position.x-obj.x,actor.position.z-obj.z);
  objectiveMarker.visible=state.phase==="track"||state.phase==="deliver";
  if(objectiveMarker.visible){objectiveMarker.position.set(obj.x,0,obj.z);objectiveRing.scale.setScalar(1+Math.sin(t*5)*0.12);objectiveRing.material.color.set(state.phase==="deliver"?0x86efac:0xfde68a);podMarker.visible=state.phase==="track";podMarker.position.y=1.05+Math.sin(t*4)*0.18;podMarker.rotation.y+=dt*2;}
  distTimer-=dt;
  if(distTimer<=0){distTimer=0.12;const label=state.phase==="track"?"pista "+(state.trackIndex+1)+"/3":state.phase==="gantu"?"Gantu":state.phase==="deliver"?"lugar certo":data.name;$("distance-label").textContent=dObj.toFixed(1)+" m · "+label;$("arrow").style.transform="rotate("+Math.atan2(obj.x-actor.position.x,-(obj.z-actor.position.z))+"rad)";document.querySelectorAll('[data-touch="action"]').forEach(b=>b.classList.toggle("in-range",dObj<=9.5||(state.phase==="deliver"&&dObj<=6)));$("boss-hud").style.display=(state.phase==="experiment"||state.phase==="gantu")&&dObj<19?"block":"none";}
  if(state.phase==="track"&&dObj<2.6){state.trackIndex++;AudioSys.sfx("confirm");spawnBurst(_v1.set(obj.x,1.2,obj.z),0xfde68a,30,4.5,0.8,0.2,-3);vibrate(45);
   if(state.trackIndex>=3){state.phase="experiment";boss.visible=true;boss.position.copy(bossHome);objectiveMarker.visible=false;AudioSys.sfx("growl");toast("O pod molhou e "+data.name+" apareceu! Enfraqueça com o Stitch, depois acalme com a Lilo.",5600);}
   else toast("Pista "+state.trackIndex+" de 3 encontrada. Siga a luz dourada até a próxima.");updateHud();}
 }
 if(boss&&data){
  if(state.captureTimer>0){state.captureTimer-=dt;const total=state.captureMode==="aloha"?3.4:1.6,sc=clamp(state.captureTimer/total,0.25,1);boss.scale.setScalar(0.45+0.55*sc);boss.rotation.y+=dt*5;clones.forEach(c=>{c.rotation.x=Math.min(Math.PI/2,c.rotation.x+dt*1.8);c.position.y=Math.max(0.45,c.position.y-dt*0.25);});if(Math.random()<dt*7)textSprite(state.captureMode==="aloha"?"♪":"♥",state.captureMode==="aloha"?"#fde68a":"#f9a8d4",_v1.set(boss.position.x+(Math.random()-0.5)*2.5,2.8+Math.random(),boss.position.z+(Math.random()-0.5)*2.5),1.0);if(state.captureTimer<=0){boss.scale.setScalar(1);finishCapture();}}
  else if(state.phase==="experiment"){boss.scale.setScalar(1);const d=dist2D(actor.position,boss.position),homeDist=dist2D(boss.position,bossHome);let tx=0,tz=0;if(d<11&&d>5.2&&homeDist<9){tx=(boss.position.x-actor.position.x)/d;tz=(boss.position.z-actor.position.z)/d;}else if(homeDist>6){tx=(bossHome.x-boss.position.x)/homeDist;tz=(bossHome.z-boss.position.z)/homeDist;}else{tx=Math.sin(t*0.7+data.id)*0.35;tz=Math.cos(t*0.55+data.id)*0.35;}const bs=data.id===629?2.3:1.25;boss.position.x+=tx*bs*dt;boss.position.z+=tz*bs*dt;resolveCollisions(boss.position);boss.rotation.y=Math.atan2(actor.position.x-boss.position.x,actor.position.z-boss.position.z);animateModel(boss,t,Math.hypot(tx,tz)*bs,0);
   state.bossPowerCd-=dt;if(d<13.5&&state.bossPowerCd<=0){bossPower();state.bossPowerCd=data.id===629?2.8:3.8+Math.random()*1.4;}
   clones.forEach((c,i)=>{_v1.set(actor.position.x+(i?2.2:-2.2),0.45,actor.position.z+(i?-1.5:1.5));const cd=dist2D(c.position,_v1);if(cd>0.4){c.position.x+=(_v1.x-c.position.x)/cd*Math.min(cd,dt*4.4);c.position.z+=(_v1.z-c.position.z)/cd*Math.min(cd,dt*4.4);}c.rotation.y=Math.atan2(actor.position.x-c.position.x,actor.position.z-c.position.z);animateModel(c,t,4.4,0);if(dist2D(c.position,actor.position)<1.25&&Math.random()<dt*0.6)hurtPlayer(7,"Um clone do Leroy empurrou vocês!");});}
  else if(state.phase==="gantu"){
   const d=dist2D(actor.position,gantu.position);let gx=0,gz=0;
   if(d>6.5){gx=(actor.position.x-gantu.position.x)/d;gz=(actor.position.z-gantu.position.z)/d;}
   else if(d<3.6){gx=(gantu.position.x-actor.position.x)/d;gz=(gantu.position.z-actor.position.z)/d;}
   else{gx=Math.cos(t*0.9)*0.55;gz=Math.sin(t*0.9)*0.55;}
   const gs=3.1+state.index*0.16;gantu.position.x+=gx*gs*dt;gantu.position.z+=gz*gs*dt;resolveCollisions(gantu.position);gantu.position.y=0.45+Math.abs(Math.sin(t*7))*0.06;gantu.rotation.y=Math.atan2(actor.position.x-gantu.position.x,actor.position.z-gantu.position.z);animateModel(gantu,t,gs,state.gantuPowerCd<0.35?0.5:0);
   boss.position.set(gantu.position.x-Math.sin(gantu.rotation.y)*1.7,1.6+Math.sin(t*5)*0.12,gantu.position.z-Math.cos(gantu.rotation.y)*1.7);boss.rotation.y=gantu.rotation.y+Math.sin(t*6)*0.35;animateModel(boss,t,1,0);
   state.gantuPowerCd-=dt;if(d<15&&state.gantuPowerCd<=0){gantuPower();state.gantuPowerCd=Math.max(2.1,3.4-state.index*0.14)+Math.random()*0.8;}
  }
  else if(state.phase==="deliver"){
   _v1.set(actor.position.x-Math.sin(actor.rotation.y)*3.4,0.45,actor.position.z-Math.cos(actor.rotation.y)*3.4);const bd=dist2D(boss.position,_v1);
   if(bd>22)boss.position.copy(_v1);else if(bd>0.3){const step=Math.min(bd,dt*(7+bd*1.5));boss.position.x+=(_v1.x-boss.position.x)/bd*step;boss.position.z+=(_v1.z-boss.position.z)/bd*step;boss.rotation.y=Math.atan2(_v1.x-boss.position.x,_v1.z-boss.position.z);resolveCollisions(boss.position);}
   boss.position.y=0.45+Math.abs(Math.sin(t*9))*0.05;animateModel(boss,t,bd>0.5?6:0,0);
   if(data.id===501){yang.visible=true;yang.position.set(boss.position.x+2.4,0.45,boss.position.z+1.2);yang.rotation.y=boss.rotation.y;animateModel(yang,t,bd>0.5?5:0,0);}
  }
 }
 for(let i=projectiles.length-1;i>=0;i--){const pr=projectiles[i];pr.life-=dt;pr.obj.position.addScaledVector(pr.vel,dt);if(Math.random()<0.3)spawnBurst(pr.obj.position,pr.kind==="water"?0x7dd3fc:0xfca5a5,1,1.0,0.3,0.13,-1);if(dist2D(pr.obj.position,actor.position)<1.05&&Math.abs(pr.obj.position.y-(actor.position.y+1))<1.5){hurtPlayer(pr.kind==="gantu"?15:pr.kind==="water"?11:13,pr.kind==="gantu"?"O plasma do Gantu acertou vocês!":pr.kind==="water"?"A água acertou vocês!":pr.kind==="clip"?"Clip lançou uma bola de cabelo!":"Leroy acertou um golpe!");pr.life=0;}if(pr.life<=0||pr.obj.position.y<0.35){scene.remove(pr.obj);disposeObject(pr.obj);projectiles.splice(i,1);}}
 hudTimer-=dt;if(hudTimer<=0){hudTimer=0.18;updateHud();}
 const portrait=innerHeight>innerWidth;
 _v2.set(actor.position.x,actor.position.y+(portrait?10.5:6.9),actor.position.z+(portrait?14:9.8));
 camera.position.lerp(_v2,1-Math.pow(0.0015,dt));
 const targetFov=55+clamp(player.speed-9,0,5)*0.55;
 if(Math.abs(camera.fov-targetFov)>0.05){camera.fov+=(targetFov-camera.fov)*Math.min(1,dt*5);camera.updateProjectionMatrix();}
 if(state.shake>0){camera.position.x+=(Math.random()-0.5)*state.shake;camera.position.y+=(Math.random()-0.5)*state.shake*0.6;state.shake=Math.max(0,state.shake-dt*1.7);}
 camera.lookAt(actor.position.x,actor.position.y+1.25,actor.position.z-1.2);
}
function updateMenuScene(dt,t){if(boss)boss.visible=false;gantu.visible=false;objectiveMarker.visible=false;menuAngle+=dt*0.12;const r=innerHeight>innerWidth?30:24;camera.position.lerp(new THREE.Vector3(Math.sin(menuAngle)*r,11,Math.cos(menuAngle)*r+4),1-Math.pow(0.01,dt));camera.lookAt(0,1.6,2);stitch.position.set(1.7,0.45+Math.abs(Math.sin(t*5))*0.08,3);lilo.position.set(-1.7,0.45+Math.abs(Math.sin(t*5+1))*0.06,3);stitch.rotation.y=Math.sin(t*0.7)*0.35;lilo.rotation.y=Math.sin(t*0.7+0.5)*0.3;animateModel(stitch,t,2.5,0);animateModel(lilo,t,2.2,0);if(boss)animateModel(boss,t,1.2,0);marker.position.set(stitch.position.x,0.56,stitch.position.z);}
let fpsFrames=0,fpsTime=0,currentFps=60;
function animate(now){requestAnimationFrame(animate);const rawDt=(now-lastTime)/1000,dt=clamp(rawDt,0,0.05);lastTime=now;const t=now/1000;
 fpsFrames++;fpsTime+=rawDt;if(fpsTime>=1.2){currentFps=fpsFrames/fpsTime;fpsFrames=0;fpsTime=0;const dpr=window.devicePixelRatio||1;let next=pixelRatioCap;if(currentFps<42&&pixelRatioCap>1.05)next=Math.max(1.05,pixelRatioCap-0.35);else if(currentFps>57&&pixelRatioCap<Math.min(dpr,1.8))next=Math.min(Math.min(dpr,1.8),pixelRatioCap+0.15);if(Math.abs(next-pixelRatioCap)>0.01){pixelRatioCap=next;renderer.setPixelRatio(pixelRatioCap);renderer.setSize(innerWidth,innerHeight);}}
 const focus=state.screen==="playing"?activeModel().position:_v3.set(0,0,2);sun.position.set(focus.x+38,58,focus.z+28);sun.target.position.set(focus.x,0,focus.z);pollWebGamepad();if(state.screen!=="playing")handlePadAxis((Input.native.axes[0]||0)+(Input.native.axes[2]||0),(Input.native.axes[1]||0)+(Input.native.axes[3]||0));
 animate._frame=(animate._frame||0)+1;const pos=oceanGeo.attributes.position;if(animate._frame%3===0)for(let i=0;i<pos.count;i++){const x=oceanBase[i*3],y=oceanBase[i*3+1];pos.setZ(i,Math.sin(x*0.11+t*1.4)*0.16+Math.cos(y*0.09+t*1.1)*0.14);}pos.needsUpdate=true;
 gantuShip.position.y=24+Math.sin(t*0.75)*1.1;gantuShip.rotation.z=Math.sin(t*0.5)*0.025;beacon.material.emissiveIntensity=(state.captured.includes(221)?2.4:0.65)+Math.sin(t*3)*0.25;
 if(state.raining){const arr=rainGeo.attributes.position.array;for(let i=1;i<arr.length;i+=3){arr[i]-=34*dt;if(arr[i]<0)arr[i]=40;}rainGeo.attributes.position.needsUpdate=true;}
 if(state.screen==="playing")updatePlaying(dt,t);else if(state.screen!=="paused")updateMenuScene(dt,t);
 updateEffects(dt);if(state.screen==="controls"&&Math.floor(t*4)!==animate._lastStatus){animate._lastStatus=Math.floor(t*4);updateGamepadStatus();}
 renderer.render(scene,camera);window.__kauaiStarted=true;}
window.addEventListener("resize",()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();pixelRatioCap=Math.min(pixelRatioCap,Math.min(window.devicePixelRatio||1,1.8));renderer.setPixelRatio(pixelRatioCap);renderer.setSize(innerWidth,innerHeight);});
setupChapter();yang.visible=state.captured.includes(501);if(state.screen==="onboarding")showOnboarding();else showMenu();requestAnimationFrame(animate);
/* Ganchos de teste automatizado: não alteram a jogatina normal. */
window.KauaiGame={snapshot(){const data=currentData(),obj=objectivePos();return{screen:state.screen,active:state.active,index:state.index,unlocked:state.unlocked,phase:state.phase,trackIndex:state.trackIndex,captured:state.captured.slice(),cousin:state.cousin,boss:data?data.name:null,bossHp:state.bossHp,calmThreshold:calmThreshold(),gantuHp:state.gantuHp,gantuVisible:gantu.visible,panic:state.panic,raining:state.raining,gamepad:Input.gamepadConnected(),gamepadName:Input.gamepadName(),player:{x:activeModel().position.x,y:activeModel().position.y,z:activeModel().position.z,speed:player.speed},bossPos:boss?{x:boss.position.x,z:boss.position.z,visible:boss.visible}:null,gantuPos:{x:gantu.position.x,z:gantu.position.z},objective:obj,clones:clones.length,attackCd:state.attackCd,captureTimer:state.captureTimer,sound:state.sound,fps:Math.round(currentFps),pixelRatio:pixelRatioCap,render:{calls:renderer.info.render.calls,triangles:renderer.info.render.triangles}};},
 press(action){Input.press(action);setTimeout(()=>Input.release(action),90);},
 hold(action,ms){Input.press(action);setTimeout(()=>Input.release(action),ms||500);},
 setAxis(x,y,ms){Input.touch.x=x;Input.touch.y=y;setTimeout(()=>{Input.touch.x=0;Input.touch.y=0;},ms||700);},
 warpToObjective(){const obj=objectivePos();if(obj){const a=activeModel();a.position.set(obj.x+1.2,0.45,obj.z+1.2);followerModel().position.set(obj.x+3.4,0.45,obj.z+3.4);}},
 warpToBoss(){const target=state.phase==="gantu"?gantu:boss;if(target){const a=activeModel();a.position.set(target.position.x+2.6,0.45,target.position.z+2.6);followerModel().position.set(target.position.x+4.5,0.45,target.position.z+4.5);} },
 setBossHp(v){state.bossHp=v;updateHud();},
 setGantuHp(v){state.gantuHp=v;updateHud();},
 startFresh(){startGame(true);},startChapter(i){startChapter(i);},menu(){showMenu();}
};
