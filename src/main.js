import './style.css';
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const titles = {dashboard:"Command Center",chat:"AI Communication",memory:"Memory Archive",apps:"Applications",settings:"System Settings"};
function navigate(view){ $$(".view").forEach(v=>v.classList.toggle("active",v.id===view)); $$(".nav").forEach(n=>n.classList.toggle("active",n.dataset.view===view)); $("#page-title").textContent=titles[view]||"Command Center"; }
$$(".nav").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.view)));
$$("[data-goto]").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.goto)));
function updateClock(){const d=new Date();$("#clock").textContent=d.toLocaleTimeString("id-ID",{hour12:false});$("#date").textContent=d.toLocaleDateString("en-US",{weekday:"long",month:"long",day:"2-digit",year:"numeric"}).toUpperCase();}
updateClock();setInterval(updateClock,1000);
setInterval(()=>{const n=Math.floor(12+Math.random()*24);$("#cpu").textContent=n+"%";$("#cpu").previousElementSibling?.nextElementSibling?.querySelector("i")?.style.setProperty("width",n+"%");},3500);
function addMessage(text,who="assistant"){const node=document.createElement("div");node.className="message "+who;const mark=document.createElement("div");mark.className="mini-mark";mark.textContent=who==="assistant"?"J":"YOU";const wrap=document.createElement("div");const meta=document.createElement("small");meta.textContent=(who==="assistant"?"JARVIS":"YOU")+" · "+new Date().toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit"});const p=document.createElement("p");p.textContent=text;wrap.append(meta,p);node.append(mark,wrap);["#messages","#fullMessages"].forEach(sel=>{const el=$(sel);if(el)el.append(node.cloneNode(true));});$("#messages").scrollTop=$("#messages").scrollHeight;$("#fullMessages").scrollTop=$("#fullMessages").scrollHeight;}
function replyFor(q){const s=q.toLowerCase();if(/halo|hai|hello|hey|jarvis/.test(s))return "Halo, Commander. Saya siap membantu. Apa yang ingin Anda lakukan?";
if(/jam|waktu/.test(s))return "Waktu lokal saat ini "+new Date().toLocaleTimeString("id-ID")+".";
if(/tanggal|hari ini/.test(s))return "Hari ini "+new Date().toLocaleDateString("id-ID",{weekday:"long",year:"numeric",month:"long",day:"numeric"})+".";
if(/cuaca/.test(s))return "Saya belum terhubung ke layanan cuaca. Integrasikan weather API melalui backend untuk mendapatkan kondisi cuaca real-time.";
if(/pencarian|web search|cari di web/.test(s)){window.open("https://www.google.com","_blank","noopener");return "Membuka halaman pencarian web di tab baru.";}
if(/kalkulator/.test(s)){window.open("https://www.google.com/search?q=calculator","_blank","noopener");return "Membuka kalkulator.";}
if(/catatan|notepad/.test(s)){window.open("https://keep.google.com","_blank","noopener");return "Membuka aplikasi catatan.";}
if(/kalender/.test(s)){window.open("https://calendar.google.com","_blank","noopener");return "Membuka kalender.";}
if(/siapa kamu|identitas/.test(s))return "Saya JARVIS, Personal Intelligence System. Saat ini saya berjalan dalam mode desktop starter.";
return "Perintah diterima, Commander. Saya masih menggunakan mode demo lokal. Hubungkan model AI melalui backend untuk analisis, penalaran, dan percakapan yang lebih canggih.";}
function speak(text){if(!$("#speechToggle").checked||!("speechSynthesis"in window))return; speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang=$("#language").value;const v=speechSynthesis.getVoices();const match=v.find(x=>x.lang===u.lang);if(match)u.voice=match;speechSynthesis.speak(u);}
function send(input){const q=input.trim();if(!q)return;addMessage(q,"user");input="";const answer=replyFor(q);setTimeout(()=>{addMessage(answer);speak(answer);},350);}
$("#chatForm").addEventListener("submit",e=>{e.preventDefault();const i=$("#chatInput");const q=i.value;i.value="";send(q);});
$("#fullChatForm").addEventListener("submit",e=>{e.preventDefault();const i=$("#fullChatInput");const q=i.value;i.value="";send(q);});
$$("[data-command]").forEach(b=>b.addEventListener("click",()=>{const q=b.dataset.command;addMessage(q,"user");const a=replyFor(q);setTimeout(()=>{addMessage(a);speak(a);},250);}));
$("#clearMemory").addEventListener("click",()=>{$("#messages").innerHTML="";$("#fullMessages").innerHTML="";addMessage("Session memory cleared. How can I help you, Commander?");});
$("#themeBtn").addEventListener("click",()=>document.body.classList.toggle("soft-glow"));
$("#effectsToggle").addEventListener("change",e=>document.body.classList.toggle("reduced-motion",e.target.checked));
let recognition=null,listening=false;
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
function setListening(on){listening=on;$("#voiceBtn").classList.toggle("recording",on);$("#core-state").textContent=on?"LISTENING":"STANDBY";$("#core-sub").textContent=on?"Voice input active":"Awaiting your command";$("#voice-hint").textContent=on?"Listening… speak now.":"Click activate voice and allow microphone access.";}
$("#voiceBtn").addEventListener("click",()=>{if(!SR){$("#voice-hint").textContent="Speech recognition is not supported in this browser. Try Chrome or Edge.";return;}if(listening){recognition?.stop();return;}recognition=new SR();recognition.lang=$("#language").value;recognition.interimResults=false;recognition.onstart=()=>setListening(true);recognition.onend=()=>setListening(false);recognition.onerror=e=>{$("#voice-hint").textContent="Microphone error: "+e.error;setListening(false);};recognition.onresult=e=>{const transcript=e.results[0][0].transcript;$("#chatInput").value=transcript;send(transcript);};recognition.start();});
$("#stopBtn").addEventListener("click",()=>{recognition?.stop();speechSynthesis?.cancel();setListening(false);});
if("speechSynthesis"in window){speechSynthesis.onvoiceschanged=()=>{const sel=$("#voiceSelect");speechSynthesis.getVoices().forEach((v,i)=>{const o=document.createElement("option");o.value=String(i);o.textContent=v.name+" ("+v.lang+")";sel.append(o);});};$("#voiceSelect").addEventListener("change",()=>{const v=speechSynthesis.getVoices()[Number($("#voiceSelect").value)];if(v)window.jarvisVoice=v;});}
