import { CATEGORIES, todayString } from './loans'

export const NOTES_LIMIT = 200

// Takes the form values, returns an object of error messages.
// An empty object means the form is valid.
export function validateLoan(values, today = todayString()) {
  const errors = {}
  const borrower = values.borrower.trim()
  const item = values.item.trim()

  if (!item) errors.item = 'Enter what you lent.'
  else if (item.length > 60) errors.item = 'Keep the item name to 60 characters or fewer.'

  if (!borrower) errors.borrower = 'Enter who borrowed it.'
  else if (borrower.length < 2) errors.borrower = 'Name needs at least 2 characters.'

  if (!CATEGORIES.includes(values.category)) errors.category = 'Choose a category.'

  if (!values.lentOn) errors.lentOn = 'Pick the date you lent it.'
  else if (values.lentOn > today) errors.lentOn = 'The lending date cannot be in the future.'

  if (!values.dueOn) errors.dueOn = 'Pick a return date.'
  else if (values.lentOn && values.dueOn < values.lentOn)
    errors.dueOn = 'The return date cannot be before the lending date.'

  if (values.notes.length > NOTES_LIMIT)
    errors.notes = `Notes can be at most ${NOTES_LIMIT} characters.`

  return errors
}
