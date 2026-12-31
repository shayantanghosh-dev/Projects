"use strict";
let register=false;
const form=document.querySelector("#form"),password=document.querySelector("#password"),show=document.querySelector("#show"),message=document.querySelector("#message");
show.onclick=()=>{const visible=password.type==="password";password.type=visible?"text":"password";show.textContent=visible?"Hide":"Show";show.setAttribute("aria-label",visible?"Hide password":"Show password")};
document.querySelector("#toggle").onclick=()=>{register=!register;document.querySelector("#title").textContent=register?"Create sample account":"Sign in";document.querySelector("#submit").textContent=register?"Validate registration":"Validate sign in";document.querySelector("#toggle").textContent=register?"Switch to sign in":"Switch to registration";form.reset();message.textContent="";password.type="password";show.textContent="Show";show.setAttribute("aria-label","Show password");document.querySelector("#username").focus()};
form.addEventListener("submit",e=>{e.preventDefault();message.textContent="Sample validation successful. No credentials were submitted or stored.";password.value=""});
