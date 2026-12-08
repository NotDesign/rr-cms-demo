// Middle-button dragging is limited to genuinely overflowing horizontal surfaces.
export function horizontalScroller(target,getStyle=getComputedStyle){
 for(let node=target?.nodeType===1?target:target?.parentElement;node;node=node.parentElement){if(node.scrollWidth>node.clientWidth+1&&/^(auto|scroll)$/.test(getStyle(node).overflowX))return node;}
 return null;
}
export function installHorizontalPan({doc=document,win=window,getStyle=getComputedStyle}={}){
 let drag=null,consumed=null;
 function stop(){if(!drag)return;const {node,id}=drag;drag=null;doc.documentElement.classList.remove('middle-pan-active');node.classList.remove('middle-pan-target');try{if(node.hasPointerCapture?.(id))node.releasePointerCapture(id);}catch{/* The surface may have been removed during a render. */}}
 function down(event){if(event.button!==1||event.pointerType!=='mouse')return;stop();consumed=null;const node=horizontalScroller(event.target,getStyle);if(!node)return;event.preventDefault();consumed=node;drag={node,id:event.pointerId,x:event.clientX,left:node.scrollLeft};doc.documentElement.classList.add('middle-pan-active');node.classList.add('middle-pan-target');try{node.setPointerCapture(event.pointerId);}catch{/* Document listeners still handle a drag without capture. */}}
 function move(event){if(!drag||event.pointerId!==drag.id)return;if(!(event.buttons&4)||!drag.node.isConnected){stop();return;}event.preventDefault();drag.node.scrollLeft=drag.left+drag.x-event.clientX;}
 function up(event){if(drag&&event.pointerId===drag.id&&(event.button===1||['pointercancel','lostpointercapture'].includes(event.type)))stop();}
 function escape(event){if(drag&&event.key==='Escape'){event.preventDefault();event.stopPropagation();stop();}}
 function aux(event){if(event.button===1&&consumed?.contains(event.target)){event.preventDefault();consumed=null;}}
 const listeners=[[doc,'pointerdown',down],[doc,'pointermove',move],[doc,'pointerup',up],[doc,'pointercancel',up],[doc,'lostpointercapture',up],[doc,'keydown',escape],[doc,'auxclick',aux],[win,'blur',stop],[win,'pagehide',stop]];
 for(const [target,name,fn] of listeners)target.addEventListener(name,fn,{capture:true,passive:false});
 return {destroy(){stop();for(const [target,name,fn] of listeners)target.removeEventListener(name,fn,true);}};
}
