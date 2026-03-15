import '@/styles/globals.css'
import { HeroUIProvider } from '@heroui/react'
import type { AppProps } from 'next/app'

function App({ Component, pageProps }: AppProps) {
  return (
    <HeroUIProvider>
      <Component {...pageProps} />
    </HeroUIProvider>
  )
}

export default App
