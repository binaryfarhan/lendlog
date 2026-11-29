import { useEffect, useState } from 'react'
import { makeSampleLoans } from '@/lib/loans'

const STORAGE_KEY = 'lendlog.loans'

function parseLoans(text) {
  try {
    const data = JSON.parse(text)
    return Array.isArray(data) ? data : []
  } catch {
    return []
  }
}

function readLoans() {
  try {
    return parseLoans(localStorage.getItem(STORAGE_KEY) ?? '[]')
  } catch {
    return [] // storage can be blocked by the browser
  }
}

export function useLoans() {
  // Pass the function itself (not readLoans()) so storage is read only
  // for the initial state, not on every render.
  const [loans, setLoans] = useState(readLoans)

  // Effect 1: keep localStorage in sync with React state.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(loans))
    } catch {
      // The app still works; data just won't survive a refresh.
    }
  }, [loans])

  // Effect 2: if another tab changes the data, update this tab too.
  useEffect(() => {
    function handleStorage(event) {
      if (event.key === STORAGE_KEY) setLoans(parseLoans(event.newValue ?? '[]'))
    }
    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage) // cleanup
  }, [])

  // Every update creates a NEW array/object. Mutating the old one would
  // keep the same reference, and React would skip the re-render.
  function addLoan(values) {
    const loan = { ...values, id: crypto.randomUUID(), returnedOn: null }
    setLoans((current) => [loan, ...current])
    return loan.id
  }

  function updateLoan(id, values) {
    setLoans((current) => current.map((loan) => (loan.id === id ? { ...loan, ...values } : loan)))
  }

  function deleteLoan(id) {
    setLoans((current) => current.filter((loan) => loan.id !== id))
  }

  function toggleReturned(id, today) {
    setLoans((current) =>
      current.map((loan) =>
        loan.id === id ? { ...loan, returnedOn: loan.returnedOn ? null : today } : loan,
      ),
    )
  }

  function loadSamples() {
    setLoans(makeSampleLoans())
  }

  return { loans, addLoan, updateLoan, deleteLoan, toggleReturned, loadSamples }
}
