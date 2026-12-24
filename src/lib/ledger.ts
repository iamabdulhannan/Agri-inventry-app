/** A khata longer than one page is read in parts: true when no entry is missing or repeated between them. */
export function ledgerAddsUp(rows: { bill: number | string; paid: number | string; balance: number | string }[]): boolean {
  let prev = 0
  for (const r of rows) {
    const balance = Number(r.balance)
    if (Math.abs(prev + Number(r.bill) - Number(r.paid) - balance) > 0.005) return false
    prev = balance
  }
  return true
}
