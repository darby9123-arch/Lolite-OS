/* Desktop shell: app launcher, taskbar, quick settings and calendar. */
(()=>{'use strict';
 const root=document.documentElement;
 const icon=id=>window.LoliteIcons?.tile(id)||'',esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const apps=[['home','Home','Your workspace'],['games','Game Store','Games'],['music','Lolite Music','Ad-free community music and playlists'],['feature-requests','Feature Requests','Suggest new Lolite OS features and vote on ideas'],['clips','Lolite Clips','Record, save and share gameplay'],['files','Files','Folders and documents'],['browser','Ultraviolet Browser','Web browser'],['sandstone','Sandstone Browser','Web browser'],['settings','Settings','Personalise Lolite'],['appstore','App Store','Apps and tools'],['academy','Lolite Academy','Learn something new'],['chatroom','Lolite Chat','Messages and calls'],['lowlight-ai','Lolite AI','On-device assistant'],['life-rp','Lolite Life RP','Your city, your story'],['lolite-quests','Lolite Quests','Activities and rewards'],['notes','Quick Notes','Write a note'],['calculator','Calculator','Everyday calculations'],['paint','Lolite Paint','Draw and create'],['cloud-gaming','Cloud Gaming','Streaming services'],['minecraft18','Minecraft 1.8','Play Minecraft'],['scramjet','Scramjet Browser','Web browser'],['world','World Sandbox','Create a world'],['wallpaper-editor','Wallpaper Editor','Create a wallpaper']];
 const optional=new Set(['academy','chatroom','lowlight-ai','life-rp','lolite-quests','notes','calculator','paint','wallpaper-editor']);
 const launcherShortcuts=['home','games','music','files','browser','settings','appstore','academy','chatroom','life-rp','lolite-quests','notes','calculator','paint'];
 const launcherList=[...apps].sort((a,b)=>a[1].localeCompare(b[1]));
 const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}},save=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value))}catch{}};
 let pins=read('loliteTaskbarPinsV2',['files','games','browser','settings']).filter(id=>apps.some(a=>a[0]===id)),recent=read('loliteRecentAppsV2',[]).filter(id=>apps.some(a=>a[0]===id)),allApps=false,calendarMonth=new Date();
 const app=id=>apps.find(a=>a[0]===id),button=(id,extra='')=>{const a=app(id);return a?`<button type="button" data-shell-open="${id}" ${extra}>${icon(id)}<span>${esc(a[1])}</span></button>`:''};
 function launch(id){const a=app(id);if(!a)return;closePanels();if(window.LoliteDeviceMode?.mode().mode==='browsing'){window.LoliteDeviceMode.openApp(id);return}if(id==='minecraft18')window.lolitePlayMinecraft?.();else if(optional.has(id)&&window.loliteOpenApp)window.loliteOpenApp(id);else window.openApp(id,a[1]);}
 function closePanels(except){
  for(const id of ['start','searchPanel','winQuickSettings','winCalendar','winDesktopMenu']){
   const el=document.getElementById(id);
   if(id!==except&&el&&!el.classList.contains('hidden')){
    el.classList.add('hidden');
    window.dispatchEvent(new CustomEvent('lolite:panelchange',{detail:{open:false,id}}));
   }
  }
  for(const [id,panel] of [['startBtn','start'],['loliteMenuApps','start'],['winQuickButton','winQuickSettings'],['clock','winCalendar']]){
   document.getElementById(id)?.setAttribute('aria-expanded',String(except===panel));
  }
 }
 function reveal(panel){panel.classList.remove('hidden');window.dispatchEvent(new CustomEvent('lolite:panelchange',{detail:{open:true,id:panel.id}}));window.LoliteMotion?.animate(panel,[{opacity:0,translate:'0 12px'},{opacity:1,translate:'0 0'}],{duration:190})}
 function recentMarkup(){const ids=recent.filter(id=>id!=='home').slice(0,4);return ids.length?ids.map(id=>{const a=app(id);return `<button type="button" data-shell-open="${id}">${icon(id)}<span><b>${esc(a[1])}</b><small>${esc(a[2])}</small></span></button>`}).join(''):'<p class="win-empty-recent">Apps you open will appear here.</p>'}
 function launcherHeading(title,action=''){
  return '<div class="win-start-heading"><h2>'+title+'</h2>'+action+'</div>';
 }
 function launcherToggle(label){
  return '<button type="button" data-shell-action="all-apps">'+label+'</button>';
 }
 function appButtons(ids){return ids.map(id=>button(id)).join('')}
 function browseLauncher(layout){
  const shortcuts=[...new Set([...recent,'browser','music','games','appstore','chatroom','calculator','paint'])];
  const all=appButtons(launcherList.map(a=>a[0]));
  if(layout==='grid'){
   return launcherHeading('Applications')+'<div class="win-start-grid win-launcher-apps">'+all+'</div>';
  }
  if(layout==='list'){
   return launcherHeading('Applications')+'<div class="win-all-apps win-flat-launcher">'+all+'</div>';
  }
  if(layout==='tiles'){
   const tiles=[...new Set([...pins,...launcherShortcuts])].slice(0,9);
   return '<div class="win-launcher-columns"><section>'+launcherHeading('All apps')+
    '<div class="win-all-apps win-flat-launcher">'+all+'</div></section><section>'+launcherHeading('Tiles')+
    '<div class="win-start-grid win-launcher-tiles">'+appButtons(tiles)+'</div></section></div>';
  }
  if(allApps)return launcherHeading('All apps',launcherToggle('Back'))+'<div class="win-all-apps">'+all+'</div>';
  if(layout==='classic'){
   const workspace=['home','files','settings','notes'];
   const primary=shortcuts.filter(id=>!workspace.includes(id)).slice(0,7);
   return '<div class="win-launcher-columns"><section>'+launcherHeading('Apps',launcherToggle('All apps ›'))+
    '<div class="win-all-apps win-flat-launcher">'+appButtons(primary)+'</div></section><section class="win-launcher-places">'+
    launcherHeading('Workspace')+'<div class="win-all-apps win-flat-launcher">'+appButtons(workspace)+'</div></section></div>';
  }
  const preferred=root.dataset.desktopTheme==='windows11'?[...new Set([...pins,...launcherShortcuts])].slice(0,12):launcherShortcuts;
  return launcherHeading('Pinned',launcherToggle('All apps ›'))+'<div class="win-start-grid">'+appButtons(preferred)+'</div>'+
   '<div class="win-start-heading win-recent-heading"><h2>Recently opened</h2></div><div class="win-start-recent">'+recentMarkup()+'</div>';
 }
 function renderStartResults(){
  const input=document.getElementById('winStartSearch'),results=document.getElementById('winStartResults');
  if(!input||!results)return;
  const query=input.value.trim().toLowerCase();
  if(!query){results.innerHTML=browseLauncher(input.closest('#start').dataset.launcher);return}
  const matches=apps.filter(a=>(a[1]+' '+a[2]).toLowerCase().includes(query));
  results.innerHTML=launcherHeading('Search results','<span>'+matches.length+' apps</span>')+
   '<div class="win-app-list">'+(matches.map(([id,title,description])=>
    '<button type="button" data-shell-open="'+id+'">'+icon(id)+'<span><b>'+esc(title)+'</b><small>'+
    esc(description)+'</small></span></button>').join('')||'<p class="win-empty-recent">No apps match your search.</p>')+'</div>';
 }
 function openStart(search=false){
  if(root.classList.contains('browsing-mode')||root.classList.contains('mobile-mode'))return;
  const panel=document.getElementById('start');
  if(!search&&!panel.classList.contains('hidden')){closePanels();return}
  closePanels('start');allApps=false;
  panel.dataset.launcher=window.LoliteDesktopThemes?.getLauncher?.()||'standard';
  panel.setAttribute('role','dialog');
  panel.setAttribute('aria-label',panel.dataset.launcher==='grid'?'Application launcher':'Start menu');
  const classicProfile=root.dataset.desktopTheme==='windowsxp';
  const profile='<span class="win-user-avatar" aria-hidden="true">L</span><span><b>Lolite</b></span>';
  panel.innerHTML=(classicProfile?'<header class="win-start-profile">'+profile+'</header>':'')+
   '<div class="win-start-body"><label class="win-start-search"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5"/><path d="m13 13 4 4"/></svg><input id="winStartSearch" type="search" placeholder="Search apps" aria-label="Search apps" autocomplete="off"></label><div id="winStartResults"></div></div>'+
   '<footer class="win-start-footer">'+(classicProfile?'':profile)+'<button type="button" data-shell-action="layout">Change workspace</button><button type="button" data-shell-action="show-desktop" aria-label="Show desktop" title="Show desktop">⌄</button></footer>';
  renderStartResults();reveal(panel);
  const input=panel.querySelector('input');
  input.addEventListener('input',renderStartResults);
  input.addEventListener('keydown',event=>{
   if(event.key!=='Enter')return;
   const first=panel.querySelector('[data-shell-open]');
   if(first){event.preventDefault();launch(first.dataset.shellOpen)}
  });
  input.focus({preventScroll:true});
 }
 function syncTasks(){
  const holder=document.getElementById('winPinnedApps');
  if(!holder)return;
  const buttons=new Map([...holder.children].map(button=>[button.dataset.taskApp,button]));
  for(const [id,button] of buttons){
   if(!pins.includes(id))button.remove();
  }
  for(const id of pins){
   let button=buttons.get(id);
   if(!button){
    button=document.createElement('button');
    button.type='button';
    button.className='win-pinned';
    button.dataset.taskApp=id;
    button.title=app(id)[1];
    button.setAttribute('aria-label',button.title);
    button.innerHTML=icon(id);
    holder.append(button);
   }
   const record=state.windows[id];
   const onDesk=record?.desktopIndex===state.desktopIndex;
   button.classList.toggle('running',Boolean(record&&!record.closing&&onDesk));
   button.classList.toggle('active',state.activeId===id);
   button.setAttribute('aria-pressed',String(state.activeId===id));
  }
  for(const task of document.querySelectorAll('#tasks .taskwin')){
   const id=task.dataset.appId;
   task.hidden=pins.includes(id)||state.windows[id]?.desktopIndex!==state.desktopIndex;
  }
 }
 function pin(id){
  if(!app(id)||pins.includes(id))return false;
  pins=[...pins,id];save('loliteTaskbarPinsV2',pins);syncTasks();return true;
 }
 function unpin(id){
  if(!pins.includes(id))return false;
  pins=pins.filter(value=>value!==id);save('loliteTaskbarPinsV2',pins);syncTasks();return true;
 }
 function groupTrayTools(tray){
  const tools=[
   ['lcNotifButton','Chat notifications'],
   ['loliteWidgetButton','Desktop widgets'],
   ['loliteLiteButton','Lite Mode'],
   ['fullscreenBtn','Fullscreen'],
   ['settingsBtn','Settings'],
   ['loliteCreditsButton','Game credits']
  ];
  const details=document.createElement('details');
  details.className='win-tray-tools';
  const toggle=document.createElement('summary');
  toggle.title='More taskbar controls';
  toggle.setAttribute('aria-label',toggle.title);
  const list=document.createElement('div');
  list.className='win-tray-tools-list';
  for(const [id,label] of tools){
   const control=document.getElementById(id);
   if(control?.parentElement!==tray)continue;
   const glyph=document.createElement('span');
   glyph.className='win-tray-tool-glyph';
   glyph.setAttribute('aria-hidden','true');
   glyph.append(...control.childNodes);
   const title=document.createElement('span');
   title.className='win-tray-tool-label';
   title.setAttribute('aria-hidden','true');
   title.textContent=label;
   control.append(glyph,title);
   list.append(control);
  }
  if(!list.childElementCount)return;
  details.append(toggle,list);
  tray.insertBefore(details,document.getElementById('clock'));
  toggle.setAttribute('aria-controls','winTrayTools');
  list.id='winTrayTools';
  const close=()=>{details.open=false};
  document.addEventListener('pointerdown',event=>{
   if(details.open&&!details.contains(event.target))close();
  });
  details.addEventListener('focusout',event=>{
   if(event.relatedTarget&&!details.contains(event.relatedTarget))close();
  });
  details.addEventListener('click',event=>{
   if(!event.target.closest('.win-tray-tools-list button'))return;
   if(details.contains(document.activeElement))toggle.focus({preventScroll:true});
   close();
  });
  document.addEventListener('keydown',event=>{
   if(event.key!=='Escape'||!details.open)return;
   close();
   toggle.focus({preventScroll:true});
  });
  window.addEventListener('lolite:modechange',close);
  window.addEventListener('lolite:account-restricted',close);
 }
 function panel(id,label){let el=document.getElementById(id);if(!el){el=document.createElement('section');el.id=id;el.className='win-flyout hidden';el.setAttribute('role','dialog');el.setAttribute('aria-label',label);document.body.appendChild(el)}return el}
 function openQuick(){const el=panel('winQuickSettings','Quick settings');if(!el.classList.contains('hidden')){closePanels();return}closePanels('winQuickSettings');const sounds=window.LoliteSounds?.state()||{enabled:false,volume:0},reduced=window.LoliteMotion?.reduced();el.innerHTML=`<header><h2>Quick settings</h2><button type="button" data-shell-open="settings" title="Open Settings">${icon('settings')}</button></header><div class="win-quick-tiles"><button type="button" data-shell-action="mute" aria-pressed="${sounds.enabled}">${icon('sounds')}<span>System sounds</span><small>${sounds.enabled?'On':'Muted'}</small></button><button type="button" data-shell-action="reduce" aria-pressed="${!!reduced}">${icon('autoclick')}<span>Reduce motion</span><small>${reduced?'On':'Off'}</small></button></div><label class="win-volume">${icon('sounds')}<input type="range" min="0" max="100" value="${Math.round(sounds.volume*100)}" aria-label="System sound volume" data-shell-volume><output>${Math.round(sounds.volume*100)}%</output></label><p>Volume for Lolite interface sounds.</p>`;reveal(el)}
 function openCalendar(){const el=panel('winCalendar','Calendar');if(!el.classList.contains('hidden')){closePanels();return}closePanels('winCalendar');calendarMonth=new Date();renderCalendar();reveal(el)}
 function renderCalendar(){const el=document.getElementById('winCalendar'),today=new Date(),year=calendarMonth.getFullYear(),month=calendarMonth.getMonth(),first=new Date(year,month,1).getDay(),count=new Date(year,month+1,0).getDate();el.innerHTML=`<header><div><small>${today.toLocaleDateString([],{weekday:'long'})}</small><h2>${today.toLocaleDateString([],{day:'numeric',month:'long'})}</h2></div></header><div class="win-calendar-month"><strong>${calendarMonth.toLocaleDateString([],{month:'long',year:'numeric'})}</strong><button type="button" data-calendar-step="-1" aria-label="Previous month">‹</button><button type="button" data-calendar-step="1" aria-label="Next month">›</button></div><div class="win-calendar-grid">${['S','M','T','W','T','F','S'].map(d=>'<small>'+d+'</small>').join('')}${Array.from({length:first},()=>'<i></i>').join('')}${Array.from({length:count},(_,i)=>`<span class="${today.getDate()===i+1&&today.getMonth()===month&&today.getFullYear()===year?'today':''}">${i+1}</span>`).join('')}</div>`}
 function desktopMenu(event){if(document.documentElement.classList.contains('browsing-mode')||event.target.closest('.window,#taskbar,.panel,.lw-card,.lw-picker'))return;const desktop=event.target.closest('#desktop');if(!desktop)return;event.preventDefault();closePanels('winDesktopMenu');const el=panel('winDesktopMenu','Desktop options'),shortcut=event.target.closest('.desktop-icon');el.innerHTML=(shortcut?'<button type="button" data-shell-action="open-shortcut">Open</button>':'')+'<button type="button" data-shell-action="show-desktop">Show desktop</button><button type="button" data-shell-action="refresh">Refresh desktop</button><button type="button" data-shell-action="hosts">Hosting status</button><hr><button type="button" data-shell-action="wallpaper">Change wallpaper</button><button type="button" data-shell-action="widgets">Desktop widgets</button><button type="button" data-shell-open="settings">Personalise</button>';el._shortcut=shortcut;el.style.left=Math.min(event.clientX,innerWidth-220)+'px';el.style.top=Math.min(event.clientY,innerHeight-290)+'px';reveal(el)}
 function activateShortcut(el){if(!el)return;if(typeof el.ondblclick==='function')el.ondblclick(new MouseEvent('dblclick'));else el.click()}
 function homeMarkup(_browser=false,themes=''){
  const quick=['games','files','browser','settings','appstore','academy','chatroom','notes'].map(id=>button(id)).join('');
  return window.LoliteHome.markup({quick,recent:recent.some(id=>id!=='home')?recentMarkup():'',themes});
 }
 function mountMenuBar(bar,tray){
  const menu=document.createElement('header');
  menu.id='loliteMenuBar';menu.hidden=true;
  menu.setAttribute('aria-label','Desktop menu bar');
  menu.innerHTML='<button type="button" class="win-menu-home" data-shell-open="home">'+icon('home')+
   '<span>Lolite</span></button><span class="win-menu-current" data-menu-current></span>'+
   '<nav aria-label="Workspace"><button type="button" id="loliteMenuApps" aria-controls="start" aria-expanded="false">Applications</button>'+
   '<button type="button" data-shell-action="show-desktop">Desktop</button></nav>';
  bar.before(menu);
  menu.querySelector('#loliteMenuApps').onclick=()=>openStart();
  const current=menu.querySelector('[data-menu-current]');
  function updateTitle(){
   current.textContent=state.windows[state.activeId]?.title||'';
  }
  function sync(){
   // Dock presets provide their own position, including a user-selected top bar.
   const show=root.dataset.desktopTheme==='macos'&&!root.matches('.browsing-mode, .mobile-mode, .ltc-applied');
   if(show===!menu.hidden)return;
   const focus=tray.contains(document.activeElement)?document.activeElement:null;
   closePanels();
   menu.hidden=!show;
   if(show)menu.append(tray);
   else bar.insertBefore(tray,document.getElementById('winShowDesktop'));
   window.LoliteWindowManager?.resizeToViewport();
   if(focus?.isConnected)focus.focus({preventScroll:true});
   updateTitle();
  }
  for(const event of ['lolite:desktopthemechange','lolite:modechange','lolite:taskbarlayoutchange']){
   window.addEventListener(event,sync);
  }
  window.addEventListener('lolite:windowchange',updateTitle);
  return sync;
 }
 function init(event){
  document.documentElement.dataset.desktopExperience='windows';const bar=document.getElementById('taskbar'),start=document.getElementById('startBtn'),search=document.getElementById('searchBtn'),tasks=document.getElementById('tasks'),tray=bar.querySelector('.tray');
  const center=document.createElement('div');center.className='win-taskbar-center';bar.insertBefore(center,bar.firstChild);center.append(start,search);
  const desktopSwitch=document.createElement('button');
  desktopSwitch.type='button';desktopSwitch.id='winDesktopSwitch';desktopSwitch.className='task';
  desktopSwitch.setAttribute('aria-label','Switch virtual desktop');
  desktopSwitch.title='Switch desktop · Ctrl + Alt + 1–3';
  const showDesktopNumber=()=>{desktopSwitch.textContent='Desk '+((window.LoliteWindowManager?.desktopIndex?.()||0)+1)};
  showDesktopNumber();
  desktopSwitch.onclick=()=>window.LoliteWindowManager?.switchDesktop?.(((window.LoliteWindowManager.desktopIndex()+1)%3));
  center.appendChild(desktopSwitch);
  window.addEventListener('lolite:desktopchange',()=>{showDesktopNumber();syncTasks()});
  const appRail=document.createElement('div');
  appRail.className='win-taskbar-apps';
  const pinnedApps=document.createElement('div');
  pinnedApps.id='winPinnedApps';
  appRail.append(pinnedApps,tasks);
  center.append(appRail);
  appRail.addEventListener('wheel',event=>{
   if(event.ctrlKey||event.deltaX||!event.deltaY||appRail.scrollWidth<=appRail.clientWidth)return;
   event.preventDefault();
   const step=event.deltaMode===1?16:event.deltaMode===2?appRail.clientWidth:1;
   appRail.scrollLeft+=event.deltaY*step;
  },{passive:false});
  start.innerHTML='<img class="win-start-brand" src="assets/lolite-cosmos-logo.svg" alt="" draggable="false"><span class="win-start-logo" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="win-start-label" aria-hidden="true">Start</span>';start.setAttribute('aria-label','Start');start.setAttribute('aria-controls','start');start.setAttribute('aria-expanded','false');start.onclick=()=>openStart();search.innerHTML='<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5"/><path d="m13 13 4 4"/></svg><span class="win-search-label" aria-hidden="true">Search apps</span>';search.title='Search';search.setAttribute('aria-label','Search apps');search.onclick=()=>openStart(true);window.openSearch=()=>openStart(true);
  const brand=document.createElement('button');brand.type='button';brand.className='win-taskbar-brand';brand.innerHTML=icon('home')+'<span>Lolite OS<small>Your workspace</small></span>';brand.title='Home';brand.onclick=()=>launch('home');bar.insertBefore(brand,center);
  document.getElementById('loliteDesktopThemeButton')?.remove();const quick=document.createElement('button');quick.type='button';quick.id='winQuickButton';quick.className='task';quick.innerHTML=icon('sounds');quick.setAttribute('aria-label','Quick settings');quick.setAttribute('aria-expanded','false');quick.onclick=openQuick;tray.insertBefore(quick,tray.firstChild);
  const clock=document.getElementById('clock');clock.setAttribute('role','button');clock.tabIndex=0;clock.title='Calendar';clock.setAttribute('aria-label','Open calendar');clock.setAttribute('aria-expanded','false');clock.onclick=openCalendar;clock.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openCalendar()}};
  const settingsButton=document.getElementById('settingsBtn');if(settingsButton){settingsButton.setAttribute('aria-label','Settings');settingsButton.onclick=()=>launch('settings')}const show=document.createElement('button');show.id='winShowDesktop';show.type='button';show.title='Show desktop';show.setAttribute('aria-label','Show desktop');show.onclick=()=>window.LoliteWindowManager?.showDesktop();bar.appendChild(show);syncTasks();
  const icons=document.getElementById('icons');icons.addEventListener('click',e=>{const b=e.target.closest('.desktop-icon');if(!b||e.detail===0)return;icons.querySelectorAll('.selected').forEach(n=>n.classList.remove('selected'));b.classList.add('selected');if(matchMedia('(pointer:fine)').matches){e.stopImmediatePropagation();e.preventDefault()}else if(typeof b.ondblclick==='function'){e.stopImmediatePropagation();e.preventDefault();activateShortcut(b)}},true);
  icons.addEventListener('keydown',e=>{const b=e.target.closest('.desktop-icon');if(b&&(e.key==='Enter'||e.key===' ')){e.preventDefault();e.stopImmediatePropagation();activateShortcut(b)}},true);
  icons.addEventListener('dblclick',e=>{const b=e.target.closest('.desktop-icon');if(b){e.preventDefault();e.stopImmediatePropagation();activateShortcut(b)}},true);
  const syncMenuBar=mountMenuBar(bar,tray);
  document.addEventListener('pointerdown',e=>{if(!e.target.closest('#start,#startBtn,#searchBtn,.win-flyout,#winQuickButton,#clock,#loliteMenuApps'))closePanels();if(!e.target.closest('.desktop-icon'))icons.querySelectorAll('.selected').forEach(n=>n.classList.remove('selected'))});
  document.addEventListener('contextmenu',desktopMenu);document.addEventListener('keydown',e=>{if(e.key==='Escape')closePanels();if(e.ctrlKey&&e.key==='Escape'){e.preventDefault();openStart()}});
  window.addEventListener('lolite:desktopthemechange',()=>closePanels());
  // Several app scripts add controls during startup. Move the existing buttons
  // once those scripts have attached their actions and keyboard state.
  const finishTray=()=>setTimeout(()=>{groupTrayTools(tray);syncMenuBar()},0);
  if(event?.type==='DOMContentLoaded'||document.readyState==='complete')finishTray();
  else document.addEventListener('DOMContentLoaded',finishTray,{once:true});
 }
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-shell-open],[data-shell-action],[data-task-app],[data-calendar-step]');
  if(!b)return;
  if(b.dataset.shellOpen){launch(b.dataset.shellOpen);return}
  if(b.dataset.taskApp){
   const id=b.dataset.taskApp;
   if(state.windows[id])window.LoliteWindowManager.toggleTask(id);else launch(id);
   return;
  }
  if(b.dataset.calendarStep){
   calendarMonth=new Date(calendarMonth.getFullYear(),calendarMonth.getMonth()+Number(b.dataset.calendarStep),1);
   renderCalendar();return;
  }
  const action=b.dataset.shellAction;
  if(action==='all-apps'){
   allApps=!allApps;renderStartResults();
   document.querySelector('#start [data-shell-action="all-apps"]')?.focus({preventScroll:true});
   return;
  }
  if(action==='mute'){window.LoliteSounds?.setEnabled(!window.LoliteSounds.state().enabled);document.getElementById('winQuickSettings').classList.add('hidden');openQuick();return}
  if(action==='reduce'){window.toggleReduce(!window.LoliteMotion?.reduced());window.LoliteWallpapers?.sync();document.getElementById('winQuickSettings').classList.add('hidden');openQuick();return}
  if(action==='open-shortcut')activateShortcut(document.getElementById('winDesktopMenu')._shortcut);
  closePanels();
  if(action==='layout')window.LoliteDeviceMode?.showChooser();
  if(action==='show-desktop')window.LoliteWindowManager?.showDesktop();
  if(action==='refresh')window.renderIcons?.();
  if(action==='wallpaper')window.LoliteCrimson?.openSettings('wallpapers');
  if(action==='widgets')window.LoliteWidgets?.open?.();
  if(action==='hosts')window.LoliteHostStatus?.openPanel?.();
 });
 document.addEventListener('input',e=>{if(e.target.matches('[data-shell-volume]')){window.LoliteSounds?.setVolume(e.target.value/100);e.target.nextElementSibling.textContent=e.target.value+'%'}});
 window.addEventListener('lolite:windowchange',e=>{if(e.detail.type==='open'&&app(e.detail.id)){recent=[e.detail.id,...recent.filter(id=>id!==e.detail.id)].slice(0,8);save('loliteRecentAppsV2',recent)}syncTasks()});window.addEventListener('lolite:modechange',()=>{closePanels();syncTasks()});
 window.LoliteDesktopShell={homeMarkup,launch,openStart,apps,pin,unpin,syncTasks,getPins:()=>[...pins]};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
