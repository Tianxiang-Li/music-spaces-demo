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
  ['B02',0,1,'Music class','音乐课'],['P02',0,4,'Practice','练琴'],['P04',0,5,'Piano duo','钢琴二重奏']
 ].map(([room,day,slot,en,zh])=>({room,day,slot,en,zh})),cart:{}
})
export function free(state,id){
 const item=items[id]
 return item.total-item.repair-state.loans.flatMap(l=>l.lines)
  .reduce((n,r)=>r.id===id?n+r.left:n,0)
}
export const at=(state,room,day,slot)=>state.bookings.find(e=>e.room===room&&e.day===day&&e.slot===slot)
export function book(state,room,day,slot,title){
 if(!title.trim()||!rooms.some(r=>r.id===room)||!Number.isInteger(day)||day<0||day>4||!slots[slot]||at(state,room,day,slot))return false
 state.bookings.push({room,day,slot,en:title.trim(),zh:title.trim(),mine:true})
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
