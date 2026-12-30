'use strict'
const $=s=>document.querySelector(s),games=window.library
// Sample without replacement once per page load; keep the carousel stable until reload.
function chooseFeatured(all,count=5){
 const pool=all.slice()
 for(let i=pool.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[pool[i],pool[j]]=[pool[j],pool[i]]
 }
 return pool.slice(0,Math.min(count,pool.length))
}
const picks=chooseFeatured(games)
let slide=0,saved=false,genre='全部',page=1,favs=new Set()
const PAGE_SIZE=10
const key='workshop.favorites.v1'
try{favs=new Set(JSON.parse(localStorage.getItem(key)||'[]'))}catch{}
function heart(b,g){
 b.setAttribute('aria-label','收藏'+g.title)
 b.setAttribute('aria-pressed',favs.has(g.id))
 b.onclick=()=>{
  if(favs.has(g.id))favs.delete(g.id);else favs.add(g.id)
  try{localStorage.setItem(key,JSON.stringify([...favs]))}catch{}
  heart($('.pitch button'),picks[slide])
  if(saved)render();else document.querySelectorAll('.card').forEach(el=>{if(el.dataset.id===g.id)heart(el.querySelector('button'),g)})
 }
}
function show(i){
 slide=(i+picks.length)%picks.length
 const g=picks[slide]
 $('#banner').src=g.cover
 $('h1').textContent=g.title
 $('#story').textContent=g.story
 $('#launch').href=g.url
 heart($('.pitch button'),g)
 $('#dots').innerHTML=picks.map((_,j)=>j===slide?'<b></b>':'<i></i>').join('')
}
$('#prev').onclick=()=>show(slide-1)
$('#next').onclick=()=>show(slide+1)
$('#help').onclick=()=>$('dialog').showModal()
for(const label of new Set(['全部',...games.map(x=>x.genre)])){
 const b=document.createElement('button')
 b.textContent=label
 b.onclick=()=>{genre=label;refresh()}
 $('#genres').append(b)
}
function refresh(){page=1;render()}
function render(){
 const words=$('input').value.trim().toLowerCase().split(/\s+/)
 const result=games.filter(g=>(!saved||favs.has(g.id))&&(genre==='全部'||g.genre===genre)&&words.every(w=>[g.title,g.genre,g.summary,g.keywords,g.id,g.id.padStart(3,'0')].join(' ').toLowerCase().includes(w)))
 result.sort((a,b)=>$('select').selectedIndex?a.title.localeCompare(b.title,'zh-TW'):a.id-b.id)
 $('#hero').hidden=saved||genre!=='全部'||!!words[0]
 $('#home').setAttribute('aria-pressed',!saved)
 $('#saved').setAttribute('aria-pressed',saved)
 $('.tools h2').textContent=saved?'我的收藏':words[0]?'搜尋結果':'遊戲庫'
 $('output').textContent=result.length+' 款'
 for(const b of $('#genres').children)b.setAttribute('aria-pressed',genre===b.textContent)
 $('#empty').hidden=result.length>0
 $('#empty p').textContent=saved&&!favs.size?'還沒有收藏，點一下遊戲上的愛心就能加入。':'找不到符合條件的遊戲，試試其他關鍵字。'
 const totalPages=Math.max(1,Math.ceil(result.length/PAGE_SIZE))
 page=Math.min(page,totalPages)
 const start=(page-1)*PAGE_SIZE,end=Math.min(start+PAGE_SIZE,result.length)
 for(const id of ['paginationTop','paginationBottom']){
  const box=document.getElementById(id)
  box.hidden=totalPages<=1
  box.replaceChildren()
  const range=document.createElement('span');range.className='page-range';range.textContent='第 '+(start+1)+'–'+end+' 款／共 '+result.length+' 款';range.setAttribute('aria-live','polite')
  box.append(range)
  const button=(label,n,disabled=false,current=false)=>{
   const b=document.createElement('button');b.type='button';b.textContent=label;b.disabled=disabled
   if(current)b.setAttribute('aria-current','page')
   b.onclick=()=>{page=n;render();if(id==='paginationBottom')document.querySelector('.tools').scrollIntoView({block:'start',behavior:'instant'});const active=document.querySelector('#paginationTop [aria-current=page]');if(active)active.focus({preventScroll:true})}
   box.append(b)
  }
  button('上一頁',page-1,page===1)
  for(let n=1;n<=totalPages;n++)button(String(n),n,false,n===page)
  button('下一頁',page+1,page===totalPages)
 }
 $('#grid').replaceChildren(...result.slice(start,end).map(g=>{
  const el=document.createElement('article')
  el.className='card';el.dataset.id=g.id
  el.innerHTML='<a><div><img loading="lazy" alt=""></div><h3></h3><p></p></a><button class="heart"><svg><use href="#heart"/></svg></button>'
  el.querySelector('a').href=g.url
  el.querySelector('img').src=g.cover
  el.querySelector('h3').textContent=g.title
  const tag=document.createElement('span')
  tag.textContent=tag.dataset.kind=g.genre
  el.querySelector('h3').append(tag)
  el.querySelector('p').textContent=g.summary
  heart(el.querySelector('button'),g)
  return el
 }))
}
function tab(v){saved=v;$('input').value='';genre='全部';refresh()}
$('#home').onclick=$('#empty button').onclick=()=>tab(false)
$('#saved').onclick=()=>tab(true)
$('input').oninput=$('select').onchange=refresh
show(0);refresh()
window.addEventListener('pageshow',render)

;(function(){
'use strict'
const {lim,maps,trials}={
 "lim": [
  0,
  20,
  20,
  10,
  6,
  100,
  0,
  0,
  0,
  0,
  0,
  100,
  10,
  20,
  100,
  10,
  20,
  20,
  20,
  20,
  20,
  10,
  10,
  10,
  10,
  10,
  10,
  10,
  10,
  10,
  10
 ],
 "maps": [
  "...S..#.#...L..#.#.........##.H..#..##.#.#..#....",
  ".#.....#.#...#.....##SL.#...#H......#....##L..#.#",
  "..H##..#L..#...S.#.#......L.#.#.#.##..#.....##..#",
  ".#..#.H.#.L....L.S...#.#.#.#....#....#....L......",
  ".#..L.#..LL.#.S...#.#..#...#...#H....#.#.......##",
  ".#..SL..#.....H.#.#....#....#.#L..##......##..#L.",
  "#L....#L........###..#..#....#.#.#.........L.#H.S",
  "........H#.L.S#.#..L#..#...#...#.#..#L......#.#.#",
  "...#..###..S.#.L.###.L.....L..#...H##....#.L.#..#",
  "...#...#.#.......H##L.LS#...#.#.#..#....L#....L#.",
  "....L.#..........#.H.#..#L#.L#.........##L..#..S.",
  "....#...H#....#.#.......LLL#....#...#.#.S.#...L#.",
  ".S#.#..L....L...#..#...L#L.#.#...........H....#.L",
  ".L.##....##...L..#L#....##H.#...L.#...#LS........",
  "L.#....#...##....#.L#....L......H#L..#.....LS...#",
  "S#.H.......L#...#....L#..#L....#..##L..##L..#....",
  ".L#.L#..##.L.#...##..#.L....#.....LL..S.#..H.#.#.",
  ".H.#..L#..L..#.#L..#............#..#S..L...##.#LL",
  "..#.#LL..L#.#.#H..#..L#L#..#...#.#S#L...#...#....",
  ".#..#.LL.L##S.L......#..#...#.....#...H#..#.#.L#L"
 ],
 "trials": [
  [
   695,
   425,
   0,
   62,
   0,
   1.55
  ],
  [
   820,
   300,
   135,
   54,
   0,
   1.55
  ],
  [
   890,
   410,
   -150,
   50,
   0,
   1.55
  ],
  [
   750,
   330,
   175,
   49,
   52,
   1.55
  ],
  [
   910,
   390,
   -110,
   47,
   72,
   1.55
  ],
  [
   945,
   326,
   200,
   42,
   92,
   1.55
  ],
  [
   810,
   355,
   -145,
   43,
   81,
   1.65
  ],
  [
   937,
   311,
   168,
   42,
   94,
   1.7
  ],
  [
   780,
   394,
   -185,
   41,
   88,
   1.85
  ],
  [
   950,
   338,
   225,
   40,
   103,
   1.8
  ],
  [
   848,
   318,
   -180,
   40,
   98,
   1.85
  ],
  [
   925,
   360,
   210,
   39,
   111,
   1.98
  ],
  [
   805,
   356,
   -214,
   38,
   99,
   2.05
  ],
  [
   970,
   332,
   242,
   38,
   113,
   2.03
  ],
  [
   880,
   354,
   -220,
   37,
   119,
   2.12
  ],
  [
   916,
   314,
   256,
   36,
   105,
   2.22
  ],
  [
   808,
   370,
   -247,
   36,
   117,
   2.27
  ],
  [
   956,
   326,
   278,
   35,
   122,
   2.32
  ],
  [
   865,
   345,
   -266,
   34,
   113,
   2.45
  ],
  [
   961,
   357,
   290,
   33,
   124,
   2.52
  ]
 ]
}, favorite='workshop.favorites.v1',undo='heartgame.backup.before.v1'
const $=s=>document.querySelector(s),box=$('#transfer'),out=$('#summary'),title=$('#backupTitle'),actions=$('#transferActions'),picker=$('#pickSave')
const ids=lim.slice(1).map((_,j)=>String(j+1).padStart(3,'0'))
const json=JSON.stringify,parse=JSON.parse
const bytes=s=>new TextEncoder().encode(s)
function check(ok,msg='存檔資料不合法，請選取完整的遊戲工坊備份。'){if(!ok)throw Error(msg)}
const exact=(a,k)=>a&&typeof a==='object'&&!Array.isArray(a)&&Object.keys(a).sort().join('|')===k.split(' ').sort().join('|')&&k.split(' ').every(x=>Object.hasOwn(a,x))
function route(board,r){
 if(typeof r!=='string'||!r.length||r.length>65536||/[^UDLR]/.test(r))return false
 let p=board.indexOf('S')
 for(const k of r){
  const d={U:-7,D:7,L:-1,R:1}[k],before=p
  while(board[p+d]&&board[p+d]!=='#'&&!(d===1&&p%7===6||d===-1&&p%7===0)){
   p+=d;if(board[p]==='L')board=board.slice(0,p)+'.'+board.slice(p+1)
  }
  if(before===p)return false
 }
 return board[p]==='H'&&!board.includes('L')
}
function valid(d){
 check(exact(d,'games favorites')&&Array.isArray(d.games)&&d.games.length===30)
 check(Array.isArray(d.favorites)&&new Set(d.favorites).size===d.favorites.length&&d.favorites.every(id=>typeof id==='string'&&games.some(g=>g.id===id)))
 d.games.forEach((row,j)=>{
  const i=j+1
  check(Array.isArray(row)&&row.length===2&&row[0]===ids[j])
  const v=row[1]
  if(i<=2)check(Array.isArray(v)&&v.length<=20&&v.every((r,k)=>i===1?route(maps[k],r):Number.isFinite(r)&&Math.abs(r)<=trials[k][3]))
  else check(Number.isInteger(v)&&v>=0&&v<=lim[i])
 })
 return d
}
function keyFor(i,k){
 const prefix='heartgame.'+ids[i-1]+'.'
 return prefix+(i>10?'completed.v1':'v1.'+(['','stage.','hit.'][i]||'sound.passed.')+(k+1))
}
function current(){
 const get=k=>localStorage.getItem(k)
 const rows=ids.map((id,j)=>{
  let i=j+1,v=i<3?[]:0
  if(i>=11){
   let raw=get(keyFor(i));v=Number(raw)
   check(raw===null||String(v)===raw)
  }else for(let k=0;k<lim[i];k++){
   let raw=get(keyFor(i,k))
   if(raw===null)continue
   check((i<=2?v.length:v)===k,'本機進度中間缺關，已停止以保護原存檔。')
   if(i===1){let r=parse(raw);check(r.map===maps[k]);v.push(r.route)}
   else if(i===2){let r=parse(raw);check(r.trial===trials[k].join(','));v.push(r.offset)}
   else{check(raw==='1');v++}
  }
  return [id,v]
 })
 return valid({games:rows,favorites:parse(get(favorite)??'[]')})
}
function entries(d){
 let changes=new Map()
 for(const [id,v] of d.games){
  const i=Number(id)
  if(i>=11){if(v)changes.set(keyFor(i),String(v));continue}
  for(let k=0;k<(i<=2?v.length:v);k++)changes.set(keyFor(i,k),i===1?json({map:maps[k],route:v[k]}):i===2?json({trial:trials[k].join(','),offset:v[k]}):'1')
 }
 if(d.favorites.length)changes.set(favorite,json(d.favorites))
 return changes
}
function merge(local,other,tie){
 let merged=parse(json(local)),same=0
 for(let j=0;j<30;j++){
  let a=merged.games[j],b=other.games[j][1]
  if(j>=2)a[1]=Math.max(a[1],b)
  else b.forEach((v,k)=>{
   let u=a[1][k],score=x=>j===0?x.length:Math.abs(x)
   if(u!==undefined&&u!==v&&score(u)===score(v)){same++;if(tie)a[1][k]=v}
   else if(u===undefined||score(v)<score(u))a[1][k]=v
  })
 }
 merged.favorites=[...new Set([...local.favorites,...other.favorites])]
 return {merged,same}
}
async function hash(body){
 check(window.crypto?.subtle,'此瀏覽器無法核對完整性，請以支援的瀏覽器開啟 HTTPS 正式網址或本機檔案。')
 const buf=await crypto.subtle.digest('SHA-256',bytes(json(body)))
 return Array.from(new Uint8Array(buf),v=>v.toString(16).padStart(2,'0')).join('')
}
async function encode(data){
 const body={format:'HeartGame',version:1,data:valid(data)}
 const text=json({...body,sha256:await hash(body)})
 check(bytes(text).length<=2097152,'存檔過大，請保留原進度。')
 return text
}
async function decode(text){
 const o=parse(text)
 check(exact(o,'format version data sha256')&&o.format==='HeartGame','這不是遊戲工坊備份。')
 check(o.version===1,'不支援此備份版本，請改用相容版本。')
 const {sha256,...body}=o
 check(await hash(body)===sha256,'完整性核對失敗，檔案可能已損毀。')
 return valid(o.data)
}
function node(parent,tag,s){let a=document.createElement(tag);a.textContent=s;parent.append(a);return a}
function show(h,s){
 title.textContent=h;out.replaceChildren();actions.replaceChildren()
 if(s)node(out,'p',s)
 if(!box.open)box.showModal()
 box.scrollTop=0
}
function act(s,fn){
 const b=node(actions,'button',s)
 b.onclick=async()=>{b.disabled=true;try{await fn()}catch(err){if(err.name!=='AbortError')fail(err)}finally{b.disabled=false}}
}
function fail(err){
 show('未完成',err.name==='Error'?err.message:'無法讀取備份或儲存空間。請確認檔案格式、瀏覽器權限及剩餘容量。')
}
function info(){node(out,'small','只包含此瀏覽器同站的進度與收藏。006～010 沒有永久關卡紀錄。音量、進行中的對局及其他網站資料不會匯出。')}
async function offer(text,old=false){
 const name='HeartGame-'+(old?'before-':'')+new Date().toISOString().slice(0,10)+'.json'
 const blob=new Blob([text],{type:'application/json'})
 const mobile=navigator.maxTouchPoints>0||matchMedia('(pointer:coarse)').matches
 let share
 try{share={files:[new File([blob],name,{type:blob.type})]};if(!navigator.canShare?.(share))share=null}catch{share=null}
 show(old?'匯出上次匯入前的存檔':'匯出存檔','30 款遊戲 · '+blob.size.toLocaleString()+' 位元組。請把檔案傳到另一台裝置，再從大廳選「匯入存檔」。')
 info()
 if(mobile&&share)act('分享／儲存至檔案',async()=>{try{await navigator.share(share)}catch{node(out,'p','未分享。可改用下載備份。')}})
 else if(window.showSaveFilePicker)act('選擇儲存位置',async()=>{try{
  let dir=await window.showSaveFilePicker({suggestedName:name,types:[{description:'遊戲工坊存檔',accept:{'application/json':['.json']}}]})
  const w=await dir.createWritable();await w.write(blob);await w.close();show('存檔已儲存',name)
 }catch(e){if(e.name!=='AbortError')node(out,'p','無法指定位置，請改用下載備份。')}})
 act('下載備份',()=>{
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;box.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
  node(out,'p','已送出下載要求。請在瀏覽器的下載清單或「檔案」中確認 '+name)
 })
 node(out,'p','下載位置由瀏覽器決定，可在下載清單或「檔案」中尋找。')
 if(!old&&localStorage.getItem(undo))act('取回匯入前備份',async()=>{const t=localStorage.getItem(undo);await decode(t);await offer(t,true)})
}
function preview(local,other,tie=false){
 const {merged,same}=merge(local,other,tie)
 show('匯入預覽','保留較高進度、較短的送信路線與較小的命中偏差。收藏合併去重。')
 node(out,'p','收藏　'+local.favorites.length+' → '+merged.favorites.length+' 款　｜　004 每五波算一組。')
 if(same)node(out,'p',same+' 筆同分但內容不同的紀錄，請在下方選擇要保留哪一邊。')
 const count=r=>Array.isArray(r[1])?r[1].length:r[1]
 let table=node(out,'table',''),tr=node(table,'tr','')
 for(let s of ['遊戲','本機','備份','合併'])node(tr,'th',s)
 merged.games.forEach((r,i)=>{
  const row=node(table,'tr','')
  node(row,'td',r[0]+' '+games.find(g=>+g.id===i+1).title)
  if(!lim[i+1])node(row,'td','無永久進度').colSpan=3
  else for(let set of [local,other,merged])node(row,'td',String(count(set.games[i])))
 })
 node(out,'p','確認後會自動保留最近一次匯入前的備份，可從「匯出存檔」取回。請先關閉其他遊戲分頁。')
 async function commit(useOther){
  const data=merge(local,other,useOther).merged
  const backup=await encode(local)
  if(json(local)!==json(current()))throw Error('預覽後存檔已變更，請重新選取檔案。')
  if(json(local)===json(data)){show('進度已是最新','沒有需要變更的紀錄，原有備份已保留。');return}
  const before=entries(local),writes=[[undo,backup],...[...entries(data)].filter(([k,v])=>before.get(k)!==v)]
  const prev=[]
  try{
   for(let [k,v] of writes){
    const old=localStorage.getItem(k);localStorage.setItem(k,v);prev.push([k,old])
    check(localStorage.getItem(k)===v)
   }
   check(json(current())===json(data))
  }catch(err){
   for(const [k,v] of prev.reverse())v===null?localStorage.removeItem(k):localStorage.setItem(k,v)
   throw Error('匯入寫入失敗，已回復原存檔。請確認儲存空間。')
  }
  favs=new Set(data.favorites);showCard();show('匯入完成','已合併進度與收藏。重新開啟遊戲即可接續。')
 }
 function confirm(v){for(const b of actions.children)b.disabled=true;return commit(v)}
 if(same){act('同分留本機並匯入',()=>confirm(false));act('同分用備份並匯入',()=>confirm(true))}
 else act('確認匯入',()=>confirm(false))
}
function showCard(){heart(document.querySelector('.pitch button'),picks[slide]);render()}
$('#exportSave').onclick=async()=>{try{await offer(await encode(current()))}catch(err){fail(err)}}
$('#importSave').onclick=()=>{picker.value='';picker.click()}
picker.onchange=async()=>{
 const file=picker.files[0];if(!file)return
 try{check(file.size>0&&file.size<=2097152,'備份大小不符。');preview(current(),await decode(await file.text()))}catch(err){fail(err)}
}
$('#closeTransfer').onclick=()=>box.close()
})()
