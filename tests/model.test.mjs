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
