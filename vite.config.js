import { defineConfig } from 'vite'
import handlebars from 'vite-plugin-handlebars'
import { fileURLToPath, URL } from 'node:url'

const r = (p) => fileURLToPath(new URL(p, import.meta.url))

export default defineConfig({
  base: './',
  server: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: true,
  },
  plugins: [
    handlebars({
      partialDirectory: r('src/partials'),
    }),
  ],
  build: {
    rollupOptions: {
      input: {
        main: r('index.html'),
        books: r('books.html'),
        about: r('about.html'),
        journal: r('journal.html'),
        contact: r('contact.html'),
        notFound: r('404.html'),
      },
    },
  },
})