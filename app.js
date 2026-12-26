const $ = (id) => document.getElementById(id);
const STORAGE_KEY = "my-ai-assistant-drafts-v1";
let deferredInstall = null;
let currentPage = "home";

function toast(message){
  const el=$("toast"); el.textContent=message; el.classList.add("show");
  clearTimeout(toast.timer); toast.timer=setTimeout(()=>el.classList.remove("show"),2300);
}
function go(page){
  currentPage=page;
  document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id===page));
  document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.page===page));
  if(page==="saved") renderSaved();
  window.scrollTo({top:0,behavior:"smooth"});
}
document.querySelectorAll("[data-page]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.page)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.go)));

function makeDraft(kind, recipient, tone, notes){
  const who=recipient.trim() || "there";
  const detail=notes.trim();
  if(!detail) return "";
  const style=tone.toLowerCase();
  if(kind==="email"){
    const greeting=style==="short and direct" ? `Hello ${who},` : `Hi ${who},`;
    const close=style==="friendly"||style==="warm" ? "Thanks so much,\n[Your name]" : "Best regards,\n[Your name]";
    return `${greeting}\n\n${detail}\n\n${close}`;
  }
  if(kind==="followup") return `Hi ${who},\n\nI wanted to follow up regarding this:\n${detail}\n\nPlease let me know when you have a chance. Thank you!`;
  if(kind==="thankyou") return `Hi ${who},\n\nThank you for ${detail}. I really appreciate your time and support.\n\nBest,\n[Your name]`;
  if(kind==="meeting") return `Hi ${who},\n\nWould you be available for a meeting to discuss ${detail}? Please share a time that works for you.\n\nThank you!`;
  if(kind==="custom") return `${who==="there"?"":`Hi ${who},\n\n`}${detail}`;
  return `Hi ${who}!\n\n${detail}\n\nThanks!`;
}
$("generateBtn").addEventListener("click",()=>{
  const text=makeDraft($("kind").value,$("recipient").value,$("tone").value,$("notes").value);
  if(!text){toast("Add a few points first.");return;}
  $("draft").value=text; $("resultPanel").hidden=false;
  $("resultPanel").scrollIntoView({behavior:"smooth",block:"start"});
});
$("copyBtn").addEventListener("click",async()=>{
  try{await navigator.clipboard.writeText($("draft").value);toast("Draft copied.");}
  catch(e){$("draft").select();document.execCommand("copy");toast("Draft copied.");}
});
function getDrafts(){try{return JSON.parse(localStorage.getItem(STORAGE_KEY)||"[]");}catch(e){return [];}}
function setDrafts(items){localStorage.setItem(STORAGE_KEY,JSON.stringify(items));}
$("saveBtn").addEventListener("click",()=>{
  const value=$("draft").value.trim();if(!value){toast("Nothing to save.");return;}
  const items=getDrafts();items.unshift({id:Date.now(),kind:$("kind").value,text:value,date:new Date().toLocaleString()});
  setDrafts(items.slice(0,50));toast("Draft saved on this device.");
});
$("emailBtn").addEventListener("click",()=>{
  const subject=encodeURIComponent("Message");const body=encodeURIComponent($("draft").value);
  location.href=`mailto:?subject=${subject}&body=${body}`;
});
$("waBtn").addEventListener("click",()=>{
  const body=encodeURIComponent($("draft").value);
  window.open(`https://wa.me/?text=${body}`,"_blank","noopener");
});
function renderSaved(){
  const list=$("savedList"),items=getDrafts();list.innerHTML="";
  if(!items.length){list.innerHTML='<div class="panel"><b>No saved drafts yet</b><p class="muted">Create a message in the Write tab and tap Save draft.</p></div>';return;}
  items.forEach(item=>{
    const card=document.createElement("div");card.className="saved-item";
    const title=document.createElement("b");title.textContent=`${item.kind.toUpperCase()} · ${item.date}`;
    const preview=document.createElement("p");preview.textContent=item.text;
    const actions=document.createElement("div");actions.className="saved-actions";
    const open=document.createElement("button");open.textContent="Open";open.onclick=()=>{$("draft").value=item.text;$("resultPanel").hidden=false;go("writer");};
    const del=document.createElement("button");del.textContent="Delete";del.onclick=()=>{setDrafts(getDrafts().filter(x=>x.id!==item.id));renderSaved();toast("Draft deleted.");};
    actions.append(open,del);card.append(title,preview,actions);list.append(card);
  });
}
$("clearSaved").addEventListener("click",()=>{if(confirm("Delete all saved drafts on this device?")){setDrafts([]);renderSaved();toast("Saved drafts cleared.");}});
$("saveSettings").addEventListener("click",()=>{localStorage.setItem("my-ai-assistant-name",$("displayName").value.trim());$("settingsStatus").textContent="Preferences saved on this device.";});
$("displayName").value=localStorage.getItem("my-ai-assistant-name")||"";

window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredInstall=e;$("installBtn").hidden=false;});
$("installBtn").addEventListener("click",async()=>{
  if(!deferredInstall){toast("Use your browser menu and choose Add to Home screen.");return;}
  deferredInstall.prompt();await deferredInstall.userChoice;deferredInstall=null;$("installBtn").hidden=true;
});
if("serviceWorker" in navigator && location.protocol.startsWith("http")){
  window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
}
