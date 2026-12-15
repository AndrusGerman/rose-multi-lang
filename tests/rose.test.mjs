import test from 'node:test'
import assert from 'node:assert/strict'
import {buildFlower,TOTAL} from '../src/flower.ts'
import {cleanName,phrases} from '../src/languages.ts'

test('La rosa contiene 22.186 posiciones finitas en ambas etapas',()=>{
  const flower=buildFlower()
  for(const values of Object.values(flower)){
    assert.equal(values.length,22186*3)
    assert(values.every(Number.isFinite))
  }
  assert.equal(TOTAL,22186)
  const positions = new Set()
  for(let i=0; i<TOTAL*3; i+=3) positions.add(flower.openA.slice(i,i+3).join())
  assert(positions.size>TOTAL*.95)
  assert.notDeepEqual(flower.openA,flower.budA)
  assert(Math.max(...flower.motion.filter((_,i)=>i%3===0))<.79)
})
test('Catálogo, selección y capacidad del atlas',()=>{
  const love=phrases('love','María')
  const adore=phrases('adore','María')
  const both=phrases('both','María')
  assert.equal(new Set(love.map(e=>e.language)).size,180)
  assert.equal(new Set(adore.map(e=>e.language)).size,60)
  assert.equal(both.length,love.length+adore.length)
  assert(Math.ceil(both.length/8)*76<=4096)
  assert(phrases('both','  ').every(e=>!e.message.includes(',')))
  assert(both.every(e=>e.message.endsWith('María')))
  assert.equal(love[0].message,'Te amo, María')
  assert.equal(love[1].message,'I love María')
  assert.equal(adore[1].message,'I adore María')
  assert.equal(phrases('love','')[1].message,'I love you')
})
test('Los nombres conservan acentos y alfabetos sin caracteres de control',()=>{
  assert.equal(cleanName('  Mari\u0301a   Sol '),'María Sol')
  assert.equal(cleanName('花\u202e'), '花')
  assert.equal(phrases('love','$&')[1].message,'I love $&')
})
