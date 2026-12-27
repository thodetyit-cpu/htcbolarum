import './globals.css'

export const metadata = {
  title: 'Happy New Year 2027 | Holy Trinity Church, Bolarum',
  description: 'New beginnings, renewed faith and unending grace. New Year greetings from CSI Holy Trinity Church, Bolarum.',
  metadataBase: new URL('https://htcbolarum.in'),
  openGraph: {
    title: 'Happy New Year 2027 | Holy Trinity Church, Bolarum',
    description: 'May the love of Christ fill our homes, guide our paths and unite us as one church family.',
    url: 'https://htcbolarum.in',
    siteName: 'Holy Trinity Church, Bolarum',
    type: 'website',
  },
}

export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>
}
