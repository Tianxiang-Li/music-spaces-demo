import test from 'node:test'
import assert from 'node:assert/strict'
import {example,at,book,checkout,free,giveBack} from '../model.mjs'

test('a rehearsal occupies exactly one room and time',()=>{
 const s=example()
 assert.equal(book(s,'A01',0,4,'Quartet'),true)
 assert.equal(book(s,'A01',0,4,'Second'),false)
 assert.equal(at(s,'A01',0,4).en,'Quartet')
 assert.equal(book(s,'A03',0,4,'Brass'),true)
 assert.equal(book(s,'A01',0,1,'Overwrite a class'),false)
})

test('one unavailable line blocks the entire kit',()=>{
 const s=example()
 assert.equal(free(s,2),9)
 s.cart={0:3,2:10}
 assert.equal(checkout(s,'Assembly'),false)
 assert.equal(free(s,0),42)
 assert.equal(s.loans.length,1)
})

test('cross-room checkout and partial returns conserve each stock balance',()=>{
 const s=example()
 s.cart={0:3,5:1}
 assert.equal(checkout(s,'Assembly'),true)
 const loan=s.loans[0]
 assert.deepEqual(s.cart,{})
 assert.deepEqual([free(s,0),free(s,5)],[39,2])
 assert.equal(giveBack(loan,{0:1,5:2}),false)
 assert.equal(giveBack(loan,{0:1}),true)
 assert.deepEqual([free(s,0),free(s,5)],[40,2])
 assert.equal(giveBack(loan,{0:2,5:1}),true)
 assert.equal(giveBack(loan,{0:1}),false)
 assert.deepEqual([free(s,0),free(s,5)],[42,3])
})

import {scopes,openRooms,cancelBooking,consecutive,matches} from '../model.mjs'
test('a two-hour booking is atomic, including cancellation',()=>{
 const s=example()
 assert.equal(book(s,'A01',0,4,'Quartet',2),true)
 assert.equal(book(s,'A01',0,4,'Another'),false)
 assert.equal(at(s,'A01',0,5).en,'Quartet')
 assert.equal(cancelBooking(s,at(s,'A01',0,5)),true)
 assert.equal(at(s,'A01',0,4),undefined)
 assert.equal(cancelBooking(s,at(s,'A01',0,6)),false)
 assert.equal(book(s,'A01',0,5,'Overlaps second hour',2),false)
 assert.equal(at(s,'A01',0,5),undefined)
})
test('no joining across lunch, days or rooms',()=>{
 const s=example()
 assert.equal(consecutive(3,2),false)
 assert.equal(consecutive(7,2),false)
 assert.equal(book(s,'A01',0,3,'Lunch',2),false)
 assert.deepEqual(openRooms(s,['A02','A03'],0,4,2),[])
 assert.deepEqual(openRooms(s,['A01','A02','A03'],0,4,2),['A01'])
 assert.ok(scopes.every(x=>x[3].length===new Set(x[3]).size))
})
test('activity matches include both languages and respect organizer',()=>{
 const event=at(example(),'A01',0,6)
 assert.ok(matches(event,'Alex Reed','SYMPHONY'))
 assert.ok(matches(event,'','交响'))
 assert.ok(!matches(event,'Mira Lane','交响'))
})
