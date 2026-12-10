"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { CONSENT_EVENT, hasConsent, trackEvent } from "@/lib/consent";

const GA_ID = "G-VXYL7FDF1P";
const GTM_ID = "GTM-NRRK45V4";
const CLARITY_ID = "zr0is127de";

function contactChannel(href: string): string | null {
  if (href.startsWith("mailto:")) return "email";
  if (href.startsWith("tel:")) return "phone";
  if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) return "whatsapp";
  if (/^(\/fr)?\/contact([?#]|$)/.test(href)) return "contact_page";
  return null;
}

export function Tracking() {
  // Never track token-gated conversation pages: the URL itself is the access
  // secret, and analytics URLs are visible to all project viewers.
  const pathname = usePathname();
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const refresh = () => setAllowed(hasConsent());
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a[href]");
      const href = link?.getAttribute("href");
      const channel = href ? contactChannel(href) : null;
      if (channel) trackEvent("contact_click", { channel, page: window.location.pathname });
    };
    refresh();
    window.addEventListener(CONSENT_EVENT, refresh);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener(CONSENT_EVENT, refresh);
      document.removeEventListener("click", onClick);
    };
  }, []);

  if (!allowed || pathname?.startsWith("/messages")) return null;

  return (
    <>
      <Script id="gtag-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="gtm" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
      </Script>
      {CLARITY_ID && (
        <Script id="clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CLARITY_ID}");window.clarity("consent");`}
        </Script>
      )}
    </>
  );
}
