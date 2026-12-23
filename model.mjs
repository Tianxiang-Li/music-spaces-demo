// Each item belongs to one room. Duplicate instrument names are intentional.
export const rooms = [
 ['A01','Orchestra Hall','管弦乐排练厅','Alex Reed','hall'],
 ['A02','Choir Studio','合唱教室','Mira Lane','choir'],
 ['A03','Band Room','乐队排练室','Sam Park','band'],
 ['B01','Strings Studio','弦乐教室','Alex Reed','strings'],
 ['B02','Music Classroom','音乐教室','Mira Lane','class'],
 ['P01','Piano Studio 1','琴房 1','Kai West','piano'],
 ['P02','Piano Studio 2','琴房 2','Kai West','piano'],
 ['P03','Piano Studio 3','琴房 3','Kai West','piano'],
 ['P04','Piano Studio 4','琴房 4','Kai West','piano']
].map(([id,en,zh,lead,type])=>({id,en,zh,lead,type}))

export const items = [
 ['A01','Music stand','谱架',48,0],['A01','Orchestra chair','乐团椅',42,2],
 ['A01','Cello','大提琴',10,1],['A01','Cello bow','大提琴弓',10,0],
 ['A01','Timpani','定音鼓',3,0],['A02','Choir riser','合唱台',4,0],
 ['A02','Music stand','谱架',8,0],['A02','Microphone','麦克风',6,1],
 ['A03','Electric guitar','电吉他',5,1],['A03','Drum kit','架子鼓',2,0],
 ['A03','Guitar amp','吉他音箱',3,0],['A03','Microphone','麦克风',4,0],
 ['B01','Violin','小提琴',18,2],['B01','Violin bow','小提琴弓',20,0],
 ['B01','Cello','大提琴',5,0],['B01','Cello bow','大提琴弓',5,0],
 ['B02','Xylophone','木琴',12,0],['B02','Hand drum','手鼓',16,1],
 ...rooms.slice(5).flatMap(({id})=>[[id,'Piano bench','琴凳',2,0],[id,'Music stand','谱架',2,0]])
].map(([room,en,zh,total,repair],id)=>({room,en,zh,total,repair,id}))

export const slots=['08:30','09:30','10:30','11:30','13:00','14:00','15:00','16:00']
export const example=()=>({
 loans:[{id:1,place:'Recital · 小型音乐会',lines:[{id:0,qty:6,left:6},{id:5,qty:1,left:1}]}],
 bookings:[
  ['A01',0,1,'String section','弦乐声部排练'],['A01',0,6,'Symphony rehearsal','交响乐团排练'],
  ['A01',1,4,'Wind section','管乐声部排练'],['A01',2,2,'Chamber music','室内乐'],
  ['A01',3,5,'Orchestra','交响乐团'],['A01',4,6,'Open rehearsal','公开排练'],
  ['A02',0,4,'Chamber choir','室内合唱'],['A02',2,4,'Voice lesson','声乐课'],
  ['A03',0,2,'Sound check','试音'],['B01',0,4,'Violin class','小提琴课'],
  ['B02',0,1,'Music class','音乐课'],['P02',0,4,'Practice','练琴'],['P04',0,5,'Piano duo','钢琴二重奏'],
  ['A03',0,5,'Jazz trio','爵士三重奏'],['P01',0,1,'Practice','练琴'],['A02',0,1,'Choir','合唱'],
  ['P03',0,4,'Sight reading','视奏'],['B02',0,4,'Theory','乐理'],['B02',0,6,'Percussion','打击乐'],
  ['B01',1,0,'Violin class','小提琴课'],['A02',1,2,'Choir','合唱'],['B02',1,2,'Theory','乐理'],
  ['P01',1,2,'Practice','练琴'],['P04',1,2,'Piano duo','钢琴二重奏'],['P01',1,4,'Practice','练琴'],
  ['A03',1,5,'Bass lesson','贝斯课'],['B01',1,5,'Viola lesson','中提琴课'],['B02',1,6,'Theory','乐理'],
  ['A01',2,1,'Chamber music','室内乐'],['A03',2,1,'Jazz band','爵士乐队'],['P02',2,3,'Practice','练琴'],
  ['P03',2,4,'Practice','练琴'],['A01',2,4,'Orchestra','交响乐团'],['B02',2,4,'Theory','乐理'],
  ['A02',2,5,'Choir','合唱'],['B01',2,5,'Cello class','大提琴课'],['P01',2,5,'Practice','练琴'],
  ['B02',2,5,'Percussion','打击乐'],['P04',2,5,'Piano duo','钢琴二重奏'],['A03',2,5,'Jazz trio','爵士三重奏'],
  ['P02',3,0,'Scales','音阶'],['A03',3,3,'Jazz band','爵士乐队'],['A02',3,3,'Choir','合唱'],
  ['B01',3,4,'Viola lesson','中提琴课'],['P01',3,5,'Scales','音阶'],['P02',3,5,'Practice','练琴'],
  ['A03',3,6,'Sound check','试音'],['P04',3,7,'Practice','练琴'],['B02',4,0,'Theory','乐理'],
  ['P01',4,2,'Practice','练琴'],['A01',4,3,'String section','弦乐声部排练'],['A02',4,4,'Choir','合唱'],
  ['P03',4,4,'Practice','练琴'],['A02',4,6,'Chamber choir','室内合唱'],['B01',4,6,'Violin class','小提琴课'],
  ['A03',4,6,'Jazz band','爵士乐队'],['P02',4,6,'Sight reading','视奏'],['P04',4,6,'Practice','练琴'],
  ['P01',4,6,'Practice','练琴'],['B02',4,6,'Percussion','打击乐'],['B01',4,7,'Cello class','大提琴课']
 ].map(([room,day,slot,en,zh])=>({room,day,slot,en,zh})),cart:{}
})
export function free(state,id){
 const item=items[id]
 return item.total-item.repair-state.loans.flatMap(l=>l.lines)
  .reduce((n,r)=>r.id===id?n+r.left:n,0)
}
export const at=(state,room,day,slot)=>state.bookings.find(e=>e.room===room&&e.day===day&&e.slot===slot)
export function book(state,room,day,slot,title,length=1){
 if(!title.trim()||!rooms.some(r=>r.id===room)||!openRooms(state,[room],day,slot,length).length)return false
 const series=[room,day,slot].join('-')
 for(let i=0;i<length;i++)state.bookings.push({room,day,slot:slot+i,en:title.trim(),zh:title.trim(),mine:true,series})
 return true
}
export function checkout(state,place){
 const lines=Object.entries(state.cart).map(([id,qty])=>({id:Number(id),qty,left:qty}))
 if(!place.trim()||!lines.length||lines.some(x=>!Number.isInteger(x.qty)||x.qty<1||x.qty>free(state,x.id)))return false
 state.loans.unshift({id:state.loans[0].id+1,place:place.trim(),lines})
 state.cart={}
 return true
}
export function giveBack(loan,counts){
 const changes=loan.lines.map(r=>counts[r.id]??0)
 if(!changes.some(Boolean)||changes.some((n,i)=>!Number.isInteger(n)||n<0||n>loan.lines[i].left))return false
 loan.lines.forEach((r,i)=>r.left-=changes[i])
 return true
}

// The sample campus has two teaching wings and a practice suite.
export const scopes = [
 ['all','All rooms','全部空间',rooms.map(r=>r.id)],
 ['piano','Piano studios','琴房',rooms.filter(r=>r.type==='piano').map(r=>r.id)],
 ['class','Classrooms','音乐教室',['B01','B02']],
 ['ensemble','Rehearsal','排练空间',['A01','A02','A03']],
 ['A','Wing A','A 座',['A01','A02','A03']],
 ['B','Wing B','B 座',['B01','B02','P01','P02','P03','P04']]
]
export function consecutive(start,length){
 if(!Number.isInteger(start)||!Number.isInteger(length)||start<0||length<1||start+length>slots.length)return false
 for(let i=start+1;i<start+length;i++){
  if(slots[i].slice(3)!==slots[i-1].slice(3)||parseInt(slots[i])!==parseInt(slots[i-1])+1)return false
 }
 return true
}
export function openRooms(state,ids,day,start,length=1){
 if(!consecutive(start,length)||!Number.isInteger(day)||day<0||day>4)return []
 const busy=new Set(state.bookings.filter(b=>b.day===day&&b.slot>=start&&b.slot<start+length).map(b=>b.room))
 return ids.filter(id=>!busy.has(id))
}
export function organizer(event){
 return event.mine?'You':event.lead||rooms.find(r=>r.id===event.room)?.lead
}
export function matches(event,person,query){
 const term=query.trim().toLowerCase()
 return (!person||organizer(event)===person)&&[event.en,event.zh].some(title=>title.toLowerCase().includes(term))
}
export function cancelBooking(state,event){
 if(!event?.mine||!state.bookings.includes(event))return false
 state.bookings=state.bookings.filter(b=>b!==event&&!(event.series&&b.mine&&b.series===event.series))
 return true
}
