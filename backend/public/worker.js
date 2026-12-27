let py,SQL;
onmessage=async({data:{lang,code,setup}})=>{const out=[];try{
if(lang=='js'){console.log=(...a)=>out.push(a.map(x=>typeof x=='object'?JSON.stringify(x):String(x)).join(' '));const F=(async()=>{}).constructor;await F(code)()}
else if(lang=='python'){if(!py){const u='https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';importScripts(u+'pyodide.js');py=await loadPyodide({indexURL:u})}py.setStdout({batched:s=>out.push(s)});py.setStdin({stdin:()=>'Awa'});const g=py.toPy({});await py.runPythonAsync(code,{globals:g});g.destroy()}
else{if(!SQL){const u='https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/';importScripts(u+'sql-wasm.js');SQL=await initSqlJs({locateFile:f=>u+f})}const db=new SQL.Database();db.run(setup);for(const r of db.exec(code))for(const v of r.values)out.push(v.join(' | '));db.close()}
postMessage({out:out.join('\n')})}catch(e){postMessage({out:out.join('\n'),err:String(e.message||e)})}};
