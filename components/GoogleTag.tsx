/** Google Tag Manager container from the Google tag install screen. */
export const GTM_ID = "GTM-TZKQN89D";

/**
 * Current Google tag snippet. Rendered as real <script> tags in <head> so
 * the container ID is in the first HTML response of every page. next/script
 * with beforeInteractive only preloads and queues the file, which Google's
 * install check can miss.
 */
export default function GoogleTag() {
  return (
    <>
      <script async src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} />
      <script
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
        }}
      />
    </>
  );
}
