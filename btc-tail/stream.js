'use strict';
// 交易按账户和状态筛选。信号使用决策时的模型，不能当作新的报价。
function setView(v){
 view=v;page=0;
 const opts=v==='signals'?[['all','所有观测'],['yes','已触发'],['edge','正价差']]:
 [['fills','全部成交'],['all','全部记录'],['miss','未成交'],['skip','未下单'],['pending','待结算']];
 $('filter').replaceChildren(...opts.map(([id,title])=>new Option(title,id)));
 for(const node of document.querySelectorAll('[data-view]'))node.classList.toggle(node.tagName==='A'?'on':'active',node.dataset.view===v);
 document.querySelector('nav a').classList.remove('on');
 table();
}
for(const node of document.querySelectorAll('[data-view]'))node.onclick=()=>setView(node.dataset.view);
document.querySelector('nav a').onclick=()=>{for(const a of document.querySelectorAll('nav a'))a.classList.toggle('on',!a.dataset.view)};
$('filter').onchange=$('duration').onchange=()=>{page=0;table()};
$('prev').onclick=()=>{page--;table()};$('next').onclick=()=>{page++;table()};
function table(){
 if(!data)return;
 const radar=view==='signals',filter=$('filter').value,w=+$('duration').value;
 const rows=(radar?data.signals:data.trades).filter(r=>{
  if(w&&w!==r.w)return false;
  if(chosen>=0&&(radar?!r.accounts.includes(chosen):r.account!==chosen))return false;
  if(radar)return filter==='all'||(filter==='yes'?r.accounts.length>0:r.prob>r.ask);
  const fill=['已结算','待结算'].includes(r.status),miss=['未成交','到达缺档'].includes(r.status);
  return filter==='all'||(filter==='fills'?fill:filter==='miss'?miss:filter==='pending'?r.status==='待结算':!fill&&!miss);
 });
 $('notice').textContent=radar?'价差 = 观测时模型胜率 − 当时卖一，未扣费用。正价差不一定触发下单。选择账户后只列出其触发信号。':'';
 const titles=radar?['观测时间','市场','方向','模型胜率','卖一','价差','首档份数','触发账户','时效']:['下单时间','账户','市场','方向','限价','到达价','份数','状态','净盈亏'];
 $('thead').innerHTML='<tr>'+titles.map(t=>'<th>'+t+'</th>').join('')+'</tr>';
 const total=Math.max(1,Math.ceil(rows.length/10));
 page=Math.max(0,Math.min(page,total-1));
 const acct=i=>bullet(i)+esc(data.accounts[i].name);
 $('body').innerHTML=rows.slice(page*10,page*10+10).map(r=>{
  const time='<span class="dim">'+date(r.decision)+'</span> '+stamp(r.decision);
  const link='<a target="_blank" rel="noopener noreferrer" href="'+href(r.w,r.end)+'">BTC '+r.w+'m · '+stamp(r.end,5)+' ↗</a>';
  const side='<span class="badge '+(r.side==='Up'?'up">↗ 涨':'downside">↘ 跌')+'</span>';
  const spread=r.prob-r.ask;
  const expired=epoch()>=r.end;
  const cells=radar?[time,link,side,percent(r.prob),cents(r.ask),'<b class="'+tone(spread)+'">'+pct(spread)+' pp</b>',r.depth?.toFixed(1)??'—',r.accounts.map(acct).join(' · ')||'<span class="dim">未触发</span>',expired?'已截止':epoch()-r.decision>3?'历史观测':'刚观测']:
  [time,acct(r.account),link,side,cents(r.ask),cents(r.arrival),r.qty?.toFixed(2)??'—','<span class="'+(r.status==='已结算'?'':'dim')+'">'+esc(r.status)+'</span>',r.pnl==null?'—':'<b class="'+tone(r.pnl)+'">'+signed(r.pnl)+'</b>'];
  return '<tr>'+cells.map(v=>'<td>'+v+'</td>').join('')+'</tr>';
 }).join('')||'<tr><td colspan="9" class="dim" style="text-align:center;padding:36px">当前筛选下暂无记录</td></tr>';
 $('count').textContent='共 '+rows.length+' 条 · '+(radar?'最近 50 条观测':'最近 240 条记录');
 $('num').textContent=page+1+' / '+total;$('prev').disabled=!page;$('next').disabled=page===total-1;
}
setView('trades');document.querySelector('nav a').onclick();

// 每个窗口按公开合约 ID 订阅涨跌双方。断线清空报价，首档超时不再展示。
let socket=null,key='',lastTry=0,opened=0,lastFrame=0,ping=0;
const prices=new Map();
function series(){
 return [5,15].map(w=>{
  const end=(Math.floor(epoch()/(60*w))+1)*w*60;
  return {w,end,ids:data?.markets[market(w,end)]||[]};
 });
}
function connect(){
 const ids=series().flatMap(m=>m.ids).filter(x=>/^\d+$/.test(x));
 const next=ids.join(',');
 if(next!==key){
  if(socket)socket.close();socket=null;prices.clear();key=next;lastTry=0;
 }
 if(socket&&socket.readyState===1){
  if(epoch()-lastFrame>20){socket.close();return}
  if(epoch()-ping>=8){socket.send('PING');ping=epoch()}
  return;
 }
 if(!ids.length||epoch()-lastTry<8||socket?.readyState===0)return;
 lastTry=epoch();
 const ws=socket=new WebSocket('wss://ws-subscriptions-clob.polymarket.com/ws/market');
 ws.onopen=()=>{
  if(socket!==ws)return ws.close();
  opened=ping=lastFrame=epoch();
  ws.send(JSON.stringify({assets_ids:ids,type:'market'}));
 };
 ws.onmessage=e=>{
  if(ws!==socket||e.data==='PONG')return;
  try{
   const raw=JSON.parse(e.data);
   for(const m of Array.isArray(raw)?raw:[raw]){
    const ts=+m.timestamp/1000;
    if(!Number.isFinite(ts)||Math.abs(ts-epoch())>15)continue;
    lastFrame=epoch();
    function put(id,ask){
     if(!ids.includes(id)||prices.get(id)?.ts>ts)return;
     prices.set(id,{price:+ask,ts,seen:Date.now()});
    }
    if(m.event_type==='book')put(m.asset_id,Math.min(1,...m.asks.filter(a=>+a.size>0).map(a=>+a.price)));
    if(m.event_type==='price_change')for(const c of m.price_changes)if(c.best_ask!=null)put(c.asset_id,c.best_ask);
   }
  }catch{}
 };
 ws.onclose=()=>{if(socket===ws){prices.clear();socket=null}};
 ws.onerror=()=>ws.close();
}
function books(){
 const pairs=series();let live=0,closest=Infinity,windowNow=false;
 let watch=[];
 const markup=pairs.map(({w,end,ids})=>{
  const remaining=end-epoch();
  const min=w===5?127:66,max=w===5?131:68;
  if(remaining>=min-1&&remaining<=max-1||w===5&&remaining===179)windowNow=true;
  for(const a of w===5?[179,130]:[67])closest=Math.min(closest,(remaining-a+w*60)%(w*60));
  const ask=idx=>{
   const a=prices.get(ids[idx]);
   if(!a||Date.now()-a.seen>5000)return '—';
   live++;
   if(a.price>=(w===5?.78:.76)&&a.price<=.99)watch.push(w+'m '+(idx?'跌':'涨'));
   return cents(a.price);
  };
  return '<div class="book"><div class="bookTitle"><span class="coin">₿</span><a target="_blank" rel="noopener noreferrer" href="'+href(w,end)+'">BTC · '+w+' 分钟 <span class="marketlink">'+stamp(end,5)+' 截止 ↗</span></a><span class="push"></span><span class="timer">'+duration(remaining)+'</span></div><div class="pair"><div class="quote up">↗ 涨 <b>'+ask(0)+'</b></div><div class="quote downside">↘ 跌 <b>'+ask(1)+'</b></div></div></div>';
 }).join('');
 if($('books').innerHTML!==markup)$('books').innerHTML=markup;
 $('stream').innerHTML='<i class="dot" style="--c:'+(live===4?'var(--green)':'#f1b549')+'"></i>'+(live===4?'实时卖一':live?'部分行情':socket?.readyState===0?'连接中':'行情暂缺');
 $('upcoming').textContent=windowNow?'观察窗口内 · 等待策略确认':'距下次观察 '+duration(closest);
 const radar=$('watch');
 radar.textContent=watch.length?'价格进入观察区 · '+watch.join(' / ')+'，待模型确认':live===4?'当前价格未进入策略观察区':'等待完整盘口';
 radar.classList.toggle('eligible',!!watch.length);
}
let next=0;
function pulse(){
 if(document.hidden)return;
 if(epoch()>=next&&!loading){next=epoch()+(local?2:12);refresh()}
 connect();health();
}
setInterval(pulse,1000);
setInterval(()=>{if(!document.hidden)books()},500);
setInterval(()=>{if(!document.hidden&&view==='signals')table()},3000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden){next=0;pulse()}});
pulse();books();
