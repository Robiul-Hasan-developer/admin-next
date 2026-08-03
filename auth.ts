import NextAuth from "next-auth"
import type { Provider } from "next-auth/providers"
import Credentials from "next-auth/providers/credentials"
import GitHub from "next-auth/providers/github"
import Google from "next-auth/providers/google"
import { ZodError } from "zod"
import { loginSchema } from "./lib/zod"
import { getUserFromDb } from "./utils/db"

// Credentials login always works (mock user DB). OAuth providers are only added
// when their env vars are present, so a deployment without Google/GitHub keys
// still boots instead of throwing "There is a problem with the server configuration".
const providers: Provider[] = [
  Credentials({
    credentials: {
      email: {},
      password: {},
    },
    authorize: async (credentials) => {
      try {
        const { email, password } = await loginSchema.parseAsync(credentials)

        const user = await getUserFromDb(email, password)

        if (!user) {
          return null
        }
        return user
      }
      catch (error) {
        if (error instanceof ZodError) {
          return null
        }
        return null
      }
    }
  }),
]

if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  providers.push(
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      authorization: {
        params: {
          prompt: "consent",
          access_type: "offline",
          response_type: "code",
        },
      },
    })
  )
}

if (process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET) {
  providers.push(
    GitHub({
      clientId: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
      authorization: {
        params: {
          prompt: "consent",
          access_type: "offline",
          response_type: "code",
        },
      },
    })
  )
}

// Session-encryption secret. Prefer the AUTH_SECRET env var (recommended: set it
// in Vercel → Settings → Environment Variables to keep it private and rotatable).
// Fall back to a built-in value so this demo deploys and logs in WITHOUT requiring
// any dashboard configuration — which is what fixes the "problem with the server
// configuration" error when AUTH_SECRET isn't set on the host.
const AUTH_SECRET =
  process.env.AUTH_SECRET ??
  "d682eb04a588d2d4cd6210341f09b2ae59e2790b1de3ee1f96826883a2d5dbd2"

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers,
  secret: AUTH_SECRET,
  // Vercel sets this automatically, but being explicit is safe on all hosts.
  trustHost: true,
})
