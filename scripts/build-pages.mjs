// GitHub Pages publishes the root of main. Build the static preview, then
// replace only files from the previous generated export. Source lives in
// app/ and components/ and is never used as the deploy artifact directly.
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync, copyFileSync, readdirSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const root=resolve(".");
const marker=".pages-export.json";
const npm=process.platform==="win32"?"npm.cmd":"npm";
const build=spawnSync(npm, ["run","build"], {
  stdio:"inherit", env:{...process.env,SAMPLE_BASE_PATH:"/sample2",NEXT_TELEMETRY_DISABLED:"1"}, shell:process.platform==="win32"
});
if(build.status!==0)process.exit(build.status??1);
const allowed=(path)=>/^(?:\.nojekyll|font-licenses\.txt|(?:index|404)\.html|index\.txt|__next\.[\w.-]+\.txt|(?:_next|_not-found|404)\/[\w./-]+)$/.test(path) && !path.split("/").includes("..");
function files(dir, name=""){
  return readdirSync(dir,{withFileTypes:true}).flatMap(entry=>{
    const rel=name?name+"/"+entry.name:entry.name;
    return entry.isDirectory()?files(join(dir,entry.name),rel):[rel];
  });
}
const previous=existsSync(marker)?JSON.parse(readFileSync(marker,"utf8")).files:[];
if(!Array.isArray(previous)||previous.some(path=>typeof path!=="string"||!allowed(path)))throw new Error("Unexpected published file path");
const next=files("out").sort();
if(next.some(path=>!allowed(path)))throw new Error("A new export path needs review");
if(!readFileSync("out/index.html","utf8").includes('/sample2/_next/'))throw new Error("Invalid GitHub Pages base path");
const extra=[".nojekyll","font-licenses.txt"];
const published=[...next,...extra].sort();
for(const path of published)if(existsSync(path)&&!previous.includes(path))throw new Error("Refusing to overwrite untracked source: "+path);
for(const path of previous)if(!published.includes(path))rmSync(join(root,path),{force:true});
for(const path of next){mkdirSync(dirname(join(root,path)),{recursive:true});copyFileSync(join("out",path),join(root,path))}
writeFileSync(".nojekyll","");
copyFileSync("app/assets/fonts/LICENSE.txt","font-licenses.txt");
writeFileSync(marker,JSON.stringify({basePath:"/sample2",files:published},null,2)+"\n");
console.log("GitHub Pages export is ready ("+published.length+" files). Commit the source changes and generated files together.");
