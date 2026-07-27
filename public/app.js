const form = document.querySelector("#form");
const input = document.querySelector("#input");
const messages = document.querySelector("#messages");
const welcome = document.querySelector("#welcome");
const history = document.querySelector("#history");
let chats = JSON.parse(localStorage.getItem("cm395_chats") || "[]");
let current = [];

function save() {
  if (!current.length) return;
  const first = current.find(x => x.role === "user")?.text || "New chat";
  const item = { id: Date.now(), title: first.slice(0, 34), messages: current };
  chats = [item, ...chats].slice(0, 20);
  localStorage.setItem("cm395_chats", JSON.stringify(chats));
  renderHistory();
}
function renderHistory(){
  history.innerHTML="";
  chats.forEach(c=>{
    const b=document.createElement("button"); b.textContent=c.title;
    b.onclick=()=>{current=c.messages; renderMessages(); document.querySelector(".sidebar").classList.remove("open")};
    history.appendChild(b);
  });
}
function add(role,text){
  current.push({role,text});
  const wrap=document.createElement("div"); wrap.className=`message ${role}`;
  wrap.innerHTML=role==="assistant"
    ? `<div><div class="assistant-head">CM395 · FLASH 1</div><div class="bubble"></div></div>`
    : `<div class="bubble"></div>`;
  wrap.querySelector(".bubble").textContent=text;
  messages.appendChild(wrap);
  welcome.style.display="none";
  document.querySelector(".chat").scrollTop=document.querySelector(".chat").scrollHeight;
}
function renderMessages(){
  messages.innerHTML="";
  welcome.style.display=current.length?"none":"block";
  current.forEach(m=>{
    const wrap=document.createElement("div"); wrap.className=`message ${m.role}`;
    wrap.innerHTML=m.role==="assistant"
      ? `<div><div class="assistant-head">CM395 · FLASH 1</div><div class="bubble"></div></div>`
      : `<div class="bubble"></div>`;
    wrap.querySelector(".bubble").textContent=m.text;
    messages.appendChild(wrap);
  });
}
async function ask(text){
  add("user",text);
  const loading=document.createElement("div"); loading.className="message assistant typing"; loading.textContent="CM395 is thinking…"; messages.appendChild(loading);
  try{
    const r=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:text})});
    const data=await r.json(); loading.remove(); add("assistant",data.response); save();
  }catch(e){loading.remove();add("assistant","Something went wrong. Please try again.");}
}
form.onsubmit=e=>{e.preventDefault();const t=input.value.trim();if(!t)return;input.value="";ask(t)};
input.onkeydown=e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();form.requestSubmit()}};
input.oninput=()=>{input.style.height="auto";input.style.height=Math.min(input.scrollHeight,150)+"px"};
document.querySelectorAll(".suggestions button").forEach(b=>b.onclick=()=>ask(b.textContent));
document.querySelector("#newChat").onclick=()=>{current=[];renderMessages();document.querySelector(".sidebar").classList.remove("open")};
document.querySelector("#themeBtn").onclick=()=>document.body.classList.toggle("dark");
document.querySelector("#menuBtn").onclick=()=>document.querySelector(".sidebar").classList.toggle("open");
renderHistory();
