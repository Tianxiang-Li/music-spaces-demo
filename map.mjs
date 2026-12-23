import {rooms,at} from './model.mjs'

// Coordinates are in the fictional floor's own plane. Labels stay screen-aligned.
const plan=[
 [0,0,270,222],[287,0,170,222],[474,0,164,222],
 [0,275,198,177],[216,275,174,177],
 ...Array.from({length:4},(_,i)=>[422+(i%2)*113,268+Math.floor(i/2)*117,103,105])
]
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const group=(x,y,body,tr='')=>`<g transform="translate(${x} ${y}) ${tr}">${body}</g>`
const rect=(x,y,w,h,fill,r=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`
const path=(d,fill)=>`<path d="${d}" fill="${fill}"/>`
const disk=(x,y,r,color)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const wood='#86654a', dark='#4b4139', linen='#fff7e5'
const chair=group(0,0,rect(-7,-5,15,14,'#a27a51',4)+rect(-7,-8,15,14,'#fff1cc',4)+rect(-8,4,17,5,wood,2))
function piano(){
 return path('M0 0h40q8 26-9 30Q18 32 19 51H0Z','#ad8967')+
 path('M0 -5h40q8 26-9 30Q18 27 19 46H0Z',dark)+
 rect(2,-4,7,48,linen)+repeat(13,i=>rect(2,i*3.4-3,4,1.5,dark))+
 rect(-14,9,10,26,wood,3)+rect(-14,6,10,26,dark,3)
}
function interior(type,w,h){
 if(type==='piano')return group(40,14,piano(),'scale(.94)')
 if(type==='hall')return rect(77,10,116,29,wood,5)+rect(77,6,116,27,'#d8ab6e',4)+
  group(135,25,chair,'rotate(180)')+
  repeat(4,i=>repeat(i+5,j=>{
    const alpha=(j-(i+4)/2)*1.82/(i+4), radius=64+i*24
    return group(135+radius*Math.sin(alpha),26+radius*Math.cos(alpha),chair,'rotate('+(-alpha*57)+')')
  }))
 if(type==='choir')return repeat(3,i=>rect(14-i*3,18+i*32,w-28+i*6,29,wood,3)+rect(14-i*3,14+i*32,w-28+i*6,26,'#f3dfc2',3)+repeat(6,j=>rect(21-i*3+j*23,20+i*32,15,11,'#c89b70',3)))+group(108,122,piano(),'scale(.8)')
 if(type==='band')return rect(18,26,126,99,'#be876d',10)+rect(21,29,120,93,'#d9a68e',9)+
  [[72,77,23],[47,54,13],[92,49,12],[112,90,15],[43,103,10]].map(([x,y,r])=>disk(x,y+6,r,dark)+disk(x,y,r,linen)+disk(x,y,r-3,'#f3c682')).join('')+
  rect(22,139,38,22,dark,3)+rect(103,139,38,22,dark,3)
 return repeat(3,i=>repeat(type==='strings'?5:4,j=>group(25+j*36,29+i*36,chair+(type==='strings'?rect(-5,-21,11,7,dark):rect(-13,-23,27,12,wood,2)))))
}
function block(r,i,selected,busy){
 const [x,y,w,h]=plan[i]
 const floor=selected?'#f9d57e':busy?'#ebc3ad':i>=5?'#d5dfd0':'#e2e6d6'
 const edge=selected?'#bb8133':busy?'#ab7c69':'#879380'
 const shape=rect(0,0,w,h,floor,3)+interior(r.type,w,h)+
  rect(0,0,w,5,edge)+rect(0,0,5,h,edge)+rect(0,-10,w,10,'#fff9eb')+
  rect(-5,-10,6,h+10,'#fff9eb')+rect(1,0,5,h,edge)+
  repeat(Math.floor(w/45),j=>rect(j*43+13,-8,30,5,'#b9ac96'))+
  rect(0,h-4,w,4,'#fff8e6')+rect(w-4,0,4,h,'#fff8e6')
 const px=300+.89*(x+w/2)-.62*(y+h-20),py=46+.32*(x+w/2)+.57*(y+h-20)
 const slab=group(x,y,rect(0,0,w,h,edge,3))
 const body=repeat(11,n=>group(0,11-n,slab,'matrix(.89 .32 -.62 .57 300 46)'))+
  '<g transform="matrix(.89 .32 -.62 .57 300 46)">'+group(x,y,shape)+'</g>'
 return `<g class="unit" tabindex="0" role="button" aria-label="${r.id}" aria-pressed="${selected}" data-action="pick:${r.id}">${body}`+
 group(px,py,rect(-26,-12,52,24,selected?'#392e22':'#fffef7',7)+`<text y="5" text-anchor="middle" fill="${selected?'white':dark}">${r.id}</text>`)+'</g>'
}
export function floorMap(state,id,day,slot){
 return '<svg class="floor" viewBox="0 0 903 566" aria-label="Campus · 校园"><g class="buildings">'+
 rooms.map((r,i)=>block(r,i,r.id===id,!!at(state,r.id,day,slot))).join('')+'</g></svg>'
}

// A flat index uses the same geometry as the illustrated campus.
export function locator(ids,occupied,matched){
 return '<svg class="locator" viewBox="0 0 640 490" aria-hidden="true">'+plan.map(([x,y,w,h],i)=>{
  const id=rooms[i].id
  const color=!ids.includes(id)?'#e7e0d5':matched.includes(id)?'#edbc56':occupied.includes(id)?'#923727':'#fffdf7'
  return rect(x,y,w,h,color,10)
 }).join('')+'</svg>'
}
