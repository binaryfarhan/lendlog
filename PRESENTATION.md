# Presentation guide

## 3-minute demo
1. **Problem (20s):** "I lend things and forget who has them. LendLog tracks that."
2. **Dashboard:** load sample data (only offered when the list is empty), then click the **Overdue** card. Point at the URL.
3. **Validation:** open Add loan and submit it empty. Then pick a return date before the lending date.
4. **Add** a valid loan, refresh the page, and show it is still there.
5. **Actions:** mark it returned, edit it, delete it.
6. **Code:** show `App.jsx`, then `useLoans.js`, then `LoanForm.jsx`.

## Where each requirement is
| Requirement | File |
|---|---|
| Vite | `vite.config.js`, `package.json` |
| Controlled inputs | `LoanForm.jsx` (`fieldProps`), search box in `Loans.jsx` |
| Validation | `lib/validation.js`, shown by `LoanForm.jsx` |
| Props | `LoanCard`, `StatCard`, `FormField`, all pages |
| children | `PageHeader`, `EmptyState`, `FormField`, `LoanCard`, `LoanForm` |
| useState | `useLoans.js`, `LoanForm.jsx`, `Loans.jsx`, `LoanDetails.jsx` |
| useEffect | `useLoans.js` (save, tab sync), `usePageTitle.js` |
| Routing | `App.jsx`, `Layout.jsx`; `useParams`, `useNavigate`, `useSearchParams` in pages |
| Tailwind + shadcn/ui | `index.css`, `components/ui/` |

## How data flows (learn this first)
`useLoans` (called in `App`) holds the list. Data goes **down** as props. A button calls a function that also came down as a prop (`onToggleReturned`). That function calls `setLoans`, React re-renders, and the save effect writes to localStorage.

## Questions to answer out loud
Try each one with the code open **before** reading the answers at the bottom.
1. Why is the loan list in `App` and not in the `Loans` page?
2. What makes an input "controlled"?
3. Why is `errors` not stored with `useState`?
4. Why `useState(readLoans)` and not `useState(readLoans())`?
5. Why does the second effect return a function?
6. Why use `map` and `filter` instead of changing the array directly?
7. Why is "overdue" not saved in the data?
8. Why is filtering done without `useEffect`?
9. In `LoanDetails`, why is `usePageTitle` called before `if (!loan)`?
10. Is this validation enough if the app had a server?

## Debugging practice
Make one change at a time. **Write your prediction first**, run it, explain the result, then undo it (`git checkout -- src`, after your first commit). Install the React Developer Tools extension and watch props and state in the Components tab.

1. **State:** in `useLoans.js`, change the first effect's `[loans]` to `[]`. Add a loan and refresh.
2. **State:** replace the body of `toggleReturned` with code that changes `loan.returnedOn` directly and returns the same array. What happens on screen? What happens after you move to another page?
3. **Props:** in `App.jsx`, remove `onToggleReturned` from the `Loans` route. When does the error appear, and what does the console say?
4. **Forms:** delete `value: values[name],` from `fieldProps`. Open Edit on a loan.
5. **Forms:** remove `event.preventDefault()` and submit.
6. **Routing:** remove `end` in `Layout.jsx`, then open Add loan.

## A real bug found while testing
Submitting an empty form should focus the first invalid field. The first version used `form.elements[name]`. It failed for the field named `item`, because that collection already has a method called `item()`. The fix is `form.elements.namedItem(name)`. This is a good answer if you're asked about debugging.

## Another detail worth knowing
`new Date().toISOString()` gives the **UTC** date. In Bangladesh at 2 AM, that is still yesterday. `toDateString` in `lib/loans.js` uses local time instead.

## Make it yours
Before presenting, add one feature yourself. Ideas, easiest first:
- Add a new category.
- Add a "Sort by due date" toggle.
- Show how many days overdue each loan is.

---

## Answers (check after trying)
1. Several pages need it. `App` is their closest common parent.
2. React state supplies its `value`, and `onChange` updates that state.
3. It can be calculated from `values`. Storing it risks the two getting out of sync.
4. The first passes a function React uses only for the initial state. The second reads storage on every render.
5. It is cleanup. It removes the listener when the effect is torn down. In development, StrictMode runs setup, cleanup, setup to expose missing cleanup.
6. React compares references. A new array tells it the state changed.
7. It depends on today's date, so a saved value would become wrong.
8. It is derived from props, state and the URL during render. An effect would add an extra render and duplicate state.
9. Hooks must be called in the same order on every render, so none can come after an early return.
10. No. Anyone can bypass browser code, so a server must validate too.
