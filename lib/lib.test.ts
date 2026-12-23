import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { enquiryEmail, readEnquiry } from './enquiry.ts'
import { OPENING, placeOrder } from './order.ts'
import { RINGS, SHAPES, STRIDE, sampleRings } from './shapes.ts'
import { addMonths, warrantyMonths } from './warranty.ts'

test('an order adjusts every department and restocks when low', () => {
  const a = placeOrder(OPENING, 30)!
  assert.deepEqual(a.books, { stock: 12, incoming: 50, sold: 30, owed: 7200, orders: 1 })
  const b = placeOrder(a.books, 30)!
  assert.equal(b.arrived, 50)
  assert.equal(b.books.stock, 32)
  assert.equal(placeOrder(OPENING, 0), null)
  let books = OPENING
  for (let i = 0; i < 200; i++) books = placeOrder(books, 30)!.books // the demo never dead-ends
})

test('warranty runs three calendar months, including short ones', () => {
  assert.equal(addMonths(new Date(2026, 10, 30), 3).getDate(), 28)
  const months = warrantyMonths(new Date(2026, 11, 22))
  assert.equal(months[3].days.find((d) => d.end)!.n, 22)
  assert.equal(months[0].days.filter((d) => d.covered).length, 10)
})

test('enquiries are validated and escaped', () => {
  assert.deepEqual(Object.keys(readEnquiry(null).errors), ['name', 'email', 'message'])
  const { value, errors } = readEnquiry({ name: 'A\r\nBcc: x', email: 'a@b.co', message: '<img src=x>', services: ['erp', 'nope'], budget: 'x' })
  assert.deepEqual(errors, {})
  assert.deepEqual(value.services, ['erp'])
  const mail = enquiryEmail(value)
  assert.ok(!mail.subject.includes('\n') && !mail.html.includes('<img'))
})

test('every ribbon shape samples to finite rings, at any stage of drawing', () => {
  for (const shape of Object.values(SHAPES))
    for (const drawn of [0.04, 0.5, 1]) {
      const rings = sampleRings(shape, drawn)
      assert.equal(rings.length, RINGS * STRIDE)
      assert.ok(rings.every(Number.isFinite))
    }
})

test('every ribbon shape has an icon in the sprite', () => {
  const sprite = readFileSync(new URL('../public/glyphs.svg', import.meta.url), 'utf8')
  for (const name of Object.keys(SHAPES)) assert.ok(sprite.includes(`id="${name}"`), `${name}: run npm run glyphs`)
})
