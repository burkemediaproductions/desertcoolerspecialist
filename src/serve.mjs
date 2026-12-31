import http from 'node:http';
import {readFile, stat} from 'node:fs/promises';
import path from 'node:path';
const root=path.resolve('dist');
const mimes={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.mp4':'video/mp4','.xml':'application/xml','.txt':'text/plain'};
http.createServer(async(req,res)=>{try{const u=new URL(req.url,'http://localhost');let p=decodeURIComponent(u.pathname);let target=path.resolve(root,'.'+p);if(!target.startsWith(root+path.sep)&&target!==root)throw Error('Forbidden');if((await stat(target)).isDirectory())target=path.join(target,'index.html');const body=await readFile(target);res.writeHead(200,{'Content-Type':mimes[path.extname(target)]||'application/octet-stream'});res.end(body);}catch{res.writeHead(404,{'Content-Type':'text/plain'});res.end('Page not found');}}).listen(Number(process.env.PORT)||3000,'0.0.0.0',()=>console.log(`Preview: http://localhost:${Number(process.env.PORT)||3000} (also available at http://YOUR-LAN-IP:${Number(process.env.PORT)||3000})`));
