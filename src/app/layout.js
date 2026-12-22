import localFont from 'next/font/local'
import './globals.css'

const instrumentSans = localFont({
  src: [
    { path: './fonts/instrument-sans-latin-wght-normal.woff2', weight: '400 700', style: 'normal' },
    { path: './fonts/instrument-sans-latin-wght-italic.woff2', weight: '400 700', style: 'italic' },
  ],
})

const instrumentSerif = localFont({
  src: './fonts/instrument-serif-latin-400-normal.woff2',
  weight: '400',
  variable: '--font-name',
  adjustFontFallback: 'Times New Roman',
})

export const metadata = {
  title: 'Ting Lin',
  description: 'Ting Lin is a writer and engineer based in Oakland, California.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${instrumentSans.className} ${instrumentSerif.variable}`}>
      <body>
        <main className="page">{children}</main>
      </body>
    </html>
  )
}
