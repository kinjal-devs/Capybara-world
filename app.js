const world=document.querySelector("#world"),toast=document.querySelector("#toast"),hint=document.querySelector("#pondHint");
let toastTimer;
function message(text){toast.textContent=text;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2100)}
function sink(pet){pet.classList.add("sunk");message("Glub glub… a little capybara splash!");setTimeout(()=>pet.classList.remove("sunk"),1500)}
document.querySelectorAll(".pet").forEach(p=>{p.addEventListener("click",()=>sink(p));p.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();sink(p)}})});
document.querySelector("#lanternButton").addEventListener("click",()=>{world.classList.toggle("night");message(world.classList.contains("night")?"A little moonlight over the pond 🌙":"Hello, sunshine ☀️")});
document.querySelector("#textToggle").addEventListener("click",e=>{world.classList.toggle("text-hidden");e.currentTarget.textContent=world.classList.contains("text-hidden")?"show text":"hide text"});
world.addEventListener("click",e=>{if(e.target.closest(".pet,.bucket-link,.lantern-button,.text-toggle"))return;const yuzu=document.createElement("span");yuzu.className="dropped-yuzu";yuzu.textContent="🍋";yuzu.style.left=e.clientX+"px";yuzu.style.top=e.clientY+"px";world.appendChild(yuzu);setTimeout(()=>yuzu.remove(),1700);message("A fresh yuzu floated into the pond 🍋")});
const style=document.createElement("style");style.textContent=".dropped-yuzu{position:fixed;z-index:12;font-size:28px;pointer-events:none;transform:translate(-50%,-50%);animation:yuzuDrop 1.6s ease forwards}@keyframes yuzuDrop{0%{opacity:0;translate:0 -35px}25%{opacity:1}100%{opacity:0;translate:0 35px;scale:.8}}";document.head.appendChild(style);
