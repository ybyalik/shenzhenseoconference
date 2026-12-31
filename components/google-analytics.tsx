import Script from 'next/script';

const GA_ID = 'G-H6T55WXXCB';

/** Visitor counter. Runs on the public site only, so preview and local visits are not counted. */
export function GoogleAnalytics() {
  if (process.env.VERCEL_ENV !== 'production') return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="google-analytics" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', '${GA_ID}');`}
      </Script>
    </>
  );
}
