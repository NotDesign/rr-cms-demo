import {installBrandLogos} from './brand-logo.js?v=14.8.2';
import {installHorizontalPan} from './horizontal-pan.js?v=14.8.1';
import {applyColors,readColors} from './color-preferences.js?v=14.8.2';
import {installCurrencyDisplay} from './currency-controller.js?v=14.5.2';
import {withOriginalCurrency} from './currency-display.js?v=14.5.0';
import {infoCard} from './metric-card.js?v=14.5.0';
import {NET_WIN,netWinsFor,netWinsFromAmounts,playerResultTotals as playerProfitLoss} from './net-win.js?v=14.4.1';
import {ACCOUNTING_ITEMS} from './accounting.js?v=14.5.0';
import {installAccountingController} from './accounting-controller.js?v=14.5.5';
import {installInfoCards} from './info-card-controller.js?v=14.5.0';
import {BUSINESS_SECTIONS} from './business-management.js?v=14.5.5';
import {installBusinessController} from './business-management-controller.js?v=14.7.0';
import {PLAYER_SECTIONS} from './player-management.js?v=14.5.5';
import {installPlayerController} from './player-management-controller.js?v=14.7.0';
import {SYSTEM_SECTIONS} from './system-management.js?v=14.8.0';
import {installSystemController} from './system-controller.js?v=14.8.3';
import {poolPartnersView} from './jackpot-partnership-view.js?v=14.7.0';
import {money,signed,number,tone,financialTone,organizationRecords,escape as e,playerId,scenario,columnIndex,rowRecordId,defaultFilters,filterRecords,filterReportColumns,hasColumnFilter,visibleFreezeCount,totals as baseTotals,rowsFor,summaryFor,tableTotals,migrateWorkspace,sortedRows,csv,balances,fishingDetail,chessDetail,datePresetRange,detailTableTotals,defaultFreezeCount,selectionValues,matchesSelection,reconcileFilters} from './core.js?v=14.5.0';
import {gameIdentity,gameCards,trendChart,gameMetrics} from './detail-views.js?v=14.5.3';
import {localize,translate,languageNames} from './i18n.js?v=14.6.11';

import {uiIcon,metricIcon} from './ui-icons.js?v=14.4.8';
import {recordOrganizationId} from './organization-hierarchy.js?v=14.5.5';
import {expandDemoScenarios,migrateDemoNames} from './demo-scenarios.js?v=14.5.3';
import {SLOT_GAMEPLAYS,hasSlotScope} from './slot-gameplay.js?v=14.4.1';
import {wagerMetrics,wagerRegionTable} from './game-wagers.js?v=14.7.0';
import {EXPLORER_KEY,operationalTables,explorerView,explorerTable,explorerDetail,explorerCsv,explorerColumnOptions} from './detail-explorer.js?v=14.5.2';
import {PERFORMANCE_KEY,gamePerformancePage} from './game-performance.js?v=14.8.2';
import {statisticsDashboard} from './statistics-view.js?v=14.7.0';
import {captureChartState,animateCharts,cancelChartMotion} from './chart-motion.js?v=14.7.0';
import {installRegionCharts} from './region-chart.js?v=14.7.0';
import {chartTipAttrs,installChartInteractions} from './chart-interactions.js?v=14.5.0';
import {datePickerHtml,shiftMonth,dateRangeLabel} from './date-picker.js?v=14.5.0';
import {answerQuestion} from './assistant.js?v=14.5.2';
import {multiNames,multiFieldHtml,matchingChoices,multiOptionsHtml} from './filter-multi.js?v=14.5.0';
import {animateRegion,animateExit,cancelRegion} from './motion.js?v=14.4.1';
import {installSearchMultiSelect} from './search-multi-select.js?v=14.4.8';
import {installSelectControls} from './select-control.js?v=14.4.8';
import {normalizeTimeZone,clockSnapshot,timeZoneChoices} from './time-preferences.js?v=14.4.1';
import {applyAvailability,scheduleAvailability,cancelAvailability,dueAvailability,advanceAvailability} from './availability-schedules.js?v=14.5.3';
import {GAME_SECTIONS,parseRtp,RTP_ERROR,createGameOperations,effectiveRtp,setGameSiteAvailability,setGameAvailability,setGameMaintenance,setRtpOverride,setDefaultRtp,fromOperationsTime,operationsTime} from './game-operations.js?v=14.5.2';
import {filteredManagementGames,managementPage,impactView,gameAccessView,rtpLabels,rtpInput} from './game-management-view.js?v=14.7.0';

import {JACKPOT_SECTIONS} from './jackpot-analytics.js?v=14.4.1';
import {jackpotPage,poolDetailView,jackpotTrend} from './jackpot-view.js?v=14.8.2';

import {hydrateConfiguration,queueLegacyChange,deployedRtp,compactGameOperations} from './cms-configuration.js?v=14.5.3';
import {ruleManagerPage} from './cms-rule-view.js?v=14.7.0';
import {installCmsController} from './cms-controller.js?v=14.7.0';

const colorStorage={getItem:key=>localStorage.getItem(key),setItem:(key,value)=>localStorage.setItem(key,value)};
applyColors(readColors(colorStorage));
const brandLogos=installBrandLogos();
installHorizontalPan();
const DATA=await fetch('./data/demo-data.json?v=9').then(r=>{if(!r.ok)throw Error('資料載入失敗');return r.json();}).then(data=>withOriginalCurrency(()=>expandDemoScenarios(data)));
const CLIENT_PARAMETERS=await fetch('./data/customer-parameters.json?v=14.5.2').then(r=>{if(!r.ok)throw Error('逐筆示例資料載入失敗');return r.json();});
const defs=new Map(DATA.reports.map(d=>[d.key,d]));
const icons={dashboard:'6398b.svg',reports:'8ec9b.svg',promotion:'5783c.svg',jackpot:'a4bc9.svg',games:'e6435.svg',merchant:'7aa63.svg',players:'a24ad.svg',settlement:'59865.svg',system:'8a8c6.svg'};
const menus=[
 ['dashboard','儀表板',['總覽','遊戲表現','最近投注']],['reports','遊戲報表',['總帳務',...DATA.reports.map(d=>d.title),'交易與遊戲明細']],
 ['promotion','營運活動',['活動中心','RTP 活動','免費旋轉','紅利／獎勵','活動紀錄']],
 ['jackpot','累積獎池',['累積獎池列表','累積獎池規則','參與遊戲','中獎紀錄','累積獎池報表']],
 ['games','遊戲管理',GAME_SECTIONS.map(([,label])=>label)],
 ['merchant','商戶與渠道',BUSINESS_SECTIONS.merchant.map(([,label])=>label)],['players','玩家管理',PLAYER_SECTIONS.map(([,label])=>label)],
 ['settlement','傭金與結算',['傭金規則','渠道價差','GGR 結算','週結／月結','結算報表']],
 ['system','系統管理',SYSTEM_SECTIONS.map(([,label])=>label)]
];
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const img=(file,alt='')=>'<img src="assets/figma/'+file+'" alt="'+e(alt)+'" loading="eager">';
const icon=file=>'<span class="icon" aria-hidden="true">'+img(file)+'</span>';
const button=(label,action,cls='',attrs='')=>'<button class="button '+cls+'" data-action="'+action+'" '+attrs+'>'+label+'</button>';
const RECENT_KEY='draft:dashboard:最近投注';
const storageKey='rr-cms-workspace-v1';
function tab(key='new',title='新增分頁'){return {id:crypto.randomUUID(),key,title:defs.get(key)?.title||title,filters:defaultFilters(),draft:defaultFilters(),columnFilters:{},sort:null,page:1,pageSize:50,statsView:'visual',shareMetric:'count',chartHidden:{},columns:defs.has(key)?defs.get(key).headers.map((_,i)=>i):[],freeze:defs.has(key)?defaultFreezeCount(defs.get(key)):0,scroll:{x:0,y:0,main:0}};}
let saved;
try{saved=JSON.parse(localStorage.getItem(storageKey));}catch{}
saved=migrateDemoNames(migrateWorkspace(saved,DATA.reports),DATA);
let locale=languageNames[saved?.locale]?saved.locale:'zh-Hant';
let timeZone=normalizeTimeZone(saved?.timeZone),clockDraft=null;
const gameStorageKey='rr-cms-game-operations-v1',cashSites=DATA.organizations.filter(o=>o.level==='現金網');
let savedGameOperations;try{savedGameOperations=JSON.parse(localStorage.getItem(gameStorageKey));}catch{}
function normalizeOperations(raw){return hydrateConfiguration(DATA,createGameOperations(DATA.games,cashSites,raw),raw?.configuration);}
function readLatestOperations(){try{return normalizeOperations(JSON.parse(localStorage.getItem(gameStorageKey))||gameOperations);}catch{return gameOperations;}}
function commitOperations(next){localStorage.setItem(gameStorageKey,JSON.stringify(compactGameOperations(DATA,next)));gameOperations=next;updateClock();systemController?.refresh();}
let gameOperations=normalizeOperations(savedGameOperations);
let cmsController=null,systemController=null,playersController=null,businessController=null,accountingController=null;
try{localStorage.setItem(gameStorageKey,JSON.stringify(compactGameOperations(DATA,gameOperations)));}catch{}
const tr=text=>translate(text,locale);
let infoCards=null,currencyDisplay=null;
const localized=root=>{infoCards?.enhance(root);const result=localize(root,locale);currencyDisplay?.enhance(root);return result;};
let tabs=Array.isArray(saved?.tabs)&&saved.tabs.length?saved.tabs.filter(t=>t&&typeof t.id==='string'&&t.key!=='draft:games:版本管理'&&(defs.has(t.key)||t.key==='dashboard'||t.key==='new'||t.key==='player-detail'||t.key.startsWith('draft:'))).map(t=>({...tab(t.key,t.title),...t,filters:{...defaultFilters(),...t.filters},draft:{...defaultFilters(),...t.draft}})):[tab('dashboard','儀表板')];
if(!tabs.length)tabs=[tab('dashboard','儀表板')];
for(const t of tabs)if(['electronic','chess'].includes(t.key))for(const field of ['filters','draft']){const game=DATA.games.find(g=>g.name===t[field].type);if(game){t[field].game=game.name;t[field].type=game.family;}}
let activeId=tabs.some(t=>t.id===saved?.activeId)?saved.activeId:tabs[0].id;
let detailTrail=[],detailRange={start:'2026-10-15',end:'2026-10-15'};
let category=currentKeyCategory(),submenuOpen=saved?.submenuOpen??true,languageOpen=false,dialogState=null,siteOperationState=null,toastTimer;
const queryTimers=new Map();let columnTimer,composing=false,datePanel=null,multiPanel=null;
const filterCatalog=new Map();
let assistantOpen=false;const assistantMessages=[];
if(saved?.theme==='light')document.documentElement.dataset.theme='light';
function currentKeyCategory(){const key=tabs.find(t=>t.id===activeId)?.key;return key==='dashboard'?'dashboard':key==='player-detail'?'players':key?.startsWith('draft:')?key.split(':')[1]:'reports';}
const current=()=>tabs.find(t=>t.id===activeId)||tabs[0];
function persist(){try{localStorage.setItem(storageKey,JSON.stringify({schemaVersion:4,tabs,activeId,submenuOpen,locale,timeZone,theme:document.documentElement.dataset.theme||'dark'}));return true;}catch{return false;}}
function toast(text){$('#toast').textContent=tr(text);$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),2600);}
function saveView(){const t=current(),v=$('.table-viewport');if(v)t.scroll={x:v.scrollLeft,y:v.scrollTop,main:$('#content').scrollTop};else t.scroll.main=$('#content').scrollTop;persist();}
function activate(id){saveView();activeId=id;category=currentKeyCategory();closeDialog();render();animateRegion($('#content'));}
function openReport(key,{duplicate=false,filters=null}={}){
  saveView();let t=current().key==='new'?current():!duplicate?tabs.find(t=>t.key===key):null;
  if(!t){t=tab(key);tabs.push(t);}if(t.key==='new'){Object.assign(t,tab(key),{id:t.id});}
  if(filters){t.filters={...defaultFilters(),...filters};t.draft={...t.filters};t.page=1;t.scroll={x:0,y:0,main:0};}
  activeId=t.id;category='reports';submenuOpen=true;closeDialog();$('#app').classList.remove('mobile-open');render();animateRegion($('#content'));
}
function openDashboard({clear=false}={}){
 saveView();closeDialog();
 if(clear){for(const timer of queryTimers.values())clearTimeout(timer);queryTimers.clear();tabs=[];}
 let t=tabs.find(t=>t.key==='dashboard');if(!t){t=tab('dashboard','儀表板');tabs.push(t);}
 activeId=t.id;category='dashboard';submenuOpen=true;$('#app').classList.remove('mobile-open');render();animateRegion($('#content'));
}
function recentTab(){const t=tab(RECENT_KEY,'最近投注'),def=defs.get('all');t.columns=def.headers.map((_,i)=>i);t.freeze=defaultFreezeCount(def);t.pageSize=20;return t;}
function openRecentWagers(){saveView();closeDialog();let t=tabs.find(t=>t.key===RECENT_KEY);if(!t){t=recentTab();tabs.push(t);}activeId=t.id;category='dashboard';submenuOpen=true;$('#app').classList.remove('mobile-open');render();animateRegion($('#content'));}
function openGamePerformance(){
 saveView();closeDialog();let t=tabs.find(t=>t.key===PERFORMANCE_KEY);
 if(!t){t=tab(PERFORMANCE_KEY,'遊戲表現');t.pageSize=10;tabs.push(t);}
 activeId=t.id;category='dashboard';submenuOpen=true;$('#app').classList.remove('mobile-open');render();animateRegion($('#content'));
}
function newTab(){saveView();const t=tab();tabs.push(t);activeId=t.id;closeDialog();render();animateRegion($('#content'));}
function closeTab(id){
  saveView();clearTimeout(queryTimers.get(id));queryTimers.delete(id);const i=tabs.findIndex(t=>t.id===id);if(i<0)return;tabs.splice(i,1);
  if(!tabs.length)tabs=[tab('dashboard','儀表板')];if(activeId===id)activeId=tabs[Math.max(0,i-1)]?.id||tabs[0].id;
  category=currentKeyCategory();closeDialog();render();
}
const navIcon=key=>uiIcon(({merchant:'channels',settlement:'wallet',system:'settings'})[key]||key);
function submenuIcon(label,def){
 const reportIcons={all:'receipt',electronic:'games',slots:'slot',fishing:'fish',chess:'cards',player:'players',stats:'reports'};
 if(category==='reports'&&label==='總帳務')return uiIcon('wallet');
 if(category==='jackpot')return uiIcon(({'累積獎池列表':'jackpot','累積獎池規則':'shield','參與遊戲':'games','中獎紀錄':'receipt','累積獎池報表':'reports'})[label]);
 if(category==='games')return uiIcon(({'遊戲列表':'games','遊戲分類':'layers','遊戲規則':'receipt','RTP 設定檔':'percent','遊戲上下架':'power','維護管理':'tools'})[label]);
 if(category==='players')return uiIcon(({'玩家總覽':'dashboard','玩家列表':'id','風險與 BOT':'target','凍結與封鎖':'shield','玩家操作紀錄':'audit'})[label]);
 if(category==='system')return uiIcon(({'帳號管理':'players','API 金鑰':'key','角色／權限':'roles','IP 白名單':'network','API 日誌':'api','系統設定':'settings','配色設定':'sliders','設定同步':'sync','操作審計紀錄':'audit'})[label]);
 if(category==='promotion')return uiIcon(({'活動中心':'promotion','RTP 活動':'target','免費旋轉':'slot','紅利／獎勵':'coins','活動紀錄':'calendar'})[label]);
 if(category==='merchant')return uiIcon(({'全部機構':'channels','API 中介':'api','遊戲集成商':'network','包網商':'layers','現金網':'wallet','第一層代理':'id','第二層代理':'players'})[label]);
 if(category==='settlement')return uiIcon(({'傭金規則':'percent','渠道價差':'profit','GGR 結算':'wallet','週結／月結':'calendar','結算報表':'reports'})[label]);
 return uiIcon(category==='dashboard'?({'總覽':'dashboard','遊戲表現':'reports','最近投注':'clock'})[label]:def?reportIcons[def.key]:/獎池|中獎/.test(label)?'jackpot':/帳號|玩家/.test(label)?'players':/權限|白名單|金鑰/.test(label)?'shield':/日誌|紀錄|記錄|報表/.test(label)?'receipt':/現金網/.test(label)?'wallet':/包網|機構|API|渠道/.test(label)?'channels':/遊戲|RTP/.test(label)?'games':/傭金|結算|價差/.test(label)?'wallet':/活動|紅利|免費/.test(label)?'promotion':'settings');
}
function renderRail(){
  $('#rail').innerHTML='<a class="brand" href="#dashboard" data-action="home" aria-label="R&R 儀表板">'+'<img data-brand-logo="cms" src="assets/rr-logo.svg" alt="R&R" width="108" height="82">'+'</a><nav class="nav-categories">'+menus.map(([key,label])=>'<button class="category '+(category===key?'active':'')+'" data-category="'+key+'" aria-label="'+label+'" aria-expanded="'+(category===key&&submenuOpen)+'">'+navIcon(key)+'<span>'+label+'</span></button>').join('')+'</nav><div class="rail-footer"><button class="language-trigger" data-action="language" aria-expanded="'+languageOpen+'" aria-haspopup="menu">'+img('f6d64.svg')+'<span>繁體中文</span><span class="chevron">'+uiIcon('chevronDown')+'</span></button><small class="version">DEMO · v14.8.3</small></div>';
  const trigger=$('.language-trigger');trigger.querySelector('span').textContent=languageNames[locale];trigger.title=languageNames[locale];
  let old=$('.language-menu');if(old)old.remove();
  if(languageOpen)document.body.insertAdjacentHTML('beforeend','<div class="language-menu" role="menu">'+Object.entries(languageNames).map(([code,name])=>'<button data-lang="'+code+'" role="menuitemradio" aria-checked="'+(locale===code)+'">'+(locale===code?'✓　':'　　')+(code==='vi'?'VN · ':code==='th'?'TH · ':'')+name+'</button>').join('')+'</div>');
  localized($('#rail'));
}
function openMenu({mobile=false}={}){const shell=$('#app');submenuOpen=true;shell.classList.remove('nav-closing','submenu-closed');if(mobile)shell.classList.add('mobile-open');renderRail();renderMenu();cancelRegion($('#rail'));animateRegion($('#submenu'),'submenu');if(mobile)animateRegion($('#rail'),'rail');persist();}
function closeMenu(){const shell=$('#app'),mobile=shell.classList.contains('mobile-open');submenuOpen=false;persist();renderRail();if(mobile)animateExit($('#rail'),'rail');else{shell.classList.add('nav-closing');shell.classList.add('submenu-closed');}animateExit($('#submenu'),'submenu',()=>{if(submenuOpen)return;shell.classList.add('submenu-closed');shell.classList.remove('mobile-open','nav-closing');});}
function closeLanguage(){languageOpen=false;$('.language-trigger')?.setAttribute('aria-expanded','false');const menu=$('.language-menu');if(menu)animateExit(menu,'popover',()=>menu.remove());}
function renderMenu(){
  const menu=menus.find(m=>m[0]===category);
  $('#submenu').innerHTML='<div class="submenu-head"><span>'+menu[1]+'</span><button class="icon-button close" data-action="collapse" aria-label="收合子選單">×</button></div><nav>'+menu[2].map((label,i)=>{
    const d=category==='reports'?DATA.reports.find(d=>d.title===label):null;
    return '<button title="'+e(label)+'" class="submenu-link '+(d&&current().key===d.key||category==='dashboard'&&label==='總覽'&&current().key==='dashboard'||current().key==='draft:'+category+':'+label?'active':'')+'" '+(d?'data-report="'+d.key+'"':category==='dashboard'?(i===0?'data-action="home"':i===1?'data-action="game-performance"':'data-action="recent-wagers"'):'data-draft="'+e(label)+'"')+'>'+submenuIcon(label,d)+'<span>'+label+'</span></button>';
  }).join('')+'</nav>';
  localized($('#submenu'));
  updateNavigationWidths();
}
function renderHeader(){
  $('#header').innerHTML='<button class="icon-button mobile-menu" data-action="mobile-menu" aria-label="開啟主選單">☰</button><div class="work-tabs" role="tablist" aria-label="工作分頁">'+tabs.map(t=>'<div class="work-tab '+(t.id===activeId?'active':'')+'" role="presentation"><button role="tab" class="work-tab-label" aria-selected="'+(t.id===activeId)+'" tabindex="'+(t.id===activeId?0:-1)+'" data-tab="'+t.id+'" title="'+e(t.title)+'">'+e(t.title)+'</button><button class="tab-close" data-close-tab="'+t.id+'" aria-label="關閉 '+e(t.title)+'">×</button></div>').join('')+'</div><button class="icon-button close-tabs" data-action="close-tabs" aria-label="關閉所有分頁" title="關閉所有分頁">'+uiIcon('closeTabs')+'</button><button class="add-tab" data-action="new-tab" aria-label="新增工作分頁" title="新增工作分頁">＋</button><div class="utilities"><button class="header-clock" data-action="clock-settings" aria-label="時區與時間設定" aria-haspopup="dialog">'+uiIcon('clock')+'<span><time id="header-time"></time><small id="header-time-zone"></small></span></button><button class="icon-button optional" data-action="search" aria-label="快速搜尋">'+icon('24459.svg')+'</button><button class="icon-button optional-small" data-action="apps" aria-label="頁面捷徑">'+icon('f04ae.svg')+'</button><button class="icon-button optional-small" data-action="notifications" aria-label="通知">'+icon('cac57.svg')+'<span class="notification-count">2</span></button><button class="icon-button" data-action="theme" aria-label="切換明暗外觀" title="切換明暗外觀">'+icon('7e997.svg')+'</button><button class="avatar" data-action="profile" aria-label="平台管理員帳號"><span>平台管理員</span>'+img('fbeb1.png','平台管理員')+'</button></div>';
  updateClock();
}
const option=(value,label,selected)=>'<option value="'+e(value)+'" '+(value===selected?'selected':'')+'>'+e(label)+'</option>';
function selectField(label,name,choices,cls=''){
  const f=current().draft;
  if(multiNames.has(name)){filterCatalog.set(name,{label,choices});return multiFieldHtml(label,name,choices,f[name],multiPanel?.name===name);}
  return '<div class="field '+cls+'"><label for="f-'+name+'">'+label+'</label><select id="f-'+name+'" name="'+name+'">'+choices.map(x=>option(typeof x==='string'?x:x[0],typeof x==='string'?x:x[1],f[name]||'')).join('')+'</select></div>';
}
function textField(label,name,placeholder,cls=''){
  return '<div class="field '+cls+'"><label for="f-'+name+'">'+label+'</label><input id="f-'+name+'" name="'+name+'" value="'+e(current().draft[name]||'')+'" placeholder="'+e(placeholder)+'" autocomplete="off"></div>';
}
function accountingFiltersHtml(){
 filterCatalog.clear();const f=current().draft,items=ACCOUNTING_ITEMS.map(([id,label])=>[id,label]);
 const fields=selectField('包網商','wrapper',[['','全部包網商'],...DATA.organizations.filter(o=>o.level==='包網商').map(o=>[o.id,o.name])])+selectField('現金網','merchant',[['','全部現金網'],...DATA.organizations.filter(o=>o.level==='現金網'&&matchesSelection(f.wrapper,[o.parent])).map(o=>[o.name,o.name])])+selectField('遊戲類型','type',[['','全部類型'],'電子遊戲','老虎機','捕魚','棋牌'])+slotGameplayFilter(f)+selectField('遊戲','game',[['','全部遊戲'],...DATA.games.filter(g=>matchesSelection(f.type,[g.type])).map(g=>[g.name,g.name])])+selectField('收費項目／帳務機制','accountingItems',[['','全部機制'],...items])+selectField('排除機制','excludeAccounting',[['','不排除'],...items])+textField('搜尋來源','query','單號、玩家 ID、現金網或遊戲')+selectField('總表分組','accountingGroup',[['','依收費項目'],['site-item','現金網＋收費項目'],['wrapper-item','包網商＋收費項目'],['game-item','遊戲＋收費項目'],['date-item','日期＋收費項目'],['record','逐筆來源']]);
 const fieldsLabels={wrapper:'包網商',merchant:'現金網',type:'類型',game:'遊戲',slotGameplay:'遊戲玩法',accountingItems:'機制',excludeAccounting:'排除',query:'搜尋'},labels=new Map([...DATA.organizations.map(o=>[o.id,o.name]),...items]),chips=Object.keys(fieldsLabels).flatMap(name=>selectionValues(f[name]).map(value=>'<button type="button" data-acct-remove-field="'+name+'" data-acct-remove-value="'+e(value)+'" aria-label="移除'+e(fieldsLabels[name]+'：'+(labels.get(value)||value))+'">'+e(fieldsLabels[name]+'：'+(labels.get(value)||value))+' ×</button>')).join('');
 return '<section class="acct-filters-surface"><div class="acct-filter-head"><h2>'+uiIcon('sliders')+'過濾條件</h2><div><span class="filter-live">即時篩選</span><button class="button small" data-action="reset">清除篩選</button></div></div><form id="query-form" class="filters">'+dateToolbar(f)+'<div class="filter-row">'+fields+'</div></form>'+(chips?'<div class="acct-chips" aria-label="已套用篩選">'+chips+'</div>':'')+'</section>';
}
function playerFiltersHtml(){
 filterCatalog.clear();const f=current().draft;
 return '<form id="query-form" class="filters">'+dateToolbar(f)+'<div class="filter-row">'+selectField('包網商','wrapper',[['','全部包網商'],...DATA.organizations.filter(o=>o.level==='包網商').map(o=>[o.id,o.name])])+selectField('現金網','merchant',[['','全部現金網'],...DATA.organizations.filter(o=>o.level==='現金網'&&matchesSelection(f.wrapper,[o.parent])).map(o=>[o.name,o.name])])+textField('搜尋玩家','query','帳號、玩家 ID、現金網或示例 IP')+selectField('管控狀態','pmAccess',[['','全部狀態'],['active','正常'],['frozen','已凍結'],['blocked','已封鎖']])+selectField('BOT 判定','pmBot',[['','全部判定'],['unreviewed','尚未判定'],['watch','觀察中'],['bot','人工判定為 BOT'],['human','正常玩家']])+selectField('期間活躍度','pmActivity',[['','全部玩家'],['active','本期有投注'],['inactive','本期無投注']])+selectField('排序方式','pmSort',[['',current().key==='draft:players:風險與 BOT'?'待核對特徵優先':'投注額由高至低'],['net','淨盈利由高至低'],['loss','淨虧損由高至低'],['recent','最近投注']])+'<div class="field filter-reset"><label class="filter-live" role="status">即時篩選</label><button class="button" type="button" data-action="reset">重設</button></div></div></form>';
}
function slotGameplayFilter(f,key='all'){return hasSlotScope(f,DATA.games,key)?selectField('遊戲玩法','slotGameplay',[['','全部玩法'],...SLOT_GAMEPLAYS]):'';}
function filtersHtml(def){
  filterCatalog.clear();const f=current().draft;
  const types=def.key==='chess'?[['','全部玩法'],['blackjack','21 點'],['bull','牛牛'],['landlord','鬥地主']]:[['','全部類型'],'電子遊戲','老虎機','捕魚','棋牌'];
  const typeLabel=def.key==='chess'?'棋牌玩法':def.key==='fishing'?'房間／場次':def.key==='electronic'?'玩法':'遊戲類型';
  const rooms=[...new Set(DATA.records.filter(r=>r.kind==='捕魚'&&matchesSelection(f.game,[r.game])).map(r=>r.room))];
  const gameSelect=def.key==='fishing'?selectField(typeLabel,'room',[['','全部場次'],...rooms]):
    def.key==='electronic'?selectField(typeLabel,'type',[['','全部玩法'],['progression','闖關加碼']]):
    def.key==='slots'?selectField('旋轉類型','event',[['','全部旋轉'],['免費旋轉','免費旋轉'],['獎勵','獎勵事件'],['累積獎池','累積獎池']]):
    selectField(typeLabel,'type',types);
  let extra='';
  if(def.key==='electronic')extra=selectField('觸發事件','event',[['','全部事件'],['收取','主動收取'],['失敗','闖關失敗'],['追加','追加下注'],['獎池觸發','獎池觸發']])+selectField('結束原因','endReason',[['','全部原因'],'玩家主動收取','闖關失敗'])+selectField('難度','difficulty',[['','全部難度'],'一般','困難'])+selectField('最高倍率','multiplier',[['','不限倍率'],['high','≥ 1.50×'],['low','< 1.50×']])+selectField('結算／對帳','recon',[['','全部狀態'],'已核對','補單已核對']);
  if(def.key==='fishing')extra=textField('魚種／魚隻實例 ID','fish','例如 F9006')+textField('射擊 ID','shot','例如 SH-0301-090')+selectField('道具／技能','tool',[['','全部類型'],'雷射炮',['無道具','無道具']])+selectField('觸發事件','event',[['','全部事件'],['雷射炮','雷射炮'],['金龍','首領事件'],['獎池觸發','獎池觸發'],['未捕獲','未捕獲']])+selectField('結算／對帳','recon',[['','全部狀態'],'已核對','補單已核對']);
  const category={electronic:'電子遊戲',slots:'老虎機',fishing:'捕魚',chess:'棋牌'}[def.key];
  const games=DATA.games.filter(g=>(!category||g.type===category)&&matchesSelection(f.type,[g.type,g.family,g.name])&&matchesSelection(f.slotGameplay,[g.slotGameplay]));
  return '<form id="query-form" class="filters">'+dateToolbar(f)+'<div class="filter-row">'+selectField('包網商','wrapper',[['','全部包網商'],...DATA.organizations.filter(o=>o.level==='包網商').map(o=>[o.id,o.name])])+selectField('現金網','merchant',[['','全部現金網'],...DATA.organizations.filter(o=>o.level==='現金網'&&matchesSelection(f.wrapper,[o.parent])).map(o=>[o.name,o.name])])+gameSelect+slotGameplayFilter(f,def.key)+selectField('遊戲名稱','game',[['','全部遊戲'],...games.map(g=>[g.name,g.name])])+textField(def.key==='performance'?'遊戲／玩家':'投注單號／玩家','query',def.key==='performance'?'遊戲名稱、玩家帳號或單號':'輸入單號、帳號或玩家 ID','search')+'<div class="field filter-reset"><label class="filter-live" role="status">即時篩選</label><button class="button" type="button" data-action="reset">重設</button></div></div>'+(extra?'<div class="filter-row extra-filters">'+extra+'</div>':'')+'</form>';
}
function totals(records){return {...baseTotals(records),...netWinsFor(records)};}
function resultTone(label,value){return /Net Win|淨輸贏/.test(label)?tone(value):financialTone(label,value);}
function metricCard(label,value,caption=''){const side=label.startsWith(NET_WIN.player.label)?'player':label.startsWith(NET_WIN.operator.label)?'operator':null,meta=side&&NET_WIN[side];return infoCard({icon:meta?(side==='player'?'players':'profit'):metricIcon(label),label,value,tone:resultTone(label,value),caption:meta?.formula||caption,className:'summary-card',attrs:meta?'data-net-win="'+side+'" title="'+e(meta.label+' · '+meta.formula)+'"':''});}
function summaryHtml(def,rs){const wins=netWinsFor(rs),items=summaryFor(def,rs).filter(([label])=>!/玩家淨盈虧|投注派彩差額/.test(label));const {average}=wagerMetrics(rs),averageLabel='平均每筆投注額 '+(average===null?'—':money(average)+' USDT');if(!items.some(([label])=>/派彩/.test(label)))items.push(['結算派彩（USDT）',money(totals(rs).payout)]);else items.push(['退款（USDT）',money(wins.refund)]);items.push([NET_WIN.player.label+'（USDT）',signed(wins.playerNetWin)],[NET_WIN.operator.label+'（USDT）',signed(wins.operatorNetWin)]);return '<div class="summary net-win-summary">'+items.map(([label,value])=>metricCard(label,value,/^(實扣投注|總投注額)/.test(label)?averageLabel:'')).join('')+'</div>';}
function statsViewControl(){const mode=current().statsView||'visual';return '<div class="view-toggle" role="group" aria-label="統計呈現方式">'+[['visual','視覺總覽'],['table','傳統表格']].map(([v,label])=>'<button data-stats-view="'+v+'" aria-pressed="'+(v===mode)+'">'+uiIcon(v==='visual'?'dashboard':'receipt')+label+'</button>').join('')+'</div>';}
function getReport(){
  const t=current(),d=defs.get(t.key===RECENT_KEY?'all':t.key),base=filterRecords(DATA.records,t.key,t.filters);if(t.key===RECENT_KEY)base.sort((a,b)=>(b.date+' '+b.time).localeCompare(a.date+' '+a.time));const result=withOriginalCurrency(()=>filterReportColumns(d,base,t.columnFilters,tr));
  const order=t.key===RECENT_KEY?new Map(base.map((r,i)=>[r.id,i])):null;
  const rows=order?[...result.rows].sort((a,b)=>order.get(rowRecordId(d,a))-order.get(rowRecordId(d,b))):result.rows;
  return {t,d,rs:result.records,rows:sortedRows(rows,t.sort)};
}
function displayCell(d,value,index){return ['money','signed'].includes(d.columnTypes[index])&&/^[+−\-]?[\d,.]+$/.test(String(value))?(d.columnTypes[index]==='signed'?signed(number(value)):money(number(value))):value;}
function linkCell(d,row,index,text){
  text=displayCell(d,text,index);
  if(index===d.headers.length-1)return '<button class="detail-link" data-row-detail="'+e(rowId(d,row))+'">'+e(text)+'</button>';
  if(d.key==='stats'&&d.headers[index]==='玩家 ID')return text.split('、').map(id=>'<button class="text-link" data-player="'+e(DATA.records.find(r=>playerId(r.player)===id)?.player||id)+'">'+e(id)+'</button>').join('、');
  if(d.headers[index].includes('玩家帳號')||d.headers[index].includes('玩家 ID')){
    const name=d.key==='player'?row[0]:d.key==='slots'?row[1]:row[2];
    return '<button class="text-link" data-player="'+e(name)+'">'+e(text)+'</button>';
  }
  if(d.headers[index]==='供應商')return '<button class="text-link" data-org="PROV-RR">'+e(text)+'</button>';
  if(d.headers[index]==='現金網'){const org=DATA.organizations.find(o=>o.name===text);if(org)return '<button class="text-link" data-org="'+org.id+'">'+e(text)+'</button>';}
  if(d.headers[index]==='遊戲名稱')return '<button class="text-link" data-game="'+e(text)+'">'+e(text)+'</button>';
  if(d.headers[index].includes('投注單號')||d.headers[index].includes('結算單號'))return '<button class="text-link" data-record="'+e(text)+'">'+e(text)+'</button>';
  return e(text);
}
function rowId(d,row){return d.key==='player'?'player:'+row[0]:d.key==='stats'?'stats:'+row[0]:rowRecordId(d,row);}
const isNumeric=(d,i)=>['money','signed','number'].includes(d.columnTypes[i])||/倍率|倍數|排行/.test(d.headers[i]);
const filterIcon='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 4h14l-5.4 6.3V16l-3.2-1.7v-4L3 4Z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>';
function columnFilterDescription(d,index,rule){
  return [rule.query?'包含「'+rule.query+'」':'',Array.isArray(rule.values)?'已選 '+rule.values.length+' 項':'',rule.min!==undefined&&rule.min!==''?'≥ '+rule.min:'',rule.max!==undefined&&rule.max!==''?'≤ '+rule.max:''].filter(Boolean).join('；');
}
const widthCache=new Map(),measureContext=document.createElement('canvas').getContext('2d');
function reportColumnWidth(d,col,rows){const font=getComputedStyle(document.body).fontFamily,measure=(value,size)=>{const text=tr(value),key=locale+'|'+size+'|'+font+'|'+text;if(!widthCache.has(key)){measureContext.font=size+'px '+font;widthCache.set(key,measureContext.measureText(text).width);}return widthCache.get(key);};return Math.ceil(Math.max(d.widths[col],measure(d.headers[col],12)+106,...rows.map(row=>measure(displayCell(d,row[col],col),13)+40)));}
function tableHtml(d,rs,rows){
  const t=current(),visible=t.columns.filter(i=>i>=0&&i<d.headers.length);
  if(!visible.length)t.columns=[0];
  const cols=visible.length?visible:[0],viewportWidth=Math.max(0,($('#content').clientWidth||innerWidth)-(innerWidth<760?64:232));
  const freeze=visibleFreezeCount(cols.map(i=>reportColumnWidth(d,i,rows)),t.freeze,viewportWidth);
  let left=0;
  const style=cols.map((col,i)=>{const width=reportColumnWidth(d,col,rows),x={width,left:i<freeze?left:null,last:i===freeze-1};left+=width;return x;});
  const tableWidth=style.reduce((n,c)=>n+c.width,0);
  const pageCount=Math.max(1,Math.ceil(rows.length/t.pageSize));t.page=Math.max(1,Math.min(t.page,pageCount));
  const pageRows=rows.slice((t.page-1)*t.pageSize,t.page*t.pageSize);
  const tdStyle=(st,i)=>' style="width:'+st.width+'px;min-width:'+st.width+'px;'+(st.left!==null?'left:'+st.left+'px;':'')+'"';
  const heads=cols.map((col,i)=>'<th scope="col" data-column="'+col+'" aria-sort="'+(t.sort?.index===col?(t.sort.direction==='asc'?'ascending':'descending'):'none')+'" class="'+(isNumeric(d,col)?'num ':'')+(style[i].left!==null?'frozen ':'')+(style[i].last?'freeze-end ':'')+(t.sort?.index===col?'sorted ':'')+(hasColumnFilter(t.columnFilters[col])?'filtered':'')+'"'+tdStyle(style[i],i)+'><div class="header-content"><button data-sort="'+col+'" title="'+e(tr(d.headers[col]))+'"><span class="header-label">'+e(d.headers[col])+'</span><span class="sort-mark">'+(t.sort?.index===col?(t.sort.direction==='asc'?'↑':'↓'):'↕')+'</span></button><button class="column-trigger" data-column-menu="'+col+'" title="'+e(tr('欄位操作：'+d.headers[col]))+'" aria-label="'+e(tr('欄位操作：'+d.headers[col]))+'" aria-haspopup="dialog">'+(col===d.headers.length-1?'⋯':filterIcon)+'<span class="filter-dot" aria-hidden="true"></span></button></div></th>').join('');
  const totalsRow=tableTotals(d,rs,rows);
  const total='<tr class="totals-row" aria-label="查詢結果合計">'+cols.map((col,i)=>'<td title="'+e(totalsRow[col]||'此欄不適用加總')+'" class="'+(isNumeric(d,col)?'num ':'')+(style[i].left!==null?'frozen ':'')+(style[i].last?'freeze-end ':'')+financialTone(d.headers[col],totalsRow[col])+'"'+tdStyle(style[i],i)+'>'+e(totalsRow[col])+'</td>').join('')+'</tr>';
  const body=pageRows.map(row=>'<tr>'+cols.map((col,i)=>'<td title="'+e(tr(displayCell(d,row[col],col)))+'" class="'+(isNumeric(d,col)?'num ':'')+(style[i].left!==null?'frozen ':'')+(style[i].last?'freeze-end ':'')+financialTone(d.headers[col],row[col])+'"'+tdStyle(style[i],i)+'>'+linkCell(d,row,col,row[col])+'</td>').join('')+'</tr>').join('');
  const note=rows.length?'顯示 '+((t.page-1)*t.pageSize+1)+'–'+Math.min(rows.length,t.page*t.pageSize)+' 筆，共 '+rows.length+' 筆 · USDT · 表頭漏斗可搜尋、篩選與凍結欄位':'符合條件的記錄為 0 筆';
  const chips=Object.entries(t.columnFilters).filter(([,r])=>hasColumnFilter(r)).map(([col,r])=>'<button class="filter-chip" data-column-menu="'+col+'" title="'+e(tr(columnFilterDescription(d,Number(col),r)))+'">'+e(d.headers[col])+' · '+e(columnFilterDescription(d,Number(col),r))+'</button><button class="chip-remove" data-clear-column="'+col+'" aria-label="'+e(tr('清除此欄篩選：'+d.headers[col]))+'">×</button>').join('');
  const filterBar='<div class="column-filter-bar"><span class="freeze-status" data-freeze-status>'+freezeDescription(t.freeze,freeze)+'</span>'+(chips?'<div class="active-column-filters">'+chips+'</div>'+button('清除欄位篩選','column-clear-all','text-button'):'<span class="muted">表頭漏斗可搜尋、篩選與凍結欄位</span>')+'</div>';
  return '<section class="report-card" aria-label="報表資料"><div class="table-toolbar"><h2>'+e(d.title.replace('記錄','明細'))+' · USDT</h2><div class="table-actions">'+button('機構總覽','organizations','small')+button('欄位設定','columns','small')+button('匯出 CSV','export','small','title="匯出目前篩選結果的所有頁與可見欄位"')+'</div></div>'+filterBar+'<div class="table-frame"><div class="table-viewport" tabindex="0" aria-label="可橫向與縱向捲動的報表"><table class="report-table" style="width:'+tableWidth+'px"><colgroup>'+cols.map((col,i)=>'<col style="width:'+style[i].width+'px">').join('')+'</colgroup><thead><tr>'+heads+'</tr>'+total+'</thead><tbody>'+body+'</tbody></table>'+(rows.length?'':'<div class="empty-state"><h2>沒有符合條件的記錄</h2><p>請調整日期、玩家或其他篩選條件。</p>'+button('重設篩選','reset','primary')+'</div>')+'</div><span class="freeze-divider" aria-hidden="true" hidden></span></div><p class="table-note">'+note+'<br>合計涵蓋全部篩選結果；玩家與遊戲數去重，倍率、餘額及累積盈虧不相加。獎池派彩已含在結算派彩內。</p><div class="pagination"><label class="page-size">每頁 <select id="page-size" aria-label="每頁筆數">'+[10,20,50,100].map(n=>option(String(n),n,t.pageSize+'')).join('')+'</select> 筆</label><div class="page-controls"><button data-page="'+(t.page-1)+'" '+(t.page===1?'disabled':'')+'>上一頁</button>'+Array.from({length:pageCount},(_,i)=>'<button class="'+(t.page===i+1?'current':'')+'" data-page="'+(i+1)+'" aria-label="第 '+(i+1)+' 頁" '+(t.page===i+1?'aria-current="page"':'')+'>'+(i+1)+'</button>').join('')+'<button data-page="'+(t.page+1)+'" '+(t.page===pageCount?'disabled':'')+'>下一頁</button></div></div></section>';
}
function distribution(rs){
  const types=['電子遊戲','老虎機','捕魚','棋牌'],values=types.map(k=>totals(rs.filter(r=>r.kind===k)).bet),max=Math.max(...values,1),total=values.reduce((a,b)=>a+b,0);
  return '<section class="distribution"><h2>投注額分布（USDT）</h2><div class="distribution-grid" data-chart-scope>'+types.map((k,i)=>'<div class="distribution-item"'+chartTipAttrs(k,[{label:'實扣投注',value:money(values[i])+' USDT'},{label:'投注佔比',value:(total?values[i]/total*100:0).toFixed(1)+'%'}],{focusable:true})+'><span>'+k+' '+money(values[i])+'</span><div class="track"><div class="bar" style="width:'+values[i]/max*100+'%"></div></div></div>').join('')+'</div></section>';
}
function chooser(){return '<div class="page"><div class="page-heading"><div><h1>新增工作分頁</h1><p class="breadcrumb">選擇報表，開始新的查詢</p></div><span class="badge">USDT · 模擬資料</span></div><div class="chooser-grid">'+DATA.reports.map(d=>'<button class="chooser-card" data-report="'+d.key+'">'+icon(d.icon)+'<span>'+d.title+'<small>獨立保存篩選、排序、頁碼及欄位</small></span></button>').join('')+'</div></div>';}
function renderContent(){
  const t=current();
  if(t.key==='dashboard'){const rs=DATA.records;$('#content').innerHTML='<div class="page dashboard-page"><div class="page-heading"><div><h1>營運總覽</h1><p class="breadcrumb">2026/10/15 · USDT · UTC+8</p></div><span class="badge">模擬資料</span></div><div class="dashboard-shortcuts">'+button(uiIcon('receipt')+'所有遊戲投注記錄','open-all')+'<button class="button" data-report="stats">'+uiIcon('reports')+'遊戲統計</button></div>'+summaryHtml(defs.get('all'),rs)+statisticsDashboard(rs,t.filters,t.shareMetric,t.chartHidden,DATA.organizations)+'</div>';return;}
  if(t.key===EXPLORER_KEY){$('#content').innerHTML=explorerView(DATA,CLIENT_PARAMETERS,t.explorerUI||{});return;}
  if(t.key===RECENT_KEY){const {d,rs,rows}=getReport();$('#content').innerHTML='<div class="page"><div class="page-heading"><div><h1>最近投注</h1><p class="breadcrumb">依投注時間由新到舊 · 可追查投注與玩家詳情</p></div><span class="badge">模擬資料</span></div>'+filtersHtml(d)+summaryHtml(d,rs)+tableHtml({...d,title:'最近投注記錄'},rs,rows)+'</div>';return;}
  if(t.key===PERFORMANCE_KEY){$('#content').innerHTML=gamePerformancePage(DATA,filterRecords(DATA.records,'all',t.filters),t,filtersHtml({key:'performance'}));return;}
  if(t.key==='player-detail'){$('#content').innerHTML=playerDetailPage(t);return;}
  if(t.key==='new'){$('#content').innerHTML=chooser();return;}
  if(t.key==='draft:reports:總帳務'){$('#content').innerHTML=accountingController.render(accountingFiltersHtml());return;}
  if(t.key.startsWith('draft:jackpot:')){const label=t.key.slice('draft:jackpot:'.length),section=JACKPOT_SECTIONS.find(([,name])=>name===label)?.[0]||'pools';$('#content').innerHTML=section==='rules'?ruleManagerPage(DATA,gameOperations,'jackpot',t.ruleUI||{}):jackpotPage(DATA,gameOperations,section,t.jackpotUI);return;}
  if(t.key.startsWith('draft:games:')){const label=t.key.slice('draft:games:'.length),section=GAME_SECTIONS.find(([,name])=>name===label)?.[0]||'catalog';$('#content').innerHTML=section==='rules'?ruleManagerPage(DATA,gameOperations,'game',t.ruleUI||t.managementUI||{}):managementPage(DATA,gameOperations,section,t.managementUI);return;}
  if(BUSINESS_SECTIONS[t.key.split(':')[1]]&&t.key.startsWith('draft:')){$('#content').innerHTML=businessController.render();return;}
  if(t.key.startsWith('draft:players:')){$('#content').innerHTML=playersController.render(playerFiltersHtml());return;}
  if(t.key.startsWith('draft:system:')){$('#content').innerHTML=systemController.render();return;}
  if(!defs.has(t.key)){$('#content').innerHTML='<div class="page"><div class="page-heading"><div><h1>'+e(t.title)+'</h1><p class="breadcrumb">'+menus.find(m=>m[0]===category)?.[1]+' / '+e(t.title)+'</p></div><span class="badge">導覽示意</span></div><section class="generic-page"><h2>此頁內容待後續規劃</h2><p class="muted">目前 Demo 優先提供完整的遊戲報表與模擬明細。</p>'+button('開啟所有遊戲投注記錄','open-all','primary')+'</section></div>';return;}
  const {d,rs,rows}=getReport();
  $('#content').innerHTML='<div class="page"><div class="page-heading"><div><h1>'+e(d.title)+'</h1><p class="breadcrumb">遊戲報表 / '+e(d.title)+'</p></div><div class="acct-heading-actions">'+(d.key==='all'?'<button class="button" data-accounting-open>'+uiIcon('wallet')+'收費與收入來源</button>':'')+'<span class="badge">模擬資料</span></div></div>'+filtersHtml(d)+(['slots','fishing','all'].includes(d.key)?'<div class="detail-grain-actions">'+(d.key!=='slots'?'<button class="button" data-explorer-open="fish_bullets">'+uiIcon('target')+'逐發子彈明細</button>':'')+(d.key!=='fishing'?'<button class="button" data-explorer-open="slot_events">'+uiIcon('slot')+'逐次旋轉明細</button>':'')+'<button class="button" data-explorer-client>客戶 CSV 完整示例</button></div>':'')+summaryHtml(d,rs)+(d.key==='stats'?statsViewControl():'')+(d.key==='stats'&&t.statsView!=='table'?statisticsDashboard(rs,t.filters,t.shareMetric,t.chartHidden,DATA.organizations):tableHtml(d,rs,rows)+(d.key==='stats'?wagerRegionTable(rs,DATA.organizations,t.filters):''))+'<p class="page-note">模擬資料 · USDT · UTC+8 · 派彩含本金；玩家淨盈虧＝派彩−（實扣投注−退款）；營運淨輸贏 為其相反數（未扣分潤與費用）。各頁使用同一組資料。</p></div>';
}
function render({keepMulti=false}={}){
  systemController?.syncPage();
  const previousCharts=captureChartState($('#content'));
  chartInteractions.hide();
  if(!keepMulti)closeMulti();
  document.documentElement.lang=locale;
  if(submenuOpen){$('#app').classList.remove('nav-closing');cancelRegion($('#submenu'));cancelRegion($('#rail'));}
  $('#app').classList.toggle('submenu-closed',!submenuOpen);renderRail();renderMenu();renderHeader();renderContent();brandLogos.refresh();cmsController?.installBanner();persist();
  document.documentElement.lang=locale;localized($('#app'));updateNavigationWidths();
  selectControls.enhance();document.title=tr(current().title||'遊戲報表')+' · R&R CMS Demo';renderAssistant();
  animateCharts($('#content'),previousCharts,tr);
  if(current().key===EXPLORER_KEY)history.replaceState(null,'','#reports/details/'+(current().explorerUI?.table||'bets'));
  else if(current().key==='draft:reports:總帳務')history.replaceState(null,'','#accounting');
  else if(current().key===RECENT_KEY)history.replaceState(null,'','#dashboard/recent');
  else if(current().key===PERFORMANCE_KEY)history.replaceState(null,'','#dashboard/performance');
  else if(defs.has(current().key)||current().key==='dashboard')history.replaceState(null,'','#'+current().key);
  else if(current().key.startsWith('draft:games:'))history.replaceState(null,'','#games/'+(GAME_SECTIONS.find(([,label])=>label===current().title)?.[0]||'catalog'));
  else if(BUSINESS_SECTIONS[current().key.split(':')[1]]&&current().key.startsWith('draft:')){const cat=current().key.split(':')[1];history.replaceState(null,'','#'+cat+'/'+(BUSINESS_SECTIONS[cat].find(([,label])=>label===current().title)?.[0]||'all'));}
  else if(current().key==='player-detail')history.replaceState(null,'','#player-detail/'+encodeURIComponent(current().profileKey));
  else if(current().key.startsWith('draft:players:'))history.replaceState(null,'','#players/'+(PLAYER_SECTIONS.find(([,label])=>label===current().title)?.[0]||'overview'));
  else if(current().key.startsWith('draft:system:'))history.replaceState(null,'','#system/'+(SYSTEM_SECTIONS.find(([,label])=>label===current().title)?.[0]||'settings'));
  else if(current().key.startsWith('draft:jackpot:'))history.replaceState(null,'','#jackpot/'+(JACKPOT_SECTIONS.find(([,label])=>label===current().title)?.[0]||'pools'));
  requestAnimationFrame(()=>{
    const t=current(),v=$('.table-viewport');if(v){v.scrollLeft=t.scroll.x;v.scrollTop=t.scroll.y;}
    $('#content').scrollTop=t.scroll.main;
    const active=$('.work-tab.active');if(active)active.scrollIntoView({block:'nearest',inline:'nearest'});
    alignHeader();
    updateFrozenColumns();
  });
}
function alignHeader(){const page=$('.page');if(page)$('#header').style.width=page.getBoundingClientRect().width+'px';updateReportHeight();}
// Measure localized labels at their rendered font size, including fonts loaded later.
function updateNavigationWidths(){
  const shell=$('#app'),rail=$('#rail'),submenu=$('#submenu');if(!rail?.children.length||!submenu?.children.length)return;
  const context=document.createElement('canvas').getContext('2d');
  const textWidth=node=>{if(!node)return 0;context.font=getComputedStyle(node).font;return context.measureText(node.textContent.trim()).width;};
  const widest=Math.max(0,...$$('.category>span').map(textWidth));
  const primary=Math.max(120,Math.ceil(widest+26));
  const longest=Math.max(0,...$$('.submenu-link>span').map(textWidth));
  const heading=textWidth($('.submenu-head>span'))+40+12;
  const padding=(parseFloat(getComputedStyle(submenu).getPropertyValue('--submenu-side-padding'))||16)*2;
  const desired=Math.max(188+padding,Math.ceil(Math.max(longest+62,heading)+padding));
  const available=innerWidth<=760?innerWidth-primary-16:Math.max(188+padding,innerWidth-primary-400);
  const secondary=Math.max(120,Math.min(desired,308+padding,available));
  for(const [name,value]of [['--rail',primary],['--submenu',secondary]])if(shell.style.getPropertyValue(name)!==value+'px')shell.style.setProperty(name,value+'px');
}
window.addEventListener('resize',updateNavigationWidths);
document.fonts.addEventListener('loadingdone',updateNavigationWidths);
function updateReportHeight(){
  const content=$('#content'),page=$('.page'),card=$('.report-card'),viewport=$('.table-viewport');
  if(!page||!card||!viewport)return;
  const view=viewport.getBoundingClientRect(),report=card.getBoundingClientRect();
  const top=view.top-content.getBoundingClientRect().top+content.scrollTop;
  const below=report.bottom-view.bottom+page.getBoundingClientRect().bottom-report.bottom;
  viewport.style.maxHeight=Math.max(240,Math.floor(content.clientHeight-top-below))+'px';
}
function freezeDescription(requested,visible){return requested?'凍結左側 '+requested+' 欄'+(visible<requested?'（此寬度顯示 '+visible+' 欄）':''):'未凍結欄位';}
const frozenSignatures=new WeakMap();
function updateFrozenColumns(){
  const viewport=$('.table-viewport'),table=$('.report-table');if(!viewport||!table)return;
  const t=current(),widths=Array.from(table.tHead.rows[0].cells,cell=>cell.getBoundingClientRect().width),count=visibleFreezeCount(widths,t.freeze,viewport.clientWidth),signature=t.freeze+'|'+count+'|'+widths.join('|');
  const divider=viewport.parentElement.querySelector('.freeze-divider');
  if(divider){divider.hidden=!count||count===widths.length||table.scrollWidth<=viewport.clientWidth+1||!table.tBodies[0]?.rows.length;divider.style.left=widths.slice(0,count).reduce((sum,width)=>sum+width,0)+'px';divider.style.height=Math.min(viewport.clientHeight,table.offsetHeight)+'px';}
  if(frozenSignatures.get(table)===signature)return;frozenSignatures.set(table,signature);
  for(const row of table.rows){let left=0;Array.from(row.cells).forEach((cell,i)=>{cell.classList.toggle('frozen',i<count);cell.classList.toggle('freeze-end',i===count-1);cell.style.left=i<count?left+'px':'';left+=widths[i];});}
  const status=$('[data-freeze-status]');if(status)status.textContent=tr(freezeDescription(t.freeze,count));
}
function fitReportColumns(){const table=$('.report-table');if(!table||!defs.has(current().key))return;widthCache.clear();const {d,rows}=getReport(),cols=current().columns.filter(i=>i>=0&&i<d.headers.length),widths=cols.map(i=>reportColumnWidth(d,i,rows));table.style.width=widths.reduce((s,v)=>s+v,0)+'px';for(const row of table.rows)if(row.cells.length===widths.length)Array.from(row.cells).forEach((cell,i)=>{cell.style.width=widths[i]+'px';cell.style.minWidth=widths[i]+'px';});updateFrozenColumns();}
document.fonts.addEventListener('loadingdone',fitReportColumns);
new ResizeObserver(()=>{alignHeader();updateFrozenColumns();if(datePanel)renderDatePicker();if(multiPanel)positionMulti();}).observe($('#content'));
document.fonts.ready.then(()=>{updateNavigationWidths();alignHeader();updateFrozenColumns();});
function showDialog(title,html,{drawer=false,subtitle='',footer='',management=false}={}){
  if(siteOperationState)closeSiteOperation({animated:false,restoreFocus:false});
  const previousCharts=captureChartState($('#modal'));
  chartInteractions.hide();
  selectControls.close();scopeSelects.close();closeDate();closeMulti();
  const dialog=$('#modal'),drilling=dialog.open&&dialog.classList.contains('drawer')&&drawer;cancelRegion(dialog);if(dialog.open)dialog.close();
  dialog.style.cssText='';
  dialog.className=drawer?'drawer':management?'management-dialog':'';
  dialog.innerHTML='<div class="dialog-header"><div><h2 id="dialog-title">'+title+'</h2>'+(subtitle?'<small>'+subtitle+'</small>':'')+'</div><button class="icon-button close" data-action="close-dialog" aria-label="關閉視窗">×</button></div><div class="dialog-body">'+html+'</div>'+(footer?'<div class="dialog-footer">'+footer+'</div>':'');
  dialog.toggleAttribute('data-currency-original',html.includes('data-currency-original'));
  localized(dialog);
  selectControls.enhance();dialog.showModal();animateCharts(dialog,previousCharts,tr);animateRegion(drilling?dialog.querySelector('.dialog-body'):dialog,drilling?'detail':drawer?'drawer':'popover');
}
function closeDialog({animated=false}={}){infoCards?.close({animated:false,restoreFocus:false});if(siteOperationState)closeSiteOperation({animated:false,restoreFocus:false});cancelChartMotion($('#modal'));chartInteractions.hide();selectControls.close();scopeSelects.close();closeDate();clearTimeout(columnTimer);const dialog=$('#modal'),finish=()=>{if(dialog.open)dialog.close();dialogState=null;detailTrail=[];clockDraft=null;$('.header-clock')?.setAttribute('aria-expanded','false');};if(animated&&dialog.open)animateExit(dialog,dialog.classList.contains('drawer')?'drawer':'popover',finish);else{cancelRegion(dialog);finish();}}
function finishDialog(){if($('#site-operation-modal').open){closeSiteOperation();return;}if(dialogState?.type==='accounting-display'){accountingController.cancelDisplay();return;}if(['business-editor','business-confirm'].includes(dialogState?.type)){businessController.cancel();return;}if(dialogState?.type==='player-policy'){playersController.cancelPolicy();return;}if(dialogState?.type==='column')applyColumnFilter({close:false});if(dialogState?.type==='date')applyDate();closeDialog({animated:true});}
function miniTable(headers,rows,rich={},totalValues=null){
  totalValues??=detailTableTotals(headers,rows);
  const numeric=h=>/USDT|Net Win|淨輸贏|投注|派彩|盈虧|獎金|成本|本金|金額|倍率|倍數|發數|筆數|數量/.test(h)&&!/單號|記錄時間|投注時間|等級/.test(h);
  return '<div class="mini-scroll"><table class="mini-table"><thead><tr>'+headers.map(h=>'<th class="'+(numeric(h)?'num':'')+'">'+h+'</th>').join('')+'</tr>'+(totalValues?'<tr class="mini-totals">'+totalValues.map((v,i)=>'<th class="'+(numeric(headers[i])?'num ':'')+resultTone(headers[i],v)+'">'+e(v)+'</th>').join('')+'</tr>':'')+'</thead><tbody>'+rows.map((row,ri)=>'<tr>'+row.map((v,i)=>'<td class="'+(numeric(headers[i])?'num ':'')+resultTone(headers[i],v)+'">'+(rich[i]?rich[i](v,ri):e(v))+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
}
function kv(values){return '<div class="key-values">'+values.map(([label,value])=>'<div><small>'+uiIcon(metricIcon(label))+e(label)+'</small><span class="'+financialTone(label,value)+'">'+e(value)+'</span></div>').join('')+'</div>';}
function detailSummary(r,profitLoss=null){const wins=r.playerNetWin===undefined?netWinsFromAmounts(r):r,items=[['實扣投注',money(r.bet)],['結算派彩',money(r.payout)],[NET_WIN.player.label,signed(wins.playerNetWin)],[NET_WIN.operator.label,signed(wins.operatorNetWin)]];if(profitLoss)items.push(['總盈利',signed(profitLoss.profit)],['總虧損',signed(profitLoss.loss)]);return '<div class="summary net-win-summary '+(profitLoss?'player-summary':'net-win-detail')+'">'+items.map(([label,v])=>metricCard(label+'（USDT）',v)).join('')+'</div>';}
function section(title,html){return '<section class="detail-section"><h3>'+title+'</h3>'+html+'</section>';}
function timeline(events){return '<ol class="timeline">'+events.map(([time,title,text])=>'<li><small>'+e(time)+'</small><p>'+e(title)+'</p><small>'+e(text)+'</small></li>').join('')+'</ol>';}
function detailDateLabel(range=detailRange){return range.start.replaceAll('-','/')+(range.start!==range.end?' – '+range.end.replaceAll('-','/'):'');}
function detailBaseRecords(){const f=$('#modal').open&&['org','player','player-policy','game','record','game-sites','game-versions','pool','pool-partners','accounting'].includes(dialogState?.type)?detailRange:current().filters;return DATA.records.filter(r=>r.date>=f.start&&r.date<=f.end);}
function rememberDetail(replace=false){const isDetail=$('#modal').open&&['org','player','player-policy','game','record','game-sites','game-versions','pool','pool-partners','accounting'].includes(dialogState?.type);if(!replace&&isDetail)detailTrail.push({...dialogState,scroll:$('.dialog-body')?.scrollTop||0});else if(!replace){detailTrail=[];detailRange={start:current().filters.start,end:current().filters.end};}}
function restoreDetail(view){if(view.type==='accounting')accountingController.detail(view.key,true);else if(view.type==='org')openOrganization(view.id,view.mode,true);else if(view.type==='player')openPlayer(view.name,view.mode,true,view.siteId);else if(view.type==='game')openGame(view.game,view.context,true);else if(view.type==='game-sites')showGameSites(view.gameId,view.filter,true);else if(view.type==='pool-partners')showPoolPartners(view.id,true);else if(view.type==='pool')showPoolDetail(view.id,true,view.hiddenSeries);else openRecord(view.id,true);if($('.dialog-body'))$('.dialog-body').scrollTop=view.scroll||0;}
function detailNavigation(){return detailTrail.length?'<div class="detail-return"><button data-action="detail-back">'+uiIcon('arrow')+'返回上一層</button><small>'+e(detailTrail.at(-1).type==='org'?liveOrganizations().find(o=>o.id===detailTrail.at(-1).id)?.name||detailTrail.at(-1).id:detailTrail.at(-1).type==='player'?detailTrail.at(-1).name:detailTrail.at(-1).type==='game'?detailTrail.at(-1).game:detailTrail.at(-1).label||detailTrail.at(-1).id)+'</small></div>':'';}
function viewToggle(mode,range=detailRange,attribute='data-detail-mode'){return '<div class="view-controls"><small>'+e(detailDateLabel(range))+' · USDT · 模擬資料</small><div class="view-toggle" role="group" aria-label="呈現方式">'+['visual','table'].map((v,i)=>'<button '+attribute+'="'+v+'" aria-pressed="'+(mode===v)+'">'+(i?'傳統表格':'視覺摘要')+'</button>').join('')+'</div></div>';}
function liveOrganizations(){return businessController?.organizations()||DATA.organizations;}
function organizationPath(id){const organizations=liveOrganizations(),path=[];let n=organizations.find(o=>o.id===id);const seen=new Set();while(n&&!seen.has(n.id)){seen.add(n.id);path.unshift(n);n=organizations.find(o=>o.id===n.parent);}return '<nav class="hierarchy-context" aria-label="所屬機構">'+path.map((o,i)=>'<button class="hierarchy-node" data-org="'+e(o.id)+'" title="'+e(o.level+' · '+o.name)+'"><span class="hierarchy-icon">'+uiIcon(o.level==='遊戲商'?'games':o.level==='現金網'?'wallet':'channels')+'</span><span class="hierarchy-copy"><small>'+e(o.level)+'</small><strong>'+e(o.name)+'</strong></span></button>').join('')+'</nav>';}
function financialSummary(records){const t=totals(records);return detailSummary(t)+'<div class="detail-counts"><span>玩家 '+t.players+'</span><span>遊戲 '+t.games+'</span><span>記錄 '+t.count+'</span><span>獎池派彩 <strong class="'+tone(records.reduce((n,r)=>n+r.jackpotAward,0))+'">'+money(records.reduce((n,r)=>n+r.jackpotAward,0))+' USDT</strong></span></div>';}
function gameTable(records){const games=[...new Set(records.map(r=>r.game))],all=totals(records);return miniTable(['遊戲','類型','記錄筆數','投注 USDT','派彩 USDT','玩家淨盈虧 USDT','營運淨輸贏 USDT'],games.map(game=>{const t=totals(records.filter(r=>r.game===game));return [game,DATA.records.find(r=>r.game===game).kind,t.count,money(t.bet),money(t.payout),signed(t.playerNetWin),signed(t.operatorNetWin)];}),{0:v=>'<button class="text-link" data-game="'+e(v)+'">'+e(v)+'</button>'},['合計','',all.count,money(all.bet),money(all.payout),signed(all.playerNetWin),signed(all.operatorNetWin)]);}
function recordList(records,visual=false){const ordered=[...records].sort((a,b)=>b.time.localeCompare(a.time)),all=totals(records);return miniTable(['時間','玩家帳號','玩家 ID','遊戲','投注單號','投注 USDT','派彩 USDT','玩家淨盈虧 USDT','營運淨輸贏 USDT'],ordered.map(r=>{const wins=netWinsFromAmounts(r);return [r.time,r.player,playerId(r.player),r.game,r.id,money(r.bet),money(r.payout),signed(wins.playerNetWin),signed(wins.operatorNetWin)];}),{1:(v,i)=>'<button class="text-link" data-player-site="'+e(ordered[i].cashId)+'" data-player="'+e(v)+'">'+e(v)+'</button>',2:(v,i)=>'<button class="text-link" data-player-site="'+e(ordered[i].cashId)+'" data-player="'+e(ordered[i].player)+'">'+e(v)+'</button>',3:v=>visual?gameIdentity(v):e(v),4:v=>'<button class="text-link" data-record="'+e(v)+'">'+e(v)+'</button>'},['合計','',all.players+' 位玩家','','',money(all.bet),money(all.payout),signed(all.playerNetWin),signed(all.operatorNetWin)]);}
function openOrganization(id='PROV-RR',mode='visual',replace=false){
 const organizations=liveOrganizations(),org=organizations.find(o=>o.id===id);if(!org)return;rememberDetail(replace);dialogState={type:'org',id,mode};
 const records=organizationRecords(detailBaseRecords(),organizations,id),children=organizations.filter(o=>o.parent===id),t=totals(records);
 const playerGroups=new Map();
 if(!children.length)for(const r of records){
  const key=JSON.stringify([r.cashId,r.player_id||r.player]);
  if(!playerGroups.has(key))playerGroups.set(key,[]);
  playerGroups.get(key).push(r);
 }
 const entries=children.length?children.map(o=>({name:o.name,id:o.id,records:organizationRecords(records,organizations,o.id)})):[...playerGroups.values()].map(rs=>({name:rs[0].player,id:rs[0].player_id,siteId:rs[0].cashId,records:rs}));
 const childRows=entries.map(entry=>{const t=totals(entry.records);return [entry.name,entry.id,children.length?t.players:t.games,t.count,money(t.bet),money(t.payout),signed(t.playerNetWin),signed(t.operatorNetWin)];});
 const levels=[...new Set(children.map(o=>o.level))],childHeading=children.length?(levels.length===1?levels[0]:'下層機構')+'列表':'玩家列表';
 const link=(v,i)=>'<button class="text-link" '+(children.length?'data-org="'+e(entries[i].id)+'"':'data-player-site="'+e(entries[i].siteId)+'" data-player="'+e(entries[i].name)+'"')+'>'+e(v)+'</button>';
 const details=miniTable([children.length?'名稱':'玩家帳號',children.length?'機構 ID':'玩家 ID',children.length?'玩家數':'遊戲數','記錄筆數','投注 USDT','派彩 USDT','玩家淨盈虧 USDT','營運淨輸贏 USDT'],childRows,{0:link,1:(v,i)=>children.length?e(v):link(v,i)},['合計','',children.length?t.players:t.games,t.count,money(t.bet),money(t.payout),signed(t.playerNetWin),signed(t.operatorNetWin)]);
 const cards=children.length?'<div class="entity-cards">'+children.map(o=>{const t=totals(organizationRecords(records,organizations,o.id));return '<button class="entity-card" data-org="'+e(o.id)+'"><small>'+uiIcon(o.level==='現金網'?'wallet':'channels')+e(o.level+' · '+o.id)+'</small><h3>'+e(o.name)+' →</h3><div class="entity-values"><span><small>'+uiIcon('players')+'玩家淨盈虧</small><strong class="'+tone(t.playerNetWin)+'">'+signed(t.playerNetWin)+'</strong></span><span><small>'+uiIcon('profit')+'營運淨輸贏</small><strong class="'+tone(t.operatorNetWin)+'">'+signed(t.operatorNetWin)+'</strong></span></div><small>'+t.players+' 位玩家 · '+t.count+' 筆記錄</small></button>';}).join('')+'</div>':details;
 const html=detailNavigation()+organizationPath(id)+viewToggle(mode)+financialSummary(records)+
  '<p class="notice">玩家淨盈虧＝結算派彩−（實扣−退款）；營運淨輸贏＝實扣−退款−結算派彩，未扣分潤與營運費用。</p>'+
  (mode==='visual'?trendChart(records,detailDateLabel())+section(childHeading,cards)+section('各遊戲投注／盈虧',gameCards(records)):section(childHeading,details)+section('各遊戲投注／盈虧',gameTable(records)));
 showDialog(org.level+'詳情 · '+e(org.name),html,{drawer:true,subtitle:org.id+' · '+t.count+' 筆模擬記錄'});
}
function playerSourceCard(p){
 const source=p.source,agents=p.chain.filter(o=>o.level.endsWith('代理')).map(o=>[o.level,o.name]);
 return '<section class="source-card"><h3>'+uiIcon('shield')+'來源及安全性</h3>'+kv([...(agents.length?agents:[['所屬代理',source.agent]]),['註冊地區',source.region],['註冊時間',source.registered],['註冊 IP',source.registrationIp],['註冊裝置',source.registrationDevice],['VPN／代理 IP',source.vpnIp],['ISP',source.isp],['上次登入時間',source.lastLogin],['上次登入 IP',source.lastIp],['上次登入裝置',source.lastDevice]])+'<p class="detail-note">來源與登入資訊為模擬資料，時間皆為 UTC+8。</p></section>';
}
function playerDetailContent(p,rs,mode,range,asPage=false){
 const date=detailDateLabel(range);
 return organizationPath(recordOrganizationId(p.latest))+viewToggle(mode,range,asPage?'data-player-profile-mode':'data-detail-mode')+playersController.card(p)+
  '<section class="player-identity-card"><h3>'+uiIcon('players')+'玩家資訊</h3>'+kv([['玩家帳號',p.name],['玩家 ID',p.id],['現金網',p.site],['最近遊戲',p.latest.game],['最近遊玩時間',p.latest.date+' '+p.latest.time]])+'</section>'+playerSourceCard(p)+detailSummary(totals(rs),playerProfitLoss(rs))+
  '<p class="notice">總盈利為正數淨盈虧加總，總虧損為負數淨盈虧加總。統計依目前日期區間。</p>'+
  (rs.length?(mode==='visual'?trendChart(rs,date)+section('各遊戲盈虧／投注額排行',gameCards(rs)):section('各遊戲盈虧／投注額排行',gameTable(rs)))+section('最近遊玩',recordList(rs,mode==='visual')):'<p class="pm-empty">此日期區間沒有投注記錄，仍可查看玩家資訊及管理狀態。</p>')+
  button('在新分頁查看此玩家投注記錄','player-records','primary','data-name="'+e(p.name)+'" data-site="'+e(p.site)+'"');
}
function openPlayer(name,mode='visual',replace=false,siteId=null){
 const identities=DATA.records.filter(r=>r.player===name&&(!siteId||r.cashId===siteId)),sites=[...new Set(identities.map(r=>r.cashId))];
 if(!identities.length){toast('找不到此玩家');return;}
 if(!siteId&&sites.length>1){showDialog('選擇玩家所屬現金網','<div class="entity-cards">'+sites.map(id=>{const p=playersController.identity(name,id);return '<button class="entity-card" data-pm-open="'+e(p.key)+'">'+e(p.site)+'</button>';}).join('')+'</div>',{management:true});return;}
 const p=playersController.identity(name,siteId||sites[0]);rememberDetail(replace);
 const rs=filterRecords(p.records,'all',{start:detailRange.start,end:detailRange.end});
 dialogState={type:'player',name,mode,siteId:p.siteId};
 showDialog('玩家詳情 · '+e(name),detailNavigation()+playerDetailContent(p,rs,mode,detailRange),{drawer:true,subtitle:p.id+' · USDT · 模擬玩家資料'});
}
function profileTab(p){
 let t=tabs.find(t=>t.key==='player-detail'&&t.profileKey===p.key);
 if(!t){t={...tab('player-detail',p.name),profileKey:p.key};tabs.push(t);}
 return t;
}
function openPlayerPage(p){
 const source=current(),t=profileTab(p);
 if(source.id!==t.id){
  t.returnTabId=source.id;
  t.filters={...defaultFilters(),start:source.filters.start,end:source.filters.end};
 }
 activate(t.id);
 $('#app').classList.remove('mobile-open');
}
function playerDetailPage(t){
 const p=playersController.find(t.profileKey),back=button(uiIcon('arrow')+'返回玩家列表','player-profile-back','small');
 if(!p)return '<div class="page"><p>找不到此玩家</p>'+back+'</div>';
 const rs=filterRecords(p.records,'all',t.filters);
 return '<div class="page player-profile-page"><div class="page-heading"><div><h1>玩家詳情 · '+e(p.name)+'</h1><p class="breadcrumb">'+e(p.id+' · '+p.site)+'</p></div>'+back+'</div>'+playerDetailContent(p,rs,t.playerView||'visual',t.filters,true)+'</div>';
}
function openGame(game,context=dialogState,replace=false){
 rememberDetail(replace);
 const source=defs.has(current().key)?getReport().rs:current().key===PERFORMANCE_KEY?filterRecords(DATA.records,'all',current().filters):detailBaseRecords();
 const scope=context?.type==='org'?organizationRecords(detailBaseRecords(),liveOrganizations(),context.id):context?.type==='player'?detailBaseRecords().filter(r=>r.player===context.name&&(!context.siteId||r.cashId===context.siteId)):source;
 const rs=scope.filter(r=>r.game===game);dialogState={type:'game',game,context};
 const explanation={'電子遊戲':'逐關下注、加碼、最高倍率與主動收取／失敗原因。','老虎機':'付費／免費旋轉、父旋轉、獎勵及累積獎池派彩。','捕魚':'各子彈等級、單發費率、道具、擊殺魚隻與獎金事件。','棋牌':'依 21 點、牛牛、鬥地主顯示手牌、操作、角色與結算倍數。'}[rs[0]?.kind];
 showDialog('遊戲詳情 · '+e(game),detailNavigation()+gameIdentity(game,96)+financialSummary(rs)+kv([...gameMetrics(rs),['獎池觸發筆數',rs.filter(r=>r.jackpotAward>0).length],['獎池派彩',money(rs.reduce((n,r)=>n+r.jackpotAward,0))+' USDT']])+'<p class="detail-note">'+(explanation||'')+'</p>'+wagerRegionTable(rs,DATA.organizations)+section('投注記錄',recordList(rs)),{drawer:true,subtitle:(context?.type==='player'?context.name:context?.type==='org'?liveOrganizations().find(o=>o.id===context.id)?.name||context.id:'所有機構')+' · USDT'});
}
function openRecord(id,replace=false){
  const r=DATA.records.find(r=>r.id===id);if(!r){toast('找不到此模擬記錄');return;}
  rememberDetail(replace);dialogState={type:'record',id};const b=balances(DATA.records,r);
  const common=kv([['投注單號',r.id],['玩家帳號／ID',r.player+' / '+playerId(r.player)],['遊戲名稱',r.game],['回合／批次 ID',r.round],['記錄時間',r.date+' '+r.time],['結算狀態／對帳',r.status+' / '+r.recon]]);
  const walletRows=[['BAL-'+r.round,'結算前餘額','0.00','0.00',money(b.before),'已核對'],['DEBIT-'+r.round,'投注扣款',money(r.bet),'0.00',money(b.before-r.bet),'已入帳']];
  if(r.basePayout)walletRows.push(['CREDIT-'+r.round,'一般派彩','0.00',money(r.basePayout),money(b.before-r.bet+r.basePayout),'已入帳']);
  if(r.jackpotAward)walletRows.push([r.jackpot.transactionId,'獎池派彩','0.00',money(r.jackpotAward),money(b.after),'已入帳']);
  const wallet=section('資金與對帳',miniTable(['交易 ID','類型','扣款 USDT','入帳 USDT','餘額 USDT','狀態'],walletRows))+'<p class="detail-note">獎池提撥已含在投注內，不另行扣款。一般派彩與獎池派彩各保留交易 ID，合計只計入一次。</p>';
  const jp=r.jackpot;
  const jackpotSection=section('獎池事件與派彩',jp?kv([['獎池 ID',jp.poolId],['獎池名稱',jp.poolName],['獎池級別',jp.level],['本筆提撥（已含投注）',money(jp.contribution)+' USDT'],['獎池派彩',money(jp.award)+' USDT'],['獎池狀態',jp.status],['觸發條件',jp.trigger],['觸發事件 ID',jp.triggerId],['父事件 ID',jp.parentEventId],['觸發來源 ID',jp.sourceId],['魚隻實例 ID',jp.targetId],['派彩交易 ID',jp.transactionId],['獎池期初餘額',money(jp.before)+' USDT'],['獎池期末餘額',money(jp.after)+' USDT'],['規則版本',jp.ruleVersion]]):'<p class="notice">此遊戲未配置獎池。</p>');
  let specific='';
  if(r.kind==='電子遊戲'){
    const win=scenario(r)==='DEMO-E001';
    specific=section('逐關歷程',miniTable(['事件 ID','關卡','操作／結果','本金','倍率','當時可領 USDT'],win?[
      ['EV-E001-01','開始','初始下注','80.00','1.00×','80.00'],
      ['EV-E001-02','第 1 關','通過','80.00','1.05×','84.00'],
      ['EV-E001-03','第 2 關','追加 20.00 後通過','100.00','1.10×','110.00'],
      ['EV-E001-04','第 3 關','通過並主動收取','100.00','1.20×','120.00']
    ]:[
      ['EV-E002-01','開始','初始下注','150.00','1.00×','150.00'],
      ['EV-E002-02','第 1 關','通過','150.00','1.20×','180.00'],
      ['EV-E002-03','第 2 關','通過','150.00','1.60×','240.00'],
      ['EV-E002-04','第 3 關','失敗，未領獎金作廢','150.00','0.00×','0.00']
    ]))+section('收取與終局',kv([['結束原因',win?'玩家主動收取':'第 3 關失敗'],['實際收取倍率',win?'1.20×':'未收取'],['闖關派彩',money(r.basePayout)+' USDT'],['收取方式',win?'手動全額收取':'未執行收取'],['最後未入帳金額',win?'0.00 USDT':'240.00 USDT（已失效）'],['規則版本','DEMO-PROGRESS-1.0']]))+'<p class="detail-note">示例追加下注會增加實扣本金；單純繼續闖關不再扣款。失敗前可領金額不屬於已入帳派彩。</p>';
  }else if(r.kind==='捕魚'){
    const f=fishingDetail(r),first=scenario(r)==='DEMO-F001';
    const shots=f.shots.map(s=>[s.id,s.time,s.bullet,s.level,money(s.denomination),s.rate+'×',money(s.unit),s.source,money(s.cost),s.debitId,s.target,s.result,s.tool,s.pricePlan]);
    specific=section('射擊與道具摘要',kv([['付費／免費射擊',f.paid+' / '+f.free+' 發'],['子彈等級','Lv.1／Lv.2／Lv.3／Lv.4／Lv.5'],['子彈成本',money(f.bulletCost)+' USDT'],['使用道具',first?'雷射炮 IT-LAS01 × 1':'未使用道具'],['道具成本',money(f.toolCost)+' USDT'],['擊殺／首領擊殺',first?'6 / 1':'0 / 0']]))+
      section('子彈等級與費用',miniTable(['等級','炮倍','單發費率 USDT','來源','發數','實扣成本 USDT','參考面值 USDT'],f.levels.map(g=>[g.level,g.rate+'×',money(g.unit),g.source,g.count,money(g.cost),money(g.reference)])))+
      '<p class="detail-note">單發費率＝基礎面額 × 炮倍。免費彈實扣為 0；參考面值不計入投注。雷射炮僅在購買時收費，啟用期間不重複收取道具費。費率為示範設定。</p>'+
      section('等級切換',miniTable(['時間','原等級','新等級','生效單價 USDT','首發射擊 ID'],f.changes.map(c=>[c.time,c.from,c.to,money(c.unit),c.shot])))+
      section('魚隻命中、擊殺與獎金',miniTable(['魚隻實例 ID','魚種','魚種 ID','關聯射擊','結果','實際倍率','一般獎金','技能獎金','轉盤獎金','合計 USDT','派彩交易 ID','入帳','擊殺彈等級','獎金基準 USDT'],f.fish))+
      (first?section('道具與特殊事件',miniTable(['事件 ID','觸發來源','道具／事件','扣款 USDT','獎金 USDT','關聯對象','結果'],[
        ['EV-F001-01','購買道具','雷射炮 IT-LAS01',money(f.toolCost),'0.00','TOOL-F001-01','庫存 1 → 0'],
        ['EV-F001-02','SH-0301-090','雷射擊殺','0.00',money(f.skill),'金龍首領 F9006','已入帳'],
        ['EV-F001-03','EV-F001-02','首領倍率轉盤','0.00',money(f.bonus),'BONUS-F001-01','完成；免費彈 10 發']
      ])):section('補單與對帳事件',timeline([['原結算','批次完成，未捕獲',f.paid+' 發付費子彈，實扣 '+money(r.bet)+' USDT'],['補單處理','收到重送結算結果','使用原交易 ID 去重，未再次扣款'],['核對完成','補單已核對','投注 '+money(r.bet)+'、派彩 0.00、差額 0.00 USDT']])) )+
      section('逐發射擊 · '+f.shots.length+' 發',miniTable(['射擊 ID','相對時間','子彈類型','等級','基礎面額 USDT','炮倍','單發費率 USDT','來源','實扣成本 USDT','扣款交易 ID','魚隻 ID','命中結果','武器／道具','費率版本'],shots))+
      '<p class="detail-note">付費子彈 '+money(f.bulletCost)+'＋道具 '+money(f.toolCost)+'＝'+money(r.bet)+' USDT；一般 '+money(f.normal)+'＋技能 '+money(f.skill)+'＋獎勵 '+money(f.bonus)+'＝'+money(r.basePayout)+' USDT；另計獎池 '+money(r.jackpotAward)+' USDT，總派彩 '+money(r.payout)+' USDT。</p>';
  }else if(r.kind==='老虎機'){
    const d=defs.get('slots'),row=d.rows.find(row=>rowRecordId(d,row)===r.id),v=h=>row[columnIndex(d,h)],sessionRows=d.rows.filter(x=>x[columnIndex(d,'遊戲場次')]===v('遊戲場次')),index=sessionRows.indexOf(row);
    specific=section('旋轉與獎勵關聯',kv([['旋轉編號',v('旋轉編號')],['遊戲場次',v('遊戲場次')],['旋轉類型',v('旋轉類型')],['父旋轉',v('父旋轉／獎勵回合 ID')],['免費旋轉序號',v('免費旋轉序號')],['消除／重轉次數',v('消除／重轉次數')],['觸發事件',v('觸發事件')],['派彩倍數',v('派彩倍數')],['場次累積盈虧',v('場次累積盈虧')+' USDT']]))+
      section('派彩拆分',miniTable(['基本派彩','獎勵派彩','累積獎池派彩','合計 USDT'],[['基本派彩','獎勵派彩','累積獎池派彩','結算派彩'].map(v)]))+
      section('場次旋轉關聯',miniTable(['旋轉','類型','事件','實扣','派彩','淨盈虧','結算後餘額'],sessionRows.filter((x,i)=>Math.abs(i-index)<=2).map(x=>['旋轉編號','旋轉類型','觸發事件','實扣投注','結算派彩','本次淨盈虧','結算後餘額'].map(h=>x[columnIndex(d,h)]))))+
      '<p class="detail-note">金額沿用設計參考的 14 次旋轉範例；父子關聯與消除次數為補充模擬。免費旋轉不使用零投注作為倍數分母。</p>';
  }else{
    const c=chessDetail(r),cards=values=>'<div class="card-hand">'+values.map(v=>'<span class="playing-card '+(/[♥♦]/.test(v)?'negative':'')+'">'+v+'</span>').join('')+'</div>';
    specific=section(r.game+' · 已結束牌局',kv([['玩法',r.game],['結果',c.result],['底注／底分',money(c.base)+' USDT'],['操作／倍數',c.action.replace(/(?<![\d.])([0-9]+\.[0-9]{2})(?![\d×])/g,(_,v)=>money(Number(v)*(r.scale||1)))],['規則版本',c.rule],['結算倍數',c.multiplier||money(c.payout/c.bet)+'×（含本金）']]))+
      section(r.game==='經典鬥地主'?'底牌':'玩家手牌',cards(c.player))+(c.dealer.length?section('莊家手牌',cards(c.dealer)):'')+
      (c.hands?section('各手牌與保險結算',miniTable(['手牌 ID','牌面','結果','實扣投注','結算派彩','玩家淨盈虧'],c.hands.map(h=>[h[0],h[1],h[2],money(h[3]),money(h[4]),signed(h[4]-h[3])]))):section('結算事件',miniTable(['回合／局號','操作／結果','實扣投注','結算派彩','玩家淨盈虧'],[[r.round,c.result,money(c.bet),money(c.payout),signed(c.net)]])))+
      '<p class="detail-note">模擬規則：派彩含返還本金。21 點含勝負、和局、自然 21 點、加倍、分牌與保險；牛牛保留底注、牌型與結算倍數；鬥地主保留角色、叫分、炸彈／春天與各方結算。正式規則以供應商版本為準。</p>';
  }
  if((r.scale||1)!==1&&r.kind==='電子遊戲')specific=specific.replace(/(?<![\d.])([0-9]+\.[0-9]{2})(?![\d×])/g,(_,v)=>money(Number(v)*r.scale));
  if(r.id!==scenario(r)){
    specific=specific.replaceAll(scenario(r).replace('DEMO-',''),r.id.replace('DEMO-',''));
    const seed=DATA.records.find(x=>x.id===scenario(r));
    if(seed)specific=specific.replaceAll(seed.round,r.round);
    if(r.kind==='捕魚')specific=specific.replaceAll('0301',r.round.replace('FB-','')).replaceAll('0302',r.round.replace('FB-','')).replaceAll('F9006','F'+(r.fishBase+5));
  }
  showDialog('投注明細 · '+e(r.game),detailNavigation()+organizationPath(recordOrganizationId(r))+common+detailSummary(r)+specific+jackpotSection+wallet+button('查看玩家詳情','detail-player','primary','data-name="'+r.player+'"'),{drawer:true,subtitle:r.id+' · USDT · 模擬資料'});
}
function showColumns(){
  if(!dialogState||dialogState.type!=='columns'){
    const d=defs.get(current().key===RECENT_KEY?'all':current().key);dialogState={type:'columns',order:current().columns.concat(d.headers.map((_,i)=>i).filter(i=>!current().columns.includes(i))),shown:[...current().columns],freeze:current().freeze};
  }
  const d=defs.get(current().key===RECENT_KEY?'all':current().key),s=dialogState;
  const list='<div class="column-grid">'+s.order.map((index,pos)=>'<div class="column-item"><label><input type="checkbox" data-show-column="'+index+'" '+(s.shown.includes(index)?'checked':'')+'>'+e(d.headers[index])+'</label><button data-move-column="'+pos+'" data-direction="-1" aria-label="向前移動 '+e(d.headers[index])+'" '+(pos===0?'disabled':'')+'>↑</button><button data-move-column="'+pos+'" data-direction="1" aria-label="向後移動 '+e(d.headers[index])+'" '+(pos===s.order.length-1?'disabled':'')+'>↓</button></div>').join('')+'</div>';
  showDialog('欄位設定', '<p class="notice">勾選顯示欄位，使用箭頭調整順序。此設定只套用目前工作分頁。</p>'+list+'<label>凍結左側欄位　<select id="freeze-count" aria-label="凍結左側欄位">'+Array.from({length:s.shown.length+1},(_,n)=>option(String(n),n===0?'不凍結':n+' 欄',String(s.freeze))).join('')+'</select></label><p class="notice">凍結依目前欄位順序；窄螢幕會保留可捲動區域。</p>',{footer:button('恢復預設','columns-default')+button('套用','columns-apply','primary')});
}
function showColumnMenu(index,anchor){
  const t=current(),d=defs.get(t.key===RECENT_KEY?'all':t.key),rule=structuredClone(t.columnFilters[index]||{}),others={...t.columnFilters};delete others[index];
  const rows=withOriginalCurrency(()=>filterReportColumns(d,filterRecords(DATA.records,t.key,t.filters),others,tr).rows),counts=new Map();
  for(const row of rows){const value=String(row[index]);counts.set(value,(counts.get(value)||0)+1);}
  const numeric=['money','signed','number'].includes(d.columnTypes[index]),time=/時間/.test(d.headers[index]);
  const s=dialogState={type:'column',index,query:rule.query||'',values:rule.values??null,min:rule.min??'',max:rule.max??'',kind:time?'time':numeric?'number':'text',options:[...counts].sort((a,b)=>numeric?number(a[0])-number(b[0]):tr(a[0]).localeCompare(tr(b[0]),locale,{numeric:true})),anchor:anchor?.getBoundingClientRect()};
  const pos=t.columns.indexOf(index),filterable=index<d.headers.length-1;
  const range=numeric||time?'<div class="column-range"><label>'+(time?'開始時間':'最小值')+'<input id="column-min" type="'+(time?'time':'number')+'" '+(time?'step="1"':'step="any"')+' value="'+e(s.min)+'"></label><label>'+(time?'結束時間':'最大值')+'<input id="column-max" type="'+(time?'time':'number')+'" '+(time?'step="1"':'step="any"')+' value="'+e(s.max)+'"></label></div>':'';
  const html='<div data-currency-original><p class="mg-note">金額欄位篩選使用原幣 USDT</p></div><div class="column-freeze"><button class="button small" data-freeze="'+(pos+1)+'">凍結至此欄</button><button class="button small" data-freeze="0" '+(!t.freeze?'disabled':'')+'>取消凍結</button></div><p class="notice">凍結依目前欄位順序；窄螢幕會保留可捲動區域。</p>'+(filterable?'<div class="column-filter-form"><label for="column-query">搜尋此欄</label><input id="column-query" value="'+e(s.query)+'" placeholder="輸入關鍵字" autocomplete="off">'+range+'<div class="column-value-toolbar"><strong>篩選值</strong><button data-action="column-select-all">全選</button><button data-action="column-select-none">清空</button></div><small id="column-selection" aria-live="polite"></small><div id="column-values" class="column-values"></div><p class="column-error" role="alert" id="column-error"></p></div>':'');
  showDialog('欄位操作 · '+e(d.headers[index]),html,{footer:filterable?button('清除此欄','column-clear')+button('完成','column-apply','primary'):''});
  const dialog=$('#modal');dialog.classList.add('column-popover');dialog.setAttribute('data-currency-original','');
  if(filterable)renderColumnValues();
  const rect=s.anchor||{left:12,bottom:12};const left=Math.max(12,Math.min(rect.left,innerWidth-dialog.offsetWidth-12)),top=Math.max(12,Math.min(rect.bottom+6,innerHeight-dialog.offsetHeight-12));
  dialog.style.left=left+'px';dialog.style.top=top+'px';
  if(filterable)$('#column-query').focus();
}
function renderColumnValues(){
  const s=dialogState,q=s.query.normalize('NFKC').trim().toLocaleLowerCase();
  const matches=s.options.filter(([v])=>v.normalize('NFKC').toLocaleLowerCase().includes(q)||tr(v).normalize('NFKC').toLocaleLowerCase().includes(q));
  $('#column-values').innerHTML=matches.length?matches.map(([v,count])=>'<label class="column-value"><input type="checkbox" data-column-value="'+e(v)+'" '+(s.values===null||s.values.includes(v)?'checked':'')+'><span title="'+e(tr(v))+'">'+e(tr(v))+'</span><small>'+count+'</small></label>').join(''):'<p class="notice">沒有符合的選項</p>';
  $('#column-selection').textContent=tr(s.values===null?'全部值':'已選 '+s.values.length+' 項');
}
function applyColumnFilter({close=true}={}){
  clearTimeout(columnTimer);
  const s=dialogState,min=$('#column-min')?.value||'',max=$('#column-max')?.value||'';
  if(!s||s.type!=='column')return false;
  if(min!==''&&max!==''&&(s.kind==='number'?Number(min)>Number(max):min>max)){$('#column-error').textContent=tr('最小值或開始時間不可大於最大值或結束時間');return false;}
  if($('#column-error'))$('#column-error').textContent='';
  const rule={query:s.query.trim(),values:s.values,min,max,kind:s.kind};
  if(rule.values===null)delete rule.values;
  saveView();if(hasColumnFilter(rule))current().columnFilters[s.index]=rule;else delete current().columnFilters[s.index];
  current().page=1;current().scroll.y=0;if(close)closeDialog();render();return true;
}
function scheduleColumnFilter(){const s=dialogState,id=activeId;clearTimeout(columnTimer);columnTimer=setTimeout(()=>{if(dialogState===s&&activeId===id)applyColumnFilter({close:false});},350);}
const datePresets=[['today','今天'],['yesterday','昨天'],['week','近一週'],['month','近一月'],['last-month','上個月'],['demo','模擬資料日']];
function dateToolbar(f){
 const now=new Date(),selected=datePresets.find(([key])=>{const r=datePresetRange(key,now);return r.start===f.start&&r.end===f.end;})?.[0]||'custom';
 const range=dateRangeLabel(f.start,f.end),full=e(range.full);
 return '<div class="date-toolbar"><div class="field"><label for="date-preset">日期快捷</label><select id="date-preset">'+option('custom','自訂區間',selected)+datePresets.map(([key,label])=>option(key,label,selected)).join('')+'</select></div><div class="field date-range-field"><label for="date-range-trigger"><span>日期區間</span><small>'+(range.years?'<span class="date-caption-years">'+range.years+' · </span>':'')+'UTC+8</small></label><button id="date-range-trigger" type="button" class="date-button" data-action="date" data-range-full="'+full+'" title="'+full+' · UTC+8" aria-label="日期區間：'+full+' · UTC+8" aria-haspopup="dialog" aria-expanded="'+Boolean(datePanel)+'"><span><span class="date-full">'+full+'</span><span class="date-compact">'+e(range.compact)+'</span></span>'+uiIcon('calendar')+'</button></div></div>';
}
function closeDate({animated=false}={}){const wasOpen=Boolean(datePanel),popup=$('#date-popover');datePanel=null;$('[data-action=date]')?.setAttribute('aria-expanded','false');if(popup){if(animated)animateExit(popup,'popover',()=>popup.remove());else{cancelRegion(popup);popup.remove();}}return wasOpen;}
function renderDatePicker(){
 const popup=$('#date-popover');if(!popup||!datePanel)return;
 popup.innerHTML=datePickerHtml({...current().draft,...datePanel});localized(popup);
 const anchor=$('[data-action=date]').getBoundingClientRect(),width=Math.min(680,innerWidth-24);
 popup.style.width=width+'px';popup.style.left=Math.max(12,Math.min(anchor.left,innerWidth-width-12))+'px';popup.style.top=Math.max(12,Math.min(anchor.bottom+8,innerHeight-Math.min(popup.scrollHeight,innerHeight-24)-12))+'px';
}
function showDate(){
 closeMulti();
 if(datePanel){closeDate({animated:true});return;}
 closeDate();datePanel={month:current().draft.start.slice(0,7),anchor:null};
 document.body.insertAdjacentHTML('beforeend','<section id="date-popover" class="date-popover" role="dialog" aria-label="日期區間"></section>');
 $('[data-action=date]')?.setAttribute('aria-expanded','true');renderDatePicker();animateRegion($('#date-popover'),'popover');
}
function applyDate({close=false,notify=false}={}){
 const start=$('#date-start')?.value,end=$('#date-end')?.value;
 if(!start||!end||start>end){if($('#date-error'))$('#date-error').textContent=tr('請確認開始日期不晚於結束日期');if(notify)toast('請確認開始日期不晚於結束日期');return false;}
 current().draft.start=start;current().draft.end=end;if(datePanel)datePanel.anchor=null;if(close)closeDate();queryForm();if(datePanel)renderDatePicker();return true;
}
function showSearch(query=''){
  const matches=DATA.reports.filter(d=>d.title.includes(query)),accountingMatch='總帳務 收費 收入來源 機制'.includes(query);
  const players=[...new Set(DATA.records.map(r=>r.player))].filter(n=>query&&(n.includes(query)||playerId(n).toLowerCase().includes(query.toLowerCase())));
  return '<div class="search-results">'+(accountingMatch?'<button class="search-result" data-accounting-open>'+uiIcon('wallet')+'<span>總帳務</span></button>':'')+matches.map(d=>'<button class="search-result" data-report="'+d.key+'">'+icon(d.icon)+'<span>'+d.title+'</span></button>').join('')+players.map(n=>'<button class="search-result" data-player="'+n+'">'+icon('a24ad.svg')+'<span>'+n+' · '+playerId(n)+'</span></button>').join('')+(!matches.length&&!players.length&&!accountingMatch?'<p class="notice">找不到符合的頁面或玩家。</p>':'')+'</div>';
}
function renderAssistant(){let root=$('#assistant-root');if(!root){document.body.insertAdjacentHTML('beforeend','<div id="assistant-root"></div>');root=$('#assistant-root');}const range=current().filters;root.innerHTML='<button class="assistant-launcher" data-action="assistant" aria-label="資料助理" aria-expanded="'+assistantOpen+'">'+uiIcon('customerService')+'</button>'+(assistantOpen?'<section class="assistant-panel" role="dialog" aria-labelledby="assistant-title"><div class="assistant-head"><div><strong id="assistant-title">'+uiIcon('customerService')+'資料助理</strong><small>模擬資料 · USDT · UTC+8</small></div><button class="icon-button close" data-action="assistant" aria-label="關閉資料助理">×</button></div><p class="assistant-scope">'+e(range.start+' — '+range.end)+'</p><div id="assistant-messages" class="assistant-messages" aria-live="polite">'+(assistantMessages.length?assistantMessages.map(m=>m.question?'<div class="assistant-question">'+e(m.question)+'</div>':'<div class="assistant-answer"><strong>'+e(m.title)+'</strong>'+(m.text?'<p>'+e(m.text)+'</p>':'')+(m.metrics?'<dl>'+m.metrics.map(([label,value])=>'<div><dt>'+e(label)+'</dt><dd class="'+financialTone(label,value)+'">'+e(value)+'</dd></div>').join('')+'</dl>':'')+(m.actions?.length?'<div class="assistant-actions">'+m.actions.map(a=>'<button data-'+a.kind+'="'+e(a.value)+'">'+e(a.label)+' '+uiIcon('arrow')+'</button>').join('')+'</div>':'')+'</div>').join(''):'<div class="assistant-welcome">'+uiIcon('activity')+'<strong>想查什麼資料？</strong><p>查找玩家、投注單、遊戲與機構，或查看目前篩選的營運數據。</p></div>')+'</div><div class="assistant-suggestions">'+['目前投注總額','玩家盈利排行','獎池概況'].map(q=>'<button data-assistant-question="'+q+'">'+q+'</button>').join('')+'</div><form id="assistant-form"><label class="sr-only" for="assistant-query">輸入查詢內容</label><input id="assistant-query" placeholder="輸入玩家 ID、單號或問題" autocomplete="off"><button type="submit" class="assistant-send" aria-label="送出查詢">'+uiIcon('arrow')+'</button></form></section>':'');localized(root);}
function askAssistant(question){const q=question.trim();if(!q)return;const f=current().filters,records=filterRecords(DATA.records,'all',{...defaultFilters(),start:f.start,end:f.end}),scope=defs.has(current().key)?getReport().rs:records;assistantMessages.push({question:q},answerQuestion(q,{records,scope,organizations:DATA.organizations,games:DATA.games,display:tr}));if(assistantMessages.length>20)assistantMessages.splice(0,2);renderAssistant();const list=$('#assistant-messages');list.scrollTop=list.scrollHeight;$('#assistant-query').focus();}
function toggleAssistant(){assistantOpen=!assistantOpen;if(assistantOpen)cancelRegion($('.assistant-panel'));if(!assistantOpen){const panel=$('.assistant-panel');if(panel){animateExit(panel,'popover',renderAssistant);return;}}renderAssistant();if(assistantOpen){animateRegion($('.assistant-panel'),'detail');$('#assistant-query').focus();}}
function closeMulti({animated=false,focus=false}={}){const panel=multiPanel,popup=$('#filter-popover');multiPanel=null;if(panel)$('#f-'+panel.name)?.setAttribute('aria-expanded','false');const finish=()=>{popup?.remove();if(focus&&panel)$('#f-'+panel.name)?.focus({preventScroll:true});};if(popup&&animated)animateExit(popup,'popover',finish);else{cancelRegion(popup);finish();}return Boolean(panel);}
function positionMulti(){const popup=$('#filter-popover'),trigger=multiPanel&&$('#f-'+multiPanel.name);if(!popup||!trigger)return;const anchor=trigger.getBoundingClientRect(),width=Math.min(440,Math.max(300,anchor.width),innerWidth-24);popup.style.width=width+'px';popup.style.left=Math.max(12,Math.min(anchor.left,innerWidth-width-12))+'px';popup.style.top=Math.max(12,Math.min(anchor.bottom+8,innerHeight-Math.min(popup.scrollHeight,460)-12))+'px';}
function renderMultiOptions(){if(!multiPanel)return;const catalog=filterCatalog.get(multiPanel.name);if(!catalog){closeMulti();return;}$('#filter-values').innerHTML=multiOptionsHtml(catalog.choices,multiPanel.query,current().draft[multiPanel.name],tr);$('#filter-selection').textContent=tr('已選 ')+selectionValues(current().draft[multiPanel.name]).length+tr(' 項');positionMulti();}
function showMulti(name){if(multiPanel?.name===name){closeMulti({animated:true,focus:true});return;}closeDate();closeMulti();if(!filterCatalog.has(name))return;const catalog=filterCatalog.get(name);multiPanel={name,query:''};document.body.insertAdjacentHTML('beforeend','<section id="filter-popover" class="filter-popover" role="dialog" aria-labelledby="filter-title"><div class="filter-popover-head"><strong id="filter-title">'+e(catalog.label)+'</strong><button class="icon-button close" data-multi-action="done" aria-label="關閉視窗">×</button></div><label class="sr-only" for="filter-search">搜尋選項</label><input id="filter-search" class="dialog-search" placeholder="搜尋選項" autocomplete="off"><div class="multi-tools"><span id="filter-selection" role="status"></span><button data-multi-action="all">全選</button><button data-multi-action="clear">清除</button></div><div id="filter-values" class="filter-values"></div><div class="multi-foot"><small>勾選後即時篩選</small><button class="button small" data-multi-action="done">完成</button></div></section>');localized($('#filter-popover'));$('#f-'+name)?.setAttribute('aria-expanded','true');renderMultiOptions();animateRegion($('#filter-popover'),'popover');$('#filter-search').focus();}
function queryForm(t=current(),{preserveMulti=false}={}){
  clearTimeout(queryTimers.get(t.id));queryTimers.delete(t.id);
  if(!tabs.includes(t)||JSON.stringify(t.filters)===JSON.stringify(t.draft))return;
  const f=t.draft=reconcileFilters(t.draft,DATA.organizations,DATA.games,DATA.records,t.key);
  const active=t.id===activeId,focus=active&&document.activeElement?.closest('#query-form')?document.activeElement:null;
  const selection=focus?.tagName==='INPUT'&&focus.selectionStart!==null?[focus.selectionStart,focus.selectionEnd]:null,id=focus?.id;
  if(active)saveView();t.filters={...f};t.page=1;if(t.key.startsWith('draft:players:'))t.playerUI={...t.playerUI,page:1};t.scroll.y=0;
  if(!active){persist();return;}render({keepMulti:preserveMulti});if(preserveMulti&&multiPanel)renderMultiOptions();
  if(id)requestAnimationFrame(()=>{if(activeId!==t.id)return;const input=document.getElementById(id);input?.focus({preventScroll:true});if(input&&selection)input.setSelectionRange(...selection);});
}
function scheduleQuery(){const t=current();clearTimeout(queryTimers.get(t.id));queryTimers.set(t.id,setTimeout(()=>queryForm(t),350));}
document.addEventListener('submit',event=>{if(event.target.id==='assistant-form'){event.preventDefault();askAssistant($('#assistant-query').value);return;}if(event.target.id==='query-form'){event.preventDefault();queryForm();}});
document.addEventListener('input',event=>{
  if(event.target.id==='filter-search'){multiPanel.query=event.target.value;renderMultiOptions();return;}
  if(event.target.closest('#query-form')&&event.target.name){current().draft[event.target.name]=event.target.value;if(event.target.tagName==='INPUT'&&!event.isComposing&&!composing)scheduleQuery();}
  if(event.target.id==='quick-search')$('#search-list').innerHTML=showSearch(event.target.value);
  if(event.target.id==='column-query'){dialogState.query=event.target.value;renderColumnValues();if(!event.isComposing&&!composing)scheduleColumnFilter();}
  if(['column-min','column-max'].includes(event.target.id))scheduleColumnFilter();
});
document.addEventListener('compositionstart',()=>{composing=true;});
document.addEventListener('compositionend',event=>{composing=false;if(event.target.closest('#query-form')&&event.target.name){current().draft[event.target.name]=event.target.value;scheduleQuery();}if(event.target.id==='column-query'){dialogState.query=event.target.value;renderColumnValues();scheduleColumnFilter();}});
function updateClock(){
 const now=new Date(),snapshot=clockSnapshot(timeZone,now),time=$('#header-time'),zone=$('#header-time-zone');
 if(time){time.textContent=snapshot.time;time.dateTime=snapshot.iso;zone.textContent=snapshot.date.slice(5)+' · '+tr(snapshot.city)+' · '+snapshot.offset;const button=$('.header-clock');button.title=tr('時區與時間設定')+' · '+snapshot.date+' · '+snapshot.timeZone;}
 for(const value of $$('[data-system-timezone]'))value.textContent=snapshot.timeZone+' · '+snapshot.offset;
 if(clockDraft&&$('#clock-preview')){const preview=clockSnapshot(clockDraft.timeZone,now);$('#clock-preview').textContent=preview.time;$('#clock-preview-date').textContent=preview.date+' · '+tr(preview.city)+' · '+preview.offset;}
 for(const cell of $$('[data-rtp-game]')){const siteId=cell.dataset.rtpValue||cell.dataset.rtpStatus||cell.dataset.rtpApplied||cell.dataset.rtpBase,value=effectiveRtp(gameOperations,cell.dataset.rtpGame,siteId,now);if(value){cell.textContent=cell.hasAttribute('data-rtp-applied')?deployedRtp(gameOperations,cell.dataset.rtpGame,siteId,now).toFixed(2)+'%':cell.hasAttribute('data-rtp-base')?value.baseline.toFixed(2)+'%':cell.hasAttribute('data-rtp-value')?value.value.toFixed(2)+'%':tr(rtpLabels[value.status]);if(cell.hasAttribute('data-rtp-status'))cell.dataset.rtpState=value.status;}}
}
function renderClockChoices(query=''){
 const choices=timeZoneChoices(query,clockDraft.timeZone);
 $('#clock-zone-results').innerHTML=choices.length?choices.map(z=>'<button role="radio" aria-checked="'+(z.value===clockDraft.timeZone)+'" tabindex="'+(z.value===clockDraft.timeZone?0:-1)+'" data-clock-zone="'+e(z.value)+'"><span><strong>'+e(tr(z.label))+'</strong><small>'+e(z.detail)+'</small></span>'+uiIcon('check')+'</button>').join(''):'<p class="mg-note">'+tr('找不到符合的時區')+'</p>';
 if(choices.length&&!choices.some(z=>z.value===clockDraft.timeZone))$('#clock-zone-results button').tabIndex=0;
}
function showClockSettings(){
 clockDraft={timeZone};
 showDialog('時區與時間設定','<div class="clock-settings"><div class="clock-preview-card">'+uiIcon('clock')+'<div><time id="clock-preview"></time><small id="clock-preview-date"></small></div><span>'+tr('即時預覽')+'</span></div><label class="mg-label" for="clock-zone-search">搜尋時區</label><input id="clock-zone-search" class="mg-input" placeholder="搜尋城市或時區，例如 Tokyo、台北" autocomplete="off"><div id="clock-zone-results" class="clock-zone-results" role="radiogroup" aria-label="顯示時區"></div><p class="mg-note">此設定調整右上角時鐘；報表與營運排程仍以 UTC+8 顯示。</p></div>',{management:true,footer:button('取消','close-dialog')+button('儲存設定','clock-save','primary')});
 dialogState={type:'clock'};renderClockChoices();updateClock();$('.header-clock')?.setAttribute('aria-expanded','true');
}
function saveClockSettings(){if(!clockDraft)return;const previous=timeZone;timeZone=normalizeTimeZone(clockDraft.timeZone);if(!persist()){timeZone=previous;toast('無法儲存設定，請檢查瀏覽器儲存空間');return;}closeDialog({animated:true});updateClock();toast('時區設定已儲存');}
function openAccounting(){saveView();closeDialog();let t=tabs.find(t=>t.key==='draft:reports:總帳務');if(!t){t=tab('draft:reports:總帳務','總帳務');tabs.push(t);}activeId=t.id;category='reports';submenuOpen=true;$('#app').classList.remove('mobile-open');render();animateRegion($('#content'));}
function openBusinessSection(cat,section){
 const entry=BUSINESS_SECTIONS[cat].find(([key])=>key===section)||BUSINESS_SECTIONS[cat][0];saveView();closeDialog();let t=tabs.find(t=>t.key==='draft:'+cat+':'+entry[1]);if(!t){t=tab('draft:'+cat+':'+entry[1],entry[1]);tabs.push(t);}activeId=t.id;category=cat;submenuOpen=true;$('#app').classList.remove('mobile-open');render();animateRegion($('#content'));
}
function openPlayerSection(section='overview'){
 const entry=PLAYER_SECTIONS.find(([key])=>key===section)||PLAYER_SECTIONS[0];saveView();closeDialog();let t=tabs.find(t=>t.key==='draft:players:'+entry[1]);if(!t){t=tab('draft:players:'+entry[1],entry[1]);tabs.push(t);}activeId=t.id;category='players';submenuOpen=true;$('#app').classList.remove('mobile-open');render();animateRegion($('#content'));
}
function openSystemSection(section='settings'){
 const entry=SYSTEM_SECTIONS.find(([key])=>key===section)||SYSTEM_SECTIONS[5];saveView();closeDialog();let t=tabs.find(t=>t.key==='draft:system:'+entry[1]);if(!t){t=tab('draft:system:'+entry[1],entry[1]);tabs.push(t);}activeId=t.id;category='system';submenuOpen=true;$('#app').classList.remove('mobile-open');render();animateRegion($('#content'));
}
function openGameManagement(section='catalog',gameId=null,type=null){
 const entry=GAME_SECTIONS.find(([key])=>key===section)||GAME_SECTIONS[0];saveView();closeDialog();
 let t=tabs.find(t=>t.key==='draft:games:'+entry[1]);if(!t){t=tab('draft:games:'+entry[1],entry[1]);tabs.push(t);}
 t.managementUI={...t.managementUI,...(gameId?{gameId,...(section==='rtp'?{gameIds:[gameId],rtpPage:1}:{})}:{}),...(type?{type,query:'',status:''}:{})};activeId=t.id;category='games';submenuOpen=true;$('#app').classList.remove('mobile-open');render();animateRegion($('#content'));
}
function refreshGamePage(focus=null,selection=null,preserveField=null){const top=$('#content').scrollTop,previous=captureChartState($('#content'));chartInteractions.hide();renderContent();if(preserveField)$('#gm-rtp-game')?.closest('.field').replaceWith(preserveField);cmsController?.installBanner();localized($('#content'));selectControls.enhance();animateCharts($('#content'),previous,tr);$('#content').scrollTop=top;persist();if(focus){const field=document.getElementById(focus);field?.focus({preventScroll:true});if(selection!==null&&field?.setSelectionRange)field.setSelectionRange(selection,selection);}}
const operationReason=()=>'<label class="mg-label" for="operation-reason">異動原因</label><textarea id="operation-reason" class="mg-input" rows="2" maxlength="200" placeholder="請填寫此次調整的原因" required></textarea><p id="operation-error" class="mg-error" role="alert" hidden></p>';
function availabilityTimeFields(scheduled=false){const start=operationsTime(new Date(Date.now()+3600000)).replace(' ','T');return '<div class="mg-form-grid">'+selectFieldOperation('生效方式','availability-mode',[['now','立即生效'],['scheduled','指定時間']],scheduled?'scheduled':'now')+'</div><div class="mg-form-grid" id="availability-times"'+(!scheduled?' hidden':'')+'><div class="field"><label for="availability-start">生效時間 · UTC+8</label><input id="availability-start" type="datetime-local" value="'+start+'"></div><div class="field"><label for="availability-end">結束時間 · UTC+8（選填）</label><input id="availability-end" type="datetime-local"><small>結束時執行相反動作；留白則持續生效。</small></div></div>';}
function selectFieldOperation(label,id,choices,value){return '<div class="field"><label for="'+id+'">'+label+'</label><select id="'+id+'">'+choices.map(([v,text])=>option(v,text,value)).join('')+'</select></div>';}
function updateAvailabilityPreview(){const op=siteOperationState?.operation||dialogState;if(!op?.gameIds)return;const listed=$('#availability-listed')?.value==='on',gameIds=op.gameIds;op.listed=listed;let changed=0;for(const id of gameIds)changed+=impactViewCount(id,listed);$('#availability-impact').innerHTML='<div class="operation-metrics">'+infoCard({icon:'games',label:'選取遊戲',value:gameIds.length,unit:'款'})+infoCard({icon:'wallet',label:'現金網範圍',value:cashSites.length,unit:'家'})+infoCard({icon:'channels',label:'可遊玩狀態將改變',value:changed,unit:'組'})+'</div><details><summary>查看遊戲與現金網範圍</summary><p class="availability-target-names">'+e(gameIds.map(id=>DATA.games.find(g=>g.id===id).name).join('、'))+'</p><p class="availability-target-names">'+e(cashSites.map(s=>s.name+'（'+s.id+'）').join('、'))+'</p></details>';localized($('#availability-impact'));}
function impactViewCount(gameId,listed){const game=gameOperations.games[gameId];return cashSites.filter(s=>game.sites[s.id].enabled&&!game.sites[s.id].maintenance&&!game.maintenance&&game.listed!==listed).length;}
function showBulkAvailability(gameIds,listed,scheduled=false){
 const ids=[...new Set(gameIds)].filter(id=>gameOperations.games[id]);if(!ids.length){toast('請先選取遊戲');return;}
 showDialog(ids.length===1?'遊戲上下架設定':'批次遊戲上下架','<div id="availability-impact"></div>'+selectFieldOperation('執行動作','availability-listed',[['on','上架'],['off','下架']],listed?'on':'off')+availabilityTimeFields(scheduled)+operationReason(),{management:true,subtitle:'遊戲總開關 · 設定將同步到各現金網',footer:button('取消','close-dialog')+button('儲存設定','game-operation-save','primary')});
 dialogState={type:'game-operation',kind:'availability-bulk',gameIds:ids,listed,revision:gameOperations.revision};updateAvailabilityPreview();selectControls.enhance();
}
function showAvailability(gameId,listed=null){showBulkAvailability([gameId],listed??!gameOperations.games[gameId].listed);}

function siteDrawerPosition(){
 const body=$('#modal .dialog-body'),table=$('#modal .mg-access-view>.mg-table-scroll');
 return {bodyTop:body?.scrollTop||0,bodyLeft:body?.scrollLeft||0,tableTop:table?.scrollTop||0,tableLeft:table?.scrollLeft||0};
}
function restoreSiteDrawerPosition(position){
 const body=$('#modal .dialog-body'),table=$('#modal .mg-access-view>.mg-table-scroll');if(!position||!body)return;
 body.scrollTop=position.bodyTop;body.scrollLeft=position.bodyLeft;
 if(table){table.scrollTop=position.tableTop;table.scrollLeft=position.tableLeft;}
}
function closeSiteOperation({animated=true,restoreFocus=true}={}){
 const dialog=$('#site-operation-modal');if(!dialog.open||(dialog.dataset.closing&&animated))return;
 const context=siteOperationState;
 const finish=()=>{dialog.close();dialog.replaceChildren();delete dialog.dataset.closing;siteOperationState=null;if(restoreFocus){context?.trigger?.isConnected&&context.trigger.focus({preventScroll:true});restoreSiteDrawerPosition(context?.position);}};
 if(animated){dialog.dataset.closing='true';for(const button of dialog.querySelectorAll('button'))button.disabled=true;animateExit(dialog,'popover',finish);}else{cancelRegion(dialog);finish();}
}
function showSiteOperation(title,html,options,operation){
 const dialog=$('#site-operation-modal');if(dialog.open)return;
 chartInteractions.hide();selectControls.close();
 const trigger=document.activeElement,switches=$$('#modal [data-gm-site-toggle]');
 siteOperationState={operation,trigger,position:siteDrawerPosition(),focusIndex:switches.indexOf(trigger)};
 dialog.innerHTML='<div class="dialog-header"><div><h2 id="site-operation-title">'+title+'</h2><small>'+options.subtitle+'</small></div><button class="icon-button close" data-action="close-dialog" aria-label="關閉確認視窗">×</button></div><div class="dialog-body">'+html+'</div><div class="dialog-footer">'+options.footer+'</div>';
 localized(dialog);dialog.showModal();animateRegion(dialog,'popover');
}
function refreshSiteDrawer(context){
 if(dialogState?.type!=='game-sites'||!$('#modal').open)return;
 const body=$('#modal .dialog-body'),previous=captureChartState(body),{gameId,siteId}=context.operation;
 body.innerHTML=detailNavigation()+gameAccessView(DATA,gameOperations,gameId,new Date(),dialogState.filter);
 localized(body);selectControls.enhance();animateCharts(body,previous,tr);
 const switches=$$('#modal [data-gm-site-toggle]'),focus=switches.find(n=>n.dataset.gmSite===siteId)||switches[Math.max(0,Math.min(context.focusIndex,switches.length-1))]||$('#modal .dialog-header .close');
 focus?.focus({preventScroll:true});restoreSiteDrawerPosition(context.position);
}
function showSiteAvailability(gameId,siteId){
 const game=DATA.games.find(g=>g.id===gameId),site=cashSites.find(s=>s.id===siteId),o=gameOperations.games[gameId],enabled=!o.sites[siteId].enabled;
 const message=enabled?'僅啟動此現金網的遊戲；全域下架與維護限制仍優先。':'僅停止此站開啟新局，其他現金網不受影響。';
 const title=enabled?'啟動此現金網遊戲':'關閉此現金網遊戲',html='<div class="mg-impact-heading"><h3>'+e(game.name)+'</h3><span class="mg-status">'+e(site.name)+'</span></div><p class="mg-note">'+message+'</p>'+availabilityTimeFields()+operationReason();
 const options={management:true,subtitle:'單一現金網 · '+site.id,footer:button('取消','close-dialog')+button(enabled?'確認啟動':'確認關閉','game-operation-save','primary')},operation={type:'game-operation',kind:'site-availability',gameId,siteId,enabled,revision:gameOperations.revision};
 if($('#modal').open&&dialogState?.type==='game-sites')showSiteOperation(title,html,options,operation);
 else{showDialog(title,html,options);dialogState=operation;}
}
function showMaintenance(gameId){
 const game=DATA.games.find(g=>g.id===gameId),maintenance=!gameOperations.games[gameId].maintenance;
 showDialog(maintenance?'進入遊戲維護':'結束遊戲維護','<div class="mg-impact-heading"><h3>'+e(game.name)+'</h3></div><p class="mg-note">'+(maintenance?'所有現金網暫停此遊戲的新局。':'結束維護不會覆蓋全域下架或現金網停用狀態。')+'</p>'+operationReason(),{management:true,subtitle:'模擬操作 · 全部現金網',footer:button('取消','close-dialog')+button('確認變更','game-operation-save','primary')});
 dialogState={type:'game-operation',kind:'maintenance',gameId,maintenance,revision:gameOperations.revision};
}
function showRtpSettings(gameId,siteId=null){
 const game=DATA.games.find(g=>g.id===gameId),config=siteId?gameOperations.games[gameId].overrides[siteId]:null,defaultRtp=gameOperations.games[gameId].defaultRtp,baseline=siteId?effectiveRtp(gameOperations,gameId,siteId).baseline:defaultRtp;
 const profiles=rtpInput('operation-rtp',config?.rtp??baseline);
 let html='<div class="mg-impact-heading"><h3>'+e(game.name)+'</h3><small>'+(siteId?e(cashSites.find(s=>s.id===siteId).name)+' · ':'')+'目前預設 '+defaultRtp.toFixed(2)+'%</small></div>';
 if(siteId){const now=new Date(),start=config?.mode==='scheduled'&&Date.parse(config.end)>+now?config.start:new Date(+now+300000),end=config?.mode==='scheduled'&&Date.parse(config.end)>+now?config.end:new Date(+now+86400000);
  html+='<div class="mg-form-grid"><div class="field"><label for="operation-mode">套用方式</label><select id="operation-mode">'+[['inherit','繼承規則基準'],['permanent','持續覆寫'],['scheduled','指定生效期間']].map(([v,label])=>option(v,label,config?.mode||'inherit')).join('')+'</select></div><div class="field"><label for="operation-rtp">現金網 RTP</label>'+profiles+'</div></div><div id="operation-schedule" class="mg-form-grid"><div class="field"><label for="operation-start">開始時間 · UTC+8</label><input id="operation-start" type="datetime-local" value="'+operationsTime(start).replace(' ','T')+'"></div><div class="field"><label for="operation-end">結束時間 · UTC+8</label><input id="operation-end" type="datetime-local" value="'+operationsTime(end).replace(' ','T')+'"></div></div><p class="mg-note">結束時間起，恢復現金網當時的規則基準 RTP。新設定會取代此現金網原有的覆寫或排程。</p>';
 }else html+='<div class="field"><label for="operation-rtp">遊戲預設 RTP</label>'+profiles+'</div><p class="mg-note">採用「繼承遊戲預設」的規則會使用此值；固定規則 RTP 或個別生效中的覆寫不受影響。</p>';
 showDialog(siteId?'現金網 RTP 調整':'調整遊戲預設 RTP',html+operationReason(),{management:true,subtitle:'排程時間為 UTC+8',footer:button('取消','close-dialog')+button('儲存設定','game-operation-save','primary')});
 dialogState={type:'game-operation',kind:siteId?'rtp':'default-rtp',gameId,siteId,revision:gameOperations.revision};updateRtpMode();
}
function updateRtpMode(){const mode=$('#operation-mode');if(!mode)return;const scheduled=mode.value==='scheduled';$('#operation-schedule').hidden=!scheduled;$('#operation-rtp').disabled=mode.value==='inherit';if(mode.value==='inherit')$('#operation-rtp').value=effectiveRtp(gameOperations,dialogState.gameId,dialogState.siteId).baseline.toFixed(2);for(const input of $$('#operation-schedule input'))input.required=scheduled;selectControls.enhance();}
function saveGameOperation(){
 const context=siteOperationState,operation=context?.operation||dialogState;if(operation?.type!=='game-operation'||(context&&$('#site-operation-modal').dataset.closing))return;
 const error=$('#operation-error'),fail=text=>{error.textContent=tr(text);error.hidden=false;};
 const reason=$('#operation-reason').value.trim();if(reason.length<2){fail('請填寫至少兩個字的異動原因');$('#operation-reason').focus();return;}
 try{
  const rtpField=$('#operation-rtp');if(rtpField&&!rtpField.disabled&&parseRtp(rtpField.value)===null){fail(RTP_ERROR);rtpField.focus();return;}
  const latest=readLatestOperations();if(latest.revision!==operation.revision){gameOperations=latest;fail('設定已在其他分頁變更，請關閉視窗後重新確認影響範圍');return;}gameOperations=latest;
  const {gameId,siteId}=operation;let next;
  const availability=['availability-bulk','site-availability','availability'].includes(operation.kind),scheduled=availability&&$('#availability-mode')?.value==='scheduled',beforeBatches=new Set(gameOperations.configuration.batches.map(b=>b.id));
  if(scheduled){for(const input of $$('#availability-times input'))if(!input.reportValidity())return;}
  if(availability){const intent={gameIds:operation.gameIds||[gameId],siteIds:siteId?[siteId]:[],listed:operation.kind==='site-availability'?operation.enabled:operation.listed,reason};next=scheduled?scheduleAvailability(gameOperations,{...intent,start:fromOperationsTime($('#availability-start').value),end:$('#availability-end').value?fromOperationsTime($('#availability-end').value):null}):applyAvailability(DATA,gameOperations,intent);}
  else if(operation.kind==='site-availability')next=setGameSiteAvailability(gameOperations,gameId,siteId,operation.enabled,reason);
  else if(operation.kind==='availability')next=setGameAvailability(gameOperations,gameId,operation.listed,reason);
  else if(operation.kind==='maintenance')next=setGameMaintenance(gameOperations,gameId,operation.maintenance,reason);
  else if(operation.kind==='default-rtp')next=setDefaultRtp(gameOperations,gameId,$('#operation-rtp').value,reason);
  else{const mode=$('#operation-mode').value;let config=null;if(mode!=='inherit'){config={mode,rtp:parseRtp($('#operation-rtp').value)};if(mode==='scheduled'){for(const input of $$('#operation-schedule input'))if(!input.reportValidity())return;config.start=fromOperationsTime($('#operation-start').value);config.end=fromOperationsTime($('#operation-end').value);}}next=setRtpOverride(gameOperations,gameId,siteId,config,reason);}
  if(!availability)next=queueLegacyChange(DATA,next,operation,reason);commitOperations(next);saveView();
  const newBatches=next.configuration.batches.filter(b=>!beforeBatches.has(b.id));
  if(context){closeSiteOperation({animated:false,restoreFocus:false});render();refreshSiteDrawer(context);}
  else{closeDialog();render();if(operation.kind==='site-availability')showGameSites(gameId,'all',true);else if(newBatches.length)cmsController.showSync(newBatches[0].id);}
  for(const batch of newBatches)cmsController.runSync(batch.id);toast(scheduled?'上下架排程已儲存':newBatches.length?'CMS 設定已發布，開始同步現金網':'所選遊戲已是指定狀態');
 }catch(err){fail(err.name==='QuotaExceededError'?'無法儲存設定，請檢查瀏覽器儲存空間':err.message||'無法儲存設定');}
}
let availabilityTickRunning=false;
function processAvailabilityPlans(){
 if(availabilityTickRunning||!dueAvailability(gameOperations).length)return;
 availabilityTickRunning=true;
 try{const latest=readLatestOperations(),oldBatches=new Set(latest.configuration.batches.map(b=>b.id)),next=advanceAvailability(DATA,latest);if(next!==latest){commitOperations(next);for(const batch of next.configuration.batches)if(!oldBatches.has(batch.id))cmsController.runSync(batch.id);if(!$('#modal').open&&current().key.startsWith('draft:games:'))refreshGamePage();toast('上下架排程已生效，開始同步現金網');}}
 catch(error){toast(error.message);}finally{availabilityTickRunning=false;}
}
function openJackpotPage(section='pools',poolId=null){
 const entry=JACKPOT_SECTIONS.find(([key])=>key===section)||JACKPOT_SECTIONS[0];saveView();closeDialog();
 let t=tabs.find(t=>t.key==='draft:jackpot:'+entry[1]);if(!t){t=tab('draft:jackpot:'+entry[1],entry[1]);tabs.push(t);}
 if(poolId)t.jackpotUI={...t.jackpotUI,poolId,query:'',type:'',page:1};activeId=t.id;category='jackpot';submenuOpen=true;$('#app').classList.remove('mobile-open');render();animateRegion($('#content'));
}
function showPoolDetail(id,replace=false,hiddenSeries=null){
 const source=DATA.jackpotPools.find(p=>p.id===id);if(!source)return;rememberDetail(replace);
 const hidden=hiddenSeries||[];showDialog('累積獎池詳情',detailNavigation()+poolDetailView(DATA,gameOperations,id,hidden),{drawer:true,subtitle:source.id+' · '+DATA.date+' · USDT · UTC+8'});$('#modal').classList.add('pool-dialog');dialogState={type:'pool',id,label:source.name,hiddenSeries:hidden};
}
function showPoolPartners(id,replace=false){
 const pool=DATA.jackpotPools.find(p=>p.id===id);if(!pool)return;rememberDetail(replace);
 showDialog('合作現金網收支',detailNavigation()+poolPartnersView(DATA,id),{drawer:true,subtitle:pool.name+' · USDT'});$('#modal').classList.add('pool-partners-dialog');dialogState={type:'pool-partners',id,label:pool.name+' · 合作現金網'};
}
function toggleJackpotSeries(key){
 if(!['contribution','award'].includes(key))return;
 const isPool=$('#modal').open&&dialogState?.type==='pool',ui=isPool?dialogState:(current().jackpotUI||{}),hidden=Array.isArray(ui.hiddenSeries)?ui.hiddenSeries:[],next=hidden.includes(key)?hidden.filter(v=>v!==key):[...hidden,key];
 if(isPool){dialogState.hiddenSeries=next;const root=$('.pool-trend'),previous=captureChartState(root),pool=DATA.jackpotPools.find(p=>p.id===dialogState.id);chartInteractions.hide();root.innerHTML=jackpotTrend(DATA.records.filter(r=>r.jackpot?.poolId===pool.id),next);localized(root);animateCharts(root,previous,tr);root.querySelector('[data-jp-series="'+key+'"]').focus({preventScroll:true});}
 else{saveView();current().jackpotUI={...ui,hiddenSeries:next};render();$('[data-jp-series="'+key+'"]')?.focus({preventScroll:true});}
}
function showGameSites(gameId,filter='all',replace=false){
 const same=dialogState?.type==='game-sites'&&dialogState.gameId===gameId;rememberDetail(replace||same);
 showDialog('現金網使用情況',detailNavigation()+gameAccessView(DATA,gameOperations,gameId,new Date(),filter),{drawer:true,subtitle:'依目前可遊玩狀態篩選現金網名單'});$('#modal').classList.add('game-access-dialog');
 dialogState={type:'game-sites',gameId,filter,label:DATA.games.find(g=>g.id===gameId).name+' · 現金網'};
}
let explorerTimer;
function refreshExplorer(focus=null,caret=null){saveView();render();requestAnimationFrame(()=>{const el=document.getElementById(focus);el?.focus({preventScroll:true});if(caret!==null&&el?.setSelectionRange)el.setSelectionRange(caret,caret);});}
function openExplorer(table='bets',source='operations',scoped=false){
 const from=current(),records=scoped?getReport().rs:null;
 saveView();closeDialog();let t=tabs.find(t=>t.key===EXPLORER_KEY);if(!t){t=tab(EXPLORER_KEY,'交易與遊戲明細');tabs.push(t);}
 t.explorerUI={source,table,page:1,start:source==='client'?'2026-11-03':from.filters.start,end:source==='client'?'2026-11-03':from.filters.end,...(records?{baseRecordIds:records.map(r=>r.id)}:{})};
 activeId=t.id;category='reports';submenuOpen=true;render();animateRegion($('#content'));
}
function handleExplorerClick(target){
 if(target.dataset.explorerOpen){openExplorer(target.dataset.explorerOpen,'operations',true);return true;}
 if(target.hasAttribute('data-explorer-client')){openExplorer('bets','client');return true;}
 if(current().key!==EXPLORER_KEY)return false;
 const t=current(),ui=t.explorerUI||{};
 if(target.hasAttribute('data-explorer-row')){showDialog('逐筆資料詳情',explorerDetail(DATA,CLIENT_PARAMETERS,ui,Number(target.dataset.explorerRow)),{drawer:true,subtitle:ui.source==='client'?'客戶 CSV 示例 · 原始識別碼':'營運模擬資料'});dialogState={type:'explorer-detail'};return true;}
 if(target.hasAttribute('data-explorer-page')){t.explorerUI={...ui,page:Number(target.dataset.explorerPage)};refreshExplorer();return true;}
 if(target.hasAttribute('data-explorer-reset')){t.explorerUI={source:ui.source||'operations',table:ui.table||'bets',columns:ui.columns,page:1};refreshExplorer();return true;}
 if(target.hasAttribute('data-explorer-unlink')){const next={...ui,page:1};delete next.linkField;delete next.linkValue;delete next.baseRecordIds;t.explorerUI=next;refreshExplorer();return true;}
 if(target.dataset.explorerRelated){t.explorerUI={source:'client',table:target.dataset.explorerRelated,linkField:target.dataset.explorerField,linkValue:target.dataset.explorerValue,page:1};closeDialog();refreshExplorer();return true;}
 if(target.hasAttribute('data-explorer-columns')){showDialog('明細欄位設定',explorerColumnOptions(DATA,CLIENT_PARAMETERS,ui),{footer:button('取消','close-dialog')+'<button class="button primary" data-explorer-save-columns>套用欄位</button>'});dialogState={type:'explorer-columns'};return true;}
 if(target.hasAttribute('data-explorer-save-columns')){const fields=$$('[data-explorer-column]:checked').map(el=>el.dataset.explorerColumn);if(!fields.length){$('#explorer-column-error').hidden=false;$('#explorer-column-error').textContent='至少顯示一個欄位';return true;}const table=explorerTable(DATA,CLIENT_PARAMETERS,ui);t.explorerUI={...ui,columns:{...ui.columns,[table.id]:fields}};closeDialog();refreshExplorer();return true;}
 if(target.hasAttribute('data-explorer-export')){const table=explorerTable(DATA,CLIENT_PARAMETERS,ui),blob=new Blob([explorerCsv(DATA,CLIENT_PARAMETERS,ui)],{type:'text/csv;charset=utf-8;'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='R&R_'+table.id+'_原始明細.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);return true;}
 return false;
}
function handleManagementClick(target){
 if(handleExplorerClick(target))return true;
 if(target.hasAttribute('data-accounting-open')){openAccounting();return true;}
 if(currencyDisplay?.handleClick(target)||cmsController?.handleClick(target)||systemController?.handleClick(target)||playersController?.handleClick(target)||businessController?.handleClick(target)||accountingController?.handleClick(target))return true;
 if(target.hasAttribute('data-clock-zone')){clockDraft.timeZone=normalizeTimeZone(target.dataset.clockZone);renderClockChoices($('#clock-zone-search').value);$$('[data-clock-zone]').find(b=>b.dataset.clockZone===clockDraft.timeZone)?.focus({preventScroll:true});updateClock();return true;}
 if(target.dataset.jpPartners){showPoolPartners(target.dataset.jpPartners);return true;}
 if(target.dataset.gmSiteToggle){showSiteAvailability(target.dataset.gmSiteToggle,target.dataset.gmSite);return true;}
 if(target.dataset.pool){showPoolDetail(target.dataset.pool);return true;}
 if(target.dataset.jpSection){openJackpotPage(target.dataset.jpSection,target.dataset.jpPool);return true;}
 if(target.hasAttribute('data-jp-reset')){current().jackpotUI={};refreshGamePage();return true;}
 if(target.dataset.jpPage){current().jackpotUI={...current().jackpotUI,page:Number(target.dataset.jpPage)};refreshGamePage();return true;}
 if(target.dataset.jpSeries){toggleJackpotSeries(target.dataset.jpSeries);return true;}
 if(target.hasAttribute('data-gm-rtp-page')){current().managementUI={...current().managementUI,rtpPage:Number(target.dataset.gmRtpPage)};refreshGamePage();return true;}
 if(target.dataset.gmSection){openGameManagement(target.dataset.gmSection,target.dataset.gmGame);return true;}
 if(target.dataset.gmCategory){openGameManagement('catalog',null,target.dataset.gmCategory);return true;}
 if(target.dataset.gmSites){showGameSites(target.dataset.gmSites,target.dataset.gmSiteFilter||'all');return true;}
 if(target.dataset.gmInspect){showGameSites(target.dataset.gmInspect);return true;}
 if(target.dataset.gmBulkSelect){const ui=current().managementUI||{},all=filteredManagementGames(DATA,gameOperations,ui).map(g=>g.id);current().managementUI={...ui,selection:target.dataset.gmBulkSelect==='all'?[...new Set([...(ui.selection||[]),...all])]:[]};refreshGamePage();return true;}
 if(target.dataset.gmBulkAction){showBulkAvailability(current().managementUI?.selection||[],target.dataset.gmBulkAction==='on');return true;}
 if(target.dataset.gmSchedule){showBulkAvailability([target.dataset.gmSchedule],!gameOperations.games[target.dataset.gmSchedule].listed,true);return true;}
 if(target.dataset.availabilityCancel){const latest=readLatestOperations();commitOperations(cancelAvailability(latest,target.dataset.availabilityCancel));refreshGamePage();toast('排程已取消，目前上下架狀態維持不變');return true;}
 if(target.dataset.gmAvailability){showAvailability(target.dataset.gmAvailability);return true;}
 if(target.dataset.gmMaintenance){showMaintenance(target.dataset.gmMaintenance);return true;}
 if(target.dataset.gmRtp){showRtpSettings(target.dataset.gmRtp,target.dataset.gmSite);return true;}
 if(target.dataset.gmDefault){showRtpSettings(target.dataset.gmDefault);return true;}
 return false;
}
document.addEventListener('input',event=>{
 if(event.target.id==='explorer-query'){clearTimeout(explorerTimer);current().explorerUI={...current().explorerUI,query:event.target.value,page:1};const caret=event.target.selectionStart;explorerTimer=setTimeout(()=>{refreshExplorer('explorer-query',caret);},220);return;}
 if(event.target.id==='jp-partner-query'){const q=event.target.value.trim().toLocaleLowerCase();let count=0;for(const row of $$('[data-jp-partner-row]')){row.hidden=!tr(row.dataset.jpPartnerSearch).toLocaleLowerCase().includes(q);if(!row.hidden)count++;}$('#jp-partner-empty').hidden=Boolean(count);return;}
 if(event.target.id==='clock-zone-search'){renderClockChoices(event.target.value);return;}
 if(event.target.id==='jp-query'){current().jackpotUI={...current().jackpotUI,query:event.target.value,page:1};refreshGamePage('jp-query',event.target.selectionStart);return;}
 if(event.target.id==='gm-query'){const t=current();t.managementUI={...t.managementUI,query:event.target.value};refreshGamePage('gm-query',event.target.selectionStart);}
});
document.addEventListener('keydown',event=>{
 const item=event.target.closest('[data-clock-zone]');if(!item||!['ArrowDown','ArrowUp','Home','End'].includes(event.key))return;
 event.preventDefault();const list=$$('[data-clock-zone]'),index=list.indexOf(item),next=event.key==='Home'?0:event.key==='End'?list.length-1:(index+(event.key==='ArrowDown'?1:-1)+list.length)%list.length;list[next].click();
});
window.addEventListener('storage',event=>{
 if(event.key===storageKey){try{timeZone=normalizeTimeZone(JSON.parse(event.newValue)?.timeZone);updateClock();}catch{}}
 if(event.key===gameStorageKey){try{gameOperations=normalizeOperations(JSON.parse(event.newValue));cmsController?.refresh();updateClock();if((current().key.startsWith('draft:games:')||current().key.startsWith('draft:jackpot:'))&&!$('#modal').open)refreshGamePage();}catch{}}
});
document.addEventListener('change',event=>{
 if(event.target.closest('#explorer-filters')||event.target.id==='explorer-size'){const field=event.target.id.slice('explorer-'.length);let ui={...current().explorerUI,[field]:event.target.value,page:1};if(field==='source')ui={source:event.target.value,table:'bets',page:1,start:event.target.value==='client'?'2026-11-03':'2026-10-15',end:event.target.value==='client'?'2026-11-03':'2026-10-15'};if(field==='table'){ui.site='';ui.status='';delete ui.linkField;delete ui.linkValue;}current().explorerUI=ui;refreshExplorer(event.target.id+'-trigger');return;}
 if(event.target.dataset.gmSelect){const ui=current().managementUI||{},ids=new Set(ui.selection||[]);if(event.target.checked)ids.add(event.target.dataset.gmSelect);else ids.delete(event.target.dataset.gmSelect);current().managementUI={...ui,selection:[...ids]};refreshGamePage();return;}
 if(event.target.id==='availability-mode'){$('#availability-times').hidden=event.target.value!=='scheduled';return;}
 if(event.target.id==='availability-listed'){updateAvailabilityPreview();return;}
 if(event.target.id==='performance-sort'){saveView();current().performanceSort=event.target.value;current().page=1;render();requestAnimationFrame(()=>$('#performance-sort-trigger')?.focus({preventScroll:true}));return;}
 if(['jp-pool','jp-type'].includes(event.target.id)){const field=event.target.id==='jp-pool'?'poolId':'type';current().jackpotUI={...current().jackpotUI,[field]:event.target.value,page:1};refreshGamePage(event.target.id+'-trigger');return;}
 if(event.target.id==='operation-mode'){updateRtpMode();return;}
 if(event.target.id==='gm-rtp-game'){current().managementUI={...current().managementUI,gameIds:[...event.target.selectedOptions].map(o=>o.value),rtpPage:1};refreshGamePage(null,null,event.target.closest('.field'));return;}
 if(['gm-type','gm-status','gm-slot-gameplay'].includes(event.target.id)){const field={'gm-type':'type','gm-status':'status','gm-rtp-game':'gameId','gm-slot-gameplay':'slotGameplay'}[event.target.id];current().managementUI={...current().managementUI,[field]:event.target.value};if(field==='type'&&event.target.value!=='老虎機')current().managementUI.slotGameplay='';refreshGamePage(event.target.id+'-trigger');return;}
  if(event.target.hasAttribute('data-multi-value')&&multiPanel){const name=multiPanel.name,v=event.target.dataset.multiValue,values=selectionValues(current().draft[name]);current().draft[name]=event.target.checked?[...new Set([...values,v])]:values.filter(x=>x!==v);queryForm(current(),{preserveMulti:true});renderMultiOptions();return;}
  if(event.target.id==='date-preset'){if(event.target.value!=='custom'){Object.assign(current().draft,datePresetRange(event.target.value));closeDate();queryForm();}else showDate();return;}
  if(event.target.id==='page-size'){saveView();current().pageSize=Number(event.target.value);current().page=1;current().scroll.y=0;render();requestAnimationFrame(()=>$('#page-size-trigger')?.focus({preventScroll:true}));}
  if(event.target.matches('[data-show-column]')){
    const i=Number(event.target.dataset.showColumn),s=dialogState;
    s.shown=event.target.checked?[...s.shown,i]:s.shown.filter(x=>x!==i);
  }
  if(event.target.id==='freeze-count'&&dialogState)dialogState.freeze=Number(event.target.value);
  if(event.target.hasAttribute('data-column-value')){
    const s=dialogState,v=event.target.dataset.columnValue;
    if(s.values===null)s.values=s.options.map(([v])=>v);
    s.values=event.target.checked?[...new Set([...s.values,v])]:s.values.filter(x=>x!==v);
    $('#column-selection').textContent=tr('已選 '+s.values.length+' 項');
    applyColumnFilter({close:false});
  }
  if(['column-min','column-max'].includes(event.target.id))applyColumnFilter({close:false});
  if(['date-start','date-end'].includes(event.target.id))applyDate();
  if(event.target.closest('#query-form')&&event.target.name&&!composing){current().draft[event.target.name]=event.target.value;queryForm();}
});
document.addEventListener('click',event=>{
  const target=event.target.closest('button,a');if(!target)return;
  if(infoCards?.handleClick(target))return;
  if(handleManagementClick(target))return;
  if(target.dataset.assistantQuestion){askAssistant(target.dataset.assistantQuestion);return;}
  if(target.dataset.filterMulti){showMulti(target.dataset.filterMulti);return;}
  if(target.dataset.multiAction){const action=target.dataset.multiAction;if(action==='done'){closeMulti({animated:true,focus:true});return;}if(!multiPanel)return;const name=multiPanel.name;if(action==='clear')current().draft[name]='';else{const values=matchingChoices(filterCatalog.get(name).choices,multiPanel.query,tr).map(([v])=>v);current().draft[name]=[...new Set([...selectionValues(current().draft[name]),...values])];}queryForm(current(),{preserveMulti:true});renderMultiOptions();return;}
  if(target.closest('form')&&target.type!=='submit')event.preventDefault();
  if(target.dataset.report){openReport(target.dataset.report,{duplicate:event.metaKey||event.ctrlKey||event.shiftKey});return;}
  if(target.dataset.tab){activate(target.dataset.tab);return;}
  if(target.hasAttribute('data-calendar-month')){datePanel.month=shiftMonth(datePanel.month,Number(target.dataset.calendarMonth));renderDatePicker();return;}
  if(target.dataset.dateDay){const day=target.dataset.dateDay;if(!datePanel.anchor){datePanel.anchor=day;renderDatePicker();}else{const start=datePanel.anchor<day?datePanel.anchor:day,end=datePanel.anchor<day?day:datePanel.anchor;current().draft.start=start;current().draft.end=end;datePanel.anchor=null;queryForm();renderDatePicker();}return;}
  if(target.dataset.statsView){saveView();current().statsView=target.dataset.statsView;render();animateRegion($('#content'));return;}
  if(target.dataset.chartLegend&&['players','activity','popular'].includes(target.dataset.chartLegend)){
    saveView();const t=current(),id=target.dataset.chartLegend,key=target.dataset.chartKey,selected=Array.isArray(t.chartHidden?.[id])?t.chartHidden[id]:[];
    t.chartHidden={...t.chartHidden,[id]:selected.includes(key)?selected.filter(v=>v!==key):[...selected,key]};render();
    $$('[data-chart-legend]').find(b=>b.dataset.chartLegend===id&&b.dataset.chartKey===key)?.focus({preventScroll:true});return;
  }
  if(target.dataset.performanceView){saveView();current().performanceView=target.dataset.performanceView;render();$$('[data-performance-view]').find(b=>b.dataset.performanceView===target.dataset.performanceView)?.focus({preventScroll:true});return;}
  if(target.dataset.shareMetric){saveView();current().shareMetric=target.dataset.shareMetric;render();return;}
  if(target.dataset.closeTab){closeTab(target.dataset.closeTab);return;}
  if(target.dataset.category){
    const key=target.dataset.category;if(key==='dashboard'){openDashboard();return;}if(category===key&&submenuOpen){closeMenu();return;}category=key;languageOpen=false;openMenu();return;
  }
  if(target.dataset.org){openOrganization(target.dataset.org);return;}
  if(target.dataset.game){const profile=!dialogState&&playersController.find(current().profileKey);openGame(target.dataset.game,profile?{type:'player',name:profile.name,siteId:profile.siteId}:dialogState);return;}
  if(target.hasAttribute('data-detail-index')){const i=Number(target.dataset.detailIndex),v=detailTrail[i];detailTrail=detailTrail.slice(0,i);restoreDetail(v);return;}
  if(target.dataset.playerProfileMode){saveView();current().playerView=target.dataset.playerProfileMode;render();return;}
  if(target.dataset.detailMode){restoreDetail({...dialogState,mode:target.dataset.detailMode});return;}
  if(target.dataset.draft==='總帳務'&&category==='reports'){openAccounting();return;}
  if(target.dataset.draft&&BUSINESS_SECTIONS[category]){openBusinessSection(category,BUSINESS_SECTIONS[category].find(([,label])=>label===target.dataset.draft)?.[0]);return;}
  if(target.dataset.draft&&category==='players'){openPlayerSection(PLAYER_SECTIONS.find(([,label])=>label===target.dataset.draft)?.[0]||'overview');return;}
  if(target.dataset.draft&&category==='system'){openSystemSection(SYSTEM_SECTIONS.find(([,label])=>label===target.dataset.draft)?.[0]||'settings');return;}
  if(target.dataset.draft&&category==='jackpot'){openJackpotPage(JACKPOT_SECTIONS.find(([,label])=>label===target.dataset.draft)?.[0]||'pools');return;}
  if(target.dataset.draft&&category==='games'){openGameManagement(GAME_SECTIONS.find(([,label])=>label===target.dataset.draft)?.[0]||'catalog');return;}
  if(target.dataset.draft){
    saveView();const t=tab('draft:'+category+':'+target.dataset.draft,target.dataset.draft);tabs.push(t);activeId=t.id;$('#app').classList.remove('mobile-open');render();return;
  }
  if(target.dataset.player){openPlayer(target.dataset.player,'visual',false,target.dataset.playerSite);return;}
  if(target.dataset.record){openRecord(target.dataset.record);return;}
  if(target.dataset.rowDetail){
    const id=target.dataset.rowDetail;
    if(id.startsWith('player:'))openPlayer(id.slice(7));
    else if(id.startsWith('stats:'))openReport('all',{duplicate:true,filters:{...current().filters,type:id.slice(6)}});
    else openRecord(id);return;
  }
  if(target.hasAttribute('data-sort')){
    saveView();const index=Number(target.dataset.sort),t=current();t.sort={index,direction:t.sort?.index===index&&t.sort.direction==='asc'?'desc':'asc'};t.page=1;t.scroll.y=0;render();return;
  }
  if(target.hasAttribute('data-column-menu')){showColumnMenu(Number(target.dataset.columnMenu),target);return;}
  if(target.hasAttribute('data-clear-column')){saveView();delete current().columnFilters[target.dataset.clearColumn];current().page=1;current().scroll.y=0;render();return;}
  if(target.hasAttribute('data-page')){saveView();current().page=Number(target.dataset.page);current().scroll.y=0;render();return;}
  if(target.dataset.lang){saveView();const selected=target.dataset.lang;languageOpen=false;animateExit($('.language-menu'),'popover',()=>{locale=selected;render();});return;}
  if(target.hasAttribute('data-move-column')){
    const i=Number(target.dataset.moveColumn),j=i+Number(target.dataset.direction),s=dialogState;
    [s.order[i],s.order[j]]=[s.order[j],s.order[i]];showColumns();return;
  }
  switch(target.dataset.action){
    case 'assistant':toggleAssistant();break;
    case 'organizations':openOrganization();break;
    case 'detail-back':{const v=detailTrail.pop();if(v)restoreDetail(v);break;}
    case 'collapse':closeMenu();break;
    case 'mobile-menu':if($('#app').classList.contains('mobile-open'))closeMenu();else openMenu({mobile:true});break;
    case 'new-tab':newTab();break;
    case 'home':openDashboard();break;
    case 'recent-wagers':openRecentWagers();break;
    case 'game-performance':openGamePerformance();break;
    case 'close-tabs':openDashboard({clear:true});break;
    case 'language':if(languageOpen)closeLanguage();else{languageOpen=true;renderRail();animateRegion($('.language-menu'),'popover');}break;
    case 'theme':document.documentElement.dataset.theme=document.documentElement.dataset.theme==='light'?'dark':'light';persist();break;
    case 'reset':current().playerUI={...current().playerUI,page:1};clearTimeout(queryTimers.get(activeId));queryTimers.delete(activeId);current().filters=defaultFilters();current().draft=defaultFilters();current().columnFilters={};current().sort=null;current().page=1;current().scroll={x:0,y:0,main:0};render();break;
    case 'column-select-all':dialogState.values=null;renderColumnValues();applyColumnFilter({close:false});break;
    case 'column-select-none':dialogState.values=[];renderColumnValues();applyColumnFilter({close:false});break;
    case 'column-apply':applyColumnFilter();break;
    case 'column-clear':{const i=dialogState.index;saveView();delete current().columnFilters[i];current().page=1;current().scroll.y=0;closeDialog();render();break;}
    case 'column-clear-all':saveView();current().columnFilters={};current().page=1;current().scroll.y=0;render();break;
    case 'open-all':openReport('all');break;
    case 'close-dialog':finishDialog();break;
    case 'date':showDate();break;
    case 'date-today':case 'date-yesterday':case 'date-week':case 'date-month':case 'date-last-month':case 'date-demo':{const range=datePresetRange(target.dataset.action.slice(5));$('#date-start').value=range.start;$('#date-end').value=range.end;applyDate();break;}
    case 'date-apply':closeDate({animated:true});$('[data-action=date]')?.focus({preventScroll:true});break;
    case 'columns':showColumns();break;
    case 'columns-default':{const d=defs.get(current().key===RECENT_KEY?'all':current().key);dialogState={type:'columns',order:d.headers.map((_,i)=>i),shown:d.headers.map((_,i)=>i),freeze:defaultFreezeCount(d)};showColumns();break;}
    case 'columns-apply':{
      if(!dialogState.shown.length){toast('請至少保留一個欄位');return;}
      saveView();current().columns=dialogState.order.filter(i=>dialogState.shown.includes(i));current().freeze=Math.min(dialogState.freeze,current().columns.length);current().freezeCustomized=true;current().scroll.x=0;closeDialog();render();toast('已套用目前分頁的欄位設定');break;
    }
    case 'export':{
      const {d,rows}=getReport(),cols=current().columns;
      const blob=new Blob([csv(cols.map(i=>tr(d.headers[i])),rows.map(r=>cols.map(i=>tr(r[i]))))],{type:'text/csv;charset=utf-8;'});
      const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='R&R_'+d.title+'_USDT_'+current().filters.start+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('已匯出 '+rows.length+' 筆篩選結果（USDT）');break;
    }
    case 'detail-player':openPlayer(target.dataset.name);break;
    case 'player-profile-back':{const source=tabs.find(t=>t.id===current().returnTabId&&t.key==='draft:players:玩家列表');if(source)activate(source.id);else openPlayerSection('directory');break;}
    case 'player-records':{const range=$('#modal').open?detailRange:current().filters;openReport('all',{duplicate:true,filters:{start:range.start,end:range.end,query:target.dataset.name,merchant:target.dataset.site||''}});break;}
    case 'search':showDialog('快速搜尋','<input id="quick-search" class="dialog-search" placeholder="搜尋報表名稱、玩家帳號或 ID" aria-label="快速搜尋"><div id="search-list">'+showSearch()+'</div>');requestAnimationFrame(()=>$('#quick-search').focus());break;
    case 'apps':showDialog('頁面捷徑','<div class="search-results">'+DATA.reports.map(d=>'<button class="search-result" data-report="'+d.key+'">'+icon(d.icon)+d.title+'</button>').join('')+'</div>');break;
    case 'notifications':showDialog('通知','<div class="small-menu"><button data-record="DEMO-F002"><strong>補單核對完成</strong><p class="notice">捕魚批次 FB-0302 已完成核對，未重複扣款。</p></button><button data-action="open-all"><strong>模擬資料準備完成</strong><p class="notice">'+DATA.records.length.toLocaleString('en-US')+' 筆記錄、'+DATA.totals.players+' 位玩家、'+DATA.totals.games+' 款遊戲，幣別為 USDT。</p></button></div>');break;
    case 'clock-settings':showClockSettings();break;
    case 'clock-save':saveClockSettings();break;
    case 'game-operation-save':saveGameOperation();break;
    case 'logout':saveView();window.RRDemoSession.logout();break;
    case 'profile':showDialog('平台管理員',button(uiIcon('clock')+'時區與時間設定','clock-settings','clock-profile-link')+button(uiIcon('power')+'登出','logout','clock-profile-link')+kv([['使用者','平台管理員'],['環境','互動 Demo'],['資料來源','USDT 模擬資料']])+'<p class="notice">操作與分頁設定儲存在目前瀏覽器。此示範未連接正式帳號與資金系統。</p>');break;
  }
});
document.addEventListener('click',event=>{if(datePanel&&!event.composedPath().some(n=>n.id==='date-popover'||n.id==='date-preset'||n.dataset?.action==='date'))closeDate({animated:true});if(multiPanel&&!event.target.closest('#filter-popover,[data-filter-multi]'))closeMulti({animated:true});if(languageOpen&&!event.target.closest('.language-menu,.language-trigger')){closeLanguage();}});
document.addEventListener('contextmenu',event=>{
  const th=event.target.closest('.report-table th');if(!th)return;event.preventDefault();
  showColumnMenu(Number(th.dataset.column),th);
});
document.addEventListener('click',event=>{
  const b=event.target.closest('[data-freeze]');if(!b)return;saveView();current().freeze=Number(b.dataset.freeze);current().freezeCustomized=true;closeDialog();render();toast(current().freeze?'已凍結左側 '+current().freeze+' 欄':'已取消凍結');
});
document.addEventListener('keydown',event=>{
  if(dialogState?.type==='column'&&event.key==='Enter'&&event.target.matches('#column-query,#column-min,#column-max')){event.preventDefault();applyColumnFilter();return;}
  if(event.key==='Escape'){if(closeMulti({animated:true,focus:true})){event.preventDefault();return;}if(closeDate({animated:true})){event.preventDefault();$('[data-action=date]')?.focus({preventScroll:true});return;}if($('#modal').open){event.preventDefault();finishDialog();return;}if(languageOpen)closeLanguage();if(assistantOpen){toggleAssistant();event.preventDefault();return;}if($('#app').classList.contains('mobile-open'))closeMenu();}
  const button=event.target.closest('[role=tab]');
  if(button&&['ArrowLeft','ArrowRight','Home','End'].includes(event.key)){
    event.preventDefault();let index=tabs.findIndex(t=>t.id===activeId);
    index=event.key==='Home'?0:event.key==='End'?tabs.length-1:(index+(event.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;
    activate(tabs[index].id);requestAnimationFrame(()=>$('[data-tab="'+activeId+'"]').focus());
  }
});
$('#modal').addEventListener('click',event=>{if(event.target===$('#modal')){const r=$('#modal').getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)finishDialog();}});
$('#modal').addEventListener('cancel',event=>{event.preventDefault();finishDialog();});
$('#site-operation-modal').addEventListener('cancel',event=>{event.preventDefault();closeSiteOperation();});
$('#site-operation-modal').addEventListener('click',event=>{const dialog=$('#site-operation-modal');if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)closeSiteOperation();}});
window.addEventListener('beforeunload',saveView);
const selectControls=installSelectControls({onOpen:()=>{scopeSelects.close();closeDate();closeMulti();closeLanguage();}});
currencyDisplay=installCurrencyDisplay({render:()=>render(),showDialog,closeDialog,enhanceSelects:()=>selectControls.enhance(),toast});
const scopeSelects=installSearchMultiSelect({onOpen:()=>{selectControls.close();closeDate();closeMulti();closeLanguage();}});
const chartInteractions=installChartInteractions({translate:tr});
infoCards=installInfoCards({pageScope:()=>current().key,translate:tr,localize:root=>localize(root,locale),toast});
installRegionCharts({beforeChange:()=>chartInteractions.hide(),translate:tr,onRender:root=>{localized(root);selectControls.enhance();}});
cmsController=installCmsController({data:DATA,getState:()=>gameOperations,loadState:readLatestOperations,commitState:commitOperations,renderMain:()=>render(),showDialog,closeDialog,getDialog:()=>dialogState,setDialog:value=>{dialogState=value;},localize:localized,translate:tr,toast,enhance:()=>selectControls.enhance(),currentTab:current,openManager:(kind,gameId)=>{if(kind==='game')openGameManagement('rules',gameId);else openJackpotPage('rules');current().ruleUI={gameId};render();}});
systemController=installSystemController({data:DATA,colorStorage,openColors:()=>openSystemSection('colors'),playerEvents:()=>[...(playersController?.audit()||[]),...(businessController?.audit()||[])],operations:()=>gameOperations,showDialog,closeDialog,setDialog:value=>{dialogState=value;},getDialog:()=>dialogState,currentTab:current,renderMain:()=>render(),preferences:()=>({timeZone,locale,theme:document.documentElement.dataset.theme||'dark'}),setPreferences:values=>{if(values.locale&&languageNames[values.locale])locale=values.locale;if(['light','dark'].includes(values.theme))document.documentElement.dataset.theme=values.theme;persist();render();},showClock:showClockSettings,localize:localized,enhance:()=>selectControls.enhance(),toast});
playersController=installPlayerController({data:DATA,currentTab:current,renderMain:()=>render(),showDialog,closeDialog,getDialog:()=>dialogState,setDialog:value=>{dialogState=value;},openPlayer,openPlayerPage,saveView,onAudit:()=>systemController?.refresh(),toast,localize:localized});
businessController=installBusinessController({data:DATA,currentTab:current,showDialog,closeDialog,getDialog:()=>dialogState,setDialog:value=>{dialogState=value;},renderMain:()=>render(),saveView,onAudit:()=>systemController?.refresh(),toast,localize:localized});
accountingController=installAccountingController({data:DATA,currentTab:current,renderMain:()=>render(),showDialog,closeDialog,saveView,queryForm,setDialog:value=>{dialogState=value;},rememberDetail,detailNavigation,organizations:liveOrganizations,toast,localize:localized});
const requested=location.hash.slice(1)==='games/versions'?'games/catalog':location.hash.slice(1);if(defs.has(requested)||requested==='dashboard'){let t=tabs.find(t=>t.key===requested);if(!t){t=tab(requested,requested==='dashboard'?'儀表板':'新增分頁');tabs.push(t);}activeId=t.id;}
if(requested.startsWith('reports/details')){let t=tabs.find(t=>t.key===EXPLORER_KEY);if(!t){t=tab(EXPLORER_KEY,'交易與遊戲明細');tabs.push(t);}t.explorerUI={...t.explorerUI,table:requested.split('/')[2]||'bets'};activeId=t.id;}
if(requested==='dashboard/recent'){let t=tabs.find(t=>t.key===RECENT_KEY);if(!t){t=recentTab();tabs.push(t);}activeId=t.id;}
if(requested==='dashboard/performance'){let t=tabs.find(t=>t.key===PERFORMANCE_KEY);if(!t){t=tab(PERFORMANCE_KEY,'遊戲表現');t.pageSize=10;tabs.push(t);}activeId=t.id;}
if(requested.startsWith('jackpot/')){const section=JACKPOT_SECTIONS.find(([key])=>key===requested.split('/')[1]);if(section){let t=tabs.find(t=>t.key==='draft:jackpot:'+section[1]);if(!t){t=tab('draft:jackpot:'+section[1],section[1]);tabs.push(t);}activeId=t.id;}}
if(requested.startsWith('games/')){const section=GAME_SECTIONS.find(([key])=>key===requested.split('/')[1]);if(section){let t=tabs.find(t=>t.key==='draft:games:'+section[1]);if(!t){t=tab('draft:games:'+section[1],section[1]);tabs.push(t);}activeId=t.id;}}
if(requested.startsWith('system/')){const entry=SYSTEM_SECTIONS.find(([key])=>key===requested.split('/')[1]);if(entry){let t=tabs.find(t=>t.key==='draft:system:'+entry[1]);if(!t){t=tab('draft:system:'+entry[1],entry[1]);tabs.push(t);}activeId=t.id;}}
if(requested.startsWith('player-detail/')){
 try{const p=playersController.find(decodeURIComponent(requested.slice('player-detail/'.length)));if(p)activeId=profileTab(p).id;}catch{}
}
if(requested.startsWith('players/')){const entry=PLAYER_SECTIONS.find(([key])=>key===requested.split('/')[1]);if(entry){let t=tabs.find(t=>t.key==='draft:players:'+entry[1]);if(!t){t=tab('draft:players:'+entry[1],entry[1]);tabs.push(t);}activeId=t.id;}}
for(const cat of Object.keys(BUSINESS_SECTIONS))if(requested.startsWith(cat+'/')){const entry=BUSINESS_SECTIONS[cat].find(([key])=>key===requested.split('/')[1]);if(entry){let t=tabs.find(t=>t.key==='draft:'+cat+':'+entry[1]);if(!t){t=tab('draft:'+cat+':'+entry[1],entry[1]);tabs.push(t);}activeId=t.id;}}
if(requested==='accounting'){let t=tabs.find(t=>t.key==='draft:reports:總帳務');if(!t){t=tab('draft:reports:總帳務','總帳務');tabs.push(t);}activeId=t.id;}
category=currentKeyCategory();
render();
cmsController.resume();
setInterval(()=>{updateClock();processAvailabilityPlans();},1000);
processAvailabilityPlans();
document.addEventListener('visibilitychange',()=>{if(!document.hidden)updateClock();});

document.addEventListener('focusout',event=>{const field=event.target;if(field.matches?.('#operation-rtp,#cr-rtp')&&field.value!==''&&parseRtp(field.value)!==null)field.value=parseRtp(field.value).toFixed(2);});
