// Plain JavaScript only (no React), so this logic is easy to test and explain.

export const CATEGORIES = ['Book', 'Electronics', 'Clothing', 'Tool', 'Other']

// Dates are "YYYY-MM-DD" strings, the format <input type="date"> uses.
// We build them from LOCAL time. toISOString() uses UTC, which in
// Bangladesh (UTC+6) gives yesterday's date between 12 AM and 6 AM.
export function toDateString(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function todayString(offsetDays = 0) {
  const date = new Date()
  date.setDate(date.getDate() + offsetDays)
  return toDateString(date)
}

export function formatDate(value) {
  const [year, month, day] = value.split('-').map(Number)
  return new Date(year, month - 1, day).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

// Status is calculated, never stored, so it cannot go out of date.
export function getStatus(loan, today = todayString()) {
  if (loan.returnedOn) return 'returned'
  // YYYY-MM-DD strings sort in date order, so we can compare them directly.
  return loan.dueOn < today ? 'overdue' : 'out'
}

export function getStats(loans, today = todayString()) {
  const stats = { total: loans.length, out: 0, overdue: 0, returned: 0 }
  for (const loan of loans) stats[getStatus(loan, today)] += 1
  return stats
}

export function makeSampleLoans() {
  const sample = (id, borrower, item, category, lent, due, returned = null, notes = '') => ({
    id,
    borrower,
    item,
    category,
    lentOn: todayString(lent),
    dueOn: todayString(due),
    returnedOn: returned === null ? null : todayString(returned),
    notes,
  })

  return [
    sample('sample-1', 'Rafi', 'Eloquent JavaScript', 'Book', -20, -3, null, 'Has my bookmark in it.'),
    sample('sample-2', 'Nusrat', 'USB-C charger', 'Electronics', -2, 5),
    sample('sample-3', 'Tanvir', 'Screwdriver set', 'Tool', -15, -8, -9),
  ]
}
