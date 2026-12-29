const films=[{"id": "film26", "type": "film", "title": "黑铁的鱼影", "photo": "t4img", "year": "2023", "tags": "柯哀兰三", "tag": "三人交汇", "desc": "八丈岛近海的危机从灰原的身份开始，柯南和小兰各自赶去救她。", "when": "酒店与深海", "scene": "小兰从楼上跃下拦截宾加，海面下则换成灰原拼命把柯南带回去。两场救援，正好照见三个人之间的牵挂。", "n": 26, "ref": 345, "j": "https://www.bilibili.com/bangumi/play/ep819638?theme=movie", "c": "https://www.bilibili.com/bangumi/play/ep819875?theme=movie", "art": "a9", "mins": 110, "source": "https://www.detectiveconanworld.com/wiki/Black_Iron_Submarine"}, {"id": "film15", "type": "film", "title": "沉默的 15 分钟", "photo": "t22img", "year": "2011", "tags": "柯哀兰冬三", "tag": "冬日雪崩", "desc": "如果你喜欢雪地带来的紧迫感，这部最合适。村落、水坝和被时间封住的旧事，最后都要在雪中解决。", "when": "最后十五分钟", "scene": "雪崩过后轮到所有人寻找柯南。看着小兰在雪里一遍遍喊他的名字，片名忽然有了重量。", "n": 15, "ref": 46, "j": "https://www.bilibili.com/bangumi/play/ep325906?theme=movie", "c": "https://www.bilibili.com/bangumi/play/ep325905?theme=movie", "art": "a4", "mins": 110, "source": "https://www.detectiveconanworld.com/wiki/Quarter_of_Silence"}, {"id": "film5", "type": "film", "title": "通往天国的倒计时", "photo": "m5.jpg", "year": "2001", "tags": "柯哀兰三", "tag": "双塔逃生", "desc": "两栋高楼和一群在倒数的孩子。建议紧接《神秘乘客》看，两次危机里，灰原做了相似的选择。", "when": "楼顶倒数", "scene": "灰原打算留下来把最后几秒数完，元太把她抱上车。回想巴士的最后一排，会更懂这一幕。", "n": 5, "ref": 230, "j": "https://www.bilibili.com/bangumi/play/ep325887?theme=movie", "c": "https://www.bilibili.com/bangumi/play/ep325886?theme=movie", "art": "a11", "mins": 100, "source": "https://www.detectiveconanworld.com/wiki/Countdown_to_Heaven"}, {"id": "film4", "type": "film", "title": "瞳孔中的暗杀者", "photo": "m4.jpg", "year": "2000", "tags": "柯兰", "tag": "记忆与约定", "desc": "当小兰忘掉身边的一切，柯南得在没有新一这个身份的情况下，重新赢得她的信任。", "when": "游乐园喷水池", "scene": "一直被保护的小兰终于在水幕前想起了往事。等她挥出那一拳，再回看柯南一路护着她的样子。", "n": 4, "ref": 400, "j": "https://www.bilibili.com/bangumi/play/ep325885?theme=movie", "c": "https://www.bilibili.com/bangumi/play/ep325884?theme=movie", "art": "a8", "mins": 100, "source": "https://www.detectiveconanworld.com/wiki/Captured_in_Her_Eyes"}, {"id": "film1", "type": "film", "title": "计时引爆摩天楼", "photo": "first.jpg", "year": "1997", "tags": "柯兰", "tag": "隔门对话", "desc": "小兰约新一看午夜场电影。明明近在咫尺，两人最后却只能隔着一道门说话。", "when": "红色的线", "scene": "生日快到时，柯南靠着门陪小兰做最后的选择。电影结束前，再听她解释为什么留下那根线。", "n": 1, "ref": 266, "j": "https://www.bilibili.com/bangumi/play/ep325877?theme=movie", "c": "https://www.bilibili.com/bangumi/play/ep325878?theme=movie", "art": "a12", "mins": 94, "source": "https://www.detectiveconanworld.com/wiki/The_Time-Bombed_Skyscraper"}, {"id": "film6", "type": "film", "title": "贝克街的亡灵", "photo": "m6.jpg", "year": "2002", "tags": "柯兰哀三闭", "tag": "封闭游戏", "desc": "没有山庄，却有一群无法退出游戏的孩子。维多利亚时代的伦敦与失控列车，把推理变成一场淘汰赛。", "when": "列车顶上", "scene": "小兰想起新一谈过的福尔摩斯故事，在列车上作出了自己的决定。柯南第一次几乎要放弃这局游戏。", "n": 6, "ref": 57, "j": "https://www.bilibili.com/bangumi/play/ep325889?theme=movie", "c": "https://www.bilibili.com/bangumi/play/ep325888?theme=movie", "art": "a21", "mins": 107, "source": "https://www.detectiveconanworld.com/wiki/The_Phantom_of_Baker_Street"}];

'use strict';
const $=s=>document.querySelector(s), el=id=>document.getElementById(id);
const esc=x=>String(x??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const paths={
 pencil:'M4 15 15 4l5 5-11 11-6 1 1-6Zm9-9L18 11M3 21h18',
 comment:'M5 3h14q3 0 3 3v9q0 3-3 3h-9l-6 4v-4q-2 0-2-3V6q0-3 3-3M7 9h10M7 13h6',
 expand:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
 heart:'M20.8 4.9a5.5 5.5 0 0 0-7.8 0L12 6l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.3a5.5 5.5 0 0 0 0-7.8Z',
 search:'M20.5 20.5 16 16M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0',
 left:'m15 5-7 7 7 7',right:'m9 5 7 7-7 7',x:'M5 5 19 19M5 19 19 5',check:'m4 12 5 5L20 6',up:'M6 18 18 6M6 6h12v12',
 list:'M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1',
 play:'M9 8.5v7l6-3.5zM22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0',
 tv:'M4 6H20Q22 6 22 8V19Q22 21 20 21H4Q2 21 2 19V8Q2 6 4 6ZM8 2l4 4 4-4M10 11v5l4-2.5Z',
 art:'M5 3H19Q21 3 21 5V19Q21 21 19 21H5Q3 21 3 19V5Q3 3 5 3M3 16l5-5 4 4 3-3 6 6M17 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0',
 manga:'M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2V21',
 vid:'M3 9h18v10q0 2-2 2H5q-2 0-2-2V9l-1-4 18-3 1 4L3 9M7 5l3 3M13 4l3 3M10 13l5 2.5L10 18Z',
 sort:'M3 5h13M3 11h9M3 17h6M18 10v11m-3-3 3 3 3-3',
 star:'M12 1v22M2.5 6.5l19 11M2.5 17.5l19-11M9 3l3 3 3-3M9 21l3-3 3 3M3 10l4-1-1-4m12 14-1-4 4-1M3 14l4 1-1 4M18 5l-1 4 4 1',
 eye:'M2 12Q6 5 12 5t10 7q-4 7-10 7T2 12M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 save:'M12 3v12m-5-5 5 5 5-5M3 16v5h18v-5',
};
const icon=(n,w=18)=>`<svg width="${w}" height="${w}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true"><path d="${paths[n]}"/></svg>`;
document.querySelectorAll('[data-icon]').forEach(o=>o.innerHTML=icon(o.dataset.icon));
const img=(file,alt='',cls='')=>`<img class="${cls}" data-pic="${file}" loading="lazy" alt="${esc(alt)}">`;
// Load artwork at reading size only when the reader or detail view needs it.
function hydrate(where) {
 where.querySelectorAll('img[data-pic]').forEach(image=>{
  const k=image.dataset.pic;
  const small=image.closest('#grid,#shelf,.thumbnailGrid,.rel,.book');
  if (!small) image.loading='eager';
  image.decoding='async';
  image.src=(small && D.thumbs[k]) || D.pics[k];
 });
}
const ext=(u,txt,cls='')=>`<a class="${cls}" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${txt}</a>`;
const btn=(act,txt,cls='',v='')=>`<button class="${cls}" data-do="${act}" data-val="${esc(v)}">${txt}</button>`;
const more=(id,txt,cls='')=>btn('show',txt,cls,id);
const dot='<span class="dash"></span>', catalogue='https://manga.bilibili.com/detail/mc26444',listurl='https://www.conanpedia.com/zh-hans/TV',win=el('win');
const routes=[
 ['今夜，雪封山庄','先跟小兰去滑雪别墅，再陪柯南赶回断桥那头。等山里的雪停了，还有一份没送出去的巧克力。','雪夜片单','滑雪别墅',[84,132,46,1003,261,266]],
 ['灰原的来时路','从一位转学生，到终于敢把后背交给同伴。最后，留一点时间给明美十三年前写下的那封信。','灰原路线','灰原登场',[128,129,176,230,340,699,701,1093]],
 ['小兰也会推理','她听得出电话那头的迟疑，也记得朋友每天的习惯。从一片纸樱花出发，陪她走到京都。','小兰路线','樱花班',[853,84,343,400,772,616,927]],
 ['三个人的秘密','有人替柯南保守秘密，有人比他以为的更早察觉。海边那次握手，在满月下的码头有了回音。','三人路线','危命的复活',[188,230,246,286,340,343,345]]
];
const tabs={tv:'动画选集',art:'海报画册',manga:'漫画书架',vid:'二创放映',fav:'我的收藏'};
const titles={tv:'今晚看哪集',art:'海报与宣传画',manga:'原作漫画书架',vid:'二创放映室',fav:'我的收藏'};
const roles={'新':'新一','柯':'柯南','兰':'小兰','哀':'灰原哀','三':'三人交集','闭':'封闭空间','雪':'风雪山庄','冬':'雪景番外'};
const tv=D.shows.map(s=>({...s,type:'tv'})), art=D.arts.map(s=>({...s,type:'art'})),vid=D.clips.map(s=>({...s,type:'vid'}));
const manga=tv.filter(s=>s.manga).map(s=>({...s,type:'manga',id:'m'+s.n}));
const maps={tv,art,vid,manga,film:films},all=Object.values(maps).flat(),byID=Object.fromEntries(all.map(s=>[s.id,s]));
const byN=n=>byID['tv'+n], packs=['1–8','9–16','17–24','25–32','33–40','41–48','49–56','57–64','65–72','73–80','81–88','89–95','96–98','99+'];
const pack=v=>packs.find(p=>{const [a,b]=p.split('–');return p==='99+'?v>=99:v>=+a&&v<=+b});
const free=s=>s.manga.ch.every(y=>!y.locked);
const ids={tv:['全部','风雪山庄','封闭空间','雪景番外','三人交集','灰原哀','小兰','柯南推理','未看','写过评论','剧场加映'],art:['全部','长边 ≥ 1500px','柯南','灰原哀','小兰','新一','剧场版','特别篇','活动画','本次新增','纪念插画','拼图插画','卡牌插画','单行本封面','解谜海报','影碟封绘','电影剧照','青山手绘','无字版','设定稿','概念图','杂志插画','特别海报','画集封面','书影','立绘','预告画'],vid:['全部','鬼畜配音','轻松搞笑','人物混剪','高燃踩点','案件回顾','柯南','灰原哀','小兰'],manga:['全部','优先读','整案可试读','风雪山庄','封闭空间','灰原哀','小兰','三人交集'],fav:['全部',...Object.values(tabs).slice(0,4),'剧场加映']};
let current='tv',typeFilter='全部',group='',reverse=false,q='',route=0,subset=[],modalIds=[],active='',crumbs=[],timer;
const loadList=k=>{try{return new Set(JSON.parse(localStorage.getItem('beika_v1_'+k)||'[]').filter(id=>byID[id]))}catch{return new Set}};
const hearts=loadList('liked'),done=loadList('done');
function save(){try{localStorage.setItem('beika_v1_liked',JSON.stringify([...hearts]));localStorage.setItem('beika_v1_done',JSON.stringify([...done]))}catch{toast('当前浏览器仅在本次打开期间保留记录')}}
const heart=id=>`<button data-do="like" data-val="${id}" class="heart ${hearts.has(id)?'yes':''}" aria-label="${hearts.has(id)?'取消收藏':'收藏'}" aria-pressed="${hearts.has(id)}">${icon('heart',17)}</button>`;
function toast(msg){const e=el('toast');e.textContent=msg;e.style.display='block';clearTimeout(timer);timer=setTimeout(()=>e.style.display='none',1650)}
el('tabs').innerHTML=Object.keys(tabs).slice(0,4).map(k=>`<button data-tab="${k}">${icon(k,18)}${tabs[k]}</button>`).join('')+'<a class="fanNav" href="fans.html"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M3 10v11h18V10M2 9l2-6h16l2 6q-2 4-5 1-2 3-5 0-3 3-5 0-3 3-5-1ZM9 21v-6h6v6"/></svg>同好街区</a>';
$('.back').style.backgroundImage='url("'+D.pics['e1003.jpg']+'")';['ai','conan','ran'].forEach(k=>el(k).src=D.pics[(k==='ai'?'haibara':k)+'photo']);
function feature(){
 const [h,p,r,g,ns]=routes[route];
 el('heroTitle').textContent=h;el('sub').textContent=p;el('routeName').textContent=r+' · '+ns.length+' 案';el('startName').textContent='先看《'+g+'》';
 el('deck').innerHTML=`<b>0${route+1}</b> / 04`;
}
function tab(k,keep=false){
 current=k;
 const nextUrl=location.pathname+location.search+(k==='tv'?'':'#'+k);
 if(location.hash!==nextUrl.slice((location.pathname+location.search).length))history.replaceState(null,'',nextUrl);
 el('myNotes').hidden=k!=='tv';typeFilter='全部';group='';q='';reverse=false;el('query').value='';el('hero').hidden=k!=='tv';
 document.querySelectorAll('[data-tab]').forEach(o=>{o.classList.toggle('on',o.dataset.tab===k);o.setAttribute('aria-pressed',String(o.dataset.tab===k))});
 el('title').textContent=titles[k];
 el('query').placeholder={tv:'搜片名、人物或集数',manga:'搜卷号、File 或案件',art:'搜角色、片名或画种',vid:'搜作者、标题或角色',fav:'在收藏中搜索'}[k];
 el('note').innerHTML={
 tv:'',
 art:'点图放大，按 ← → 翻页。可保存画册图片，或从来源页查看原始版本。角色筛选以画面主角为主。含官方样卡、影碟封绘与少量电影剧照。',
 manga:`按卷号查找漫画。先读 <b>17–24 卷</b> 的灰原登场和雪夜重逢，再读 <b>25–32 卷</b> 的危命、巴士和海边握手。第 42 卷留给满月之夜。<br>想看雪山案件，可以先翻 <b>第 33 卷</b> 的情人节山庄，再接 <b>第 50–51 卷</b> 的滑雪场对决。 ${ext(catalogue,'打开简中目录 ↗')}`,
 vid:'按作者发布页的标题、简介与封面筛选。短标题下保留作者，点开可查原题与关联案件。案件回顾和部分混剪含剧透。',
 fav:'点爱心即可把案件、图片、漫画或视频放到这里。收藏与进度保存在当前浏览器中。'
 }[k];
 render();if(!keep)window.scrollTo(0,0)
}
function passes(s){
 let f=typeFilter;
 if(group&&!(current==='manga'?s.manga.vs.some(v=>pack(v)===group):s.plat===group))return false;
 if(q){
  const text=[s.title,s.series,s.id.startsWith('g3_')&&s.tag==='单行本封面'?'原作 青山刚昌':'' ,s.tag==='青山手绘'?'青山刚昌':'',notesFor(s.id).map(r=>r.text).join(' '),s.type==='film'?'剧场版 m'+s.n:'',s.desc,s.tag,s.author,s.official,s.plat,s.fromsite,...[...s.tags].map(k=>roles[k]),s.tags.includes('兰')?'毛利兰 新兰':'',s.tags.includes('哀')?'柯哀':'',s.tags.includes('柯')?'江户川柯南':'',s.jp,s.cn,s.manga?.vol,s.manga?.files,s.parts?.map(a=>a.label).join(' '),s.manga?.ch.map(a=>'file.'+a.i+' '+a.label).join(' '),s.tags.includes('雪')?'暴风雪山庄 暴雪 雪景 冬日':null].join(' ').toLowerCase();
  const raw=q.replace(/\s/g,'').toLowerCase();
  const range=(v,r)=>{const a=r?.split('–').map(Number)||[];return v>=a[0]&&v<=a[a.length-1]};
  const num=raw.match(/^(?:第|卷|file\.?|tv)?(\d+)(?:集|话|卷)?$/);
  if(num&&current==='art'){if(!text.includes(num[1]))return false}else if(num){
   const n=+num[1];
   if(raw.includes('卷')||(!/[话集]|file|tv/.test(raw)&&current==='manga'&&n<=110)){if(!s.manga?.vs.includes(n))return false}
   else if(raw.includes('file')||current==='manga'){if(!s.manga?.ch.some(a=>a.i===n))return false}
   else if(!range(n,s.jp)&&!range(n,s.cn)&&!(s.type==='film'?s.n===n:s.type!=='tv'&&text.includes(raw)))return false;
  }else if(!q.toLowerCase().split(/\s+/).every(str=>text.includes(str)))return false
 }
 if(f==='长边 ≥ 1500px')return Math.max(...s.wh.split(' × ').map(Number))>=1500;
 if(f==='本次新增')return s.id.startsWith('g3_');if(f==='青山手绘'&&s.photo==='w33x0')return true;if(f==='全部')return true;
 if(f==='剧场加映')return s.type==='film';
 if(f==='写过评论')return notesFor(s.id).length>0;
 if(f==='未看')return !done.has(s.id);
 if(f==='整案可试读')return free(s);
 if(f==='优先读')return [46,84,132,129,176,188,230,246,345,266,701,1093].includes(s.n);
 if(f==='柯南推理')return [46,84,132,1003,34,57,219,184,11,174,304,309,490,722,712,166,701,88].includes(s.n);
 if(current==='fav')return tabs[s.type]===f;
 const role=Object.keys(roles).find(k=>roles[k]===f);
 return role?s.tags.includes(role):s.tag===f;
}
function filters(){
 const colors={'灰原哀':'#bc7659','小兰':'#8271b3','柯南':'#2b80b5','柯南推理':'#2b80b5'};
 const chips=ids[current].map(f=>btn('filter',(colors[f]?`<i class="dot" style="--dot:${colors[f]}"></i>`:f==='风雪山庄'?icon('star',15):'')+f,'chip'+(typeFilter===f?' on':''),f)).join('');
 const groups=current==='vid'?['B 站','YouTube']:current==='manga'?packs.filter(z=>manga.some(s=>s.manga.vs.some(v=>pack(v)===z))):[];
 el('filters').innerHTML=chips+(groups.length?'<div class="group">'+[current==='vid'?'全部平台':'全部合集',...groups].map((f,i)=>btn('group',i&&current==='manga'?f+' 卷':f,group===(i?f:'')?'on':'',i?f:'')).join('')+'</div>':'');
 el('filters').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.classList.contains('on'))));
 const notes={'剧场加映':'从《黑铁的鱼影》看三人并肩，或选《沉默的 15 分钟》回到雪地。点开海报可切换日配、中配，名场面默认折叠。','风雪山庄':'风雪中的山庄、别墅和废教堂。另设「雪景番外」收录能自由出入的雪场与温泉。','封闭空间':'没有大雪也能与世隔绝。这里有断桥、海岛、洋馆，也有移动的列车和巴士。','雪景番外':'只挑冬日气氛和雪地诡计，这几案未必封路。','三人交集':'重点看柯南、灰原与小兰如何影响彼此。推荐顺序为危命的复活 → 网中谜 → 满月之夜 → 漆黑的特快列车。','整案可试读':'按哔哩哔哩漫画目录的章节锁定标记筛选。实际权限以平台为准。','案件回顾':'以下视频可能直接讲出作案手法或答案，建议留到看完正篇之后。'};
 el('notice').textContent=current==='manga'&&typeFilter==='风雪山庄'?'只列有原作对应的风雪案件。《雪夜的恐怖传说》是动画原创。':notes[typeFilter]||'';
}
function render(){
 el('fcount').textContent=hearts.size;el('reset').hidden=!q;
 filters();refreshBadges();if(current==='art'&&artMode!=='pictures'){gallery();return}
 const big=current==='tv'&&typeFilter==='剧场加映';
 let list=big?films:current==='tv'&&typeFilter==='写过评论'?[...tv,...films]:(current==='tv'&&typeFilter==='全部'&&q)?[...tv,...films]:current==='fav'?[...hearts].reverse().map(id=>byID[id]):maps[current];
 subset=list.filter(passes);
 if(reverse){if(current==='tv')subset.sort((a,b)=>a.n-b.n);else if(current==='manga')subset.sort((a,b)=>a.manga.ch[0].i-b.manga.ch[0].i);else subset.reverse()}
 el('num').textContent=big?subset.length+' 部电影':current==='tv'&&subset.some(s=>s.type==='film')?subset.length+' 项推荐':subset.length+({tv:' 组案件',manga:' 个篇章',vid:' 条视频',art:' 张作品',fav:' 项'}[current]);
 el('sort').innerHTML=icon('sort')+({tv:reverse?(big?'按片号':'按集数'):'推荐顺序',manga:reverse?'按卷号':'推荐顺序',fav:reverse?'最早收藏':'最近收藏',art:reverse?'倒序浏览':'精选顺序',vid:reverse?'倒序浏览':'精选顺序'}[current]);
 const g=el('grid');g.className=(current==='art'||big)?'artgrid':current==='manga'?'manga':'';
 g.innerHTML=subset.map(card).join('');hydrate(g);gallery();
 const e=el('empty');e.hidden=subset.length>0;
 if(!subset.length)e.innerHTML=current==='fav'&&!hearts.size?'<p>还没有收藏，先从一宗喜欢的案件开始。</p><button data-tab="tv">去选动画</button>':'<p>没有匹配的条目，试试其他关键词或清除筛选。</p>'+btn('clear','清除筛选');
}
function pic(s,over='',cls=''){
 return `<button data-do="show" data-val="${s.id}" class="poster ${cls}" aria-label="查看${esc(s.title)}">${img(s.photo,s.title)}${over}</button>`
}
function card(s){
 const title=`<h3>${more(s.id,esc(s.title))}</h3>`,flag=done.has(s.id);
 const mark=btn('mark',icon(flag?'check':'eye',16)+(flag?'已看':'标为已看'),'',s.id);
 const info=`<div class="minor"><span class="t">${s.tag}</span>${dot}拆分 ${s.cn}${dot}约 ${s.mins} 分</div>`;
 const h=heart(s.id),go=icon('up',14);
 if(s.type==='tv')return `<article class="card">${pic(s,'<span class="label">TV '+s.jp+'</span>'+(flag?'<span class="watch">✓ 已看</span>':''))}${h}<div class="copy">${info}${title}<p>${s.desc}</p><div class="row2 last">${mark}${commentButton(s.id)}${more(s.id,'名场面与播放 '+icon('right',15),'read')}</div></div></article>`;
 if(s.type==='film')return `<article class="card art film">${pic(s,'<span class="label">M'+s.n+'</span>'+(flag?'<span class="watch">✓ 已看</span>':''))}${h}<div class="copy"><div class="minor"><span class="t">${s.tag}</span>${dot}${s.year}${dot}约 ${s.mins} 分</div>${title}<p>${s.desc}</p><div class="row2 last">${mark}${commentButton(s.id)}${more(s.id,'名场面与播放 '+icon('right',15),'read')}</div></div></article>`;
 if(s.type==='art')return `<article class="card art">${pic(s,'',s.tag==='立绘'?'char':'')}${h}<div class="copy"><div class="minor">${s.tag}${dot}<span class="wh">${esc(s.series||s.wh)}</span></div>${title}</div></article>`;
 if(s.type==='manga'){
  const m=s.manga,v=m.vs[0],b=D.books[v];
  return `<article class="card mc">${h}<div class="mbook">${more(s.id,img(b.photo,'第 '+v+' 卷封面'),'book'+(m.vs.length>1?' stack':''))}<div><div class="minor">第 ${m.vol} 卷</div>${title}<div class="minor" style="padding:0;color:#44657a">File.${m.files} ${dot} TV ${s.jp}</div><p>${s.tip}</p></div></div><div class="row2 last">${more(s.id,'逐话目录 '+icon('right',14))}${ext(m.ch[0].url,free(s)?'试读首话 '+go:'从第 '+m.ch[0].i+' 话读 '+go)}</div></article>`
 }
 return `<article class="card video">${pic(s,'<span class="ytag '+(s.clock?'b':'')+'">'+s.plat+'</span>'+(s.clock?'<span class="duration">'+s.clock+'</span>':''))}${h}<div class="copy"><div class="minor"><span class="${s.tag==='案件回顾'?'g':'t'}">${s.tag}</span>${dot}${esc(s.author)}</div>${title}<p>${s.desc}</p><div class="row2 last">${mark}${ext(s.url,'去'+s.plat+'看 '+go)}</div></div></article>`
}


function topbar(label,id=''){
 return `<div class="popbar"><span>${crumbs.length?btn('back',icon('left',16)+'返回')+'　':''}${esc(label)}</span><div class="row">${id?heart(id):''}<button class="round" data-do="close" aria-label="关闭">${icon('x',20)}</button></div></div>`;
}
function pop(html,cls=''){
 win.className=cls;win.innerHTML=html;hydrate(win);
 if(!win.open)win.showModal();win.scrollTop=0;
 win.querySelector('[data-do=close]').focus({preventScroll:true});
}
function stepBar(){
 if(modalIds.length<2)return '';
 return `<div class="popFoot">${btn('prev',icon('left',15)+'上一个')}<span>${modalIds.indexOf(active)+1} / ${modalIds.length}</span>${btn('next','下一个'+icon('right',15))}</div>`
}
function rel(s,n=''){
 return more(s.id,img(s.photo,s.title)+`<span>${n?String(n).padStart(2,'0')+'　':''}${esc(s.title)}<small>${s.type==='tv'?'TV '+s.jp+' · 拆分 '+s.cn+' · '+s.tag+' · 约 '+s.mins+' 分钟':s.plat+' · '+esc(s.author)+' · '+s.tag}</small></span>`+icon('right',16),'rel')
}
function setlist(ids,id){
 modalIds=ids;active=id;const s=byID[id];
 if(id==='route'){routePop();return}
 if(!s)return;
 const foot=stepBar();
 if(s.type==='art'){
  const film=films.find(f=>f.n===s.mid||f.photo===s.photo||(f.n===26&&s.title.startsWith('黑铁的鱼影')));
  pop(topbar(s.fromsite+' · '+s.wh,id)+img(s.photo,s.title,'lightpic '+(s.tag==='立绘'?'png':''))+`<div class="artInfo"><div><h2 id="winTitle">${s.title}</h2><p>${s.series?esc(s.series)+'　':''}${s.desc}</p></div><div class="row">${s.trial?ext(s.trial,'官方试读 ↗'):''}${film?more(film.id,'看 M'+film.n+' 正片'):''}${btn('download',icon('save',15)+'保存图片','',s.id)}${s.edition?ext(s.edition,'旧版海报 ↗'):''}${ext(s.orig,'原图 ↗')}${ext(s.source,'来源 ↗')}</div></div>`+foot,'light')
  return;
 }
 if(s.type==='film'){
  const clips=vid.filter(v=>s.n===26&&['vBV1TX4y1s7pY','vk9nnhfUnsX0','vbSn2yGK1PxY'].includes(v.id));
  pop(topbar('剧场版 M'+s.n+'　/　'+s.year+'　·　约 '+s.mins+' 分钟',id)+`<div class="inside"><div class="lead filmver">${more(s.art,img(s.photo,s.title),'zoomfilm')}<div><div class="minor">${s.tag}</div><h2 id="winTitle">${s.title}</h2><p>${s.desc}</p><div class="actions">${ext(s.j,icon('play',18)+'B 站日配','btn')}${ext(s.c,'中配 ↗','btn soft')}</div>${more(s.art,'放大海报 ↗','source')}</div></div>
  <details class="scene"><summary>展开名场面 <small>含关键情节</small></summary><div><strong>${s.when}</strong><p>${s.scene}</p></div></details>
  ${notePanel(s)}<h4>推荐搭配的电视篇</h4>${rel(byN(s.ref))}${clips.length?'<h4>看完再点 · 关联二创</h4>'+clips.map(v=>rel(v)).join(''):''}<div class="ref">${ext(s.source,'电影资料 ↗')}${ext('https://www.conanpedia.com/zh-hans/M'+s.n,'剧情索引 ↗')}</div></div>`+foot);return
 }
 if(s.type==='vid'){
  pop(topbar(s.plat+' · '+s.tag,id)+`<div class="inside"><h2 id="winTitle">${esc(s.title)}</h2><p>${esc(s.author)} ${s.clock?' · '+s.clock:''}</p>${ext(s.url,img(s.photo,s.title,'clipPic'))}<p>${s.desc}</p><div class="actions">${ext(s.url,icon('play')+'在 '+s.plat+' 打开','btn')}${ext(s.creator,'作者主页 ↗','soft btn')}</div><div class="minor">发布原题　${esc(s.official)}</div>${s.ref?'<h4>关联动画</h4>'+rel(byN(s.ref)):['vBV1TX4y1s7pY','vk9nnhfUnsX0','vbSn2yGK1PxY'].includes(s.id)?'<div class="ref">'+more('film26','回看《黑铁的鱼影》 ↗')+'</div>':''}</div>`+foot);return
 }
 const book=s.type==='manga',m=s.manga;
 let ch=m?`<section><h4>第 ${m.vol} 卷　·　File.${m.files}</h4><div class="bookInfo">${m.vs.map(v=>ext(D.books[v].url,img(D.books[v].photo,'第 '+v+' 卷封面'))).join('')}<div><p>${s.tip}</p>${m.vs.map(v=>ext(D.books[v].url,'小学馆第 '+v+' 卷 ↗')).join('　')}</div></div>
 <div class="actions">${ext(m.ch[0].url,icon('manga',17)+'从第 '+m.ch[0].i+' 话读起','btn'+(book?'':' soft'))}${ext(catalogue,'简中总目录 ↗','btn soft')}</div>
 <details ${book?'open':''}><summary>逐话阅读 <small>${m.ch.length} 话 · ${free(s)?'目录显示可试读':'部分章节需登录或解锁'}</small></summary><div>${m.ch.map(x=>`<div class="part"><span>第 ${x.v} 卷第 ${x.local} 话 · File.${x.i}　${esc(x.label)}</span>${ext(x.url,x.locked?'阅读 ↗':'试读 ↗')}</div>`).join('')}</div></details></section>`:`<h4>漫画对应</h4><p>${s.tip==='动画原创'?'本案为动画原创，没有对应的原作漫画篇章。':s.tip}</p>`;
 const start=s.parts[0];
 const sceneN=Number(s.when.match(/^\d+/)?.[0]);
 const cue=s.parts.length===Number(s.jp.split('–').at(-1))-s.n+1?s.parts[sceneN-s.n]:null;
 const cueLinks=cue&&s.parts.length>1?`<div class="ref">${ext(cue.j,'到拆分第 '+cue.i+' 集 · 日配 ↗')}${ext(cue.c,'中配 ↗')}</div>`:'';

 let show=`<div class="actions">${ext(start.j,icon('play',18)+'B 站日配','btn')}${ext(start.c,'中配 ↗','btn soft')}${btn('mark',icon(done.has(id)?'check':'eye',16)+(done.has(id)?'已看过':'标为已看'),'btn soft',id)}</div>`+
 (s.parts.length===1?'':`<details><summary>选集播放 <small>拆分版 ${s.cn} · 约 ${s.mins} 分钟</small></summary><div>${s.parts.map(x=>`<div class="part"><span>${x.i}　${esc(x.label)}</span>${ext(x.j,'日配 ↗')}${ext(x.c,'中配 ↗')}</div>`).join('')}</div></details>`)+
 `<details class="scene"><summary>展开名场面 <small>含剧透 · 日版集号</small></summary><div><strong>${s.when}</strong><p>${s.scene}</p>${cueLinks}</div></details>`;
 const linked=vid.filter(v=>v.ref===s.n);
 const main=`<div class="inside"><div class="lead">${img(s.photo,s.title)}<div><div class="minor">${s.year}　·　${s.tag}　·　约 ${s.mins} 分钟</div><h2 id="winTitle">${esc(s.title)}</h2><p>${s.desc}</p></div></div>${book?ch+'<h4>动画回看</h4>'+show:show+notePanel(s)+ch}
 ${linked.length?'<h4>看完再点 · 关联二创</h4>'+linked.map(v=>rel(v)).join(''):''}
 <div class="ref">${ext(s.source,'读卖电视台案件页 ↗')}${ext(s.wiki,'剧情与分集资料 ↗')}${ext(listurl,'集数对照 ↗')}</div></div>`;
 pop(topbar('日版 TV '+s.jp+'　/　拆分 '+s.cn,id)+main+foot);
}
function show(id){
 let ids;
 if(win.open){if(crumbs.at(-1)?.id===id){const x=crumbs.pop();setlist(x.keys,x.id);return}crumbs.push({keys:modalIds,id:active});ids=active==='route'?routes[route][4].map(n=>'tv'+n):[id]}
 else{crumbs=[];ids=subset.map(s=>s.id);if(!ids.includes(id))ids=[id]}
 setlist(ids,id)
}
function routePop(){
 active='route';modalIds=[];
 const [h,d,t,g,ns]=routes[route];const total=ns.reduce((acc,n)=>acc+byN(n).mins,0);
 pop(topbar('连看路线　·　0'+(route+1)+' / 04')+`<div class="inside"><h2 id="winTitle">${h}</h2><p>${d}</p><h4>${ns.length} 组 · 共约 ${Math.floor(total/60)} 小时 ${total%60} 分钟</h4>${ns.map((n,i)=>rel(byN(n),i+1)).join('')}</div><div class="popFoot">${btn('prevR',icon('left')+'上一条路线')}${btn('nextR','下一条路线'+icon('right'))}</div>`);
}
function sources(){
 active='sources';crumbs=[];modalIds=[];
 pop(topbar('米花町放映室')+`<div class="inside help"><h2 id="winTitle">资料来源与使用说明</h2><h4>动画 · 两套集号</h4>
 <p>TV 使用日本首播编号。部分长篇拆为多集，国内平台请看“拆分”一栏。片长按 B 站目录取整。选集里可分别打开日配和中配。角色筛选看的是本篇重点，未列全体出场人物。名场面按集定位，点开可能涉及关键情节。</p>
 <div class="ref">${ext('https://www.ytv.co.jp/conan/archive/','读卖电视台事件档案 ↗')}${ext(listurl,'柯南百科集号表 ↗')}${ext('https://www.bilibili.com/bangumi/media/md28228775','B 站番剧 ↗')}${ext('https://www.detectiveconanworld.com/wiki/Anime','剧照与剧情索引 ↗')}</div>
 <h4>原作 · 38 个篇章，涉及 47 卷</h4><p>File 为连续话数。逐话入口按哔哩哔哩漫画简中目录配对，书封和日文书目来自小学馆。这里只展示有入选篇章的卷段。可试读标记来自目录，权限可能变化。这里未收录整卷漫画文件。</p>
 <div class="ref">${ext(catalogue,'哔哩哔哩漫画 ↗')}${ext('https://www.conanpedia.com/zh-hans/名侦探柯南原作漫画/单行本','单行本索引 ↗')}${ext('https://www.detectiveconanworld.com/wiki/Manga','卷号与 ISBN ↗')}${ext('https://websunday.net/work/720/','少年 Sunday ↗')}</div>
 <h4>图片与二创</h4><p>海报、宣传画和剧照版权归青山刚昌、小学馆、读卖电视台、TMS、制作委员会等相应权利人。图册标明出处与站内大图的实际像素。列表使用预览图，翻页和保存使用大图。部分剧场版采用同一构图的新版宣传图，旧版链接保留在图片详情中。视频以作者发布页为准，片单短标题方便查找，点开可见原题。B 站 18 条，YouTube 12 条，未内嵌影音。</p>
 <div class="ref">${ext('https://www.ytv.co.jp/conan/character/','人物立绘 ↗')}${ext('https://www.tms-e.co.jp/alltitles/conan/','TMS 作品库 ↗')}${ext('https://www.detectiveconanworld.com/wiki/Movies','历代剧场版 ↗')}</div>
 <h4>画册与评论</h4><p>主题画册为个人选编，画页用中文另拟标题。同一张图可能出现在不同画册中。点击「选页」或按 G 查看缩略图，用左右方向键翻页。画页上的爱心可将图片加入「收藏成册」。出版社的原版画集可从试读区打开。图片详情内有来源和原图链接。每个案件、分集或剧场版都能添加多条个人评论。新评论草稿自动保存，编辑旧评论时请点保存修改。导出备份使用 JSON 格式，可以再导入。导出文字方便直接阅读。</p><h4>浏览与保存</h4><p>图片随翻阅加载。外部播放、漫画、作者页和原图需要联网，并可能受会员、地区或登录限制。评论、收藏与进度仅保存在当前浏览器，清除网站数据会丢失记录。详情按 ← → 翻页，Esc 关闭。</p></div>`)
}
function step(d){
 if(active==='route'){change(d);return}
 const i=modalIds.indexOf(active);if(i<0||modalIds.length<2)return;
 setlist(modalIds,modalIds[(i+d+modalIds.length)%modalIds.length])
}
function change(d){route=(route+d+routes.length)%routes.length;feature();if(win.open&&active==='route')routePop()}
function toggle(k,id){
 const set=k==='like'?hearts:done;
 if(set.has(id))set.delete(id);else set.add(id);
 save();
 if(k==='like'){
  el('fcount').textContent=hearts.size;
  document.querySelectorAll('.heart').forEach(b=>{if(b.dataset.val===id)b.outerHTML=heart(id)});
  if(current==='fav')render();
 }else{
  render();
  if(win.open)win.querySelector('[data-do="mark"]').innerHTML=icon(set.has(id)?'check':'eye',16)+(set.has(id)?'已看过':'标为已看')
 }
 if(!win.open)toast(k==='like'?(set.has(id)?'已加入收藏':'已移出收藏'):(set.has(id)?'已标为看过':'已取消已看'))
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.tab){tab(b.dataset.tab);return}
 const k=b.dataset.do,v=b.dataset.val;
 switch(k){
 case 'show':show(v);break;
 case 'reset':el('query').value='';q='';render();el('query').focus();break;
 case 'clear':tab(current,true);break;
 case 'filter':typeFilter=v;render();break;
 case 'group':group=v;render();break;
 case 'sort':reverse=!reverse;render();break;
 case 'like':case 'mark':toggle(k,v);break;
 case 'nextR':change(1);break;
 case 'prevR':change(-1);break;
 case 'start':{const n=route===1?129:routes[route][4][0];crumbs=[];setlist(routes[route][4].map(v=>'tv'+v),'tv'+n);break}
 case 'route':crumbs=[];routePop();break;
 case 'close':win.close();break;
 case 'back':{const x=crumbs.pop();setlist(x.keys,x.id);break}
 case 'prev':step(-1);break;
 case 'next':step(1);break;
 case 'up':window.scrollTo(0,0);break;
 case 'sources':sources();break;
 case 'download':{
 const s=byID[v],pic=D.pics[s.photo],a=document.createElement('a');
 a.href=pic;a.download=s.title+'.webp';(reader.open?reader:win).append(a);a.click();a.remove();break
 }
 }
});
win.addEventListener('click',e=>{if(e.target===win){const x=win.getBoundingClientRect();if(e.clientX<x.left||e.clientX>x.right||e.clientY<x.top||e.clientY>x.bottom)win.close()}});
win.addEventListener('close',()=>{active='';crumbs=[];modalIds=[];win.innerHTML=''});
document.addEventListener('keydown',e=>{if(!e.isComposing&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)&&win.open&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}});
el('query').addEventListener('input',e=>{q=e.target.value.trim();render()});



const keyArt=Object.fromEntries(art.map(a=>[a.photo,a]));
const albumTab=el('albumTab'),reader=el('reader'),shelf=el('shelf');
const allMoviePosters='first.jpg mp2 mp3 m4.jpg m5.jpg m6.jpg mp7 mp8 mp9 mp10 mp11 mp12 mp13 mp14 t22img mp16 mp17 mp18 mp19 t15img t14img mp22 t12img t10img mp25 t4img t3img t2img p29real'.split(' ');
const sketchList=art.filter(x=>x.tag==='青山手绘'||x.photo==='w33x0').sort((a,b)=>a.mid-b.mid);
const sketches=sketchList.flatMap(x=>[x.photo,allMoviePosters[x.mid-1]]);
const albums=[
 ['study','青山的画笔','彩色手稿与电影海报','从《贝克街的亡灵》开始，翻开每一对手绘稿和公映海报，看看同一部电影的两种构图。','w33x0','#154967',sketches],
 ['ai','灰原的秘密','灰原哀 · 角色特辑','从雪莉到灰原，收着列车、深海，还有她在日历上和咖啡厅里不常见的样子。','t5img','#613d53','p3_0i1 t5img k5x4 k20x3 w33x0 pic1_1a t17img bkcc2 dbk0z0 xcd3_1 xbc2_0 w51x0 xbbp4_0 xbbp1_1'],
 ['ran','小兰的四季','毛利兰 · 角色特辑','把水族馆的蓝和清水寺的红放在一起。再翻一页，看看电话两端的黄昏。','pic2_1a','#8e3c32','p6_0i1 pic2_1a xba1_1 xba1_2 p6_4a k4x1 k8x3 k11x1 k17x5 k21x3 p5_2i0 xbc0_0 k23x0 dcq0z1'],
 ['winter','雪线之上','冬日 · 场景与设定','从雪山海报翻到柯南的冬装设定，再到电影的光影概念图。','t22img','#34546c','k15x0 k15x2 k15x11 k15x12 k28x0 k28x4 k28x12 t2img k22x12 ex29z20 k25x9 k25x12 xca3_0 xca3_2'],
 ['plain','没有片名的银幕','无字海报 · 全画幅','卸下标题和上映日期，从人物背后看看这座城市。最后几幅宽画建议用单页看。','k6x3','#613e2f',art.filter(x=>x.tag==='无字版').map(x=>x.photo)],
 ['cafe','米花町的休息日','咖啡厅 · 联名插画','从复古条纹到深蓝礼服，按年份看五次咖啡厅约会，最后去逛一场纪念展。','xce2_0','#246255','xbc2_0 xbc0_0 w51x0 p5_2i0 p5_0i0 xbd1_0 xbd0_0 w41m0 xce2_0 p4_0i1'],
 ['movies','从摩天楼到公路','M01–M29 · 电影海报','按上映顺序排好 29 部剧场版。翻到你第一次在电影院看柯南的那一年。','first.jpg','#1a334f',allMoviePosters],
 ['cover','从封面读起','书影 · 画集与杂志','把两版插画全集并排放好，再翻到角色图鉴、灰原日历与手册封面。','bkaa2','#674731','bkaa0 bkaa2 bkcc1 xca3_0 bkcc2 dbk0z0 xcd3_1 xbbp4_0'],
 ['all','全图漫游','整本连读','全部海报、手绘稿和宣传画都在这一本。可从上次合上的那一页接着读。','k27x4','#38475b',art.map(x=>x.photo)]
].map(([key,title,kicker,desc,cover,tint,files],idx)=>({key,title,kicker,desc,cover,tint,num:idx+1,pages:(Array.isArray(files)?files:files.split(' ')).map(f=>keyArt[f])}));
const publications=[
 ['g3_pres0im','灰原哀秘密档案','角色专册 · 灰原哀 / 宫野志保','收着她冷冷的眼神、半月眼和偶尔露出的笑。还有电视篇、特别篇和电影里的出场故事。'],
 ['g3_pres1im','工藤新一与毛利兰秘密档案','双人专册 · 新一与小兰','新一短暂回归、小兰险些识破身份的片段，还有两人的服装图鉴。可以和《小兰的来信》一起翻。'],
 ['bkaa2','青山刚昌的彩色插画全集','1994–2025 · 增订版','最适合从头慢慢翻的一本。除了《周刊少年 Sunday》封面与彩页，还收录活动、联名绘图和杂志未刊插画。'],
 ['bkcc1','角色视觉图鉴','2024 修订版 · 电视动画','想看动画造型和人物关系时选这本。收录超过 140 位角色、主题故事导览和声优访谈。'],
 ['xca3_0','零的执行人','原画与设定资料集','如果你喜欢还看得见铅笔线条的画面，试试这本。可以从动作原画看到镜头分镜。'],
 ['g3_pres4im','灰原哀精选集 · 上卷','原作漫画精选 · 灰原篇','想从黑白线稿里看小哀最初的样子，可以从这本读起。和动画彩漫对照，留意她说话前的小表情。'],
 ['g3_pres5im','黑铁的鱼影 · 上卷','剧场版动画彩漫 · M26','把八丈岛的电影镜头拆成一格格彩漫。如果喜欢《八丈岛的来信》里甲板上的镜头，可以从这里接着读。'],
 ['bkcc2','来自黑衣组织的女子／与黑衣组织的再会','灰原篇 · 动画彩漫','把灰原初登场和雪夜重逢排成彩色漫画，适合对着 TV 129 和 TV 176–178 回看。']
];
const secondShelf=[["summer","花火散场以前","夏祭 · 浴衣与烟花","先跟着气球去逛夜市，翻过两对浴衣单人画，再去看新一和小兰眼里的同一朵烟花。","g3_j180","#614067",["g3_j179","g3_j180","g3_j181","g3_j182","g3_t4b9","g3_t4b11","g3_t6b12","g3_t9b7","g3_t4b8","g3_t4b10","g3_tm4","g3_j256"],"四季 人物"],["haibara","灰原的另一面","灰原哀 · 志保与小哀","从实验室里的宫野志保，看到被步美抱住的灰原。最喜欢这一册里她来不及藏起来的笑。","g3_j96","#754655",["g3_j96","g3_t1b29","g3_t1b6","g3_t2b14","g3_t1b12","g3_t4b17","g3_t3b0","g3_t4b18","g3_t5b16","g3_t5b17","g3_t3b4","g3_t8b9","g3_t3b5","g3_pres0im"],"人物"],["letters","小兰的来信","毛利兰 · 新一与小兰","并排看同一阵风里的两个人。中间穿插小兰出手的瞬间，最后把故事停在小兰的笑容上。","g3_t1b14","#794e64",["g3_t1b16","g3_t1b14","g3_t4b2","g3_t4b6","g3_t4b5","g3_t5b19","g3_t1b30","g3_t9b6","g3_t9b2","g3_t9b3","g3_j59","g3_j189","g3_pres1im","g3_t5b18"],"人物"],["glass","彩窗里的侦探","彩绘玻璃 · 徽章与肖像","这本适合放大看。顺着彩窗上的金线找人，再把左右两面画廊接在一起。","g3_j68","#754323",["g3_j57","g3_j68","g3_j85","g3_j86","g3_j167","g3_j174","g3_j266","g3_j172","g3_j175","g3_j73","g3_j63","g3_j79"],"群像"],["shadow","灯灭之后","黑衣组织 · 雪莉与追踪者","把线索从药盒一路追到钢梯上。这里有雪莉和贝尔摩德的晚装，也有柯南与灰原背靠背的时候。","g3_j76","#443b60",["g3_j158","g3_j261","g3_j76","g3_pres4im","g3_t8b2","g3_t8b3","g3_t3b6","g3_t3b7","g3_j72","g3_j191","g3_j80","g3_j67"],"推理 人物"],["moon","月下追逐","柯南与基德 · 扑克牌与白鸽","同一张扑克牌在两幅画里飞向不同方向。看完夜里的交锋，再到向日葵田里找他们。","g3_j190","#265071",["g3_j64","g3_j82","g3_j190","g3_t1b20","g3_j70","g3_j178","g3_j163","g3_j161","g3_rt2019i5","g3_j92"],"推理"],["white","雪落在镜片上","雪国 · 电影美术与剧照","从《沉默的15分钟》的木屋出发，跟着柯南翻过长野的雪山。末尾有两幅特别的影碟插画。","g3_h28x15","#305574",["g3_h15x21","g3_h15x24","g3_h15x29","g3_h28x17","g3_h28x19","g3_h28x27","g3_h28x35","g3_h28x36","g3_h28x38","g3_h28x34","g3_h28x43","g3_h28x25","g3_h28x13","g3_h28x14","g3_h28x15","g3_h28x16"],"四季 剧场版"],["pacific","八丈岛的来信","柯南、小兰与灰原 · 剧照","挑了《黑铁的鱼影》里动作戏之间的片刻。手里的热饮、海面上的风，还有小兰紧紧抱住灰原的那个黄昏。","g3_pres5im","#176276",["g3_h26x23","g3_h26x25","g3_h26x26","g3_h26x27","g3_h26x28","g3_h26x29","g3_h26x30","g3_h26x31","g3_h26x20","g3_h26x21","g3_rt2023og","g3_pres5im"],"人物 剧场版"],["escape","逃出米花町","实景解谜 · 历届主视觉","从红黑色的东方快车到雪山上的无线电。这是一叠真实举办过的联动解谜活动海报，最推荐机关馆和四宝馆。","g3_rt2024i0","#72503a",["g3_rt2014i6","g3_rt2015og","g3_rt2020i38","g3_rt2017i0","g3_rt2018i1","g3_rt2020i41","g3_rt2024i33","g3_rt2024i34","g3_rt2024i35","g3_rt2024i0","g3_rt2025i0","g3_rtci0","g3_rt2026i0","g3_rt2026og"],"推理"],["duet","女孩们的约定","小兰与灰原 · 双人画与节日","小兰和灰原当起魔术师，又在甜品桌两端对坐。最后翻到一场冬日聚会，记得找戴圣诞帽的柯南。","g3_t7b0","#9b4243",["g3_t7b0","g3_t7b2","g3_t7b1","g3_c9x84","g3_t11b5","g3_t1b27","g3_t9b18","g3_t11b8","g3_t11b6","g3_t11b9","g3_t11b18","g3_c8x83"],"人物 四季"],["wardrobe","侦探的衣帽间","柯南 · 电视动画影碟封绘","从西装短裤到道服，从滑板到料理机。每一页都是同一个柯南，偏偏没有两天穿得一样。","g3_f27v7","#207078",["g3_f30v1","g3_f30v3","g3_f27v2","g3_f27v7","g3_f30v6","g3_f30v8","g3_f30v4","g3_f30v9","g3_f31v4","g3_f31v5","g3_f27v8","g3_f31v9"],"人物"],["days","书封里的四季","青山刚昌 · 漫画封面","让柯南带你过一年。从樱花小径翻到海边和花火大会，最后收在巧克力与雪场。","g3_v67","#366e68",["g3_v87","g3_v96","g3_v17","g3_v92","g3_v31","g3_v77","g3_v67","g3_v40","g3_v14","g3_v107","g3_v89","g3_v64","g3_v10","g3_v50","g3_v33","g3_v84"],"四季 原画与书封"],["holmes","小侦探的远行","青山刚昌 · 帽子与道具","礼帽、斗篷、制服与火车。把不同卷里的小道具连起来，给柯南设计一趟伦敦往返之旅。","g3_v1","#76472c",["g3_v1","g3_v72","g3_v2","g3_v3","g3_v4","g3_v7","g3_v8","g3_v16","g3_v22","g3_v23","g3_v25","g3_v26","g3_v34","g3_v71","g3_v41","g3_v42"],"推理 原画与书封"],["year","三十周年纪念号","读卖电视台 · 纪念插画","新一与柯南换上礼服，孩子们追过樱花和梅雨。翻到最后，把侦探交还给蓝天和足球场。","g3_yt60","#38647c",["g3_yt4","g3_yt5","g3_yt38","g3_yt97","g3_yt19","g3_yt43","g3_yt54","g3_yt60"],"群像 四季"]];
const originalGroups=['原画与书封 剧场版','人物','人物','四季 剧场版','剧场版','群像','剧场版','原画与书封',''];
albums.forEach((b,i)=>{b.genre=originalGroups[i]});
for(const [key,title,kicker,desc,cover,tint,files,genre] of secondShelf){
 albums.push({key,title,kicker,desc,cover,tint,genre,pages:files.map(k=>keyArt[k]),num:albums.length+1,recent:true});
}
const allBooks=[...albums.filter(a=>a.recent),...albums.filter(a=>!a.recent)];
const newPrints=art.filter(x=>x.id.startsWith('g3_'));
const roleCollections={'江户川柯南':'柯','灰原哀':'哀','毛利兰':'兰'};
function favoritesArt(){return [...hearts].map(id=>byID[id]).filter(o=>o?.type==='art')}
let shelfGroup='全部',overview=false;
const sameGroup=a=>shelfGroup==='全部'||(shelfGroup==='本次新增'?a.recent:a.genre.split(' ').includes(shelfGroup));
function shelfMarkup(){
 const total=favoritesArt().length,chosen=allBooks.filter(sameGroup);
 const nav=['全部','本次新增','人物','四季','推理','群像','原画与书封','剧场版'].map(n=>btn('shelfGroup',n,'chip'+(shelfGroup===n?' on':''),n)).join('');
 const favourite=btn('readalbum',icon('heart',16)+' 收藏成册'+(total?' · '+total:''),'likedBook','likedArt');
 const hand=Object.entries(roleCollections).map(([title,r])=>btn('readalbum',title,'actorBook',title)).join('');
 const body=chosen.map(a=>{
 const n=savedPage(a);
 return `<button class="volume" data-do="readalbum" data-val="${a.key}" style="--shade:${a.tint}"><span class="vcover">${img(a.cover,a.title)}</span><span class="vtext"><span class="ed">VOL. ${String(a.num).padStart(2,'0')}　/　${a.pages.length} 页${a.recent?'<span class="freshBook">新</span>':''}</span><strong>${a.title}</strong><span class="kik">${a.kicker}</span><span class="description">${a.desc}</span><span class="continue">${n?'续读第 '+(n+1)+' 页':'翻开画册'} ${icon('right',15)}</span></span></button>`
 }).join('');
 return `<div class="introAlbums"><div><h2>米花町画册 <small>${albums.length} 本 · ${art.length} 张图</small></h2><p>这次新收了 ${newPrints.length} 张图，编成 ${secondShelf.length} 本。点封面翻阅，合上时会记住页码。</p></div><div class="byrole"><span>按人物翻</span>${hand}${favourite}</div></div>
 <div class="bookgroups">${nav}</div><div class="bookshelf">${body}</div>
 <div class="afterShelf">想看小学馆出版的角色专册？${btn('artMode','去原版书架试读 '+icon('right',15),'source','press')}</div>`
}
function resolveBook(key){
 if(key==='selection')return {key,title:'选中的画页',pages:subset.slice()};
 if(key==='likedArt')return {key,title:'收藏成册',pages:favoritesArt()};
 if(Object.hasOwn(roleCollections,key))return {key,title:key+' · 个人影集',pages:[...newPrints,...art.slice(0,art.length-newPrints.length)].filter(x=>x.tags.includes(roleCollections[key]))};
 if(key==='random'){const pick=allBooks.filter(a=>sameGroup(a)&&a.key!=='all');return pick[Math.floor(Math.random()*pick.length)]}
 return albums.find(x=>x.key===key);
}
function paintOverview(){
 const here=zoomPage??leaf,idx=opened.pages;
 const header=`<div class="foliohead"><div class="foliotitle">${icon('manga',20)}<h2 id="bookheading">${opened.title} · ${idx.length} 页</h2></div><div class="folioactions">${btn('browsePages','回到画册','folioMode')}${bookControl('shutBook','合上画册','x')}</div></div>`;
 reader.innerHTML=header+`<div class="thumbnailGrid">${idx.map((s,j)=>`<button data-do="jumpSheet" data-val="${j}" class="slideTile ${here===j?'now':''}">${img(s.photo,s.title)}<span><em>${String(j+1).padStart(2,'0')}</em>${esc(s.title)}</span></button>`).join('')}</div>`;
 hydrate(reader);
 const tile=reader.querySelector('.now');tile?.focus({preventScroll:true});
 if(tile){const parent=tile.parentElement;parent.scrollTop=tile.offsetTop-(parent.clientHeight-tile.offsetHeight)/2}
}

let artMode='albums',opened=null,leaf=0,single=false,zoomPage=null,wide=matchMedia('(min-width: 760px)'),startSwipe=null,panZoom=false,fullByBook=false;
function savedPage(a){
 try{const v=parseInt(localStorage.getItem('beika_page_'+a.key),10);return v>0&&v<a.pages.length?v:0}catch{return 0}
}
function gallery(){
 const st=current==='art',panel=st&&artMode!=='pictures';albumTab.hidden=!st;shelf.hidden=!panel;
 ['topRow','note','filters','notice','grid'].forEach(i=>el(i).hidden=panel);
 if(panel)el('empty').hidden=true;
 if(!st)return;
 albumTab.innerHTML=`<div class="booktabs">${[['albums','主题画册'],['pictures','全部图片 · '+art.length],['press','原版画集试读']].map(([k,v])=>btn('artMode',v,k===artMode?'selected':'',k)).join('')}</div>`+
 (panel?btn('readalbum',icon('manga')+' 随手翻一本','randomBook','random'):btn('readalbum',icon('manga')+' 翻阅筛选结果','randomBook','selection'));
 if(!panel)return;
 if(artMode==='press'){
  shelf.innerHTML=`<h2>小学馆原版书架</h2><p>从出版社公开的日文样页开始翻。前五本是角色专册、画集和设定资料，后三本是漫画。点封面联网试读。</p><div class="pressgrid">${publications.map(([id,title,info,desc])=>{
   const x=keyArt[id];
   return `<article>${ext(x.trial,img(id,title),'pressbook')}<div><small>${info}</small><h3>${title}</h3><p>${desc}</p><div class="row">${ext(x.trial,'官方试读 ↗','btn')}${ext(x.source,'出版页 ↗','source')}</div></div></article>`
  }).join('')}</div>`
 }else{
  shelf.innerHTML=shelfMarkup();
 }
 hydrate(shelf)
}
function rememberPage(){
 if(!opened||opened.key==='selection')return;
 try{localStorage.setItem('beika_page_'+opened.key,String(zoomPage??leaf));if(wide.matches)localStorage.setItem('beika_mode_'+opened.key,single?'one':'two')}catch{}
}
function openAlbum(key){
 if(key==='selection'&&!subset.length){toast('先选出想看的图片');return}
 const next=resolveBook(key);
 if(!next?.pages.length){toast(key==='likedArt'?'先点画页上的爱心，就能把喜欢的图收成一本。':'当前没有可翻阅的图片');return}
 opened=next;overview=false;
 single=!wide.matches||['cafe','white','pacific','glass','moon'].includes(opened.key);
 if(wide.matches){try{const last=localStorage.getItem('beika_mode_'+opened.key);if(last)single=last==='one'}catch{}}
 leaf=savedPage(opened);zoomPage=null;paintBook();if(!reader.open)reader.showModal();reader.querySelector('[data-do=shutBook]').focus({preventScroll:true});
}
function bookControl(action,caption,iconname){return `<button data-do="${action}" aria-label="${caption}" title="${caption}">${icon(iconname,20)}</button>`}
function paintBook(){
 if(!opened)return;
 if(overview){paintOverview();return}
 const len=opened.pages.length,one=single||!wide.matches,mode=one?1:2;
 leaf=Math.min(Math.max(0,leaf),len-1);if(mode===2)leaf-=leaf%2;
 const pageSpan=opened.pages.slice(leaf,leaf+mode),isZoom=zoomPage!==null;
 const here=isZoom?zoomPage:leaf;
 const head=`<div class="foliohead"><div class="foliotitle">${icon('manga',20)}<h2 id="bookheading">${opened.title}</h2></div>
 <div class="folioactions">${btn('browsePages',icon('list',17)+' 选页','pageBrowse')}${isZoom?btn('returnRead','回到画册','folioMode'):wide.matches?btn('mode',one?'双页阅读':'单页阅读','folioMode'):''}${document.fullscreenEnabled?bookControl('fullBook',document.fullscreenElement?'退出全屏':'全屏阅读','expand'):''}${bookControl('shutBook','合上画册','x')}</div></div>`;
 const page=(s,n)=>`<div class="leaf"><button class="plate" data-do="zoomPic" data-val="${n}" aria-label="放大${esc(s.title)}">${img(s.photo,s.title)}</button><div class="legend"><div class="pageinfo"><small>${esc(s.series||s.tag)}</small><h3>${esc(s.title)}</h3></div><div class="row">${heart(s.id)}${btn('download',icon('save',17)+'<span class="sr">保存图片</span>','folioSave',s.id)}</div></div><div class="pageno">${String(n+1).padStart(2,'0')}</div></div>`;
 const y=opened.pages[here];
 const content=isZoom?`<div class="magnified"><div class="panarea"><button data-do="panZoom" title="再点一下，放大看细节" class="panButton">${img(y.photo,y.title)}</button></div><div class="magnote"><div><strong>${esc(y.title)}</strong> <small class="pixelSize">${esc(y.wh)} px</small><p>${esc(y.desc)}</p></div><div class="row">${heart(y.id)}${btn('download',icon('save',16)+' 保存','',y.id)}${y.trial?ext(y.trial,'试读 ↗'):''}${ext(y.orig,'原图 ↗')}${ext(y.source,'出处 ↗')}</div></div></div>`:
 `<div class="spread ${pageSpan.length===1?'one':''}">${pageSpan.map((x,i)=>page(x,leaf+i)).join('')}</div>`;
 const endNo=Math.min(len,leaf+mode);
 reader.innerHTML=head+content+`<div class="foliobar"><button data-do="previousSheet" aria-label="上一页" ${here===0?'disabled':''}>${icon('left',19)}<span>上一页</span></button><div class="folioProgress"><div class="jump"><label for="jumpTo">${isZoom||pageSpan.length===1?here+1:(leaf+1)+'–'+endNo} / ${len} 页　⌄</label><select id="jumpTo" aria-label="跳转画页">${opened.pages.map((s,n)=>`<option value="${n}" ${n===here?'selected':''}>${n+1} · ${esc(s.title)}</option>`).join('')}</select></div><input id="rangeTo" type="range" min="1" max="${len}" value="${here+1}" aria-label="画册进度"></div><button data-do="nextSheet" aria-label="下一页" ${(isZoom?here===len-1:endNo===len)?'disabled':''}><span>下一页</span>${icon('right',19)}</button></div>`;
 hydrate(reader);reader.scrollTop=0;rememberPage()
}
function goPage(i){
 if(i<0||i>=opened.pages.length)return;
 if(zoomPage!==null)zoomPage=i;
 leaf=i;paintBook()
}
function turnPage(n){
 const one=zoomPage!==null||single||!wide.matches;
 goPage((zoomPage??leaf)+(one?1:2)*n)
}
async function shut(){
 if(fullByBook&&document.fullscreenElement)await document.exitFullscreen().catch(()=>{});
 reader.close()
}
reader.addEventListener('change',e=>{if(e.target.id==='jumpTo')goPage(+e.target.value);if(e.target.id==='rangeTo')goPage(+e.target.value-1)});
reader.addEventListener('touchstart',e=>{startSwipe=e.touches.length===1&&e.target.closest('.spread,.magnified')&&!reader.querySelector('.enlarged')?e.touches[0]:null},{passive:true});
reader.addEventListener('touchend',e=>{if(startSwipe&&e.changedTouches.length){const a=e.changedTouches[0],dx=a.clientX-startSwipe.clientX;if(Math.abs(dx)>54&&Math.abs(dx)>Math.abs(a.clientY-startSwipe.clientY)*1.6)turnPage(dx<0?1:-1)}startSwipe=null},{passive:true});
reader.addEventListener('cancel',e=>{if(overview){e.preventDefault();overview=false;paintBook();return}if(zoomPage!==null){e.preventDefault();zoomPage=null;paintBook()}});
reader.addEventListener('close',()=>{if(fullByBook&&document.fullscreenElement)document.exitFullscreen().catch(()=>{});fullByBook=false;reader.innerHTML='';opened=null;zoomPage=null;if(current==='art'&&artMode==='albums')gallery()});
wide.addEventListener('change',()=>{if(reader.open)paintBook()});
document.addEventListener('keydown',e=>{
 if(!reader.open||/SELECT|INPUT/.test(e.target.tagName))return;
 if(e.key.toLowerCase()==='g'&&!e.ctrlKey&&!e.metaKey&&!e.altKey){overview=!overview;paintBook();return}
 if(overview)return;
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();turnPage(e.key==='ArrowRight'?1:-1)}
 if(e.key==='Home'||e.key==='End'){e.preventDefault();goPage(e.key==='Home'?0:opened.pages.length-1)}
});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const a=b.dataset.do,v=b.dataset.val;
 switch(a){
 case 'shelfGroup':shelfGroup=v;gallery();break;
 case 'browsePages':overview=!overview;paintBook();break;
 case 'jumpSheet':overview=false;goPage(+v);break;
 case 'artMode':artMode=v;render();el('albumTab').scrollIntoView({block:'start'});break;
 case 'readalbum':openAlbum(v);break;
 case 'shutBook':shut();break;
 case 'mode':single=!single;paintBook();break;
 case 'zoomPic':leaf=zoomPage=+v;paintBook();break;
 case 'panZoom':{
  const area=b.parentElement, pic=b.querySelector('img');
  if(!pic.naturalWidth)break;
  const large=b.classList.toggle('enlarged');
  b.title=large?'还原大小':'再点一下，放大看细节';
  if(large){
   const wide=pic.naturalWidth, high=pic.naturalHeight;
   const fit=Math.min(1,area.clientWidth/wide,area.clientHeight/high);
   b.style.setProperty('--viewWidth', Math.round(wide*Math.max(1,fit*1.25))+'px');
   area.scrollTo((area.scrollWidth-area.clientWidth)/2,(area.scrollHeight-area.clientHeight)/2);
  }else area.scrollTo(0,0);
  break;
 }
 case 'returnRead':leaf=zoomPage;zoomPage=null;paintBook();break;
 case 'fullBook':fullByBook=!document.fullscreenElement;(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).then(()=>{if(reader.open)paintBook()}).catch(()=>{});break;
 case 'previousSheet':turnPage(-1);break;
 case 'nextSheet':turnPage(1);break;
 }
});

const noteNS='beika_private_v2_';
const records=new Map(),notStored=new Set();

const isTopic=id=>typeof id==='string'&&Object.hasOwn(byID,id)&&['tv','film'].includes(byID[id].type);
const noteKey=()=>Date.now().toString(36)+'_'+Math.random().toString(36).slice(2,12);
const timeStamp=t=>new Date(t).toLocaleString('zh-CN',{year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false});
const labelsFor=s=>s.type==='film'?['剧场版 M'+s.n]:[(s.parts.length>1?'整案 · ':'')+'TV '+s.jp,...(s.parts.length===1?[]:s.parts.map((a,i)=>{
 const jp=s.jp.split('–'),single=jp.length===1;
 const normal=+jp.at(-1)-s.n+1===s.parts.length;
 return 'TV '+(normal?s.n+i:single?s.n:Math.floor(s.n+i/2))+' · 拆分 '+a.i
}))];
function validate(r){
 return !!r&&isTopic(r.topic)&&typeof r.key==='string'&&/^[a-z0-9_]{5,64}$/i.test(r.key)&&typeof r.text==='string'&&r.text.length<=100000&&typeof r.draft==='boolean'&&Number.isInteger(r.pos)&&!!labelsFor(byID[r.topic])[r.pos]&&Number.isSafeInteger(r.time)&&r.time>0&&r.time<8640000000000000
}
function bootstrapNotes(){
 try{for(let i=0;i<localStorage.length;i++){
  const k=localStorage.key(i);if(!k?.startsWith(noteNS))continue;
  try{const r=JSON.parse(localStorage.getItem(k));if(validate(r)&&noteNS+r.key===k)records.set(r.key,r)}catch{}
 }}catch{}
}
bootstrapNotes();
function writeNote(r){
 records.set(r.key,r);
 try{localStorage.setItem(noteNS+r.key,JSON.stringify(r));notStored.delete(r.key);return true}catch{notStored.add(r.key);return false}
}
function eraseNote(key){
 try{localStorage.removeItem(noteNS+key)}catch{if(!notStored.has(key))return false}
 records.delete(key);notStored.delete(key);return true;
}
const notesFor=topic=>[...records.values()].filter(r=>!topic||r.topic===topic).sort((a,b)=>b.time-a.time);
const pencil=()=>icon('pencil',15);
function commentaryCount(id){
 const l=notesFor(id),n=l.filter(x=>!x.draft).length;
 return n?'评论 '+n:l.length?'续写草稿':'写评论'
}
const commentButton=id=>btn('writeComment',pencil()+commentaryCount(id),'writeButton',id);
function refreshBadges(){
 document.querySelectorAll('.writeButton').forEach(b=>b.innerHTML=pencil()+commentaryCount(b.dataset.val));
 const count=[...records.values()].filter(x=>!x.draft).length;
 el('myNotes').innerHTML=icon('comment',17)+'我的评论'+(count?' · '+count:records.size?' · 有草稿':'');
}
function noteArticle(r,archive=false){
 const s=byID[r.topic];
 return `<article class="entry" data-record="${r.key}"><div class="entryHead"><span>${r.draft?'<b>草稿</b>　':''}${archive?esc(s.title)+'　':''}${labelsFor(s)[r.pos]}</span><time>${timeStamp(r.time)}</time></div><div class="reviewText">${esc(r.text)}</div><div class="entryButtons">${archive?btn('openEntry','回到本集 '+icon('right',14),'',r.key):''}${btn('editEntry',pencil()+(r.draft?'续写':'编辑'),'',r.key)}${btn('askDrop','删除','',r.key)}</div></article>`;
}
function notePanel(s,editKey){
 const l=notesFor(s.id),item=editKey?records.get(editKey):l.find(r=>r.draft);
 const editing=item&&!item.draft;
 const others=l.filter(r=>r!==item);
 return `<section class="commentbox" data-topic="${s.id}" data-id="${item?.key||''}" data-rev="${item?.time||0}"><div class="commentTop"><h4>${icon('comment',17)} ${editing?'编辑评论':'我的评论'}</h4><select id="noteTarget" aria-label="选择评论集数">${labelsFor(s).map((x,i)=>`<option value="${i}" ${i===(item?.pos||0)?'selected':''}>${x}</option>`).join('')}</select></div>
 <textarea id="noteText" aria-label="私人评论" maxlength="100000" rows="3" placeholder="记下喜欢的镜头、当时的猜想，或这一次重看的感受……">${esc(item?.text||'')}</textarea>
 <div class="commentBottom"><small id="noteMsg" role="status">${notStored.size?'浏览器未能保存，请导出评论备份':editing?'点击保存修改后生效':item?'已恢复本地草稿':'不公开 · 草稿自动保存在此浏览器'}</small><div class="row">${editing?btn('cancelEdit','取消'):''}${btn('postNote',editing?'保存修改':'添加评论','btn')}</div></div>
 <div id="entries">${others.map(r=>noteArticle(r)).join('')}</div></section>`
}
function syncDraft(){
 const p=win.querySelector('.commentbox');if(!p)return;
 const text=el('noteText').value,id=p.dataset.id,old=records.get(id);
 if(old&&!old.draft)return;
 if(!text){if(id&&eraseNote(id)){p.dataset.id='';p.dataset.rev=0}el('noteMsg').textContent='不公开 · 草稿自动保存在此浏览器';refreshBadges();return}
 const note={key:id&&old?.time===+p.dataset.rev?id:noteKey(),topic:p.dataset.topic,pos:+el('noteTarget').value,text,time:Date.now(),draft:true};
 p.dataset.id=note.key;p.dataset.rev=note.time;
 el('noteMsg').textContent=writeNote(note)?'草稿已保存在此浏览器':'仅在本次打开期间可用，请导出备份';
 refreshBadges()
}
function focusEditor(){
 const p=win.querySelector('.commentbox');if(!p)return;
 p.scrollIntoView({block:'center'});el('noteText').focus({preventScroll:true});el('noteText').setSelectionRange(el('noteText').value.length,el('noteText').value.length)
}
function refreshPanel(key,msg){
 const p=win.querySelector('.commentbox');if(p){
  p.outerHTML=notePanel(byID[p.dataset.topic],key);
  if(msg)el('noteMsg').textContent=msg;
 }
 refreshBadges()
}
function commit(){
 const p=win.querySelector('.commentbox');if(!p)return;
 const topic=p.dataset.topic,text=el('noteText').value.trim(),id=p.dataset.id,old=records.get(id);
 if(!text){el('noteMsg').textContent='写点内容再保存吧';el('noteText').focus();return}
 const useId=id&&old&&old.time===+p.dataset.rev;
 const r={key:useId?id:noteKey(),text,topic,time:Date.now(),draft:false,pos:+el('noteTarget').value};
 const ok=writeNote(r);
 refreshPanel(null,!ok?'暂存于本页，请及时导出备份':old&&!old.draft?(useId?'修改已保存':'保留了另一处的编辑，本次修改另存为一条评论'):'评论已保存在此浏览器');
 if(active==='notes')listNotes();
}
function listNotes(){
 const query=el('noteFind')?.value.trim().toLowerCase()||'';
 const found=notesFor().filter(r=>[r.text,byID[r.topic].title,labelsFor(byID[r.topic])[r.pos],r.draft?'草稿':''].join(' ').toLowerCase().includes(query));
 const n=notesFor().filter(r=>r.draft).length;
 el('notecount').textContent=`${records.size-n} 条评论 · ${n} 份草稿`;
 el('notelist').innerHTML=found.length?found.map(r=>noteArticle(r,true)).join(''):`<div class="noNotes">${query?'没有找到相关评论。':'在动画或剧场版卡片上点「写评论」，就能在这里回顾。'}</div>`;
}
function noteArchive(){
 active='notes';modalIds=[];crumbs=[];
 pop(topbar('本地观影手记')+`<div class="inside archive"><div class="row2"><h2 id="winTitle">我的评论</h2><span id="notecount"></span></div>
 <p>评论只保存在当前浏览器中，换设备或清理浏览数据前，请先导出备份。导入会合并评论并保留不同版本。</p>
 <div class="actions">${btn('exportNotes',icon('save',16)+' 导出备份','btn')}${btn('importNotes','导入备份','btn soft')}${btn('exportMD','导出文字','btn soft')}</div>
 <input hidden type="file" accept=".json,application/json" id="importfile"><label class="search">${icon('search',16)}<input id="noteFind" type="search" aria-label="搜索评论" placeholder="搜标题、集号或评论内容"></label>
 <small id="noteFeedback" role="status">${notStored.size?'有评论尚未写入浏览器，请及时导出。':''}</small><div id="notelist"></div></div>`);
 listNotes()
}
function downloadText(name,text,mime){
 const blobUrl=URL.createObjectURL(new Blob([text],{type:mime})),a=document.createElement('a');a.href=blobUrl;a.download=name;win.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(blobUrl),15000);
}
function downloadNotes(md){
 const z=notesFor().map(r=>({...r,title:byID[r.topic].title,episode:labelsFor(byID[r.topic])[r.pos]}));
 if(!z.length){el('noteFeedback').textContent='还没有要导出的评论。';return}
 const name='米花町放映室-我的评论-'+new Date().toISOString().slice(0,10);
 if(md)downloadText(name+'.txt','\uFEFF'+z.map(x=>[x.title+'　'+x.episode+(x.draft?'（草稿）':''),timeStamp(x.time),x.text].join('\r\n')).join('\r\n\r\n────────────────\r\n\r\n'),'text/plain;charset=utf-8');
 else downloadText(name+'.json',JSON.stringify({format:'beika-comments-v1',notes:z},null,2),'application/json');
}
async function restore(file){
 if(!file)return;
 const report=el('noteFeedback');
 try{
  if(file.size>18000000)throw Error('size');
  const z=JSON.parse(await file.text());
  if(z?.format!=='beika-comments-v1'||!Array.isArray(z.notes)||z.notes.length>20000||!z.notes.every(validate))throw Error();
  const sign=x=>JSON.stringify([x.topic,x.pos,x.text,x.time,x.draft]);
  const known=new Set(notesFor().map(sign));let count=0;
  for(const x of z.notes){
   if(known.has(sign(x)))continue;
   const {key,text,time,draft,pos,topic}=x;
   writeNote({key:records.has(key)?noteKey():key,text,time,draft,pos,topic});known.add(sign(x));count++;
  }
  report.textContent=`已导入 ${count} 条记录，跳过 ${z.notes.length-count} 条重复记录。${notStored.size?'浏览器空间不足，请导出备份。':''}`;
  if(active==='notes'){el('noteFind').value='';listNotes()}refreshBadges()
 }catch{report.textContent='请选用本页「导出备份」生成的 JSON 文件。'}
}
function openForNotes(id,key){
 if(!isTopic(id))return;
 if(win.open){crumbs=[];setlist([id],id)}else show(id);
 if(key)refreshPanel(key);focusEditor();
}
win.addEventListener('input',e=>{
 if(e.target.id==='noteText'||e.target.id==='noteTarget')syncDraft();
 if(e.target.id==='noteFind')listNotes()
});
win.addEventListener('change',e=>{if(e.target.id==='importfile'){restore(e.target.files[0]);e.target.value=''}});
win.addEventListener('keydown',e=>{if(e.target.id==='noteText'&&!e.isComposing&&(e.metaKey||e.ctrlKey)&&e.key==='Enter'){e.preventDefault();commit()}});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const a=b.dataset.do,v=b.dataset.val,r=records.get(v);
 switch(a){
 case 'writeComment':openForNotes(v);break;
 case 'postNote':commit();break;
 case 'cancelEdit':refreshPanel();break;
 case 'notes':noteArchive();break;
 case 'openEntry':if(r){openForNotes(r.topic);win.querySelector('[data-record="'+v+'"]')?.scrollIntoView({block:'center'})}break;
 case 'editEntry':if(r){if(active==='notes')openForNotes(r.topic,v);else{refreshPanel(v);focusEditor()}}break;
 case 'askDrop':b.parentElement.innerHTML=`<span>删除这条记录？</span>${btn('cancelDrop','保留','',v)}${btn('dropEntry','确认删除','warning',v)}`;break;
 case 'cancelDrop':if(r)b.closest('.entry').outerHTML=noteArticle(r,active==='notes');break;
 case 'dropEntry':if(!eraseNote(v)){b.textContent='未能删除，请重试';break}if(active==='notes')listNotes();else b.closest('.entry')?.remove();refreshBadges();break;
 case 'exportNotes':downloadNotes(false);break;
 case 'exportMD':downloadNotes(true);break;
 case 'importNotes':el('importfile').click();break;
 }
});
window.addEventListener('storage',e=>{
 if(!e.key?.startsWith(noteNS))return;
 const key=e.key.slice(noteNS.length);
 try{const v=JSON.parse(e.newValue);if(v===null)records.delete(key);else if(validate(v)&&v.key===key)records.set(key,v);refreshBadges();if(active==='notes')listNotes()}catch{}
});

win.addEventListener('close',()=>{if(current==='tv'&&(typeFilter==='写过评论'||q))render()});

function initialTab(){
 const section=location.hash.slice(1);
 return Object.hasOwn(tabs,section)?section:'tv';
}
feature();tab(initialTab());
window.addEventListener('hashchange',()=>{
 if(win.open)win.close();
 if(reader.open)reader.close();
 tab(initialTab());
});
