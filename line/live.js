import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
import {factory,jobs,route} from './line.cjs'
const $=id=>document.getElementById(id),f=factory(),views=[],buttons=[...document.querySelectorAll('#steps button')]
function update(s){
 const {job,box,qty,net,status,instruction,step,n,offset}=s
 $('job').value=s.active;$('tote').value=s.tote
 $('state').textContent=status;$('state').className=status==='REVIEW'?'ok':''
 const event=f.events.at(-1)
 $('message').textContent=event.type==='station.rejected'?event.summary+'.':instruction
 $('metrics').textContent='JOB '+job.id+'   /   '+step+' of 3 arrivals'
 $('sheet').textContent=job.kits+' kits × 2 pivot brackets = '+job.target+' required. '+(job.hold?'Inspection hold.':'Use tote '+job.box+'.')
 $('route').textContent=job.hold?'Job held for inspection.':step===3?'Packing arrival recorded.':'Next arrival · '+route[step]
 buttons.forEach((b,i)=>{b.className=i===step&&!job.hold?'next':'';$('progress').children[i].className=i<step?'done':''})
 $('mass').textContent=net+' g net · '+(qty===null?'Check weight':qty+' / '+box.target+' parts')+' · '+box.tare+' g tare'
 $('fault').textContent=offset?'Clear 24 g':'Add 24 g'
 $('fault').setAttribute('aria-pressed',!!offset)
 $('minus').disabled=!n;$('plus').disabled=n>=24
 $('total').textContent=f.events.length+' events · UTC'
 $('events').replaceChildren(...f.events.slice().reverse().map(e=>{
  const li=document.createElement('li')
  for(const [tag,value] of [['time',e.utc.slice(11,19)],['span',e.job],['b',e.summary],['span',e.status]]){
   const node=document.createElement(tag);node.textContent=value;li.append(node)
  }
  if(e.type==='station.rejected')li.className='warn'
  return li
 }))
 $('events').scrollTop=0;$('csv').disabled=!f.events.some(e=>e.type==='station.arrival')
 views.forEach(v=>v(s))
}
const act=(a,v)=>update(f.act(a,v))
$('job').onchange=e=>act('select',+e.target.value)
$('tote').onchange=e=>act('tote',+e.target.value)
buttons.forEach((b,i)=>b.onclick=()=>act('press',route[i]))
$('minus').onclick=()=>act('part',-1);$('plus').onclick=()=>act('part',1)
$('fault').onclick=()=>act('load',f.read().offset?0:24)
$('reset').onclick=()=>{if(confirm('Clear this trial and all events?')){f.reset();update(f.read())}}
function save(name,content,type){
 const a=document.createElement('a');a.download=name
 a.href=URL.createObjectURL(new Blob([content],{type}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
$('csv').onclick=()=>save('arrivals.csv',['job,station,utc',...f.events.filter(e=>e.type==='station.arrival').map(e=>[e.job,e.station,e.utc].join(','))].join('\r\n'),'text/csv')
$('json').onclick=()=>save('factory.jsonl',f.events.map(e=>JSON.stringify(e)).join('\n')+'\n','application/x-ndjson')
update(f.read())
function screen(model,x,y,z,w,h){
 const c=document.createElement('canvas');c.width=900;c.height=Math.round(900*h/w)
 const ctx=c.getContext('2d'),tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace
 const plane=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex}))
 plane.position.set(x,y,z);model.add(plane)
 return (lines,idx=-1,colour='#fac553')=>{
  const height=c.height/lines.length
  lines.forEach((line,i)=>{
   ctx.fillStyle=i===idx?colour:'#f8f7ef';ctx.fillRect(0,i*height,c.width,height+1)
   ctx.fillStyle='#142230';ctx.textBaseline='middle';ctx.textAlign='center';ctx.font='bold '+height*.68+'px Arial'
   ctx.fillText(line,c.width/2,(i+.5)*height,846)
  })
  tex.needsUpdate=true
 }
}
async function view(id,span,centre,eye){
 const el=$(id),bytes=Uint8Array.from(atob(models[id]),c=>c.charCodeAt(0))
 const data=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
 const m=(await new GLTFLoader().parseAsync(data,'')).scene
 const r=new T.WebGLRenderer({alpha:true,antialias:true}),scene=new T.Scene()
 const camera=new T.OrthographicCamera(-1,1,1,-1,.01,10)
 r.setPixelRatio(Math.min(devicePixelRatio,2))
 scene.environment=new T.PMREMGenerator(r).fromScene(new RoomEnvironment()).texture
 scene.environmentIntensity=.65
 const light=new T.DirectionalLight(0xffffff,1.85);light.position.set(1,3,2)
 scene.add(light,new T.HemisphereLight(0xffffff,0xaabbbb,.7),m)
 const controls=new OrbitControls(camera,r.domElement)
 camera.position.set(...eye);controls.target.set(0,centre,0);controls.enablePan=false;controls.enableZoom=false;controls.update()
 const draw=()=>r.render(scene,camera)
 controls.addEventListener('change',draw)
 let change=()=>{}
 if(id==='dock'){
  const groups=jobs.map(()=>new T.Group())
  for(const o of [...m.children]){
   const match=o.name.match(/^Card(\d)_/)
   if(match)groups[+match[1]].add(o)
   if(o.name.startsWith('Readout_'))o.visible=false
  }
  m.add(...groups)
  const panel=screen(m,-.029,.056,.116,.139,.04774)
  change=s=>{
   groups.forEach((g,i)=>g.position.y=i===s.active?.012:0)
   panel(jobs.map((j,i)=>'0'+(i+1)+'    '+(j.hold?'HOLD ':'JOB ')+j.id),s.active)
  }
 }else if(id==='box'){
  const parts=[]
  for(const o of [...m.children]){
   if(/^(Label_|Readout_)/.test(o.name))o.visible=false
   if(o.name.startsWith('Bracket_'))parts.push(o)
  }
  for(const part of [...parts]){const copy=part.clone();copy.position.z-=.128;m.add(copy);parts.push(copy)}
  const label=screen(m,0,.168,.1425,.098,.044),left=screen(m,-.103,.058,.153,.139,.04774),right=screen(m,.055,.058,.153,.139,.04774)
  change=s=>{
   parts.forEach((o,i)=>o.visible=i<s.n)
   label(['BOX '+s.box.box,'PIVOT BRACKETS'])
   left(['JOB '+s.box.id,s.status],1,s.status==='IN PROGRESS'||s.status==='REVIEW'?'#fac553':'#ff7566')
   right([s.qty===null?'CHECK':s.qty+' / '+s.box.target+' PARTS',(s.net/1000).toFixed(3)+' kg'])
  }
 }else{
  const ray=new T.Raycaster()
  function hit(e){
   const rect=el.getBoundingClientRect()
   ray.setFromCamera({x:2*(e.clientX-rect.left)/rect.width-1,y:1-2*(e.clientY-rect.top)/rect.height},camera)
   const name=ray.intersectObject(m,true)[0]?.object.name||''
   return /^Key[012]_/.test(name)?+name[3]:-1
  }
  let down
  el.onpointerdown=e=>down=[e.clientX,e.clientY]
  el.onpointermove=e=>r.domElement.style.cursor=hit(e)>=0?'pointer':'grab'
  el.onpointerup=e=>{const i=hit(e);if(i>=0&&down&&Math.hypot(e.clientX-down[0],e.clientY-down[1])<6)buttons[i].click()}
  buttons.forEach((b,i)=>b.addEventListener('click',()=>{
   const keys=m.children.filter(o=>o.name.startsWith('Key'+i+'_')).slice(-2)
   keys.forEach(o=>o.position.y=-.002);draw();setTimeout(()=>{keys.forEach(o=>o.position.y=0);draw()},160)
  }))
 }
 el.replaceChildren(r.domElement)
 new ResizeObserver(()=>{
  const a=el.clientWidth/el.clientHeight,h=Math.max(span[0],span[1]/a)/2
  Object.assign(camera,{left:-h*a,right:h*a,top:h,bottom:-h});camera.updateProjectionMatrix();r.setSize(el.clientWidth,el.clientHeight);draw()
 }).observe(el)
 change(f.read());views.push(s=>{change(s);draw()})
}
for(const spec of [['dock',[.67,.45],.28,[.5,.68,1.25]],['pico',[.154,.19],.014,[.43,1.25,1]],['box',[.49,.58],.115,[.54,.93,1.19]]]){
 view(...spec).catch(()=>$(spec[0]).textContent='3D unavailable. Use the controls below.')
}
