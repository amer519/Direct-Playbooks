import { Html, Head, Main, NextScript } from 'next/document'
export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta name="description" content="Direct to consumer playbooks, scripts, and templates for makers" />
        <meta property="og:title" content="Direct Playbooks" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="/hero_dtc_dm_whatsapp.png" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
