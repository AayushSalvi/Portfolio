const $ = selector => document.querySelector(selector)
const paths = {
 library:'M3 3v18M9 3v18M14 4l6 16',
 prev:'M5 5v14M19 5 8 12l11 7Z',next:'M19 5v14M5 5l11 7-11 7Z',
 play:'M6 4v16l14-8Z',pause:'M6 5h4v14H6zM14 5h4v14h-4z',
 sound:'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 5q7 7 0 14',
 muted:'M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6',
 home:'M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-8H9v8H4a1 1 0 0 1-1-1Z',
 publications:'M6 3h13v18H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3ZM3 18a3 3 0 0 1 3-3h13M8 7h6',
 projects:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 experience:'M2 7h20v13H2zM8 7V4h8v3M2 12q10 4 20 0M12 13v3',
 education:'M1 9 12 4l11 5-11 5zM5 11v6q7 6 14 0v-6M22 10v6',
 mail:'M3 5h18q1 0 1 1v12q0 1-1 1H3q-1 0-1-1V6q0-1 1-1ZM2 6l10 7L22 6',
 github:'M12 1C5.9 1 1 6 1 12c0 4.9 3.1 9 7.5 10.5.55.1.75-.23.75-.53v-2.1c-3.06.66-3.7-1.3-3.7-1.3-.5-1.26-1.22-1.6-1.22-1.6-1-.69.08-.68.08-.68 1.1.08 1.69 1.14 1.69 1.14.98 1.68 2.58 1.19 3.2.91.1-.71.38-1.2.7-1.48-2.44-.28-5-1.22-5-5.44 0-1.2.43-2.18 1.13-2.95-.11-.28-.49-1.4.11-2.91 0 0 .93-.3 3.03 1.13a10.5 10.5 0 0 1 5.5 0c2.1-1.43 3.03-1.13 3.03-1.13.6 1.51.22 2.63.11 2.91.7.77 1.13 1.75 1.13 2.95 0 4.23-2.57 5.16-5.02 5.43.4.35.75 1.02.75 2.06v3.06c0 .3.2.64.76.53A11 11 0 0 0 12 1Z',
 linkedin:'M3 3h18v18H3z M7 10v7M7 7v.2M11 17v-7m0 3c0-4 6-4 6 0v4',
 search:'M17 10.5a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM15.5 16l5 5',
 arrow:'M6 18 18 6M6 6h12v12',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4',
 moon:'M21 13A9 9 0 1 1 11 3a8 8 0 0 0 10 10Z',
 pin:'M12 22S4 14 4 10a8 8 0 1 1 16 0c0 4-8 12-8 12ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 menu:'M3 5h18M3 12h18M3 19h18',close:'M5 5l14 14M19 5 5 19'
}
const icon = key => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="${['github','prev','next','pause','play'].includes(key)?'currentColor':'none'}" stroke="currentColor" stroke-width="${key==='github'?0:1.8}" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[key]}"/></svg>`
const papers = [
 ['StructAgent','Harness Long-horizon Digital Agents with Unified Causal Structure','KDD 2027','Jul 2026','2607.11388','Wenyi Wu, Sibo Zhu, Kun Zhou, Aayush Salvi, Zixuan Song, Biwei Huang','StructAgent records verified progress so an agent can recover from mistakes during long tasks. I led the transfer evaluation from desktop tasks to Minecraft, where StructAgent achieved 76% task-weighted success compared with 59% for Optimus-1.'],
 ['RSIGame','Autonomous Agentic Game Development with Recursive Self-improvement','ICLR 2027','Sep 2026','2609.39045','Wenyi Wu, Minghao Fu, Jieyu You, Kun Zhou, Siqi Liu, Aayush Salvi, Yiheng Lin, Ce Zhang, Xiaohan Lan, Jiahui Zhu, Yujie Zhong, Qi She, Biwei Huang','RSIGame tests games, diagnoses problems and revises the code while tracking which version works best. I built a verifier that checked mechanics against live game state and made no incorrect calls across 35 held-out games.'],
 ['GameAnything','From Any Inspirations to Playable Game Worlds','arXiv','Nov 2026','2611.29238','Wenyi Wu, Siqi Liu, Yuru Feng, Zixuan Song, Aayush Salvi, Sibo Zhu, Kun Zhou, Biwei Huang','How well can a coding agent turn a visual reference into a playable game extension? We paired coding agents with an independent playtester and evaluated nine configurations on both fidelity to the reference and quality of play.']
]
const projects = [
 ['SnapKV','KV cache compression for long-context LLMs','Compared three attention pooling strategies on LongBench and HotpotQA, measuring how cache size affects speed and answer quality.','SnapKV-analysis'],
 ['OptionVerify','Hallucination in financial documents','Tested when Qwen3 misreads option contract adjustments in official OCC memos and whether independent verification catches errors.','option-verify'],
 ['FinSentiment-LLM','Financial sentiment classification','Fine-tuned 0.4% of Mistral 7B’s parameters with QLoRA on a single 24 GB GPU, raising accuracy from 92.0% to 93.8%.','Finsentiment-LLM/finsentiment-llm'],
 ['FinAlign','Preference alignment for financial advice','Trained Mistral 7B with direct preference optimization on 300 Qwen-generated pairs. An LLM judge scored preference accuracy at 98%, up from 44%.','FinAlign/finalign-dpo'],
 ['FinRAG','SEC filing analyzer','Answers questions about 10-K filings with citations using keyword search, dense embeddings and a cross-encoder to rank passages.','FInRAG/sec-rag'],
 ['FinServe','Model quantization and serving','Serves a 4-bit GPTQ model through vLLM and FastAPI and benchmarks latency, throughput, cost and accuracy.','FInServe/finserve'],
 ['FinAgent-RL','Reinforcement learning for reasoning','Uses GRPO to train Qwen2.5-1.5B on math problems with rewards based on programmatic checks of correctness and format.','FinAgent-RL/finagent-rl'],
 ['FinGPT-Nano','Language modeling from scratch','Built a transformer with roughly 20 million parameters to model financial news, from tokenization to generation and perplexity evaluation.','FinGPT-Nano/fingpt-nano']
]
const historyItems = [
 ['experience','Efficient Reasoning in LLMs Lab','Graduate Research Assistant · UC San Diego','Jul 2026 – Present','I work with Prof. Jingbo Shang on using process reward models to identify which reasoning steps help a language model answer correctly.'],
 ['experience','GUI Agents & LLM Systems Lab','Graduate Research Assistant · UC San Diego','Dec 2025 – Dec 2026','I worked with Prof. Biwei Huang on planning and memory for game development agents. Retrieving previous repairs raised the verified fix rate from 40% to 50% across 50 paired defects.'],
 ['experience','Konsultera Solutions','Software Developer · Mumbai','Apr – Aug 2025','Built a FastAPI framework for MCP tools across five or more services and reduced integration time by 60%.'],
 ['experience','Coditation Systems','Data Science Intern · Pune','Jun – Jul 2023','Used over 50,000 contract records to forecast renewals and built Power BI reports for sales planning.'],
 ['education','University of California San Diego','M.S. in Data Science','Expected Mar 2027',''],
 ['education','Atharva College of Engineering, Mumbai','B.Tech. in Information Technology · Honors in Data Science','May 2024','']
]

const ids = ['home','publications','experience','projects','education']
$('nav').innerHTML = ids.map(id=>`<a href="#${id}">${icon(id)}${id[0].toUpperCase()+id.slice(1)}</a>`).join('')
document.querySelectorAll('[data-icon]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon)))
document.querySelectorAll('.links a').forEach(el=>el.insertAdjacentHTML('beforeend',icon('arrow')))
$('.cards').innerHTML=papers.map(([name,title,venue,date],i)=>`
<button class="card" data-paper="${i}">
<span class="cover art${2-i}"></span>
<span class="meta">${venue} <small>·</small> ${date}</span>
<strong>${name}${icon('arrow')}</strong><span>${title}</span></button>`).join('')
const dialog=$('dialog')
function openPaper(i){
 const [name,title,venue,date,id,authors,summary]=papers[i]
 $('article').innerHTML=`<div class="cover art${2-i}"></div><div class="detail"><span class="meta">${venue} · ${date}</span><h2>${name}: ${title}</h2><p>${authors.replace('Aayush Salvi','<b>Aayush Salvi</b>')}</p><p>${summary}</p><div class="actions"><a class="green pill" href="https://arxiv.org/abs/${id}">View on arXiv ${icon('arrow')}</a><a class="resume pill" href="https://arxiv.org/pdf/${id}">PDF ${icon('arrow')}</a></div></div>`
 dialog.showModal()
 dialog.scrollTop=0
}
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
$('.rows').innerHTML=projects.map(([name,type,desc,path],i)=>`<a class="row" href="https://github.com/AayushSalvi/${path.includes('/')?'llm-finance-projects/tree/main/':''}${path}">
<small>0${i+1}</small><div><strong>${name}</strong><span>${type}</span><p>${desc}</p></div>${icon('arrow')}</a>`).join('')
for(const [id,name,role,date,desc] of historyItems){
 $('#'+id).insertAdjacentHTML('beforeend',`<div class="row"><div><strong>${name}</strong><span>${role}</span>${desc?'<p>'+desc+'</p>':''}</div><small>${date}</small></div>`)
}
const input=$('input'), results=$('#results')
const compact=matchMedia('(max-width:660px)')
function searchHint(){input.placeholder=compact.matches?'Search':'What do you want to explore?'}
compact.onchange=searchHint
searchHint()
const entries=[...document.querySelectorAll('section .row,.card')]
const updateSearch=()=>{
 const query=input.value.trim().toLowerCase()
 results.hidden=!query
 $('#content').hidden=!!query
 if(query){
 results.innerHTML='<h2>Search results</h2>'
 entries.forEach((item,i)=>{
 if(!(item.textContent+' '+item.closest('section').id+' '+(papers[i]?.join(' ')||'')).toLowerCase().includes(query))return
 if(i<3)results.insertAdjacentHTML('beforeend',`<button class="row" data-paper="${i}"><div><strong>${papers[i][0]}</strong><span>${papers[i][1]}</span></div>${icon('arrow')}</button>`)
 else results.append(item.cloneNode(true))
 })
 if(results.children.length===1)results.insertAdjacentHTML('beforeend','<p>No matches. Try “agent” or “finance”.</p>')
 }
}
input.oninput=()=>{updateSearch();window.scrollTo(0,0);active()}
function clearSearch(){input.value='';updateSearch();input.blur();active()}
document.addEventListener('keydown',e=>{
 if(dialog.open)return
 if(e.key==='/'&&document.activeElement!==input){e.preventDefault();input.focus()}
 if(e.key==='Escape'){clearSearch();document.body.classList.remove('opened')}
})
document.addEventListener('click',e=>{
 const paper=e.target.closest('[data-paper]')
 if(paper)openPaper(+paper.dataset.paper)
 if(e.target.closest('aside a,header a,#shade')){
 document.body.classList.remove('opened')
 clearSearch()
 }
})
$('#menu').onclick=()=>document.body.classList.add('opened')
function active(){
 let id=ids.filter(key=>$('#'+key).getBoundingClientRect().top<120).pop()
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-2)id='education'
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',results.hidden&&a.hash==='#'+id))
}
window.addEventListener('scroll',active)
window.addEventListener('hashchange',active)
active()
function theme(light){
 document.body.classList.toggle('light',light)
 $('#theme').innerHTML=icon(light?'moon':'sun')
}
theme(localStorage.theme==='light')
$('#theme').onclick=()=>{
 theme(!document.body.classList.contains('light'))
 localStorage.theme=document.body.classList.contains('light')?'light':'dark'
}
function tick(){$('time').textContent=new Date().toLocaleTimeString('en-US',{timeZone:'America/Los_Angeles',hour:'numeric',minute:'2-digit',timeZoneName:'short'})}
tick()
setInterval(tick,10000)


const audio=$('audio'), seek=$('#seek'), volume=$('#volume')
let current=0
function clock(t){
 const seconds=Math.floor(t||0)
 return Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0')
}
function paintRange(el){
 el.style.setProperty('--filled',100*el.value/el.max+'%')
}
function showTime(){
 seek.max=audio.duration||1
 seek.value=audio.currentTime
 paintRange(seek)
 $('#elapsed').textContent=clock(audio.currentTime)
 $('#duration').textContent=clock(audio.duration)
}
function showPlayback(){
 for(const button of [$('#toggle'),$('#listen')]){
  button.innerHTML=icon(audio.paused?'play':'pause')
  button.setAttribute('aria-label',(audio.paused?'Play ':'Pause ')+papers[current][0]+' audio summary')
 }
}
function playSummary(){
 audio.play().catch(error=>{
  if(error.name!=='AbortError')$('#track small').textContent='Playback unavailable'
 })
}
function loadSummary(index,play=true){
 current=(index+papers.length)%papers.length
 const name=papers[current][0]
 audio.src='assets/'+name.toLowerCase()+'.wav'
 $('#track').innerHTML=`<span class="cover art${2-current}"></span><span>${name}<small>Audio summary</small></span>`
 showTime()
 showPlayback()
 if(play)playSummary()
}
audio.ontimeupdate=audio.onloadedmetadata=showTime
audio.onplay=audio.onpause=showPlayback
audio.onended=()=>{
 if(current<papers.length-1)loadSummary(current+1)
 else loadSummary(0,false)
}
$('#toggle').onclick=$('#listen').onclick=()=>audio.paused?playSummary():audio.pause()
$('#prev').onclick=()=>loadSummary(current-1)
$('#next').onclick=()=>loadSummary(current+1)
$('#track').onclick=()=>openPaper(current)
seek.oninput=()=>{audio.currentTime=Number(seek.value);showTime()}
function showVolume(){
 volume.value=audio.muted?0:audio.volume
 paintRange(volume)
 $('#mute').innerHTML=icon(+volume.value?'sound':'muted')
 $('#mute').setAttribute('aria-label',+volume.value?'Mute':'Unmute')
}
volume.oninput=()=>{audio.volume=+volume.value;audio.muted=false}
$('#mute').onclick=()=>{
 if(audio.volume===0){audio.volume=1;audio.muted=false}
 else audio.muted=!audio.muted
}
audio.onvolumechange=showVolume
showVolume()
loadSummary(0,false)
