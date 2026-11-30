import { defineConfig } from 'vite'
import handlebars from 'vite-plugin-handlebars'
import { fileURLToPath, URL } from 'node:url'

const r = (p) => fileURLToPath(new URL(p, import.meta.url))

export default defineConfig({
  base: './',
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