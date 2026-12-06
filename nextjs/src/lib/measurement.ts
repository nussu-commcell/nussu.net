/* Product analytics beside GA4: Microsoft Clarity (heatmaps, session replay) and PostHog (events, replay,
   exceptions). Both load only on the production host and after the page has loaded, so Vercel previews and
   localhost send nothing. Both IDs are public client-side values. Leave one empty to switch that tool off. */

/** The production hosts. Anything else (previews, localhost) loads nothing. */
export const MEASURED_HOSTS = ["nussu.net", "www.nussu.net"];

/** Clarity project "NUSSU", Kelin Studio Clarity account. */
export const CLARITY_PROJECT_ID = "zorebydwav";

/** PostHog project 794374 "NUSSU (nussu.net)", org "Kelin Studio Website", US cloud. */
export const POSTHOG_TOKEN = "phc_uC2db96AcaZUwTcSjf7bosRE5XZfNWchXcAzF5iYEizr";
export const POSTHOG_HOST = "https://us.i.posthog.com";

/** Clarity's standard snippet, gated to MEASURED_HOSTS and deferred to the load event. */
export const CLARITY_LOADER = CLARITY_PROJECT_ID
  ? `(function(){
  if (${JSON.stringify(MEASURED_HOSTS)}.indexOf(location.hostname) === -1) return;
  function go(){(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CLARITY_PROJECT_ID}");}
  if (document.readyState === "complete") setTimeout(go, 0); else window.addEventListener("load", function(){ setTimeout(go, 0); }, { once: true });
})();`
  : "";
