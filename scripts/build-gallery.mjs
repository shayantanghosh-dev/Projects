import {cpSync,mkdirSync,rmSync} from "node:fs";
const dirs=["Login Page","cooking-recipe","dice-game","drum-kit","modal","personal-bio-card","quote-generator","showcase-card","simons-game","tindog"];
rmSync("dist",{recursive:true,force:true});mkdirSync("dist");
for(const f of ["index.html","gallery.css","gallery.js"])cpSync(f,"dist/"+f);
for(const dir of dirs)cpSync(dir,"dist/"+dir,{recursive:true});
for(const dir of ["streaming-ui","streaming-ui-2"]){mkdirSync("dist/"+dir);for(const name of ["index.html","style.css","script.js"])cpSync(dir+"/"+name,"dist/"+dir+"/"+name)}
console.log("Built 12 client-side exercises; excluded legacy streaming media and repository metadata.");
