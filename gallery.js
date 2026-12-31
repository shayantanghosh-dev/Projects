"use strict";
const items=[
 ["Login UI","Login%20Page/","interaction","Form validation and screen state","Forms","#e4e4fc"],
 ["Recipe collection","cooking-recipe/","layout","Responsive content and multi-page navigation","Recipes","#f7e9d5"],
 ["Dice game","dice-game/","game","Randomization and dynamic results","Dice","#d9ece8"],
 ["Drum kit","drum-kit/","game","Keyboard input and percussion samples","Sound","#e4e6f9"],
 ["Accessible modal","modal/","interaction","Dialog, keyboard dismissal and focus","Dialog","#e9e0f4"],
 ["Personal bio card","personal-bio-card/","layout","Responsive profile and typography","Profile","#d9edf1"],
 ["Quote generator","quote-generator/","interaction","Random selection and live text updates","Quotes","#f4e1cf"],
 ["Showcase card","showcase-card/","layout","Composition and card styling","Card","#ddebd6"],
 ["Sequence memory","simons-game/","game","Sequence recall, state and feedback","Recall","#f3e8ba"],
 ["StreamShelf","streaming-ui/","layout","Original streaming catalog landing design","Catalog","#dbdff5"],
 ["StreamShelf library","streaming-ui-2/","interaction","Search, category filtering and saved titles","Library","#d9e9ff"],
 ["TinDog concept","tindog/","layout","Responsive product landing layout","Landing","#f8dbdb"]
];let type="all";const cards=document.querySelector("#cards"),search=document.querySelector("#search"),count=document.querySelector("#count");
function render(){const q=search.value.trim().toLowerCase(),filtered=items.filter(i=>(type==="all"||i[2]===type)&&[i[0],i[3]].join(" ").toLowerCase().includes(q));count.textContent=filtered.length+" "+(filtered.length===1?"project":"projects");cards.replaceChildren();for(const i of filtered){const a=document.createElement("article");a.className="card";const p=document.createElement("div");p.className="preview";p.style.setProperty("--color",i[5]);p.textContent=i[4];const tag=document.createElement("span");tag.textContent=i[2];p.append(tag);const body=document.createElement("div");body.className="body";const h=document.createElement("h3");h.textContent=i[0];const desc=document.createElement("p");desc.textContent=i[3];const links=document.createElement("div");links.className="links";const open=document.createElement("a");open.className="open";open.textContent="Open demo";open.href=i[1];open.setAttribute("aria-label","Open "+i[0]);const src=document.createElement("a");src.href="https://github.com/shayantanghosh-dev/Projects/tree/main/"+i[1];src.textContent="Source";src.setAttribute("aria-label","Source for "+i[0]);links.append(open,src);body.append(h,desc,links);a.append(p,body);cards.append(a)}if(!filtered.length){const p=document.createElement("p");p.className="empty";p.textContent="No matching projects. Try another search or category.";cards.append(p)}}
search.addEventListener("input",render);document.querySelectorAll("[data-filter]").forEach(b=>b.addEventListener("click",()=>{type=b.dataset.filter;document.querySelectorAll("[data-filter]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));render()}));render();
