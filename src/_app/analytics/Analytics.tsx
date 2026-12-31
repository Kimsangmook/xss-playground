import Script from "next/script";
import { GOOGLE } from "@/shared/config";

interface Props {
  nonce?: string;
}

export const Analytics = ({ nonce }: Props) => {
  return (
    <>
      {GOOGLE.ga && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE.ga}`}
            strategy="afterInteractive"
            nonce={nonce}
          />
          <Script id="ga-init" strategy="afterInteractive" nonce={nonce}>
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GOOGLE.ga}', { anonymize_ip: true });`}
          </Script>
        </>
      )}
    </>
  );
};
