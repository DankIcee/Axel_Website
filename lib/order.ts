export type Books = { stock: number; incoming: number; sold: number; owed: number; orders: number }

export const PRICE = 240
// Matches the largest order the demo allows, so the shelf can always cover the next one.
export const REORDER_AT = 30
export const REORDER_SIZE = 50
export const OPENING: Books = { stock: 42, incoming: 0, sold: 0, owed: 0, orders: 0 }

/** What one sales order does to every department's numbers. */
export function placeOrder(books: Books, quantity: number) {
  // Deliveries already on the way land first when the shelf cannot cover the order.
  const arrived = books.stock < quantity ? books.incoming : 0
  const available = books.stock + arrived
  if (quantity < 1 || quantity > available) return null
  const stock = available - quantity
  const incoming = books.incoming - arrived
  const reorder = stock + incoming < REORDER_AT ? REORDER_SIZE : 0
  return {
    arrived,
    reorder,
    books: {
      stock,
      incoming: incoming + reorder,
      sold: books.sold + quantity,
      owed: books.owed + quantity * PRICE,
      orders: books.orders + 1,
    },
  }
}
