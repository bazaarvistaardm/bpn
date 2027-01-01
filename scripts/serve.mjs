import { createServer } from "node:http";
import { createReadStream, existsSync, statSync } from "node:fs";
import { resolve, extname, sep } from "node:path";
const root=resolve("out"), base=process.env.SAMPLE_BASE_PATH || "", types={".html":"text/html; charset=utf-8",".js":"text/javascript",".css":"text/css",".webp":"image/webp",".png":"image/png",".woff":"font/woff",".txt":"text/plain; charset=utf-8"};
createServer((req,res)=>{
 try {
  let requestPath=decodeURIComponent(new URL(req.url,"http://localhost").pathname);
  if(base && !(requestPath===base || requestPath.startsWith(base+"/"))){res.writeHead(404).end();return}
  if(base)requestPath=requestPath.slice(base.length) || "/";
  let path=resolve(root,"."+requestPath);
  if(path!==root&&!path.startsWith(root+sep)){res.writeHead(403).end();return}
  if(existsSync(path)&&statSync(path).isDirectory())path=resolve(path,"index.html");
  if(!existsSync(path)){res.writeHead(404).end();return}
  res.setHeader("Content-Type",types[extname(path)]||"application/octet-stream");createReadStream(path).pipe(res);
 }catch{res.writeHead(400).end()}
}).listen(4173,"127.0.0.1");
