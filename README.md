
# HomeDeals Daily

## Running the app

Install dependencies and start the development server:

```sh
npm install
npm run dev
```

Configure these values in `.env.local` before using the admin dashboard:

- `DATABASE_URL` - PostgreSQL connection string.
- `JWT_SECRET` - secret of at least 16 characters for signing admin sessions.
- `ADMIN_PASSWORD` - password used to create the initial admin account.
- `ADMIN_USERNAME` - optional initial admin username; defaults to `admin`.
- `ADMIN_MASTER_KEY` - optional alternate sign-in key for the admin account;
  use a private value of at least 16 characters.

Apply the database schema and initialize the admin account:

```sh
npm run db:migrate
```

The migration creates the `admin_users` table and stores a salted password hash
for one admin account. It does not overwrite that account on later runs. Sign in
at `/admin` using the configured initial credentials. There is no public
registration or non-admin account. When `ADMIN_MASTER_KEY` is set, the admin
can also enter it in the password field with the same admin username. The
master key is not stored in the database, and it does not replace the password
required to confirm a password change.
  