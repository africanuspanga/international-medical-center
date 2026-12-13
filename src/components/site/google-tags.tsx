import Script from "next/script";
import { getSettings } from "@/lib/cms/content";
import { GOOGLE_TAG_DEFAULTS } from "@/lib/cms/collections";

// IDs are validated so only a genuine Google ID can reach the inline script.
const VALID = {
  ga4: /^G-[A-Z0-9]{4,20}$/,
  gtm: /^GTM-[A-Z0-9]{4,12}$/,
  ads: /^AW-[0-9]{6,15}$/,
};

type TagKey = keyof typeof GOOGLE_TAG_DEFAULTS;

export async function getGoogleTagIds() {
  const settings = await getSettings();
  // A value saved in Admin → Settings wins (an empty value switches the tag
  // off). If the setting was never saved or settings can't be loaded, fall
  // back to the env var, then to the clinic's built-in default.
  const pick = (key: TagKey, env: string | undefined, re: RegExp) => {
    const raw = key in settings ? settings[key] : env || GOOGLE_TAG_DEFAULTS[key];
    const v = (raw ?? "").trim().toUpperCase();
    return re.test(v) ? v : "";
  };
  // Two Tag Manager containers: the global team's and the local team's.
  const gtm = [
    pick("gtm_container_id", process.env.NEXT_PUBLIC_GTM_ID, VALID.gtm),
    pick("gtm_container_id_2", process.env.NEXT_PUBLIC_GTM_ID_2, VALID.gtm),
  ].filter((id, i, all) => id && all.indexOf(id) === i);
  return {
    gtm,
    ga4: pick("ga4_measurement_id", process.env.NEXT_PUBLIC_GA_ID, VALID.ga4),
    ads: pick("google_ads_id", process.env.NEXT_PUBLIC_GOOGLE_ADS_ID, VALID.ads),
  };
}

/** Google Tag Manager containers + optional GA4 / Google Ads (gtag.js). */
export async function GoogleTags() {
  const { gtm, ga4, ads } = await getGoogleTagIds();
  const gtagIds = [ga4, ads].filter(Boolean);
  if (gtm.length === 0 && gtagIds.length === 0) return null;

  // Same setup as Google's container snippet: one shared dataLayer +
  // gtag('js'), the standard gtm.start event, then every GTM loader. Several
  // containers on one page share the dataLayer — Google supports this.
  const init = [
    "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());",
    gtm.length ? "dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});" : "",
    ...gtagIds.map((id) => `gtag('config','${id}');`),
  ].join("");

  return (
    <>
      <Script id="google-tags-init" strategy="afterInteractive">
        {init}
      </Script>
      {gtm.map((id) => (
        <Script key={id} id={`gtm-loader-${id}`} src={`https://www.googletagmanager.com/gtm.js?id=${id}`} strategy="afterInteractive" />
      ))}
      {gtagIds.length > 0 && (
        <Script id="gtag-loader" src={`https://www.googletagmanager.com/gtag/js?id=${gtagIds[0]}`} strategy="afterInteractive" />
      )}
    </>
  );
}

/** Tag Manager <noscript> fallback — render as the first child of <body>. */
export async function GoogleTagManagerNoScript() {
  const { gtm } = await getGoogleTagIds();
  if (gtm.length === 0) return null;
  return (
    <noscript>
      {gtm.map((id) => (
        <iframe
          key={id}
          src={`https://www.googletagmanager.com/ns.html?id=${id}`}
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
          title={`Google Tag Manager ${id}`}
        />
      ))}
    </noscript>
  );
}
