# Roles, data model and security

## Roles

| Role | Can do |
|---|---|
| Admin | Everything: add, edit, delete and upload records on every page, and Manage users |
| Viewer | Look, search, filter, export and share. Cannot change data |
| Not listed | Signs in, then sees "Waiting for approval" and no data |

A person is listed by email in the `members` collection. The email must be verified.

## Firestore data model

```
members/{email}                  { role: "admin" | "viewer", updated, by }
datasets/{pageId}                { chunks, count, updated, by }
datasets/{pageId}/chunks/{n}     { json: "[ ...records... ]" }
```

- `{email}` is the lowercase email address.
- `{pageId}` is one of: usage, hiring, yield, cropprice, fuel, fertilizer, area, kapp, water, cases.
- Records are stored as JSON text in chunks of up to about 700 KB, because one Firestore document is limited to 1 MB.
- Until an admin saves data for a page, that page shows built-in sample data.

## Security

- Rules are in `firebase/firestore.rules`. Reading needs a verified email listed in `members`. Writing needs the `admin` role.
- The Firebase web key in `src/js/config/firebase-config.js` is public by design. Do not rely on hiding it.
- Do not put customer files in the repository. `.gitignore` blocks `.xlsx`, `.xls` and `.csv`.
