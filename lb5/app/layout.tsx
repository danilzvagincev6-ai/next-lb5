import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Notes App',
  description: 'Приложение для заметок',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <header>
          <a href="/">Notes App</a>
          <a href="/notes">Заметки</a>
        </header>
        <main>{children}</main>
      </body>
    </html>
  )
}