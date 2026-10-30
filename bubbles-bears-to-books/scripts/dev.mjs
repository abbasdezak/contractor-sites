import { spawn } from "node:child_process";
// Accept the standard host/port options used by preview environments as well as Next.js.
const args=process.argv.slice(2);
const value=(name,fallback)=>{const at=args.indexOf(name);return at>=0&&args[at+1]?args[at+1]:fallback;};
const host=value("--host",value("--hostname","0.0.0.0"));
const port=value("--port",process.env.PORT||"3000");
const child=spawn(process.execPath,["node_modules/next/dist/bin/next","dev","--hostname",host,"--port",port],{stdio:"inherit"});
for(const signal of ["SIGINT","SIGTERM"])process.on(signal,()=>child.kill(signal));
child.on("exit",code=>process.exit(code??1));
