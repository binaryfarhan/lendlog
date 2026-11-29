import { Route, Routes } from 'react-router'
import Layout from '@/components/Layout'
import { useLoans } from '@/hooks/useLoans'
import Dashboard from '@/pages/Dashboard'
import EditLoan from '@/pages/EditLoan'
import LoanDetails from '@/pages/LoanDetails'
import Loans from '@/pages/Loans'
import NewLoan from '@/pages/NewLoan'
import NotFound from '@/pages/NotFound'

export default function App() {
  // The loan list lives here, the closest common parent of every page.
  // Pages receive data and actions through props.
  const { loans, addLoan, updateLoan, deleteLoan, toggleReturned, loadSamples } = useLoans()

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Dashboard loans={loans} onLoadSamples={loadSamples} />} />
        <Route path="loans" element={<Loans loans={loans} onToggleReturned={toggleReturned} />} />
        <Route path="loans/new" element={<NewLoan onAdd={addLoan} />} />
        <Route
          path="loans/:loanId"
          element={
            <LoanDetails loans={loans} onDelete={deleteLoan} onToggleReturned={toggleReturned} />
          }
        />
        <Route path="loans/:loanId/edit" element={<EditLoan loans={loans} onUpdate={updateLoan} />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
