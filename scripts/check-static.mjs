import {readdirSync,readFileSync,existsSync,statSync} from 'node:fs';
import {resolve,dirname,relative,sep} from 'node:path';
import {spawnSync} from 'node:child_process';
import assert from 'node:assert/strict';
const root=process.cwd();
function walk(dir){return readdirSync(dir,{withFileTypes:true}).flatMap(entry=>entry.name.startsWith('.')?[]:entry.isDirectory()?walk(resolve(dir,entry.name)):[resolve(dir,entry.name)]);}
const files=walk(root), errors=[];
for(const file of files){
  if(file.endsWith('.js')){
    const checked=spawnSync(process.execPath,['--check',file],{encoding:'utf8'});
    if(checked.status!==0)errors.push(relative(root,file)+': '+checked.stderr);
  }
  if(!file.endsWith('.html'))continue;
  const content=readFileSync(file,'utf8').replace(/<!--[\s\S]*?-->/g,'');
  for(const match of content.matchAll(/(?:href|src)\s*=\s*["']([^"']+)["']/gi)){
    const value=match[1];
    if(/^(?:\w+:|\/|#|\/\/)/.test(value))continue;
    let decoded;
    try{decoded=decodeURIComponent(value.split(/[?#]/)[0]);}catch{errors.push(relative(root,file)+': invalid URL '+value);continue;}
    const target=resolve(dirname(file),decoded);
    if(!target.startsWith(root+sep)&&target!==root){errors.push(relative(root,file)+': reference escapes repository '+value);continue;}
    if(!existsSync(target)|| (statSync(target).isDirectory()&&!existsSync(resolve(target,'index.html'))))errors.push(relative(root,file)+': missing '+value);
  }
}
assert.deepEqual(errors,[]);
console.log('PASS: checked '+files.filter(f=>f.endsWith('.js')).length+' JavaScript files and '+files.filter(f=>f.endsWith('.html')).length+' HTML files (local links/assets only).');
