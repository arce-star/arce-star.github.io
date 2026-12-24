'use strict';
const $=id=>document.getElementById(id);
const COLORS=['#58a2ff','#bb92fc','#ff7182','#37d6a1','#ffb456','#53d5ed'];
const usd=v=>'$'+Math.abs(v).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const signed=v=>(v>0?'+':v<0?'−':'')+usd(v);
const percent=v=>(100*v).toFixed(1)+'%';
const cents=v=>v>0&&v<1?Number((100*v).toFixed(1))+'¢':'—';
const tone=x=>x>0?'up':x<0?'downside':'dim';
const esc=x=>String(x).replace(/[&<>"']/g,s=>'&#'+s.charCodeAt(0)+';');
const epoch=()=>Math.floor(Date.now()/1000);
const stamp=(s,len=8)=>new Date((s+28800)*1000).toISOString().slice(11,11+len);
const date=s=>new Date((s+28800)*1000).toISOString().slice(5,10);
const market=(w,end)=>'btc-updown-'+w+'m-'+(end-w*60);
const href=(w,end)=>'https://polymarket.com/event/'+market(w,end);
const bullet=i=>'<i class="bullet" style="--c:'+COLORS[i]+'"></i>';
const duration=t=>String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0');
const pct=v=>(v>0?'+':'')+(100*v).toFixed(2);
let data,chosen=-1,hours=0,page=0,view='trades',source='',loading=false,online=false;
let local=location.search.includes('local=1');
try{local=local||localStorage.getItem('tailLocal')==='1'}catch{}
const RAW='https://raw.githubusercontent.com/arce-star/arce-star.github.io/paper-feed/paper.json';
const LOCAL='http://127.0.0.1:18736/paper.json';
let windowStamp=0,windowData=null,retryAfter=0;
async function cloud(manual){
 // GitHub 原始文件可能缓存上一场数据。每个新观察窗优先请求独立版本。
 const now=epoch(),base=Math.floor(now/300)*300;
 const slot=Math.max(...[base-300,base].flatMap(b=>(b%900===600?[131,185,245]:[131,185]).map(d=>b+d)).filter(t=>t<=now-12));
 if(slot!==windowStamp&&now>=retryAfter){
  try{
   const fresh=await get(RAW.replace('paper.json','window-'+slot+'.json'),5000);
   windowStamp=slot;windowData=fresh;
  }catch{retryAfter=now+24}
 }
 let latest=null;
 try{latest=await get(RAW+'?v='+(manual?Date.now():Math.floor(now/12)),6000)}catch{}
 if(windowData&&(!latest||windowData.updated>latest.updated))return windowData;
 if(!latest)throw Error('offline');
 return latest;
}
function health(){
 const age=data?epoch()-data.updated:Infinity;
 const stale=age>(source==='本机'?15:390);
 const msg=!data?'等待数据':stale?'数据滞后':online?source+'同步':'上次快照';
 $('sync').querySelector('span').textContent=msg;
 $('sync').style.setProperty('--c',stale||!online?'#edb359':'var(--green)');
 $('update').textContent=data?'账户更新 '+(date(data.updated)===date(epoch())?'':date(data.updated)+' ')+stamp(data.updated):'';
 const error=!data?'尚未取得模拟数据，请稍后刷新。':stale?'账户快照已过期，当前仅展示历史记录。':!online?'暂时无法同步，保留最近一次快照。':!data.spot_ok?'快照时 BTC 秒线有延迟，部分信号可能缺失。':'';
 $('warning').textContent=error;$('warning').hidden=!error;
}
async function get(url,ms){
 const r=await fetch(url,{cache:'no-store',signal:AbortSignal.timeout(ms),credentials:'omit',referrerPolicy:'no-referrer'});
 if(!r.ok)throw Error(r.status);
 const a=await r.json();
 if(a.version!==1||a.accounts?.length!==6||!Number.isFinite(a.updated)||!a.markets||!Array.isArray(a.trades)||!Array.isArray(a.signals))throw Error('schema');
 return a;
}
async function refresh(manual=false){
 if(loading)return;
 loading=true;$('refresh').disabled=true;
 try{
  let a,from='云端';
  if(local)try{a=await get(LOCAL,manual?10000:2000);from='本机'}catch{}
  if(!a)a=await cloud(manual);
  online=true;
  if(!data||a.updated>=data.updated){
   const redraw=!data||a.updated!==data.updated;
   data=a;source=from;
   if(redraw){render();connect()}
  }
  if(manual&&local&&from!=='本机')showInfo('本机直连暂不可用，正在使用云端快照。');
 }catch{
  online=false;
  if(!data)try{data=await get('snapshot.json',4500);source='发布时快照';render();connect()}catch{}
 }finally{loading=false;$('refresh').disabled=false;health()}
}
function showInfo(note=''){
 $('modalTitle').textContent='数据与同步';
 $('modalContent').innerHTML=(note?'<p>'+esc(note)+'</p>':'')+
  '<p>账户自 '+(data?date(data.since)+' '+stamp(data.since):'—')+' 起各自用 200 USDC 模拟。余额是初始资金加已结净盈亏，含手续费。已结回款最早在到期 15 分钟后可用，待结仓位不计浮动盈亏。</p>'+
  '<p>浏览器直连 Polymarket 公开盘口。模拟记录由研究电脑推送，云端每 12 秒检查，网络和缓存会带来延迟。无变化时约 5 分钟同步一次。图表按回款结果确认时间展示累计已结盈亏。</p>'+
  '<p>仅在运行模拟器的电脑上可选本机直连，每 2 秒读取只读摘要。浏览器可能要求允许本地网络访问。其他设备请使用云端。</p>'+
  '<button id="swap">'+(local?'改用云端同步':'启用本机直连')+'</button>';
 $('swap').onclick=()=>{local=!local;try{localStorage.setItem('tailLocal',local?'1':'0')}catch{} $('modal').close();refresh(true)};
 if(!$('modal').open)$('modal').showModal();
}
$('close').onclick=()=>$('modal').close();
$('sync').onclick=$('info').onclick=()=>showInfo();
$('refresh').onclick=()=>refresh(true);

// 按已结算时间画阶梯曲线。没有成交时保留水平线。
const pnlAt=(a,t)=>{for(let j=a.curve.length-1;j>=0;j--)if(a.curve[j][0]<=t)return a.curve[j][1]-200;return 0};
function path(a,x,y,start,end){
 let d='M'+x(start)+' '+y(pnlAt(a,start));
 for(const [t,v] of a.curve)if(t>start&&t<=end)d+=' H'+x(t)+' V'+y(v-200);
 return d+' H'+x(end);
}
function plot(){
 if(!data)return;
 const box=$('plot'),w=box.clientWidth,h=box.clientHeight;
 const accounts=data.accounts,all=chosen<0;
 const indices=all?[0,1,2,3,4,5]:[chosen];
 const id=indices.reduce((best,i)=>accounts[i].settled_pnl>accounts[best].settled_pnl?i:best);
 const a=accounts[id],v=a.settled_pnl;
 $('metric').innerHTML='<b>'+bullet(id)+' '+esc(a.name)+'</b>'+(all?'领先账户 · 累计净盈亏':'累计净盈亏');
 $('amount').innerHTML=signed(v)+'<small class="'+tone(v)+'">'+pct(v/200)+'%</small>';
 $('compare').disabled=all;$('compare').textContent=all?'六账户对比':'对比全部';
 $('details').textContent=all?'初始资金 $200 / 账户 · 已结净盈亏':'可用 '+usd(a.available)+' · 冻结回款 '+usd(a.frozen)+' · 待结 '+(a.fills-a.settled);
 const end=data.updated,start=hours?Math.max(data.since,end-3600*hours):data.since;
 const vals=[0];for(const i of indices){vals.push(pnlAt(accounts[i],start));for(const [t,b] of accounts[i].curve)if(t>=start)vals.push(b-200)}
 const span=Math.max(4,Math.max(...vals)-Math.min(...vals)),power=10**Math.floor(Math.log10(span/4));
 const step=[1,1.5,2,2.5,3,4,5,6,8,10].map(n=>n*power).find(s=>s>=span/4);
 const lo=Math.min(-step,Math.floor(Math.min(...vals)/step)*step),hi=Math.max(step,Math.ceil(Math.max(...vals)/step)*step);
 const x=t=>+(3+(w-55)*(t-start)/Math.max(1,end-start)).toFixed(1),y=n=>+(10+(h-40)*(hi-n)/(hi-lo)).toFixed(1);
 let svg='<defs><linearGradient id="shade" x2="0" y2="1"><stop stop-color="'+COLORS[id]+'" stop-opacity=".17"/><stop offset="1" stop-color="'+COLORS[id]+'" stop-opacity="0"/></linearGradient></defs>';
 for(let z=lo;z<=hi+.001;z+=step)svg+='<path d="M3 '+y(z)+'H'+(w-46)+'" fill="none" stroke="'+(Math.abs(z)<.01?'#53647b':'#334053')+'" stroke-dasharray="3 4"/><text x="'+(w-1)+'" y="'+(y(z)+4)+'" text-anchor="end">'+(+z.toFixed(2))+'</text>';
 const ticks=w<500?3:5;
 for(let i=0;i<=ticks;i++){
  const t=start+(end-start)*i/ticks;
  svg+='<text x="'+x(t)+'" y="'+(h-5)+'" text-anchor="'+(i===0?'start':i===ticks?'end':'middle')+'">'+(end-start>172800?date(t):stamp(t,5))+'</text>';
 }
 for(const i of [...indices.filter(j=>j!==id),id]){
  let d=path(accounts[i],x,y,start,end);
  if(!all)svg+='<path d="'+d+' V'+(h-30)+' H3 Z" fill="url(#shade)"/>';
  svg+='<path d="'+d+'" fill="none" stroke="'+COLORS[i]+'" stroke-linejoin="round" stroke-width="'+(i===id?2.8:1.9)+'"/><circle cx="'+x(end)+'" cy="'+y(accounts[i].settled_pnl)+'" r="4" fill="'+COLORS[i]+'" stroke="#192330" stroke-width="1.4"/>';
 }
 box.innerHTML='<svg role="img" aria-label="累计净盈亏，单位 USDC">'+svg+'<path id="hair" stroke="#8da3bd" stroke-dasharray="4 3"/></svg><div class="tip" hidden></div>';
 const tip=box.querySelector('.tip');
 box.onpointermove=e=>{
  const pos=Math.max(3,Math.min(w-52,e.clientX-box.getBoundingClientRect().left)),t=start+(pos-3)/(w-55)*(end-start);
  tip.innerHTML=date(t)+' '+stamp(t)+indices.map(i=>'<div><span>'+bullet(i)+' '+esc(accounts[i].name)+'</span><b>'+signed(pnlAt(accounts[i],t))+'</b></div>').join('');
  tip.hidden=false;tip.style.left=Math.max(0,Math.min(w-tip.offsetWidth,pos>w/2?pos-tip.offsetWidth-10:pos+10))+'px';
  $('hair').setAttribute('d','M'+pos+' 5V'+(h-28));
 };
 box.onpointerleave=()=>{tip.hidden=true;$('hair').removeAttribute('d')};
}
function wallets(){
 $('accounts').innerHTML=data.accounts.map((a,i)=>{
  const v=a.settled_pnl,vals=[0,...a.curve.map(p=>p[1]-200)],low=Math.min(...vals),high=Math.max(...vals);
  const d=path(a,t=>100*(t-data.since)/Math.max(data.updated-data.since,1),b=>high===low?14:25-22*(b-low)/(high-low),data.since,data.updated);
  const empty=(i===2&&a.available<179.98&&a.frozen===0&&a.fills===a.settled);
  return '<button class="acct '+(chosen===i?'selected':'')+'" style="--c:'+COLORS[i]+'" data-index="'+i+'" aria-pressed="'+(chosen===i)+'"><span class="name">'+bullet(i)+esc(a.name)+'</span><strong>'+usd(a.settled_balance)+'</strong><span class="profit '+tone(v)+'">'+signed(v)+'<svg class="spark" viewBox="0 0 102 28" preserveAspectRatio="none"><path d="'+d+'" fill="none" stroke="var(--c)" stroke-width="2" vector-effect="non-scaling-stroke"/></svg></span><div class="meta">'+a.fills+' 笔成交 · '+(empty?'<b>资金不足</b>':(a.settled?'胜率 '+percent(a.wins/a.settled):'待结算'))+'</div></button>';
 }).join('');
}
function choose(i){
 chosen=i;page=0;$('wallet').value=String(i);wallets();plot();table();
}
$('accounts').onclick=e=>{const node=e.target.closest('button');if(node)choose(chosen===+node.dataset.index?-1:+node.dataset.index)};
$('wallet').onchange=e=>choose(+e.target.value);
$('compare').onclick=()=>choose(-1);
$('range').onclick=e=>{if(e.target.dataset.h!==undefined){hours=+e.target.dataset.h;for(const b of $('range').children)b.classList.toggle('active',b===e.target);plot()}};
new ResizeObserver(plot).observe($('plot'));
function render(){
 if($('wallet').options.length===1)data.accounts.forEach((a,i)=>$('wallet').add(new Option(a.name,i)));
 wallets();plot();table();books();
}
