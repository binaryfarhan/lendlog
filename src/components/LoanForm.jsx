import { useState } from 'react'
import FormField from '@/components/FormField'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { CATEGORIES, todayString } from '@/lib/loans'
import { NOTES_LIMIT, validateLoan } from '@/lib/validation'

function getStartingValues(loan) {
  return {
    borrower: loan?.borrower ?? '',
    item: loan?.item ?? '',
    category: loan?.category ?? '',
    lentOn: loan?.lentOn ?? todayString(),
    dueOn: loan?.dueOn ?? '',
    notes: loan?.notes ?? '',
  }
}

// Used by both "Add" and "Edit". The parent decides what submitting does.
export default function LoanForm({ initialLoan, submitLabel, onSubmit, children }) {
  const [values, setValues] = useState(() => getStartingValues(initialLoan))
  const [touched, setTouched] = useState({})
  const [submitted, setSubmitted] = useState(false)

  // Errors are derived from values on each render. Keeping them in state
  // too would mean two sources of truth that could disagree.
  const errors = validateLoan(values)

  // Don't shout at the user before they have used a field.
  const visibleError = (name) => (touched[name] || submitted ? errors[name] : undefined)

  function handleChange(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
  }

  function handleBlur(event) {
    const { name } = event.target
    setTouched((current) => ({ ...current, [name]: true }))
  }

  function handleSubmit(event) {
    event.preventDefault() // stop the browser from reloading the page
    setSubmitted(true)

    const firstInvalid = Object.keys(errors)[0]
    if (firstInvalid) {
      // Use namedItem(): elements['item'] would return the collection's
      // built-in item() method instead of our "item" input.
      event.currentTarget.elements.namedItem(firstInvalid).focus()
      return
    }

    onSubmit({
      ...values,
      borrower: values.borrower.trim(),
      item: values.item.trim(),
      notes: values.notes.trim(),
    })
  }

  // Props shared by every control. "value" + "onChange" = controlled input.
  const fieldProps = (name) => ({
    id: name,
    name,
    value: values[name],
    onChange: handleChange,
    onBlur: handleBlur,
    'aria-invalid': Boolean(visibleError(name)),
    'aria-describedby': visibleError(name) ? `${name}-error` : undefined,
  })

  return (
    <Card>
      <CardContent>
        <form onSubmit={handleSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
          <FormField id="item" label="Item" error={visibleError('item')}>
            <Input {...fieldProps('item')} placeholder="e.g. Scientific calculator" />
          </FormField>

          <FormField id="borrower" label="Borrower" error={visibleError('borrower')}>
            <Input {...fieldProps('borrower')} placeholder="Friend's name" />
          </FormField>

          <div className="sm:col-span-2">
            <FormField id="category" label="Category" error={visibleError('category')}>
              <select
                {...fieldProps('category')}
                className="h-9 w-full rounded-md border border-input bg-card px-3 text-base focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive md:text-sm"
              >
                <option value="">Choose a category</option>
                {CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </FormField>
          </div>

          <FormField id="lentOn" label="Lent on" error={visibleError('lentOn')}>
            <Input {...fieldProps('lentOn')} type="date" max={todayString()} />
          </FormField>

          <FormField id="dueOn" label="Return by" error={visibleError('dueOn')}>
            <Input {...fieldProps('dueOn')} type="date" min={values.lentOn} />
          </FormField>

          <div className="sm:col-span-2">
            <FormField
              id="notes"
              label="Notes (optional)"
              hint={`${values.notes.length}/${NOTES_LIMIT} characters`}
              error={errors.notes}
            >
              <Textarea {...fieldProps('notes')} />
            </FormField>
          </div>

          <div className="flex gap-2 sm:col-span-2">
            <Button type="submit">{submitLabel}</Button>
            {children}
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
