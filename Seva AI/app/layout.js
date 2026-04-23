import './globals.css'
import { ActivityProvider } from '@/context/ActivityContext'
import Navbar from '@/components/Navbar'

export const metadata = {
  title: 'Vaidhya Saradhi',
  description: 'An AI-Assisted Healthcare Platform for Rural Empowerment',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ActivityProvider>
          <Navbar />
          <div className="pt-16">
            {children}
          </div>
        </ActivityProvider>
      </body>
    </html>
  )
}
