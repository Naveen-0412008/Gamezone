const games = [
  {title:"Neon Reign",genre:"action",genreLabel:"Action RPG",rating:"4.9",platform:"PC / PS5",year:"2026",style:"competitive",time:"60",description:"Rise through a city ruled by machines. Tactical combat, neon streets and a branching story make every decision matter.",image:"https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=900&q=85"},
  {title:"Velocity X",genre:"racing",genreLabel:"Racing",rating:"4.8",platform:"PC / Xbox",year:"2026",style:"competitive",time:"30",description:"Push beyond the speed limit across futuristic circuits where every millisecond decides the podium.",image:"https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=85"},
  {title:"Shadow Protocol",genre:"strategy",genreLabel:"Tactical",rating:"4.7",platform:"PC / PS5",year:"2025",style:"competitive",time:"60",description:"Build your squad, outsmart rival commanders and master a tactical battlefield that never plays the same way twice.",image:"https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=900&q=85"},
  {title:"Eclipse Realms",genre:"rpg",genreLabel:"RPG",rating:"4.9",platform:"PC / PS5",year:"2025",style:"story",time:"120",description:"Explore forgotten kingdoms, shape your hero and uncover an ancient mystery hidden beneath the stars.",image:"https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=85"},
  {title:"Dead Horizon",genre:"horror",genreLabel:"Horror",rating:"4.6",platform:"PC / Xbox",year:"2025",style:"story",time:"60",description:"Survive a deserted research colony where the darkness learns from every move you make.",image:"https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&w=900&q=85"},
  {title:"Cyber Arena",genre:"esports",genreLabel:"Esports",rating:"4.8",platform:"PC",year:"2026",style:"competitive",time:"30",description:"Team up, climb the ranked ladder and dominate a fast-paced arena built for competitive legends.",image:"https://images.unsplash.com/photo-1542751110-97427bbecf20?auto=format&fit=crop&w=900&q=85"}
];

const leaders = {
  weekly:[["01","Nova","48","92%","9,820"],["02","ShadowX","45","89%","9,410"],["03","CyberWolf","43","87%","9,180"],["04","Phantom","41","84%","8,940"],["05","Blaze","39","81%","8,610"]],
  monthly:[["01","ShadowX","61","94%","24,820"],["02","Nova","59","91%","23,740"],["03","Blaze","55","88%","22,910"],["04","CyberWolf","53","86%","21,880"],["05","Phantom","49","82%","20,430"]],
  alltime:[["01","Nova","99","93%","89,820"],["02","CyberWolf","97","91%","86,410"],["03","ShadowX","94","90%","84,180"],["04","Phantom","91","87%","79,940"],["05","Blaze","88","85%","75,610"]]
};

let currentFilter="all", searchTerm="", favorites=new Set();

function renderGames(){
  const grid=document.getElementById("gameGrid"), empty=document.getElementById("emptyState");
  const filtered=games.filter(g=>
    (currentFilter==="all"||g.genre===currentFilter) &&
    (g.title.toLowerCase().includes(searchTerm)||g.genreLabel.toLowerCase().includes(searchTerm))
  );
  grid.innerHTML=filtered.map(g=>`
    <article class="game-card reveal visible">
      <div class="game-image" style="background-image:url('${g.image}')">
        <span class="game-badge">${g.genreLabel.toUpperCase()}</span>
        <button class="favorite ${favorites.has(g.title)?"saved":""}" data-favorite="${g.title}" aria-label="Favorite ${g.title}">${favorites.has(g.title)?"♥":"♡"}</button>
      </div>
      <div class="game-body">
        <h3>${g.title}</h3>
        <div class="game-meta"><span>${g.genreLabel}</span><span>⭐ ${g.rating}</span><span>${g.platform}</span><span>${g.year}</span></div>
        <div class="game-bottom"><b>${g.year}</b><button class="details-btn" data-game="${g.title}">VIEW DETAILS →</button></div>
      </div>
    </article>`).join("");
  empty.style.display=filtered.length?"none":"block";
}

function openGame(title){
  const g=games.find(x=>x.title===title); if(!g)return;
  document.getElementById("modalTitle").textContent=g.title;
  document.getElementById("modalGenre").textContent=g.genreLabel;
  document.getElementById("modalRating").textContent=g.rating;
  document.getElementById("modalMeta").textContent=`${g.platform} · ${g.year}`;
  document.getElementById("modalDescription").textContent=g.description;
  document.getElementById("modalArt").style.backgroundImage=`url('${g.image}')`;
  document.getElementById("modalFavorite").dataset.favorite=g.title;
  document.getElementById("gameModal").classList.add("open");
  document.getElementById("gameModal").setAttribute("aria-hidden","false");
  document.body.style.overflow="hidden";
}

function closeModal(){
  document.getElementById("gameModal").classList.remove("open");
  document.getElementById("gameModal").setAttribute("aria-hidden","true");
  document.body.style.overflow="";
}

function toggleFavorite(title){
  if(favorites.has(title)){favorites.delete(title);showToast("Removed from favorites");}
  else{favorites.add(title);showToast("Added to favorites ❤️");}
  renderGames();
  const btn=document.getElementById("modalFavorite");
  if(btn.dataset.favorite===title)btn.textContent=favorites.has(title)?"♥ Favorited":"♡ Add to Favorites";
}

function showToast(text){
  const t=document.getElementById("toast");t.textContent=text;t.classList.add("show");
  setTimeout(()=>t.classList.remove("show"),1800);
}

document.getElementById("filters").addEventListener("click",e=>{
  const b=e.target.closest(".filter"); if(!b)return;
  document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");
  currentFilter=b.dataset.filter;renderGames();
});
document.getElementById("searchInput").addEventListener("input",e=>{searchTerm=e.target.value.toLowerCase().trim();renderGames();});
document.getElementById("gameGrid").addEventListener("click",e=>{
  const fav=e.target.closest("[data-favorite]"); if(fav){toggleFavorite(fav.dataset.favorite);return;}
  const detail=e.target.closest("[data-game]"); if(detail)openGame(detail.dataset.game);
});
document.addEventListener("click",e=>{
  const detail=e.target.closest("[data-game]"); if(detail && !e.target.closest("#gameGrid"))openGame(detail.dataset.game);
});
document.getElementById("modalClose").onclick=closeModal;
document.getElementById("modalBackdrop").onclick=closeModal;
document.getElementById("modalFavorite").onclick=e=>toggleFavorite(e.currentTarget.dataset.favorite);

document.getElementById("menuToggle").onclick=()=>document.getElementById("navLinks").classList.toggle("open");
document.querySelectorAll(".nav-links a").forEach(a=>a.onclick=()=>document.getElementById("navLinks").classList.remove("open"));

const navLinks=[...document.querySelectorAll(".nav-links a")];
const sections=[...document.querySelectorAll("main section[id]")];
window.addEventListener("scroll",()=>{
  document.getElementById("navbar").classList.toggle("scrolled",scrollY>20);
  let id="home";
  sections.forEach(s=>{if(scrollY>=s.offsetTop-150)id=s.id;});
  navLinks.forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+id));
});

document.querySelectorAll(".choice-row").forEach(row=>{
  row.addEventListener("click",e=>{
    const b=e.target.closest(".choice");if(!b)return;
    row.querySelectorAll(".choice").forEach(x=>x.classList.remove("active"));b.classList.add("active");
  });
});

document.getElementById("findGame").onclick=()=>{
  const genre=document.querySelector('[data-group="genre"] .active').dataset.value;
  const style=document.querySelector('[data-group="style"] .active').dataset.value;
  const time=document.querySelector('[data-group="time"] .active').dataset.value;
  let matches=games.filter(g=>g.genre===genre);
  if(!matches.length)matches=games.filter(g=>g.style===style);
  if(!matches.length)matches=games;
  let best=matches.sort((a,b)=>{
    const sa=(a.style===style?2:0)+(Math.abs(+a.time-+time)<30?2:0)+parseFloat(a.rating);
    const sb=(b.style===style?2:0)+(Math.abs(+b.time-+time)<30?2:0)+parseFloat(b.rating);
    return sb-sa;
  })[0];
  document.getElementById("resultTitle").textContent=best.title;
  document.getElementById("resultText").textContent=`${best.genreLabel} · ⭐ ${best.rating} · ${best.platform}. A great match for your ${style} play style.`;
  document.getElementById("resultDetails").dataset.game=best.title;
  const result=document.getElementById("aiResult");result.animate([{transform:"scale(.97)",opacity:.4},{transform:"scale(1)",opacity:1}],{duration:450,easing:"ease-out"});
};
document.getElementById("resultDetails").onclick=e=>openGame(e.currentTarget.dataset.game);

document.querySelectorAll("#leaderTabs .tab").forEach(tab=>{
  tab.onclick=()=>{
    document.querySelectorAll("#leaderTabs .tab").forEach(x=>x.classList.remove("active"));tab.classList.add("active");
    renderLeaders(tab.dataset.tab);
  };
});
function renderLeaders(type="weekly"){
  document.getElementById("leaderRows").innerHTML=leaders[type].map((r,i)=>`
    <div class="leader-row">
      <span class="rank ${i<3?"top":""}">${r[0]}</span>
      <div class="player"><span class="avatar">${r[1][0]}</span><div><b>${r[1]}</b><small>GameZone Player</small></div></div>
      <span>LVL ${r[2]}</span><span>${r[3]}</span><span class="xp">${r[4]} XP</span>
    </div>`).join("");
}
document.getElementById("registerBtn").onclick=()=>showToast("Tournament registration UI opened — frontend demo");

let end=Date.now()+((3*86400+12*3600+45*60+30)*1000);
function tick(){
  let diff=Math.max(0,end-Date.now());
  const d=Math.floor(diff/86400000);diff%=86400000;
  const h=Math.floor(diff/3600000);diff%=3600000;
  const m=Math.floor(diff/60000);const s=Math.floor((diff%60000)/1000);
  document.getElementById("days").textContent=String(d).padStart(2,"0");
  document.getElementById("hours").textContent=String(h).padStart(2,"0");
  document.getElementById("minutes").textContent=String(m).padStart(2,"0");
  document.getElementById("seconds").textContent=String(s).padStart(2,"0");
}
setInterval(tick,1000);tick();

const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add("visible");}),{threshold:.08});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
renderGames();renderLeaders();
