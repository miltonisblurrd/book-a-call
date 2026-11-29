"use client";

import { ConsentScript, CookieBanner, CookieConsentProvider, CookieSettings } from "@/components/cookie-consent";

export default function CookieConsent({ children }: { children: React.ReactNode }) {
  return (
    <CookieConsentProvider
      config={{
        consentVersion: "1.0.0",
        privacyPolicyUrl: "/privacy",
        position: "bottom",
        googleConsentMode: {
          enabled: true,
          mapping: {
            analytics_storage: "analytics",
            ad_storage: "marketing",
            ad_user_data: "marketing",
            ad_personalization: "marketing",
            functionality_storage: "preferences",
            personalization_storage: "preferences",
            security_storage: "necessary",
          },
        },
      }}
    >
      {children}
      <CookieBanner
        title="Cookies"
        description="Analytics and session recordings stay off until you accept. Necessary cookies keep the site working."
        className="rounded-none border-2 border-[#003399] bg-[#fbfaf6] font-mono text-[#003399]"
      />
      <CookieSettings className="rounded-none border-2 border-[#003399]" />
      <ConsentScript id="inspectlet" category="analytics">
        {`(function() {
          window.__insp = window.__insp || [];
          __insp.push(['wid', 1477295431]);
          var ldinsp = function(){
            if (typeof window.__inspld != "undefined") return;
            window.__inspld = 1;
            var insp = document.createElement('script');
            insp.type = 'text/javascript';
            insp.async = true;
            insp.id = "inspsync";
            insp.src = 'https://cdn.inspectlet.com/inspectlet.js?wid=1477295431&r=' + Math.floor(new Date().getTime()/3600000);
            var x = document.getElementsByTagName('script')[0];
            x.parentNode.insertBefore(insp, x);
          };
          setTimeout(ldinsp, 0);
        })();`}
      </ConsentScript>
    </CookieConsentProvider>
  );
}
