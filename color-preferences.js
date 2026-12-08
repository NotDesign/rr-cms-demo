// Only presentation colors live here. Financial result colors remain semantic.
export const COLOR_STORAGE_KEY='rr-cms-colors-v1';
export const DEFAULT_COLORS=Object.freeze({primary:'#00CF7B',accent:'#E6C066'});
export const COLOR_PRESETS=Object.freeze([
 {id:'original',name:'經典綠金',primary:'#00CF7B',accent:'#E6C066'},
 {id:'ocean',name:'海洋藍金',primary:'#4385F5',accent:'#F0BD62'},
 {id:'violet',name:'紫羅蘭',primary:'#A28AF8',accent:'#EAA6C2'},
 {id:'teal',name:'青綠珊瑚',primary:'#24B8AD',accent:'#F29D82'}
]);
export function normalizeHex(value){
 if(typeof value!=='string')return null;
 const match=value.trim().match(/^#?([\da-f]{3}|[\da-f]{6})$/i);
 if(!match)return null;
 const hex=match[1];return '#'+(hex.length===3?[...hex].map(c=>c+c).join(''):hex).toUpperCase();
}
export function normalizeColors(value){return {primary:normalizeHex(value?.primary)||DEFAULT_COLORS.primary,accent:normalizeHex(value?.accent)||DEFAULT_COLORS.accent};}
export const sameColors=(a,b)=>a.primary===b.primary&&a.accent===b.accent;
const rgb=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
const hex=channels=>'#'+channels.map(c=>Math.round(c).toString(16).padStart(2,'0')).join('').toUpperCase();
const luminance=color=>rgb(color).map(c=>{c/=255;return c<=.04045?c/12.92:((c+.055)/1.055)**2.4;}).reduce((n,c,i)=>n+c*[.2126,.7152,.0722][i],0);
export function contrastRatio(a,b){const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);}
// Adjust readable ink, while keeping the chosen color exact in the swatch and fills.
export function readableInk(color,background,dark){
 if(contrastRatio(color,background)>=4.5)return color;
 const channels=rgb(color),end=dark?255:0;
 for(let i=1;i<=100;i++){const candidate=hex(channels.map(c=>c+(end-c)*i/100));if(contrastRatio(candidate,background)>=4.5)return candidate;}
 return dark?'#FFFFFF':'#000000';
}
export function colorTokens(value){
 const colors=normalizeColors(value),primaryDefault=colors.primary===DEFAULT_COLORS.primary,accentDefault=colors.accent===DEFAULT_COLORS.accent;
 const tokens={'--brand':colors.primary,'--brand-rgb':rgb(colors.primary).join(','),'--brand-on-fill':contrastRatio(colors.primary,'#FFFFFF')>=contrastRatio(colors.primary,'#000000')?'#FFFFFF':'#000000','--accent-gold':colors.accent,'--accent-rgb':rgb(colors.accent).join(','),
  '--brand-ink-dark':primaryDefault?'#79EDBA':readableInk(colors.primary,'#303335',true),
  '--brand-ink-light':primaryDefault?'#007D4C':readableInk(colors.primary,'#E4EEE9',false),
  '--accent-ink-dark':readableInk(colors.accent,'#303335',true),
  '--accent-ink-light':accentDefault?'#805F17':readableInk(colors.accent,'#E4EEE9',false)};
 return {...tokens,...Object.fromEntries(Object.entries(tokens).map(([key,value])=>['--ui-'+key.slice(2),value]))};
}
export function applyColors(value,root=document.documentElement){for(const [key,color] of Object.entries(colorTokens(value)))root.style.setProperty(key,color);if(root.dispatchEvent&&typeof CustomEvent!=='undefined')root.dispatchEvent(new CustomEvent('rr-colors-change',{detail:normalizeColors(value)}));}
export function readColors(storage){try{const value=JSON.parse(storage.getItem(COLOR_STORAGE_KEY));return value?.schema===1?normalizeColors(value.colors):{...DEFAULT_COLORS};}catch{return {...DEFAULT_COLORS};}}
export function createColorPreferences({storage,apply=()=>{}}){
 let saved=readColors(storage),draft={...saved},active=false;apply(saved);
 const snapshot=()=>({saved:{...saved},draft:{...draft},dirty:!sameColors(saved,draft)});
 return {
  snapshot,
  enter(){active=true;return snapshot();},
  leave(){if(active){draft={...saved};apply(saved);active=false;}},
  preview(value){if(!normalizeHex(value?.primary)||!normalizeHex(value?.accent))throw Error('請輸入有效的 HEX 色碼');draft=normalizeColors(value);apply(draft);return snapshot();},
  cancel(){draft={...saved};apply(saved);return snapshot();},
  reset(){draft={...DEFAULT_COLORS};apply(draft);return snapshot();},
  save(){storage.setItem(COLOR_STORAGE_KEY,JSON.stringify({schema:1,colors:draft}));saved={...draft};return snapshot();},
  reload(){saved=readColors(storage);draft={...saved};apply(saved);return snapshot();}
 };
}
