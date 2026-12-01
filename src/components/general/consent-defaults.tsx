/**
 * Google Consent Mode v2 defaults. Must render before GTM loads.
 * EEA, UK and Switzerland start denied until the visitor accepts; elsewhere the
 * default is granted and the visitor can still decline in the banner.
 * A saved choice (localStorage "fg_consent") is re-applied immediately.
 */
const SCRIPT = `
window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
var eea=['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','GB','CH'];
gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',region:eea,wait_for_update:500});
gtag('consent','default',{analytics_storage:'granted',ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted'});
try{var c=localStorage.getItem('fg_consent');if(c==='granted'||c==='denied'){gtag('consent','update',{analytics_storage:c,ad_storage:c,ad_user_data:c,ad_personalization:c});}}catch(e){}
`

export default function ConsentDefaults() {
  return <script id="consent-defaults" dangerouslySetInnerHTML={{ __html: SCRIPT }} />
}
