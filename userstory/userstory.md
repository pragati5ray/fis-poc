## User story
As a **checker**, I want to log in and view client account balances, so that I can review them without approving or changing anything.

## Acceptance criteria
- [ ] Login page with username and password. No backend; frontend only.
- [ ] Password is not stored in plain text (hashed in the code).
- [ ] Login as `checker` shows no approve or disable option (read-only).
- [ ] After login, a client dropdown shows **Client A** and **Client B**.
- [ ] Selecting a client shows that client's records in a table.
- [ ] Sign out returns to the login page.
- [ ] The utility opens directly from `index.html`.

## Table columns
| Entity ID | Entity Name | GL Account | Account Description | Currency | Period | Opening Balance | Debit Movement | Credit Movement | Closing Balance |
|---|---|---|---|---|---|---|---|---|---|

## Sample record
| Field | Value |
|---|---|
| Entity ID | ABC001 |
| Entity Name | ABC Ltd |
| GL Account | 100100 |
| Account Description | Cash & Bank |
| Currency | USD |
| Period | Dec-2026 |
| Opening Balance | 40,000 |
| Debit Movement | 10,000 |
| Credit Movement | 0 |
| Closing Balance | 50,000 |
