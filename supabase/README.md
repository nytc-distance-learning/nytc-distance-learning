# Grayson Supabase test backend

1. Create a Supabase project on the free plan.
2. Open **SQL Editor** and run `schema.sql`.
3. Add the Supabase browser SDK to the app and call:

```js
GraysonSupabase.configure({ url: SUPABASE_URL, anonKey: SUPABASE_ANON_KEY });
```

Keep `SUPABASE_URL` and `SUPABASE_ANON_KEY` in deployment configuration. Never commit service-role keys or student data. The schema uses pseudonymous display codes and row-level security so teachers only access their classes and submissions.
