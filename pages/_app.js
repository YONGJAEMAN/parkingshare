import "../styles/globals.css"
import Head from 'next/head'
import {useEffect} from 'react'
export default function App({ Component, pageProps }) {
  useEffect(()=>{
    if('serviceWorker' in navigator){
      navigator.serviceWorker.register('/sw.js').catch(()=>{})
    }
  },[])
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <meta name="theme-color" content="#000000" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="icon" href="/icon-192.svg" />
      </Head>
      <Component {...pageProps} />
    </>
  )
}
