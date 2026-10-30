import { createServer } from "node:http";
import { readFile,stat } from "node:fs/promises";
import path from "node:path";
import { gzipSync } from "node:zlib";
// A short-lived loopback fixture for automated export checks, closed by its caller.
// This is separate from the user-facing development preview.
export async function staticTestServer(directory="out"){
 const root=path.resolve(directory);
 const mime={".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"application/javascript; charset=utf-8",".json":"application/json",".txt":"text/plain; charset=utf-8",".xml":"application/xml",".svg":"image/svg+xml",".webp":"image/webp",".avif":"image/avif",".jpg":"image/jpeg",".png":"image/png",".woff2":"font/woff2",".woff":"font/woff",".ico":"image/x-icon"};
 const server=createServer(async(req,res)=>{
  let file;try{file=path.resolve(root,"."+decodeURIComponent(new URL(req.url,"http://localhost").pathname));}catch{res.writeHead(400);res.end();return;}
  if(file!==root&&!file.startsWith(root+path.sep)){res.writeHead(403);res.end();return;}
  try{if((await stat(file)).isDirectory())file=path.join(file,"index.html");let body=await readFile(file);const ext=path.extname(file);const headers={"Content-Type":mime[ext]||"application/octet-stream","Cache-Control":file.includes("/_next/static/")?"public,max-age=31536000,immutable":"public,max-age=0","X-Content-Type-Options":"nosniff","Referrer-Policy":"strict-origin-when-cross-origin","Permissions-Policy":"camera=(), microphone=(), geolocation=()"};
   if([".html",".css",".js",".json",".txt",".xml",".svg"].includes(ext)&&(req.headers["accept-encoding"]||"").includes("gzip")){body=gzipSync(body);headers["Content-Encoding"]="gzip";headers.Vary="Accept-Encoding";}
   headers["Content-Length"]=String(body.length);res.writeHead(200,headers);res.end(req.method==="HEAD"?undefined:body);
  }catch{res.writeHead(404,{"Content-Type":"text/html"});try{res.end(await readFile(path.join(root,"404.html")));}catch{res.end("Not found");}}
 });
 await new Promise((resolve,reject)=>{server.once("error",reject);server.listen(0,"127.0.0.1",resolve);});
 const url=`http://127.0.0.1:${server.address().port}`;
 return {url,close:()=>new Promise(resolve=>server.close(resolve))};
}
