import dotenv from 'dotenv'
dotenv.config()

import express from 'express'
import { ExpressAuth } from '@auth/express'
import Google from '@auth/express/providers/google'
//import Google from '@auth/core/providers/google'


// to verify that the environment variables are loaded correctly
console.log('--- Verifying Environment Variables ---')
console.log('AUTH_GOOGLE_ID:', process.env.AUTH_GOOGLE_ID ? 'Loaded' : 'MISSING')
console.log('AUTH_GOOGLE_SECRET:', process.env.AUTH_GOOGLE_SECRET ? 'Loaded' : 'MISSING')
console.log('AUTH_URL:', process.env.AUTH_URL ? 'Loaded' : 'MISSING')
console.log('-------------------------------------\n')


const app = express()
app.set('trust proxy', true)
//app.use("/auth", ExpressAuth({ providers: [ Google ] }))


app.use('/auth', (req, res, next) => {
  console.log('--- DIAGNOSTIC: Request entering /auth middleware ---');
  console.log('Method:', req.method);
  console.log('Original URL:', req.originalUrl); // e.g., /auth/signin/google
  console.log('Protocol:', req.protocol);       // e.g., http
  console.log('Hostname:', req.hostname);       // e.g., localhost
  console.log('Headers[host]:', req.headers['host']); // e.g., localhost:8080
  console.log('----------------------------------------------------');
  next(); // Pass the request to the next handler (authMiddleware)
});

//This is the entire Auth.js configuration

// const authMiddleware = ExpressAuth({
// //  basePath: "/auth",
//   secret: process.env.AUTH_SECRET,
//   trustHost: true,
//   debug: true, // Enable verbose logs
//   providers: [
//     Google({
//       clientId: process.env.AUTH_GOOGLE_ID || '',
//       clientSecret: process.env.AUTH_GOOGLE_SECRET || '',
//     }),
//   ],
//   callbacks: {
//     // Add simple logs to see if the flow succeeds
//     jwt: async ({ token, user }) => {
//       console.log('[auth][jwt callback]', { token, user })
//       return token
//     },
//     session: async ({ session, token }) => {
//       console.log('[auth][session callback]', { session, token })
//       return session
//     },
//   },
// })

// // All requests to /auth/* will be handled by Auth.js
//   app.use('/auth', authMiddleware)

app.use(
  '/auth',
  ExpressAuth({
    trustHost: true,
    providers: [
      Google({
        clientId: process.env.AUTH_GOOGLE_ID,
        clientSecret: process.env.AUTH_GOOGLE_SECRET,
      }),
    ],
  })
)

// A simple root page to initiate the login
app.get('/', (req, res) => {
  res.send(`
    <h1>Auth.js Test</h1>
    <a href="/auth/signin/google">Sign in with Google</a>
  `)
})

app.listen(8080, () => {
  console.log('Minimal test server running on http://localhost:8080')
})
