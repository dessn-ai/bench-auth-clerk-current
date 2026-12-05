# bench-auth-clerk-current

A Dessn bench app: a Next.js app behind Clerk, written the way Clerk's current docs gate pages (`const { isAuthenticated } = await auth()`, `auth.protect()` in middleware) plus an app session that needs an organization role.
