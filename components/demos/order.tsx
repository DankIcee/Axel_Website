'use client'

import { useState } from 'react'
import { OPENING, PRICE, REORDER_AT, placeOrder } from '@/lib/order'
import { useLang } from '../lang'

const money = (n: number) => `AED ${n.toLocaleString('en')}`

export function OrderDemo() {
  const { t } = useLang()
  const [quantity, setQuantity] = useState(12)
  const [run, setRun] = useState({ books: OPENING, quantity: 0, arrived: 0, reorder: 0 })
  const { books } = run
  const done = books.orders > 0
  const no = `SO-${String(1040 + books.orders)}`

  const submit = () => {
    const result = placeOrder(books, quantity)
    if (result) setRun({ ...result, quantity })
  }

  const steps = [
    { name: t('Sales'), value: done ? no : t('No orders yet'), text: done ? t('{n} chairs confirmed', { n: run.quantity }) : t('Waiting for the first order') },
    {
      name: t('Warehouse'),
      value: t('{n} in stock', { n: books.stock }),
      text: !done ? t('Reorder point is {n}', { n: REORDER_AT }) : run.arrived ? t('{a} received, {n} picked', { a: run.arrived, n: run.quantity }) : t('{n} picked for {no}', { n: run.quantity, no }),
    },
    {
      name: t('Purchasing'),
      value: books.incoming ? t('{n} on the way', { n: books.incoming }) : t('Nothing on order'),
      text: run.reorder ? t('Stock ran low, so it reordered by itself') : done ? t('Enough stock, no action needed') : t('Watching stock levels'),
    },
    { name: t('Delivery'), value: t('{n} sent out', { n: books.sold }), text: done ? t('Note printed for {no}', { no }) : t('No deliveries planned') },
    { name: t('Accounts'), value: money(books.owed), text: done ? t('Invoice raised for {sum}', { sum: money(run.quantity * PRICE) }) : t('Nothing to invoice') },
  ]

  return (
    <div className="order">
      <div className="order-form">
        <div>
          <strong>{t('Oak chair')}</strong>
          <span>{t('{sum} each', { sum: money(PRICE) })}</span>
        </div>
        <div className="stepper">
          <button type="button" aria-label={t('One fewer')} disabled={quantity <= 1} onClick={() => setQuantity(quantity - 1)}>−</button>
          <output aria-label={t('Quantity')}>{quantity}</output>
          <button type="button" aria-label={t('One more')} disabled={quantity >= 30} onClick={() => setQuantity(quantity + 1)}>+</button>
        </div>
        <button type="button" className="button" onClick={submit}>{t('Place order')}</button>
      </div>
      <ol className="order-line" key={books.orders} data-run={done}>
        {steps.map((s, i) => (
          <li key={s.name} style={{ animationDelay: `${i * 170}ms` }}>
            <span className="order-dept">{s.name}</span>
            <strong>{s.value}</strong>
            <span>{s.text}</span>
          </li>
        ))}
      </ol>
      <p className="sr" role="status">
        {done && t('Order {no} placed. {n} left in stock. {sum} invoiced in total.', { no, n: books.stock, sum: money(books.owed) })}
      </p>
      <p className="demo-note">{t('Sample data. Keep ordering and the system restocks itself.')}</p>
    </div>
  )
}
