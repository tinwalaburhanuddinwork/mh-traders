/**
 * Injects Google Analytics only when a real measurement ID is configured in
 * the environment (NEXT_PUBLIC_GA_MEASUREMENT_ID). No code runs otherwise,
 * so no fake scripts are ever added to the page.
 */
export default function AnalyticsScript() {
  const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

  if (!measurementId) {
    return null;
  }

  return (
    <>
      <script
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
        async
      />
      <script
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${measurementId}');
          `,
        }}
      />
    </>
  );
}