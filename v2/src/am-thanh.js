import {S} from './trang-thai.js';
let AC=null,nhacId=null;
const ac=()=>{try{AC??=new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();return AC}catch{return null}};
function tone(f,b,d,k='sine',v=.15){const o=AC.createOscillator(),g=AC.createGain();o.type=k;o.frequency.value=f;g.gain.setValueAtTime(0,b);g.gain.linearRampToValueAtTime(v,b+.012);g.gain.exponentialRampToValueAtTime(.001,b+d);o.connect(g).connect(AC.destination);o.start(b);o.stop(b+d+.05)}
function on(b,d,f=1500,v=.3){const buf=AC.createBuffer(1,AC.sampleRate*d,AC.sampleRate),x=buf.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*(1-i/x.length);const s=AC.createBufferSource(),l=AC.createBiquadFilter(),g=AC.createGain();s.buffer=buf;l.type='bandpass';l.frequency.value=f;g.gain.value=v;s.connect(l).connect(g).connect(AC.destination);s.start(b)}
const AM={
  nuoc:t=>on(t,.3),trong:t=>{on(t,.09,500,.35);tone(330,t+.05,.12,'sine',.08)},hai:t=>{tone(520,t,.12,'sine',.14);tone(780,t+.06,.15,'sine',.1)},
  xu:t=>{tone(1568,t,.08,'square',.03);tone(2093,t+.07,.2,'square',.03)},noi:t=>tone(660,t,.05,'triangle',.07),chu:t=>tone(380+Math.random()*60,t,.03,'triangle',.035),
  cua:t=>{on(t,.12,300,.4);tone(196,t+.04,.12,'sine',.08)},buoc:t=>on(t,.05,700,.05),chuong:t=>[2093,2637,3136,2349].forEach((f,i)=>tone(f,t+i*.11,1.2,'sine',.035)),tim:t=>[523,659,784].forEach((f,i)=>tone(f,t+i*.14,.5,'triangle',.1)),ngay:t=>[392,523,659,784].forEach((f,i)=>tone(f,t+i*.16,.7,'sine',.06)),loi:t=>tone(160,t,.14,'triangle',.12)};
export function am(k){if(S.am.sfx&&ac())AM[k](AC.currentTime)}
export function nhac(){
  clearInterval(nhacId);if(!S.am.nhac||!ac())return;
  const ngu=[196,220,262,294,330,392,440];
  nhacId=setInterval(()=>{if(document.hidden||Math.random()<.3)return;tone(gieo(ngu),AC.currentTime,1.8,'triangle',.035)},850);
}
const gieo=a=>a[Math.random()*a.length|0];
