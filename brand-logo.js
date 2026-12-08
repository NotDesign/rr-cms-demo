import {normalizeColors,DEFAULT_COLORS} from './color-preferences.js?v=14.8.1';
const blend=(color,target,weight)=>'#'+[1,3,5].map(i=>Math.round(parseInt(color.slice(i,i+2),16)*(1-weight)+parseInt(target.slice(i,i+2),16)*weight).toString(16).padStart(2,'0')).join('').toUpperCase();
// Recolor the supplied SVG artwork; never change its paths, proportions or lettering.
export function recolorLogo(svg,value){
 const colors=normalizeColors(value),replacements={'#00CF7B':colors.primary,'#E6C066':colors.accent};
 if(colors.primary!==DEFAULT_COLORS.primary)Object.assign(replacements,{'#00C574':colors.primary,'#00874F':blend(colors.primary,'#000000',.35),'#03E68B':blend(colors.primary,'#FFFFFF',.12)});
 if(colors.accent!==DEFAULT_COLORS.accent)Object.assign(replacements,{'#F2D16D':blend(colors.accent,'#FFFFFF',.18),'#C3913E':blend(colors.accent,'#000000',.25),'#F6E479':blend(colors.accent,'#FFFFFF',.3)});
 return svg.replace(/#[\da-f]{6}\b/gi,color=>replacements[color.toUpperCase()]||color);
}
export function installBrandLogos({doc=document,root=doc.documentElement,variants=['cms'],fetchSvg=url=>fetch(url).then(r=>{if(!r.ok)throw Error('Logo unavailable');return r.text();})}={}){
 const urls={cms:new URL('./assets/rr-logo.svg',import.meta.url).href,login:new URL('./login-demo/assets/figma-login-logo.svg',import.meta.url).href,favicon:new URL('./login-demo/assets/rr-favicon.svg',import.meta.url).href},sources=new Map(),cache=new Map();
 const colors=()=>normalizeColors({primary:root.style.getPropertyValue('--brand'),accent:root.style.getPropertyValue('--accent-gold')});
 function uri(kind,value){if(!sources.has(kind))return null;const key=kind+value.primary+value.accent;if(!cache.has(key)){if(cache.size>12)cache.clear();cache.set(key,'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(recolorLogo(sources.get(kind),value)));}return cache.get(key);}
 function refresh(){const value=colors();for(const image of doc.querySelectorAll('img[data-brand-logo]')){const src=uri(image.dataset.brandLogo,value);if(src&&image.getAttribute('src')!==src)image.setAttribute('src',src);}for(const link of doc.querySelectorAll('link[data-brand-favicon]')){const href=uri('favicon',value);if(href&&link.getAttribute('href')!==href)link.setAttribute('href',href);}}
 root.addEventListener('rr-colors-change',refresh);
 // The existing login carousel may finish loading its static logo later.
 // Reapply the saved colors after that image load; unchanged data URLs do not reload.
 const onLogoLoad=event=>{if(event.target?.dataset?.brandLogo)refresh();};
 doc.addEventListener?.('load',onLogoLoad,true);
 const ready=Promise.all([...new Set([...variants,'favicon'])].map(async kind=>{try{sources.set(kind,await fetchSvg(urls[kind]));}catch{/* Keep the original static artwork if loading fails. */}})).then(refresh);
 return {refresh,ready,destroy(){root.removeEventListener('rr-colors-change',refresh);doc.removeEventListener?.('load',onLogoLoad,true);}};
}
