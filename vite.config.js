import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({ plugins: [react(), tailwindcss()], server: {port:5173, strictPort:true, proxy:{"/api/admin-event":"http://127.0.0.1:18184","/api/feedback":"http://127.0.0.1:18184","/api/admin":"http://127.0.0.1:18184","/api/auth":"http://127.0.0.1:18184","/api/saved-analyses":"http://127.0.0.1:18184"}} })
