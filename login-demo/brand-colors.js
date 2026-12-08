import {applyColors,readColors,COLOR_STORAGE_KEY} from '../color-preferences.js?v=14.8.1';
import {installBrandLogos} from '../brand-logo.js?v=14.8.1';
const storage={getItem:key=>localStorage.getItem(key)},root=document.documentElement;
const sync=()=>applyColors(readColors(storage),root);
sync();
installBrandLogos({variants:['login']});
window.addEventListener('storage',event=>{if(event.key===COLOR_STORAGE_KEY||event.key===null)sync();});
