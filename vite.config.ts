import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  // The preview proxy sends its own hostname. Vite 5 blocks unknown hosts, so
  // VITE_ALLOWED_HOST (from .env or the shell) lists the hostname to allow.
  const env = loadEnv(mode, process.cwd(), '')
  const allowedHosts = env.VITE_ALLOWED_HOST ? [env.VITE_ALLOWED_HOST] : []

  return {
    plugins: [react()],
    server: {
      host: '0.0.0.0',
      port: 3000,
      allowedHosts,
    },
  }
})
