
import './globals.css'
import { Analytics } from '@vercel/analytics/next'

export const metadata = { title: 'صيدليات البنداري - منذ 1980', description: '46 سنة من الثقة - Powered by MoSTa ChaT' }
export default function RootLayout({ children }) {
  return (<html lang="ar" dir="rtl"><body className="bg-zinc-50 antialiased">{children}<Analytics /></body></html>)
}
