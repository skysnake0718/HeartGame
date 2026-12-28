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
