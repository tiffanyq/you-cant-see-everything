{
  const cards=[
    {n:1,t:"the only way through is with"},
    {n:2,t:"this won't last forever"},
    {n:3,t:"grateful and thankful and happy and sad"},
    {n:4,t:"if you could navigate this world without constraints, what would you do? how would it feel?"},
    {n:5,t:"i know sadness, i know love, and i have so much more to learn about both"},
    {n:6,t:"even if you regret the courageous choice, you will respect it"},
    {n:7,t:"the point of all this for me is to write love letters to everything beautiful i have ever known"},
    {n:8,t:"you need to learn it your way"},
    {n:9,t:"everywhere i look for portals and all i find are mirrors",b:"what a crazy year that was for me, feeling so detached from this city. i'm settling into it now, i think, and that makes me so thankful."},
    {n:10,t:"what i love is the specificity and detail"},
    {n:11,t:"despite my best attempts i have been unable to escape myself"},
    {n:12,t:"you haven't met everything and everyone you'll love yet"},
    {n:13,t:"given the choice, i'd pick the heartbreak over and over again"},
    {n:14,t:"don't feed it, don't fight it",b:"still, he doesn't regret the move. his life is intense but he is still grateful for it."},
    {n:15,t:"across space and time",b:"i used to bump into him on the 43, taking the bus over with him."},
    {n:16,t:"this just might work"},
    {n:17,t:"if only i had a fourier transform for this feeling"},
    {n:18,t:"here for the love and absurdity"}
  ];
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const pad=n=>String(n).padStart(2,"0");
  const rnd=(a,b)=>a+Math.random()*(b-a);
  for(let i=cards.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[cards[i],cards[j]]=[cards[j],cards[i]];}

  // Deck
  const deck=document.getElementById("deck");
  const face=c=>`<span class="inner">
        <span class="face front"><img src="img/f${pad(c.n)}.jpg" alt="Hand-lettered card: ${esc(c.t)}" width="600" height="818" decoding="async"></span>
        ${c.b?`<span class="face back" aria-hidden="true"><img src="img/b${pad(c.n)}.jpg" alt="Handwritten journal excerpt: ${esc(c.b)}" width="600" height="818" decoding="async"></span>`:''}
      </span>`;
  deck.innerHTML=cards.map((c,i)=>`<li style="--u:${rnd(-.95,.95).toFixed(2)};--v:${rnd(-.95,.95).toFixed(2)};--s:${rnd(innerWidth<768?.72:.6,.95).toFixed(2)}">
    <button class="card" type="button" data-i="${i}" aria-haspopup="dialog"><span class="inner"><span class="face front"><img src="img/f${pad(c.n)}.jpg" alt="Hand-lettered card: ${esc(c.t)}" width="600" height="818" loading="lazy" decoding="async"></span></span></button></li>`).join("");

  // Card viewer
  const viewer=document.getElementById("viewer"), slot=document.getElementById("slot"), vClose=document.getElementById("viewerClose");
  let opener=null;
  const openCard=(c,btn)=>{
    opener=btn;
    slot.innerHTML=`<button class="card" type="button" data-flip="${c.b?1:0}"${c.b?' aria-pressed="false"':''}>${face(c)}</button>`;
    viewer.classList.add("open"); document.body.classList.add("viewing");
    slot.querySelector(".card").focus();
  };
  const closeCard=()=>{viewer.classList.remove("open"); document.body.classList.remove("viewing"); slot.innerHTML=""; opener&&opener.focus();};
  deck.addEventListener("click",e=>{const b=e.target.closest(".card"); if(b) openCard(cards[+b.dataset.i],b);});
  slot.addEventListener("click",e=>{
    const b=e.target.closest(".card"); if(!b) return;
    if(b.dataset.flip==="1"){
      const on=b.classList.toggle("flipped");
      b.setAttribute("aria-pressed",on?"true":"false");
      b.querySelector(".front").setAttribute("aria-hidden",on?"true":"false");
      b.querySelector(".back").setAttribute("aria-hidden",on?"false":"true");
    }else{
      b.classList.remove("nope"); void b.offsetWidth; b.classList.add("nope");
    }
  });
  slot.addEventListener("animationend",e=>{if(e.animationName==="nope"){const b=e.target.closest(".card"); if(b) b.classList.remove("nope");}});
  viewer.addEventListener("click",e=>{if(e.target===viewer||e.target===slot) closeCard();});
  vClose.addEventListener("click",closeCard);
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&viewer.classList.contains("open")) closeCard();});

  // About modal
  const modal=document.getElementById("modal"), openBtn=document.getElementById("aboutBtn"), closeBtn=document.getElementById("closeBtn");
  const open=()=>{modal.classList.add("open");closeBtn.focus();};
  const close=()=>{modal.classList.remove("open");openBtn.focus();};
  openBtn.addEventListener("click",open);
  closeBtn.addEventListener("click",close);
  modal.addEventListener("click",e=>{if(e.target===modal) close();});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&modal.classList.contains("open")) close();});
}
