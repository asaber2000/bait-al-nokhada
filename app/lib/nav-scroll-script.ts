/**
 * Runs inline in <head>, before anything is painted, and does not wait for hydration.
 *
 * - `data-scrolled` on <html> mirrors `scrollY > 80`.
 * - On a refresh the browser can paint a frame or two at the top before it restores the scroll
 *   position. The state is therefore saved on `pagehide` and applied straight away on reload,
 *   then corrected by the first `scroll` event, or after `load` if nothing was restored.
 * - `data-nav-ready` enables the header transitions. It is added on the first user input, or
 *   shortly after `load` once scroll restoration has settled, so the initial state never animates.
 *
 * Styled through the `scrolled:` and `nav-ready:` variants in app/globals.css.
 */
export const navScrollScript = `(function(){
var d=document.documentElement,key="nav-scrolled";
if("scrollRestoration" in history)history.scrollRestoration="auto";
function sync(){d.toggleAttribute("data-scrolled",window.scrollY>80)}
sync();
try{
var nav=performance.getEntriesByType("navigation")[0];
if(nav&&nav.type==="reload"&&sessionStorage.getItem(key)===location.pathname)d.setAttribute("data-scrolled","");
}catch(e){}
addEventListener("scroll",sync,{passive:true});
addEventListener("pagehide",function(){
try{window.scrollY>80?sessionStorage.setItem(key,location.pathname):sessionStorage.removeItem(key)}catch(e){}
});
var inputs=["wheel","touchstart","pointerdown","keydown"];
function ready(){d.setAttribute("data-nav-ready","");inputs.forEach(function(e){removeEventListener(e,ready)})}
inputs.forEach(function(e){addEventListener(e,ready,{passive:true})});
addEventListener("load",function(){setTimeout(function(){sync();ready()},300)});
})()`;
