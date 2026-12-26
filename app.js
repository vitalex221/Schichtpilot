const $ = id => document.getElementById(id);
const today = new Date();
const isoToday = today.toISOString().slice(0,10);
$("shiftDate").value = isoToday;

const seed = {
  shifts: [{name:"Emanuele",type:"Frühschicht",time:"06:00–14:00",date:isoToday}],
  tasks: [
    {id:1,title:"Kassenbereich kontrollieren",assignee:"Alle",done:false},
    {id:2,title:"Verkaufsfläche auffüllen",assignee:"Alle",done:false},
    {id:3,title:"Waschanlage prüfen",assignee:"Emanuele",done:false}
  ],
  handovers:[]
};
let data;
try { data = JSON.parse(localStorage.getItem("sp-data")) || seed; } catch { data = seed; }
let currentUser = null;
let deferredPrompt = null;
function persist(){localStorage.setItem("sp-data",JSON.stringify(data));}
function toast(msg){$("toast").textContent=msg;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),2200)}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function showApp(){
  $("welcome").classList.add("hidden");$("app").classList.remove("hidden");
  $("greeting").textContent=`Hallo, ${currentUser.name}!`;
  $("todayLabel").textContent=today.toLocaleDateString("de-DE",{weekday:"long",day:"numeric",month:"long"});
  $("adminTab").classList.toggle("hidden",currentUser.role!=="admin");
  render();
}
function render(){
  const mine=data.shifts.filter(s=>s.name.toLowerCase()===currentUser.name.toLowerCase() && s.date===isoToday);
  $("myShift").innerHTML=mine.length?mine.map(s=>`<div class="shift-name">${escapeHtml(s.type)}</div><div class="shift-time">${escapeHtml(s.time)}</div><div class="shift-meta">${escapeHtml(s.name)} · ${new Date(s.date+"T12:00:00").toLocaleDateString("de-DE")}</div>`).join(""):`<div class="shift-name">Keine Schicht eingetragen</div><div class="shift-time">Für heute ist dir aktuell keine Schicht zugewiesen.</div>`;
  const visible=data.tasks.filter(t=>t.assignee.toLowerCase()==="alle"||t.assignee.toLowerCase()===currentUser.name.toLowerCase());
  $("overviewTasks").innerHTML=visible.slice(0,3).map(taskHtml).join("")||'<div class="empty">Keine offenen Aufgaben.</div>';
  $("allTasks").innerHTML=visible.map(taskHtml).join("")||'<div class="empty">Dir wurden noch keine Aufgaben zugewiesen.</div>';
  $("handoverList").innerHTML=data.handovers.slice().reverse().map(h=>`<div class="feed-item">${escapeHtml(h.text)}<small>${escapeHtml(h.name)} · ${escapeHtml(h.date)}</small></div>`).join("")||'<div class="empty">Noch keine Übergaben vorhanden.</div>';
  $("shiftList").innerHTML=data.shifts.slice().sort((a,b)=>a.date.localeCompare(b.date)).map(s=>`<div class="feed-item"><strong>${escapeHtml(s.name)}</strong> · ${escapeHtml(s.type)}<small>${escapeHtml(s.date)} · ${escapeHtml(s.time)}</small></div>`).join("")||'<div class="empty">Noch keine Schichten.</div>';
  document.querySelectorAll(".task input").forEach(cb=>cb.addEventListener("change",()=>{const t=data.tasks.find(x=>x.id===Number(cb.dataset.id));if(t){t.done=cb.checked;persist();render()}}));
}
function taskHtml(t){return `<label class="task ${t.done?"done":""}"><input type="checkbox" data-id="${t.id}" ${t.done?"checked":""}><span><span class="task-name">${escapeHtml(t.title)}</span><small>${escapeHtml(t.assignee==="Alle"?"Für alle": "Zugewiesen an "+t.assignee)}</small></span></label>`}
$("loginBtn").addEventListener("click",()=>{const name=$("nameInput").value.trim();if(!name){toast("Bitte gib deinen Namen ein.");return}currentUser={name,role:$("roleInput").value};showApp()});
$("logoutBtn").addEventListener("click",()=>{currentUser=null;$("app").classList.add("hidden");$("welcome").classList.remove("hidden")});
document.querySelectorAll(".tab").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b===btn));document.querySelectorAll(".panel").forEach(p=>p.classList.add("hidden"));$("panel-"+btn.dataset.tab).classList.remove("hidden")}));
$("addShift").addEventListener("click",()=>{if(currentUser?.role!=="admin")return;const name=$("employeeName").value.trim(),date=$("shiftDate").value,time=$("shiftTime").value.trim();if(!name||!date||!time){toast("Bitte Mitarbeiter, Datum und Uhrzeit ausfüllen.");return}data.shifts.push({name,type:$("shiftType").value,time,date});persist();$("employeeName").value="";render();toast("Schicht gespeichert.")});
$("addTask").addEventListener("click",()=>{if(currentUser?.role!=="admin")return;const title=$("taskTitle").value.trim(),assignee=$("taskAssignee").value.trim()||"Alle";if(!title){toast("Bitte eine Aufgabe eingeben.");return}data.tasks.push({id:Date.now(),title,assignee,done:false});persist();$("taskTitle").value="";render();toast("Aufgabe hinzugefügt.")});
$("saveHandover").addEventListener("click",()=>{const text=$("handoverText").value.trim();if(!text){toast("Bitte schreibe eine kurze Übergabe.");return}data.handovers.push({text,name:currentUser.name,date:new Date().toLocaleString("de-DE")});persist();$("handoverText").value="";render();toast("Übergabe gespeichert.")});
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;$("installBtn").classList.remove("hidden")});
$("installBtn").addEventListener("click",async()=>{if(!deferredPrompt)return;deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;$("installBtn").classList.add("hidden")});
if("serviceWorker" in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js").catch(()=>{});
