import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      // This will apply JSX transform to both .jsx and .js files
      include: '**/*.{jsx,js}'
    })
  ],
  resolve: {
    extensions: ['.js', '.jsx', '.json']
  }
})
