/** The same date some months later, held to the last day of shorter months. */
export function addMonths(date: Date, months: number) {
  const last = new Date(date.getFullYear(), date.getMonth() + months + 1, 0).getDate()
  return new Date(date.getFullYear(), date.getMonth() + months, Math.min(date.getDate(), last))
}

/** Calendar months from launch to the end of cover, with the covered days marked. */
export function warrantyMonths(launch: Date) {
  const start = new Date(launch.getFullYear(), launch.getMonth(), launch.getDate())
  const end = addMonths(start, 3)
  return Array.from({ length: 4 }, (_, m) => {
    const first = new Date(start.getFullYear(), start.getMonth() + m, 1)
    const count = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate()
    return {
      first,
      lead: (first.getDay() + 6) % 7,
      days: Array.from({ length: count }, (_, d) => {
        const day = new Date(first.getFullYear(), first.getMonth(), d + 1)
        return { n: d + 1, covered: day >= start && day <= end, launch: +day === +start, end: +day === +end }
      }),
    }
  })
}
