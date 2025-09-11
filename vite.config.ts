import react from '@vitejs/plugin-react'
import path from "path"

export default async () => {
  const { defineConfig } = await import('vite')
  return defineConfig({
    plugins: [react()],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  })
}
