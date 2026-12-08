import {test} from 'node:test';
import assert from 'node:assert/strict';
import {COLOR_STORAGE_KEY,DEFAULT_COLORS,COLOR_PRESETS,normalizeHex,readColors,readableInk,contrastRatio,colorTokens,applyColors,createColorPreferences} from '../color-preferences.js';
import {colorSettingsPage} from '../color-settings.js';
const storage=()=>{const data=new Map();return {getItem:key=>data.get(key)||null,setItem:(key,value)=>data.set(key,value)};};
test('HEX input accepts shorthand and rejects unsafe or incomplete values',()=>{
 assert.equal(normalizeHex(' #a3f '),'#AA33FF');assert.equal(normalizeHex('4385f5'),'#4385F5');
 for(const value of ['#12','#12345678','red','url(x)','<svg>',null,12,{},'#GGFFFF'])assert.equal(normalizeHex(value),null);
});
test('corrupt, unavailable and unknown-version settings fall back safely',()=>{
 for(const value of ['{','null','{"schema":9,"colors":{"primary":"#fff"}}'])assert.deepEqual(readColors({getItem:()=>value}),DEFAULT_COLORS);
 assert.deepEqual(readColors({getItem(){throw Error('denied');}}),DEFAULT_COLORS);
 assert.deepEqual(readColors({getItem:()=>JSON.stringify({schema:1,colors:{primary:'#abc',accent:'bad color'}})}),{primary:'#AABBCC',accent:DEFAULT_COLORS.accent});
});
test('drafts preview immediately, persist only on save and roll back on leave',()=>{
 const db=storage(),applied=[],model=createColorPreferences({storage:db,apply:c=>applied.push({...c})});model.enter();
 model.preview(COLOR_PRESETS[1]);assert.equal(applied.at(-1).primary,COLOR_PRESETS[1].primary);assert.deepEqual(readColors(db),DEFAULT_COLORS);
 model.leave();assert.deepEqual(applied.at(-1),DEFAULT_COLORS);model.enter();model.preview(COLOR_PRESETS[1]);model.save();
 assert.equal(model.snapshot().dirty,false);assert.equal(readColors(db).primary,COLOR_PRESETS[1].primary);
 const restarted=createColorPreferences({storage:db});assert.deepEqual(restarted.snapshot().saved,model.snapshot().saved);
 model.reset();assert.equal(model.snapshot().dirty,true);assert.equal(readColors(db).primary,COLOR_PRESETS[1].primary);model.cancel();assert.equal(model.snapshot().draft.primary,COLOR_PRESETS[1].primary);
 model.reset();model.save();assert.deepEqual(readColors(db),DEFAULT_COLORS);
});
test('failed saves retain the last saved state and can be retried',()=>{
 let blocked=true;const db=storage(),model=createColorPreferences({storage:{getItem:db.getItem,setItem:(...args)=>{if(blocked)throw Error('quota');db.setItem(...args);}}});
 model.enter();model.preview(COLOR_PRESETS[2]);assert.throws(()=>model.save(),/quota/);assert.equal(model.snapshot().dirty,true);assert.deepEqual(model.snapshot().saved,DEFAULT_COLORS);
 blocked=false;model.save();assert.equal(model.snapshot().dirty,false);assert.equal(readColors(db).primary,COLOR_PRESETS[2].primary);
});
test('cross-tab reload uses new saved colors and clears stale preview',()=>{
 const db=storage(),first=createColorPreferences({storage:db}),second=createColorPreferences({storage:db});
 first.enter();first.preview(COLOR_PRESETS[1]);second.preview(COLOR_PRESETS[3]);second.save();first.reload();assert.equal(first.snapshot().draft.primary,COLOR_PRESETS[3].primary);assert.equal(first.snapshot().dirty,false);
});
test('arbitrary brand colors produce readable ink in both appearances',()=>{
 for(let r=0;r<=255;r+=51)for(let g=0;g<=255;g+=51)for(let b=0;b<=255;b+=51){const color='#'+[r,g,b].map(c=>c.toString(16).padStart(2,'0')).join('');for(const [bg,dark] of [['#303335',true],['#E4EEE9',false]])assert.ok(contrastRatio(readableInk(color,bg,dark),bg)>=4.5);}
});
test('presentation tokens preserve selected colors and never overwrite financial semantics',()=>{
 const tokens=colorTokens({primary:'#123456',accent:'#FEDCBA'});assert.equal(tokens['--brand'],'#123456');assert.equal(tokens['--accent-gold'],'#FEDCBA');
 for(const name of ['--positive','--negative','--text','--bg','--paper'])assert.equal(tokens[name],undefined);
 const applied={};applyColors(COLOR_PRESETS[1],{style:{setProperty:(key,value)=>applied[key]=value}});assert.equal(applied['--brand'],COLOR_PRESETS[1].primary);assert.equal(applied['--brand-rgb'],'67,133,245');
});
test('controls retain chosen colors through a nested report palette',()=>{
 const chosen=colorTokens({primary:'#4385F5',accent:'#EAA6C2'}),report={'--brand':'#00CF7B','--accent-gold':'#E6C066','--action':'#79EDBA'},inherited={...chosen,...report};
 assert.equal(inherited['--brand'],'#00CF7B');assert.equal(inherited['--ui-brand'],'#4385F5');assert.equal(inherited['--ui-accent-gold'],'#EAA6C2');assert.equal(inherited['--ui-brand-rgb'],'67,133,245');
 assert.equal(inherited['--ui-brand-ink-dark'],chosen['--brand-ink-dark']);assert.equal(inherited['--ui-accent-ink-light'],chosen['--accent-ink-light']);
});
test('changing only the secondary color does not alter primary ink and vice versa',()=>{
 const base=colorTokens(DEFAULT_COLORS),accentOnly=colorTokens({...DEFAULT_COLORS,accent:'#EAA6C2'}),primaryOnly=colorTokens({...DEFAULT_COLORS,primary:'#4385F5'});
 for(const key of ['--brand','--brand-ink-dark','--brand-ink-light','--ui-brand-ink-dark','--ui-brand-ink-light'])assert.equal(accentOnly[key],base[key]);
 for(const key of ['--accent-gold','--accent-ink-dark','--accent-ink-light','--ui-accent-ink-light'])assert.equal(primaryOnly[key],base[key]);
});
test('settings view exposes labeled native pickers, errors and browser-local scope',()=>{
 const html=colorSettingsPage({draft:DEFAULT_COLORS,dirty:false});assert.equal((html.match(/type="color"/g)||[]).length,2);assert.match(html,/for="color-primary-hex"/);assert.match(html,/id="color-accent-error"/);assert.match(html,/配色儲存於此瀏覽器/);assert.match(html,/data-color-save disabled/);assert.match(html,/class="positive"/);assert.match(html,/class="negative"/);
});
