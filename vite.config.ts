import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

/** Refuse to build if someone pastes a secret Supabase key where the public one goes. */
function refuseSecretKey(key: string) {
  let role = ''
  try {
    role = JSON.parse(atob(key.split('.')[1] ?? '')).role ?? ''
  } catch {
    /* not a JWT-style key, fine */
  }
  if (key.startsWith('sb_secret_') || role === 'service_role') {
    throw new Error(
      'VITE_SUPABASE_KEY is a SECRET key. Anyone opening the site could read every answer with it. ' +
        'Use the publishable (anon) key instead, and rotate this one in Supabase.',
    )
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  refuseSecretKey(env.VITE_SUPABASE_KEY ?? '')
  // the full address, only needed for the WhatsApp preview picture
  process.env.VITE_SITE_URL = (env.VITE_SITE_URL ?? '').replace(/\/$/, '')
  return {
    // The GitHub Actions workflow sets BASE_PATH to /<repo-name>/. Locally it's just /.
    base: process.env.BASE_PATH || '/',
    plugins: [react()],
    build: { target: 'es2022' },
  }
})
