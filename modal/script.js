"use strict";const dialog=document.getElementById("modal"),trigger=document.getElementById("open-btn");trigger.onclick=()=>dialog.showModal();dialog.addEventListener("close",()=>trigger.focus());
