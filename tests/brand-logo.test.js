import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {recolorLogo,installBrandLogos} from '../brand-logo.js';
import {DEFAULT_COLORS} from '../color-preferences.js';
const read=file=>readFileSync(new URL('../'+file,import.meta.url),'utf8');
test('supplied logos keep their exact geometry and default appearance',()=>{
 for(const file of ['assets/rr-logo.svg','login-demo/assets/figma-login-logo.svg','login-demo/assets/rr-favicon.svg']){
  const svg=read(file);assert.equal(recolorLogo(svg,DEFAULT_COLORS),svg);
  const themed=recolorLogo(svg,{primary:'#4385F5',accent:'#EAA6C2'});
  assert.deepEqual([...themed.matchAll(/\bd="([^"]+)"/g)].map(m=>m[1]),[...svg.matchAll(/\bd="([^"]+)"/g)].map(m=>m[1]));
  assert.equal(themed.match(/viewBox="[^"]+"/)[0],svg.match(/viewBox="[^"]+"/)[0]);assert.ok(themed.includes('#4385F5'));
 }
});
test('logo primary and secondary can change independently and unsafe values never enter SVG',()=>{
 const svg=read('assets/rr-logo.svg'),primary=recolorLogo(svg,{primary:'#ABCDEF',accent:DEFAULT_COLORS.accent});assert.match(primary,/#ABCDEF/);assert.match(primary,/#E6C066/);
 const secondary=recolorLogo(svg,{primary:DEFAULT_COLORS.primary,accent:'#123456'});assert.match(secondary,/#00CF7B/);assert.match(secondary,/#123456/);
 assert.equal(recolorLogo(svg,{primary:'"/><script>',accent:'url(evil)'}),svg);
});
test('logo refresh follows live colors, rerenders, favicon and reset',async()=>{
 const listeners=new Map(),props=new Map([['--brand','#4385F5'],['--accent-gold','#EAA6C2']]),root={style:{getPropertyValue:k=>props.get(k)},addEventListener:(k,v)=>listeners.set(k,v),removeEventListener:k=>listeners.delete(k)};
 const node=kind=>({dataset:{brandLogo:kind},attrs:{},getAttribute(k){return this.attrs[k];},setAttribute(k,v){this.attrs[k]=v;}});
 const docListeners=new Map();let logo=node('cms');const icon=node('favicon'),doc={documentElement:root,querySelectorAll:s=>s.startsWith('img')?[logo]:[icon],addEventListener:(k,v)=>docListeners.set(k,v),removeEventListener:k=>docListeners.delete(k)};
 const controller=installBrandLogos({doc,root,fetchSvg:async url=>read(url.includes('rr-favicon')?'login-demo/assets/rr-favicon.svg':'assets/rr-logo.svg')});await controller.ready;
 assert.match(decodeURIComponent(logo.attrs.src),/#4385F5/);assert.match(decodeURIComponent(icon.attrs.href),/#4385F5/);
 logo=node('cms');controller.refresh();assert.match(decodeURIComponent(logo.attrs.src),/#EAA6C2/);
 logo.attrs.src='/old-static-logo.svg';docListeners.get('load')({target:logo});assert.match(decodeURIComponent(logo.attrs.src),/#4385F5/);
 props.set('--brand',DEFAULT_COLORS.primary);props.set('--accent-gold',DEFAULT_COLORS.accent);listeners.get('rr-colors-change')();assert.ok(decodeURIComponent(logo.attrs.src).endsWith(read('assets/rr-logo.svg')));
 controller.destroy();assert.equal(listeners.size,0);assert.equal(docListeners.size,0);
});
test('failed asset fetch leaves existing static logo and favicon available',async()=>{
 const image={dataset:{brandLogo:'cms'},getAttribute:()=>'/static.svg',setAttribute(){throw Error('must retain static fallback');}};
 const doc={querySelectorAll:()=>[image],documentElement:{style:{getPropertyValue:()=>''},addEventListener(){},removeEventListener(){}}};
 await installBrandLogos({doc,fetchSvg:async()=>{throw Error('offline');}}).ready;
});
