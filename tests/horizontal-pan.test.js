import {test} from 'node:test';
import assert from 'node:assert/strict';
import {horizontalScroller,installHorizontalPan} from '../horizontal-pan.js';
const classes=()=>{const values=new Set();return {add:v=>values.add(v),remove:v=>values.delete(v),has:v=>values.has(v)};};
function fixture(){
 const listeners=new Map(),winListeners=new Map(),node={nodeType:1,scrollWidth:1200,clientWidth:400,scrollLeft:300,scrollTop:75,isConnected:true,parentElement:null,classList:classes(),setPointerCapture(){this.capture=true;},hasPointerCapture(){return this.capture;},releasePointerCapture(){this.capture=false;},contains:target=>target===node||target===child},child={nodeType:1,scrollWidth:60,clientWidth:60,parentElement:node};
 const doc={documentElement:{classList:classes()},addEventListener:(k,v)=>listeners.set(k,v),removeEventListener:k=>listeners.delete(k)},win={addEventListener:(k,v)=>winListeners.set(k,v),removeEventListener:k=>winListeners.delete(k)},style=()=>({overflowX:'auto'});
 const controller=installHorizontalPan({doc,win,getStyle:style});
 const send=(name,changes={})=>{const event={type:name,target:child,button:1,buttons:4,pointerType:'mouse',pointerId:7,clientX:300,preventDefault(){this.prevented=true;},stopPropagation(){},...changes};listeners.get(name)?.(event);return event;};
 return {listeners,winListeners,node,child,doc,controller,send};
}
test('nearest horizontal overflow surface is chosen and non-scrollable content is ignored',()=>{
 const f=fixture();assert.equal(horizontalScroller(f.child,()=>({overflowX:'auto'})),f.node);assert.equal(horizontalScroller(f.child,()=>({overflowX:'hidden'})),null);f.node.scrollWidth=400;assert.equal(horizontalScroller(f.child,()=>({overflowX:'auto'})),null);f.controller.destroy();
});
test('middle dragging pans horizontally and release clears capture and cursor',()=>{
 const f=fixture();assert.equal(f.send('pointerdown').prevented,true);f.send('pointermove',{clientX:180});assert.equal(f.node.scrollLeft,420);assert.equal(f.node.scrollTop,75);assert.equal(f.doc.documentElement.classList.has('middle-pan-active'),true);f.send('pointerup');assert.equal(f.node.capture,false);assert.equal(f.doc.documentElement.classList.has('middle-pan-active'),false);f.send('pointermove',{clientX:80});assert.equal(f.node.scrollLeft,420);
});
test('left mouse, touch and middle clicks outside overflow keep native behavior',()=>{
 const f=fixture();assert.equal(f.send('pointerdown',{button:0,buttons:1}).prevented,undefined);assert.equal(f.send('pointerdown',{pointerType:'touch'}).prevented,undefined);f.node.scrollWidth=400;assert.equal(f.send('pointerdown').prevented,undefined);assert.equal(f.send('auxclick').prevented,undefined);
});
test('middle release does not open a link in the panned region; outside links remain native',()=>{
 const f=fixture();f.send('pointerdown');f.send('pointerup');assert.equal(f.send('auxclick').prevented,true);assert.equal(f.send('auxclick',{target:{}}).prevented,undefined);
});
test('Esc, cancellation, capture loss, removed surface and blur all stop dragging',()=>{
 for(const reason of ['Escape','pointercancel','lostpointercapture','removed','blur']){const f=fixture();f.send('pointerdown');if(reason==='Escape')f.send('keydown',{key:'Escape'});else if(reason==='blur')f.winListeners.get('blur')();else if(reason==='removed'){f.node.isConnected=false;f.send('pointermove');}else f.send(reason,{button:-1});assert.equal(f.doc.documentElement.classList.has('middle-pan-active'),false,reason);f.controller.destroy();assert.equal(f.listeners.size,0);assert.equal(f.winListeners.size,0);}
});
