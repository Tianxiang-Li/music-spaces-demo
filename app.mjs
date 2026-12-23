import {rooms,items,slots,at,book,example,free,checkout,giveBack,scopes,consecutive,openRooms,organizer,matches,cancelBooking} from './model.mjs'
import {floorMap,locator} from './map.mjs'
const $=q=>document.querySelector(q), dialog=$('dialog')
const key='music-spaces-v1'
let state=example(),zh=false,day=0,slot=4,room='A01',filter='',search='',timer
try{state=JSON.parse(localStorage.getItem(key))||state;zh=localStorage.getItem(key+'-lang')==='zh'}catch{}
const t=(a,b)=>zh?b:a, name=r=>zh?r.zh:r.en
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const btn=(action,label,cls='',attr='')=>`<button type="button" data-action="${action}" class="${cls}" ${attr}>${label}</button>`
const opt=(v,label,picked)=>`<option value="${v}" ${picked?'selected':''}>${label}</option>`
const sum=a=>a.reduce((x,y)=>x+y,0)
const count=()=>sum(Object.values(state.cart))
const paths={map:'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15',schedule:'M3 5h18v16H3zM3 10h18M8 3v4M16 3v4M7 14h3m4 0h3m-10 4h3',gear:'M3 7l9-4 9 4-9 4zM3 7v10l9 4 9-4V7M12 11v10M8 5l9 4',loans:'M3 7h17l-4-4m5 14H4l4 4',bag:'M3 7h18l-1 14H4zM8 10V6a4 4 0 018 0v4',reset:'M3 11a9 9 0 119 10M3 4v7h7',arrow:'M4 12h15m-6-6 6 6-6 6',close:'M6 6l12 12M18 6L6 18'}
const icon=k=>`<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`
const days=()=>zh?['周一','周二','周三','周四','周五']:['Mon','Tue','Wed','Thu','Fri']
const tabs=()=>({map:t('Floor map','空间地图'),schedule:t('Bookings','房间预约'),gear:t('Equipment','器材总表'),loans:t('Loans','借还记录')})
const route=()=>Object.keys(tabs()).includes(location.hash.slice(1))?location.hash.slice(1):'map'
const current=()=>rooms.find(r=>r.id===room)
const roomSelect=(v,all=false)=>'<select id="rooms" aria-label="Room">'+(all?opt('',t('All rooms','全部房间'),!v):'')+rooms.map(r=>opt(r.id,r.id+' · '+name(r),r.id===v)).join('')+'</select>'
const timeSelect=()=>'<div class="time"><select id="day" aria-label="Day">'+days().map((v,i)=>opt(i,v,i===day)).join('')+'</select><select id="slot" aria-label="Time">'+slots.map((v,i)=>opt(i,v,i===slot)).join('')+'</select></div>'
function message(text){
 const n=$('#notice');n.textContent=text;clearTimeout(timer);timer=setTimeout(()=>n.textContent='',2800)
}
function persist(){
 try{localStorage.setItem(key,JSON.stringify(state));localStorage.setItem(key+'-lang',zh?'zh':'en')}
 catch{message(t('Storage unavailable. Changes last until reload.','无法保存，刷新后将重置。'))}
}
function bar(){
 $('header').innerHTML='<a class="brand" href="#map"><img src="./mark.svg" width="38" alt="">Music Spaces</a><nav>'+
 Object.entries(tabs()).map(([k,v])=>'<a href="#'+k+'" '+(route()===k?'aria-current="page"':'')+'>'+icon(k)+v+'</a>').join('')+'</nav><div class="tools">'+
 btn('lang',t('中文','EN'),'quiet')+btn('cart',icon('bag')+t('Kit','清单')+' <b>'+count()+'</b>','dark')+'</div>'
 $('footer').innerHTML='<div><i></i>'+t('Interactive demo','交互演示')+' <span>· '+t('Sample week · Fictional data','示例周 · 模拟数据')+'</span></div>'+
 btn('about',t('About this project','项目介绍'),'quiet')+btn('reset',icon('reset')+t('Reset','重置'),'quiet')+
 '<a href="https://github.com/Tianxiang-Li/music-spaces-demo" target="_blank" rel="noopener">GitHub ↗</a>'
}
function heading(label,title,controls){
 return '<div class="heading"><div><small>'+label+'</small><h1>'+title+'</h1></div>'+controls+'</div>'
}
function gearRow(r,wide=false){
 const left=free(state,r.id),n=state.cart[r.id]||0
 return '<div class="gear-row"><div><strong>'+name(r)+'</strong><small>'+(wide?r.room+' · ':'')+left+' / '+r.total+' '+t('available','可借')+(r.repair?' · '+r.repair+t(' in repair',' 维修中'):'')+'</small></div>'+
 '<div class="step">'+(n?btn('minus:'+r.id,'−','','aria-label="− '+name(r)+'"')+'<b>'+n+'</b>':'')+
 btn('plus:'+r.id,'+','','aria-label="+ '+name(r)+'" '+(n>=left?'disabled':''))+'</div></div>'
}
function mapPage(){
 const r=current(),event=at(state,room,day,slot),list=items.filter(x=>x.room===room)
 return heading(t('West Campus / Level 2','西校区 / 二层'),t('Music spaces','音乐空间'),timeSelect())+
 '<div class="layout"><div class="canvas"><div class="legend"><span>'+t('Available','空闲')+'</span><span>'+t('Booked','已预约')+'</span><span>'+t('Selected','已选择')+'</span></div>'+
 floorMap(state,room,day,slot)+'<div class="map-base">'+t('Select a room to see its schedule and equipment.','选择房间查看排期和器材。')+'</div></div>'+
 '<section class="detail"><div class="room-head"><small>'+room+' &nbsp; / &nbsp; '+t('Room lead','主理人')+' · '+r.lead+'</small><h2>'+name(r)+'</h2>'+
 '<div class="when"><span class="dot '+(event?'busy':'')+'"></span>'+esc(event?name(event):t('Available','空闲'))+' · '+slots[slot]+'</div>'+
 '<div class="actions">'+btn('book:'+day+':'+slot,event?t('View booking','查看预约'):t('Book room','登记用房'),'gold')+btn('schedule',t('Week','周表')+icon('arrow'),'outline')+'</div></div>'+
 '<div class="caption">'+t('Equipment','器材')+'<small>'+t('Add to kit','加入清单')+'</small></div>'+list.map(x=>gearRow(x)).join('')+'</section></div>'
}
const freshView=()=>({view:'week',scope:'all',mode:'overview',length:1,minimum:1,person:'',query:''})
let planner=freshView()
const range=(i,n=1)=>slots[i]+'–'+String(parseInt(slots[i+n-1])+1).padStart(2,'0')+slots[i+n-1].slice(2)
const lead=e=>e.mine?t('You','我'):organizer(e)
const scopeRooms=()=>scopes.find(([key])=>key===planner.scope)[3]
function inspect(d,i){
 const ids=scopeRooms()
 const occupied=state.bookings.filter(e=>e.day===d&&e.slot===i&&ids.includes(e.room))
 const length=planner.mode==='free'?planner.length:1
 const available=openRooms(state,ids,d,i,length)
 const hits=occupied.filter(e=>matches(e,planner.person,planner.query))
 const match=planner.mode==='free'?available.length>=planner.minimum:planner.mode==='events'&&hits.length>0
 return {d,i,ids,occupied,available,hits,match,length}
}
function plannerTools(){
 const {scope,mode,length,minimum,person,query}=planner
 const tags=scopes.map(([id,en,cn,ids])=>btn('scope:'+id,t(en,cn)+' <small>'+ids.length+'</small>','','aria-pressed="'+(id===scope)+'"')).join('')
 const modes=['overview','free','events'].map((id,i)=>btn('find:'+id,[t('All','全部'),t('Find rooms','找空房'),t('Find events','查安排')][i],'','aria-pressed="'+(id===mode)+'"')).join('')
 const people=[...new Set(state.bookings.map(organizer))].sort()
 const controls=mode==='free'?
  '<select id="length" aria-label="'+t('Duration','时长')+'">'+[1,2].map(n=>opt(n,n*60+t(' min',' 分钟'),n===length)).join('')+'</select>'+
  '<select id="minimum" aria-label="'+t('Minimum rooms','最少空房数')+'">'+scopeRooms().map((_,i)=>opt(i+1,t('At least ','至少 ')+(i+1)+t(i?' rooms':' room',' 间'),minimum===i+1)).join('')+'</select>':
  mode==='events'?'<select id="person" aria-label="'+t('Organizer','组织者')+'">'+opt('',t('All organizers','所有组织者'),!person)+people.map(n=>opt(n,n==='You'?t('You','我'):esc(n),n===person)).join('')+'</select>'+
  '<input type="search" id="eventQuery" aria-label="'+t('Activity','活动名称')+'" placeholder="'+t('Search activities','搜索活动')+'" value="'+esc(query)+'">':''
 return '<div class="scope-tags">'+tags+'</div><div class="find-bar"><div class="switch">'+modes+'</div>'+controls+'</div>'
}
function roomWeek(){
 return '<section class="week"><div class="grid"><strong>'+room+'</strong>'+days().map(v=>'<strong>'+v+'</strong>').join('')+
 slots.map((time,i)=>'<strong>'+time+'</strong>'+days().map((v,d)=>{
  const r=at(state,room,d,i)
  return btn('book:'+d+':'+i,r?esc(name(r)):'+',r?(r.mine?'mine':'taken'):'empty','aria-label="'+v+' '+time+' '+(r?esc(name(r)):t('Book','预约'))+'"')
 }).join('')).join('')+'</div></section><p>'+t('Select + to book. Select your own booking to cancel it.','点 + 预约。选择自己的预约可取消。')+'</p>'
}
function summaryPanel(info){
 const {ids,occupied,available,d,i,match,length,hits}=info
 const freeMode=planner.mode==='free',eventMode=planner.mode==='events'
 const selected=freeMode?available:eventMode?hits.map(e=>e.room):[]
 const subtitle=length>1&&!consecutive(i,length)?t('No continuous session','没有连续课节'):
  eventMode?hits.length+t(' matching events',' 项匹配活动'):available.length+' / '+ids.length+t(' rooms free',' 间空闲')
 const row=(id,event)=>btn('visit:'+id+':'+(event?1:length),
  '<b>'+id+'</b><span>'+esc(name(event||rooms.find(r=>r.id===id)))+
  '<small>'+(event?esc(lead(event)):t('Book this room','预约此房间'))+'</small></span>'+icon('arrow'),'result-row')
 const busy=eventMode?hits:occupied
 const showFree=!eventMode&&(!freeMode||match)
 const rows=(freeMode?'':busy.map(e=>row(e.room,e)).join(''))+(showFree?available.map(id=>row(id)).join(''):'')
 return '<div class="snapshot"><div><small>'+days()[d]+' · '+(consecutive(i,length)?range(i,length):slots[i])+'</small><h2>'+subtitle+'</h2>'+
  '<small>'+t('Sample week','示例周')+' · '+(freeMode?t('Gold marks free rooms','金色标出空房'):eventMode?t('Gold marks matches','金色标出匹配项'):t('Red marks bookings','红色标出预约'))+'</small></div>'+
  locator(ids,occupied.map(e=>e.room),selected)+'</div><div class="result-list">'+
  (rows||'<p>'+t('Try another time or filter.','请更换时段或筛选条件。')+'</p>')+'</div>'
}
function plannerBoard(){
 const daily=planner.view==='day',ids=scopeRooms(),week=days()
 const cols=daily?ids:week
 const headings=cols.map(x=>'<strong>'+x+'</strong>').join('')
 const grid=slots.map((time,i)=>{
  const label=daily?btn('inspect:'+day+':'+i,time,'tick'+(slot===i?' chosen':'')):'<strong>'+time+'</strong>'
  return label+cols.map((x,col)=>{
   const d=daily?day:col,view=inspect(d,i)
   const event=daily?at(state,x,d,i):null
   const n=view.occupied.length
   const text=daily?(event?esc(name(event)):'+'):(n?n+'<small> / '+ids.length+'</small>':'')
   const aria=week[d]+' '+time+' '+(daily?x+' '+(event?esc(name(event)):t('Available','空闲')):n+t(' booked',' 间已预约'))
   const selected=day===d&&slot===i
   const cls=daily?(event?'occupied':'vacant')+(selected?' selected-row':''):'density level-'+Math.ceil(n*6/ids.length)+(selected?' chosen':'')+(view.match?' hit':'')
   return btn('inspect:'+d+':'+i,text,cls,'aria-label="'+aria+'" aria-pressed="'+selected+'"')
  }).join('')
 }).join('')
 const filtered=planner.mode!=='overview'
 const legend=daily?t('Select a row to inspect a time.','选择一行查看该时段。'):
  t('Booked','已预约')+'<i class="scale"></i>'+t('Full','满额')+(filtered?'<b>'+t('Gold marks matches','金色标出匹配项')+'</b>':'')
 return '<div class="planner-layout"><section><div class="board-title">'+(daily?week[day]:t('Weekly occupancy','本周预约密度'))+'<small>'+legend+'</small></div>'+
  '<div class="board-scroll"><div class="board '+(daily?'daily':'heat')+'" style="--cols:'+cols.length+'"><strong>'+t('Time','时间')+'</strong>'+headings+grid+'</div></div></section>'+
  '<section class="side-panel">'+summaryPanel(inspect(day,slot))+'</section></div>'
}
function schedulePage(){
 const {view}=planner
 const tabs=['week','day','room'].map((id,i)=>btn('view:'+id,[t('Week','全局周课表'),t('Day','单日对照'),t('Room','单间周表')][i],'','aria-pressed="'+(id===view)+'"')).join('')
 return heading(t('Sample week / West Campus','示例周 / 西校区'),t('Room bookings','房间预约'),'<div class="tabs switch">'+tabs+'</div>')+
  (view==='room'?'<div class="room-select">'+roomSelect(room)+'</div>'+roomWeek():
  (view==='week'?plannerTools():'<div class="day-bar">'+timeSelect()+'<div class="scope-tags">'+scopes.map(([id,en,cn])=>btn('scope:'+id,t(en,cn),'','aria-pressed="'+(id===planner.scope)+'"')).join('')+'</div></div>')+
  '<div id="planner">'+plannerBoard()+'</div>')
}
function equipment(){
 const rows=items.filter(r=>(!filter||r.room===filter)&&(r.en+r.zh+r.room).toLowerCase().includes(search.toLowerCase().trim()))
 return rows.map(x=>gearRow(x,true)).join('')||'<p>'+t('No matching equipment','未找到相关器材')+'</p>'
}
function gearPage(){
 return heading(t('Inventory / '+items.length+' groups','器材 / '+items.length+' 组'),t('Equipment','器材总表'),roomSelect(filter,true))+
 '<section class="inventory"><input type="search" aria-label="Search" value="'+esc(search)+'" placeholder="'+t('Search instruments or room numbers','搜索器材或房间号')+'"><div id="results">'+equipment()+'</div></section>'
}
function loanPage(){
 return heading(t('Checkout & returns','借用与归还'),t('Equipment loans','器材借还'),btn('cart',t('Open kit','打开清单')+icon('arrow'),'gold'))+
 '<div class="loans">'+state.loans.map(l=>{
 const n=sum(l.lines.map(x=>x.left))
 return '<section><small>'+t('Loan','借用单')+' #'+l.id+' · '+(n?n+t(' outstanding',' 件待还'):t('Returned','已还清'))+'</small><h2>'+esc(l.place)+'</h2>'+
 l.lines.map(x=>'<div class="line"><span>'+items[x.id].room+' · '+name(items[x.id])+'</span><b>'+x.left+' / '+x.qty+'</b></div>').join('')+
 (n?'<div class="actions">'+btn('partial:'+l.id,t('Return items','部分归还'),'outline')+btn('all:'+l.id,t('Return all','全部归还'),'gold')+'</div>':'')+'</section>'
 }).join('')+'</div>'
}
function render(){
 document.documentElement.lang=zh?'zh-CN':'en'
 bar()
 $('main').innerHTML=({map:mapPage,schedule:schedulePage,gear:gearPage,loans:loanPage})[route()]()
}
function pop(title,body,go,save){
 dialog.innerHTML='<form><div class="line"><h2 id="dialog-title">'+esc(title)+'</h2>'+btn('close',icon('close'),'quiet','aria-label="Close"')+'</div>'+body+
 (go?'<button type="submit" class="gold submit">'+go+'</button>':'')+'</form>'
 $('form').onsubmit=e=>{e.preventDefault();if(save)save(new FormData(e.target))}
 if(!dialog.open)dialog.showModal()
}
function done(text,target){
 dialog.close();persist();message(text)
 if(target&&route()!==target)location.hash=target
 else render()
}
function openKit(){
 const rows=items.filter(x=>state.cart[x.id])
 pop(t('Borrowing kit','借用清单'),rows.length?rows.map(x=>gearRow(x,true)).join('')+'<label>'+t('Event or destination','活动或去向')+'<input name="place" required maxlength="60" pattern=".*\\S.*" placeholder="'+t('e.g. Spring concert','例如，春季音乐会')+'"></label>':'<p>'+t('Use + on the map or equipment list to add items from any room.','在地图或器材总表点 + ，跨房间添加器材。')+'</p>'+btn('browse',t('Browse equipment','浏览器材'),'outline'),
 rows.length?t('Check out ','确认借用 ')+count()+t(' items',' 件'):'',f=>{
 if(checkout(state,f.get('place')))done(t('Checked out','借用成功'),'loans')
 })
}
function openBooking(d,i,length=1){
 const r=at(state,room,d,i)
 const group=r?.series?state.bookings.filter(e=>e.series===r.series):[]
 const title=room+' · '+days()[d]+' '+range(group[0]?.slot??i,group.length||length)
 if(r)return pop(title,'<p>'+esc(name(r))+' · '+esc(lead(r))+'</p>'+(r.mine?'':'<p>'+t('Scheduled class. Please choose another time.','已有课程，请选择其他时间。')+'</p>'),r.mine?t('Cancel booking','取消预约'):'',()=>{
 cancelBooking(state,r);done(t('Booking cancelled','已取消预约'))
 })
 pop(title,'<label>'+t('Rehearsal or class','排练或课程')+'<input name="title" maxlength="45" pattern=".*\\S.*" required placeholder="'+t('e.g. Brass ensemble','例如，铜管重奏')+'"></label>',t('Book ','预约 ')+length*60+t(' minutes',' 分钟'),f=>{
 if(book(state,room,d,i,f.get('title'),length)){day=d;slot=i;done(t('Booking added','已预约'))}
 })
}
function returns(id,all){
 const loan=state.loans.find(l=>l.id===id),lines=loan.lines.filter(r=>r.left)
 pop(loan.place,lines.map(x=>'<label class="line">'+items[x.id].room+' · '+name(items[x.id])+(all?' × '+x.left:'<input type="number" required min="0" max="'+x.left+'" name="'+x.id+'" value="0">')+'</label>').join(''),
 all?t('Confirm full return','确认全部归还'):t('Confirm quantities','确认归还数量'),f=>{
 const counts=Object.fromEntries(lines.map(x=>[x.id,all?x.left:Number(f.get(x.id))]))
 if(giveBack(loan,counts))done(t('Inventory updated','库存已更新'))
 else {const input=$('dialog input');input.setCustomValidity(t('Return at least one item','请至少归还一件'));input.reportValidity();$('form').oninput=()=>input.setCustomValidity('')}
 })
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-action]');if(!el)return
 const [a,v,w]=el.dataset.action.split(':'),id=Number(v)
 if(a==='lang'){zh=!zh;persist();render()}
 if(a==='pick'){room=v;render()}
 if(a==='close')dialog.close()
 if(a==='cart')openKit()
 if(a==='schedule'){planner.view='room';location.hash='schedule'}
 if(a==='view'){planner.view=v;if(v!=='week')planner.mode='overview';if(v==='room'&&!scopeRooms().includes(room))room=scopeRooms()[0];render()}
 if(a==='scope'){planner.scope=v;planner.minimum=Math.min(planner.minimum,scopeRooms().length);render()}
 if(a==='find'){planner.mode=v;render()}
 if(a==='inspect'){
  day=id;slot=Number(w)
  const board=$('.board-scroll'),x=board.scrollLeft
  render()
  $('.board-scroll').scrollLeft=x
  if(e.detail===0)$('.board [aria-pressed=true]')?.focus({preventScroll:true})
  else if(innerWidth<=890)$('.side-panel').scrollIntoView({block:'nearest'})
 }
 if(a==='visit'){room=v;openBooking(day,slot,Number(w))}
 if(a==='browse'){filter='';search='';dialog.close();if(route()==='gear')render();else location.hash='gear'}
 if(a==='book')openBooking(id,Number(w))
 if(a==='all'||a==='partial')returns(id,a==='all')
 if(a==='plus'||a==='minus'){
 const n=(state.cart[id]||0)+(a==='plus'?1:-1)
 if(n<0||n>free(state,id))return
 if(n)state.cart[id]=n;else delete state.cart[id]
 persist();render()
 if(dialog.open){const val=$('[name=place]')?.value;openKit();if($('[name=place]'))$('[name=place]').value=val||''}
 }
 if(a==='reset')pop(t('Reset demo?','重置演示？'),'<p>'+t('Restore the original bookings, kit and stock in this browser.','恢复本浏览器中的初始排期、清单和库存。')+'</p>',t('Reset','重置'),()=>{
 state=example();planner=freshView();room='A01';day=0;slot=4;filter=search='';done(t('Demo restored','已重置'),'map')
 })
 if(a==='about')pop(t('About Music Spaces','关于音乐空间'),'<p>'+t('I built this demo to show how music teachers can coordinate rooms and equipment for a rehearsal. All names, floor plans and records here are fictional.','这是一个帮助音乐老师协调排练场地和器材的演示。人名、平面图与记录均为虚构。')+'</p><ol><li>'+t('Book a session in the Orchestra Hall.','在管弦乐排练厅登记一次排练。')+'</li><li>'+t('Add stands from A01 and risers from A02 to one kit.','将 A01 的谱架和 A02 的合唱台加入同一清单。')+'</li><li>'+t('Check out the kit, then return just the stands.','确认借用，然后先归还谱架。')+'</li></ol><p>'+t('Changes stay in this browser. Use sample text only.','更改仅保存在当前浏览器，请勿填写真实资料。')+'</p><strong>Tianxiang Li</strong><a class="case-link" href="https://github.com/Tianxiang-Li/music-spaces-demo/blob/main/docs/case-study.md" target="_blank" rel="noopener">'+t('Read the case study','阅读项目案例')+' ↗</a>')
})
document.addEventListener('change',e=>{
 const {id,value}=e.target
 if(id==='day')day=+value
 else if(id==='slot')slot=+value
 else if(id==='minimum'||id==='length')planner[id]=Number(value)
 else if(id==='person')planner.person=value
 else if(id==='rooms'){if(route()==='gear')filter=value;else room=value}
 else return
 render()
})
document.addEventListener('input',e=>{
 if(e.target.id==='eventQuery'){planner.query=e.target.value;$('#planner').innerHTML=plannerBoard()}
 else if(e.target.type==='search'){search=e.target.value;$('#results').innerHTML=equipment()}
})
document.addEventListener('keydown',e=>{
 if(e.target.matches('.unit')&&['Enter',' '].includes(e.key)){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}));$('.unit[aria-pressed=true]').focus()}
})
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
window.onhashchange=()=>{dialog.close();render();scrollTo(0,0)}
render()
