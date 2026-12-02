const fs=require('fs');
const names=`languages house layers message-circle users coffee heart-handshake shopping-bag stethoscope train-front landmark briefcase-business shield-alert pill calendar-clock house-plus play pause square volume-2 printer eye eye-off check circle-check-big circle-x arrow-right chevron-left book-open list-checks lightbulb trophy info phone search bookmark bookmark-check star sparkles triangle-alert text-select gauge settings globe x rotate-ccw award graduation-cap mouse-pointer-click hand-heart life-buoy messages-square repeat volume-x copy flag map-pin mail clock circle-help send building-2 heart car car-front siren users-round baby party-popper smartphone circle-parking footprints moon route wrench octagon-alert signpost traffic-cone milestone utensils message-circle-warning list-filter chevron-down layout-grid circle audio-lines mic user-round circle-play hand badge-check shopping-cart luggage phone-call download moon-star share upload flame qr-code chart-column headphones`.split(/\s+/);
let out='<svg xmlns="http://www.w3.org/2000/svg" style="display:none">\n';
const miss=[];
for(const n of names){const p='package/icons/'+n+'.svg';if(!fs.existsSync(p)){miss.push(n);continue;}
 const s=fs.readFileSync(p,'utf8');const inner=s.replace(/^[\s\S]*?<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'').replace(/<!--[\s\S]*?-->/g,'').trim();
 out+=`<symbol id="i-${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${inner}</symbol>\n`;}
out+='</svg>';
fs.writeFileSync('/workspace/deutsch-app/assets/icons/sprite.svg',out);
// also as JS so it works under file://
fs.writeFileSync('/workspace/deutsch-app/assets/icons/sprite.js','/* Lucide icons (ISC License) – https://lucide.dev */\ndocument.addEventListener("DOMContentLoaded",()=>{const d=document.createElement("div");d.innerHTML='+JSON.stringify(out)+';document.body.prepend(d.firstChild);});\n');
console.log('missing',miss);
