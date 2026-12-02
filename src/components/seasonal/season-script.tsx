import {
  SEASONS,
  SEASON_PREVIEW_PARAM,
  SEASON_PREVIEW_STORAGE_KEY,
  SEASON_TIME_ZONE,
} from "@/lib/seasonal"

/**
 * Runs before the page paints and sets `<html data-season="…">` from today's
 * date in Cairo, so the seasonal skin never flashes in or out. Kept tiny and
 * dependency-free on purpose: it is inlined into every page.
 */
const script = `(function(){try{
var seasons=${JSON.stringify(SEASONS)};
var ids=seasons.map(function(s){return s.id});
var key=${JSON.stringify(SEASON_PREVIEW_STORAGE_KEY)};
var store=null;try{store=window.sessionStorage}catch(e){}
var q=new URLSearchParams(location.search).get(${JSON.stringify(SEASON_PREVIEW_PARAM)});
if(q&&store){
  if(q==="auto"){store.removeItem(key)}
  else if(q==="off"||ids.indexOf(q)>-1){store.setItem(key,q)}
}
var preview=store?store.getItem(key):null;
var active=null;
if(preview==="off"){active=null}
else if(preview&&ids.indexOf(preview)>-1){active=preview}
else{
  var parts=new Intl.DateTimeFormat("en-US",{timeZone:${JSON.stringify(SEASON_TIME_ZONE)},month:"numeric",day:"numeric"}).formatToParts(new Date());
  var m=0,d=0;
  for(var i=0;i<parts.length;i++){if(parts[i].type==="month")m=+parts[i].value;if(parts[i].type==="day")d=+parts[i].value}
  var today=m*100+d;
  for(var j=0;j<seasons.length;j++){
    var s=seasons[j],a=s.start.month*100+s.start.day,b=s.end.month*100+s.end.day;
    if(a<=b?(today>=a&&today<=b):(today>=a||today<=b)){active=s.id;break}
  }
}
if(active){document.documentElement.setAttribute("data-season",active)}
}catch(e){}})();`

export default function SeasonScript() {
  return <script id="season-script" dangerouslySetInnerHTML={{ __html: script }} />
}
