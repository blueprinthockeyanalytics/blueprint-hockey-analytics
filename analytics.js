// analytics.js -- visitor counts (Cloudflare Web Analytics: free, no cookies).
// Paste the token from Cloudflare (dash.cloudflare.com -> Analytics & Logs ->
// Web Analytics -> your site -> "Manage site" -> JS snippet, the "token" value)
// between the quotes below. While it's empty, nothing is loaded.
(function () {
  var CF_TOKEN = "5005f5a387d64be8952468887ee456ab";
  if (!CF_TOKEN) return;
  if (window.top !== window.self) return;          // compare page's embedded cards: don't double count
  if (/^(localhost|127\.)/.test(location.hostname)) return;
  var s = document.createElement("script");
  s.defer = true;
  s.src = "https://static.cloudflareinsights.com/beacon.min.js";
  s.setAttribute("data-cf-beacon", JSON.stringify({ token: CF_TOKEN }));
  document.head.appendChild(s);
})();

// Meta Pixel (Facebook/Instagram ads): counts page views so ads can be measured and
// retargeted. Same rules as above: not inside embedded frames, not on localhost.
(function () {
  // Blueprint Hockey Analytics business portfolio pixel (the one connected to the ad account).
  var PIXEL_IDS = ["976039942036417"];
  if (!PIXEL_IDS.length) return;
  if (window.top !== window.self) return;
  if (/^(localhost|127\.)/.test(location.hostname)) return;
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};
  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
  n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];
  s.parentNode.insertBefore(t,s)}(window, document,'script',
  'https://connect.facebook.net/en_US/fbevents.js');
  PIXEL_IDS.forEach(function (id) { fbq('init', id); });
  fbq('track', 'PageView');
})();
