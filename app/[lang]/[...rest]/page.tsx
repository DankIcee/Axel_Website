import { notFound } from 'next/navigation'

/** Addresses that match no page get the 404 page in the right language. */
export default function Missing() {
  notFound()
}
