(()=>{'use strict';
const ROOT=(()=>{try{const s=document.currentScript&&document.currentScript.src;if(!s)return '';const pp=new URL(s).pathname;const i=pp.lastIndexOf('/assets/');return i>=0?pp.slice(0,i):'';}catch(e){return '';}})();
const R=u=>typeof u==='string'&&u.startsWith('/')?ROOT+u:u;
const T=(k,fb)=>{try{const code=localStorage.getItem('cd-lang')||'ENG';const t=window.CD_STRINGS;return (t&&t[code]&&t[code][k])||(t&&t.ENG&&t.ENG[k])||fb;}catch(e){return fb;}};
const rawPath=location.pathname.toLowerCase();
const path=ROOT&&rawPath.startsWith(ROOT.toLowerCase()+'/')?rawPath.slice(ROOT.length):rawPath;
const A=(label,href,extra='',key='',extraKey='')=>'<a href="'+R(href)+'">'+(key?'<span data-cd-i18n="'+key+'">'+label+'</span>':label)+(extra?'<span class="cd-nav-type"'+(extraKey?' data-cd-i18n="'+extraKey+'"':'')+'>'+extra+'</span>':'')+'</a>';
const menu=(label,items)=>'<div class="cd-nav-item" aria-expanded="false"><button class="cd-nav-trigger" type="button" aria-haspopup="true">'+label+' ▾</button><div class="cd-nav-menu">'+items.join('')+'</div></div>';
const platformLinks=[['Android','/android.html','android'],['iPhone / iOS','/iphone.html','iphoneIos'],['Mac','/mac.html','mac'],['Windows','/windows.html','windows'],['Linux','/linux.html','linux'],['Command Tools','/terminal.html','commandTools'],['Web Apps','/front-ends.html#web-frontends','webApps']];
const gameLinks=[A('Story','/games.html#story','','story'),A('Engine','/games.html#storyline-engine','','engine'),A('Storyline Studio','/games.html#storyline-studios','','storylineStudio'),A('Storyline Console','/games.html#storyline-console','','storylineConsole'),A('Storyline HACKED','/games.html#hacked','','storylineHacked'),'<div class="cd-nav-sep" data-cd-i18n="otherGames">Other games · add as released</div>',A('Name That Flag','/games.html#name-that-flag','Trivia / Geography','nameThatFlag','triviaGeography')];
const webApps=[['CashDublo Showcase','showcase'],['CashDublo Online Course','online-course'],['Travel Journal Web','travel-journal-web'],["Marvin's Website",'marvin-web']];
const backEnds=[['CashDublo Server','server']];
const appFronts=[['AI2AISync','ai2aisync'],['VoiceModel','voice-model'],['Marvin','marvin'],['PictureGlobe','pictureglobe'],['Mixology','mixology'],['Hit Record','hit-record'],['Testra Accuracy','testra-accuracy'],['Dear Idea','dear-idea'],['GO','go'],['Travel Journal','travel-journal'],['SAY','say'],['TTS Widget','tts-widget'],['Player','player'],['AI Cash Portfolio','ai-cash-portfolio'],['Cash Portfolio','cash-portfolio'],['Apple2Player','apple2player'],['Dear Idea Desktop','dear-idea-desktop'],['GitHub HQ','github-hq'],['Script-Run','script-installer'],['Change App Icons','change-app-icons'],['CashDublo Coder','cashdublo-coder'],['App Translator','app-translator'],['Build Manager','build-manager'],['Rebuild-All','rebuild-all'],['PodEdPro','podedpro'],['Galaxy Repeat','galaxy-repeat'],['Best Mac File Manager','best-mac-file-manager'],['Patent It!','patent-it'],['Crash Catcher','crash-catcher'],['Wi-Fi Tether','wifi-tether'],['AI Teacher','ai-teacher'],['Apple Dextop','apple-dextop'],['Contracts','contracts'],['Secure Mac Remote Terminal','secure-terminal']];
const webAppLinks=webApps.map(x=>A(x[0],'/front-ends/'+x[1]+'.html'));
const frontEndLinks=[A('All front ends — full catalog','/front-ends.html','','allFrontEnds'),...appFronts.map(x=>A(x[0],'/front-ends.html#app-'+x[1]))];
const backEndLinks=backEnds.map(x=>A(x[0],'/front-ends/'+x[1]+'.html'));
const drawerGroup=(label,items,key='')=>'<details class="cd-drawer-group"><summary'+(key?' data-cd-i18n="'+key+'"':'')+'>'+label+'</summary><div class="cd-drawer-links">'+items.join('')+'</div></details>';
const nav=path.startsWith('/chatgpt/')?'<header class="cd-site-header" data-cd-header><button class="cd-header-hit" type="button" data-cd-toggle aria-controls="cd-site-drawer" aria-expanded="false" aria-label="Open ChatGPT section menu"><span>Menu <b aria-hidden="true">☰</b></span></button><span class="cd-site-brand">CASH<span>DUBLO</span></span><span class="cd-site-tagline" aria-hidden="true">ChatGPT</span></header><nav id="cd-site-drawer" class="cd-site-drawer" aria-label="ChatGPT section navigation" aria-hidden="true" hidden inert><div class="cd-drawer-inner">'+A('RSS Receiver','/ChatGPT/rss-receiver.html')+'</div></nav>':'<header class="cd-site-header" data-cd-header><a class="cd-site-brand" href="'+R('/index.html')+'">Cash<span>Dublo</span> <span class="cd-brand-llc">LLC</span></a><a class="cd-header-login" href="'+R('/login.html')+'" data-cd-i18n="nav.login">Log in</a><button class="cd-header-hit" type="button" data-cd-toggle aria-controls="cd-site-drawer" aria-expanded="false" aria-label="Open navigation menu" data-cd-i18n-label="openNav"><span class="cd-menu-btn"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.6" fill="none" stroke="currentColor" stroke-width="1.7"/><rect x="8.1" y="8.7" width="7.8" height="1.7" rx="0.85" fill="currentColor"/><rect x="8.1" y="11.15" width="7.8" height="1.7" rx="0.85" fill="currentColor"/><rect x="8.1" y="13.6" width="7.8" height="1.7" rx="0.85" fill="currentColor"/></svg></span></button><button type="button" class="cd-hunt-chip" aria-label="Coin Hunt — 0 of 100 coins"><svg viewBox="0 0 40 40" aria-hidden="true" focusable="false"><circle cx="20" cy="20" r="17" fill="#e9c766" stroke="#b39b5e" stroke-width="2.5"/><circle cx="20" cy="20" r="12.5" fill="none" stroke="#b39b5e" stroke-width="1.6"/></svg><span class="cd-hunt-chip-n">0/100</span></button></header><nav id="cd-site-drawer" class="cd-site-drawer" aria-label="Site navigation" data-cd-i18n-label="siteNav" aria-hidden="true" hidden inert><div class="cd-drawer-inner">'+A('Home','/index.html','','home')+A('Website Design','/website-design.html','','websiteDesign')+A('Memberships','/memberships.html','','memberships')+A('App Store','/cashdublo-app-store.html','','appStore')+A('All Apps','/apps.html','','allApps')+drawerGroup('Platforms',platformLinks.filter(x=>x[0]!=='Web Apps').map(x=>A(x[0],x[1],'',x[2])),'platforms')+A('Web Apps','/front-ends.html#web-frontends','','webApps')+drawerGroup('Back Ends',backEndLinks,'backEnds')+A('Products','/products.html','','products')+drawerGroup('Games',gameLinks,'games')+A('Courses','/course.html','','courses')+A('Newsletter','/news.html','','newsletter')+A('RSS Feeds','/rss.html','','rssFeeds')+A('Privacy','/privacy.html','','privacy')+A('Contact Us','mailto:cash.dublo@gmail.com','','contactUs')+A('Comments','#comments','','comments')+A('About Us','/about.html','','aboutUs')+'</div></nav>';
const categories={'fe-showcase':'Web / App catalogue','fe-online-course':'Education / Learning platform','fe-server':'Backend / API','fe-travel-journal-web':'Travel / Journaling','fe-marvin-web':'Character / Showcase',
'ai2aisync':'AI / Productivity','voice-model':'AI / Audio','marvin':'Character / Companion','pictureglobe':'Photos / Travel','mixology':'Food / Reference','hit-record':'Music / Creative','testra-accuracy':'Education / Testing','dear-idea':'Productivity / Ideas','go':'Travel / Navigation','travel-journal':'Travel / Journaling','say':'Education / Language learning','tts-widget':'Accessibility / Text-to-speech','player':'Music / Media','ai-cash-portfolio':'Finance / Investing','cash-portfolio':'Finance / Investing','apple2player':'Music / File transfer','dear-idea-desktop':'Productivity / Ideas','github-hq':'Developer tools / GitHub','script-installer':'Developer tools / Build utility','change-app-icons':'Developer tools / Customization','cashdublo-coder':'Developer tools / Coding','app-translator':'Developer tools / Localization','build-manager':'Developer tools / Build','rebuild-all':'Developer tools / Backup & restore','podedpro':'Audio / Device utility','galaxy-repeat':'Video / Editing','best-mac-file-manager':'File management','patent-it':'Business / Legal','crash-catcher':'Developer tools / Diagnostics','wifi-tether':'Networking / Connectivity','ai-teacher':'Education / AI tutor','apple-dextop':'Desktop integration','contracts':'Business / Legal','secure-terminal':'Command Tools'
};
const tokenByPath={'/android.html':'ANDROID','/iphone.html':'IOS','/mac.html':'MAC','/windows.html':'WIN','/linux.html':'LIN'};
function decorateCard(card){const id=card.id.startsWith('app-')?card.id.slice(4):card.id;const plats=card.querySelector('.plats');const platformText=plats?(plats.textContent||''):[...card.querySelectorAll('p')].find(p=>/Front end:/i.test(p.textContent))?.textContent||'';const upper=platformText.toUpperCase();const tokens=['ANDROID','IOS','MAC','WIN','LIN','WEB'].filter(t=>new RegExp('(^|[^A-Z])'+t+'([^A-Z]|$)').test(upper));if(id.startsWith('fe-')&&!tokens.includes('WEB'))tokens.push('WEB');card.dataset.platforms=tokens.join(',');const old=card.querySelector('.cd-card-meta');if(old)old.remove();const meta=document.createElement('div');meta.className='cd-card-meta';if(categories[id]){const cat=document.createElement('span');cat.textContent=T('cat.'+id,categories[id]);cat.className='cd-card-category';meta.append(cat);card.dataset.category=categories[id];}if(tokens.length){const p=document.createElement('span');p.textContent=T('metaPlatforms','Platforms')+': '+tokens.join(' · ');p.className='cd-card-platforms';meta.append(p);}if(meta.childElementCount){const status=card.querySelector('.status');(status||card.querySelector('h2,h3'))?.insertAdjacentElement('afterend',meta);}}
function buildRails(grid,cards){grid.replaceChildren();for(let i=0;i<cards.length;i+=6){const rail=document.createElement('div');rail.className='cd-app-rail';cards.slice(i,i+6).forEach(card=>rail.append(card));grid.append(rail);}if(!cards.length){const p=document.createElement('p');p.className='note';p.textContent=T('catalogEmpty','No applications are currently tagged for this platform. Platform support is listed only when confirmed in the catalogue.');grid.append(p);}}
function loadPlatformCatalog(){const token=tokenByPath[path];if(!token)return;const grid=document.querySelector('main .grid');if(!grid)return;Promise.all([fetch(R('/apps.html')),fetch(R('/games.html'))]).then(async responses=>{if(responses.some(r=>!r.ok))throw Error('catalog unavailable');return Promise.all(responses.map(r=>r.text()));}).then(([appHtml,gameHtml])=>{const appDoc=new DOMParser().parseFromString(appHtml,'text/html');const gameDoc=new DOMParser().parseFromString(gameHtml,'text/html');const appCards=[...appDoc.querySelectorAll('article.card[id]')].filter(card=>{const p=card.querySelector('.plats');return p&&(p.textContent||'').toUpperCase().split(/[·,|]/).map(x=>x.trim()).includes(token);}).map(card=>{const clone=card.cloneNode(true);clone.querySelectorAll('img').forEach(img=>{if(img.getAttribute('src')?.startsWith('../'))img.setAttribute('src',img.getAttribute('src').replace(/^\.\.\//,ROOT+'/'));});decorateCard(clone);return clone;});const gameCards=[...gameDoc.querySelectorAll('article.game-card[data-platforms]')].filter(card=>(card.dataset.platforms||'').toUpperCase().split(/[·,|]/).map(x=>x.trim()).includes(token)).map(card=>{const clone=card.cloneNode(true);const meta=document.createElement('div');meta.className='cd-game-meta';[[T('metaVersion','Version')+': ',clone.dataset.version||T('metaNotTagged','Not tagged')],[T('metaStatus','Status')+': ',clone.dataset.status||T('metaUnverified','Unverified')],[T('metaType','Type')+': ',clone.dataset.gameType||T('metaNotClassified','Not classified')],[T('metaPlatforms','Platforms')+': ',clone.dataset.platforms||T('metaNotVerified','Not verified')]].forEach(([label,value])=>{const s=document.createElement('span');s.textContent=label+value;meta.append(s);});const h=clone.querySelector('h3,h2');if(h)h.insertAdjacentElement('afterend',meta);return clone;});buildRails(grid,appCards.concat(gameCards));}).catch(()=>{const note=document.createElement('p');note.className='note';note.textContent=T('catalogLoadError','The central app and game catalogues could not be loaded. Please open All Apps for the current listing.');grid.replaceChildren(note);});}
function addGameMetadata(){document.querySelectorAll('.game-card').forEach(card=>{if(card.querySelector('.cd-game-meta'))return;const meta=document.createElement('div');meta.className='cd-game-meta';[[T('metaVersion','Version')+': ',card.dataset.version||T('metaNotTagged','Not tagged')],[T('metaStatus','Status')+': ',card.dataset.status||T('metaUnverified','Unverified')],[T('metaType','Type')+': ',card.dataset.gameType||T('metaNotClassified','Not classified')],[T('metaPlatforms','Platforms')+': ',card.dataset.platforms||T('metaNotVerified','Not verified')]].forEach(([label,value])=>{const s=document.createElement('span');s.textContent=label+value;meta.append(s);});const h=card.querySelector('h3,h2');if(h)h.insertAdjacentElement('afterend',meta);});}
function ensureFooterLinks(){
 let footer=document.querySelector('footer');
 if(!footer){footer=document.createElement('footer');footer.className='cd-site-footer';document.body.append(footer);}
 let group=footer.querySelector('.cd-footer-legal');
 if(!group){group=document.createElement('div');group.className='cd-footer-legal';footer.append(group);}
 const privacy=group.querySelector('a[href="/privacy.html"]')||footer.querySelector('a[href="/privacy.html"]')||document.createElement('a');
 privacy.href=R('/privacy.html');privacy.textContent='Privacy Policy';privacy.setAttribute('data-cd-i18n','privacyPolicy');
 const contact=group.querySelector('a[href^="mailto:"]')||footer.querySelector('a[href^="mailto:"]')||document.createElement('a');
 if(!contact.getAttribute('href'))contact.href='mailto:cash.dublo@gmail.com';contact.textContent='Contact Us';contact.setAttribute('data-cd-i18n','contactUs');
 const about=group.querySelector('a[href="/index.html#about"]')||footer.querySelector('a[href="/index.html#about"]')||document.createElement('a');
 about.href=R('/index.html#about');about.textContent='About Us';about.setAttribute('data-cd-i18n','aboutUs');
 group.replaceChildren(privacy,document.createTextNode(' — '),contact,document.createTextNode(' — '),about);
}
function loadSharedDrawer(){
 const css=R("/assets/cashdublo-nav.css"),script=R("/assets/cashdublo-nav.js");
 if(!document.querySelector('link[data-cd-nav-css]')||[...document.querySelectorAll('link[rel="stylesheet"]')].find(l=>l.href.endsWith('/assets/cashdublo-nav.css'))){const link=document.createElement("link");link.rel="stylesheet";link.href=css;link.dataset.cdNavCss="1";document.head.appendChild(link);}
 if(window.CashDubloNav){window.CashDubloNav.init();return;}
 const existing=document.querySelector('script[data-cd-nav-js]')||[...document.querySelectorAll('script[src]')].find(l=>l.src.endsWith('/assets/cashdublo-nav.js'));
 if(existing){existing.addEventListener("load",()=>window.CashDubloNav?.init(),{once:true});return;}
 const s=document.createElement("script");s.src=script;s.dataset.cdNavJs="1";s.onload=()=>window.CashDubloNav?.init();document.head.appendChild(s);
}
function ensurePrimaryNav(){
 if(path.startsWith('/chatgpt/')){document.querySelector('[data-cd-primary-nav]')?.remove();return;}
 const header=document.querySelector('[data-cd-header]');
 if(!header)return;
 let primary=document.querySelector('[data-cd-primary-nav]');
 if(!primary){
  primary=document.createElement('nav');
  primary.className='cd-primary-nav';
  primary.dataset.cdPrimaryNav='1';
  primary.setAttribute('aria-label','Primary navigation');
  primary.innerHTML='<a href="'+R('/index.html')+'" data-cd-i18n="featuredApps">Featured apps</a><a href="'+R('/apps.html')+'" data-cd-i18n="allApps">All apps</a><a href="'+R('/rss.html')+'" data-cd-i18n="rssFeeds">RSS Feeds</a><a href="'+R('/cashdublo-app-store.html')+'" data-cd-i18n="appStore">App Store</a>';
  header.insertAdjacentElement('afterend',primary);
 }
 let style=document.getElementById('cd-primary-nav-style');
 if(!style){
  style=document.createElement('style');style.id='cd-primary-nav-style';
  style.textContent='.cd-primary-nav{position:sticky;top:64px;z-index:999;display:flex;align-items:center;justify-content:center;gap:clamp(12px,2.5vw,30px);width:100%;padding:10px clamp(14px,4vw,40px);background:#f5f0e6;color:#172d2b;border-bottom:1px solid #d8d4c9;overflow-x:auto;white-space:nowrap;scrollbar-width:thin;-webkit-overflow-scrolling:touch}.cd-primary-nav a{flex:0 0 auto;color:#172d2b;text-decoration:none;font-size:.92rem;font-weight:850;padding:5px 2px;border-bottom:3px solid transparent}.cd-primary-nav a:hover,.cd-primary-nav a:focus-visible{color:#a84e3d;border-bottom-color:#f0785e;outline-offset:3px}.cd-primary-nav a[aria-current=page]{color:#a84e3d;border-bottom-color:#f0785e}@media(max-width:600px){.cd-primary-nav{justify-content:flex-start;gap:20px;padding:9px 14px}.cd-primary-nav a{font-size:.88rem}}@media(prefers-reduced-motion:reduce){.cd-primary-nav{scroll-behavior:auto}}';
  document.head.appendChild(style);
 }
 let spacer=document.querySelector('[data-cd-primary-nav-spacer]');
 if(!spacer){spacer=document.createElement('div');spacer.dataset.cdPrimaryNavSpacer='1';spacer.setAttribute('aria-hidden','true');primary.insertAdjacentElement('beforebegin',spacer);}
 const syncPrimaryNav=()=>{primary.style.top=(header.getBoundingClientRect().height||64)+'px';spacer.style.height=primary.offsetHeight+'px';};
 primary.style.position='fixed';primary.style.left='0';primary.style.right='0';primary.style.width='100%';
 syncPrimaryNav();
 if(!primary.dataset.cdResizeBound){window.addEventListener('resize',syncPrimaryNav,{passive:true});primary.dataset.cdResizeBound='1';}
 const current=location.pathname.toLowerCase();
 const hash=location.hash.toLowerCase();
 primary.querySelectorAll('a').forEach(a=>{
  const href=a.getAttribute('href');
  const active=(href===R('/index.html#about')&&hash==='#about')||(href===R('/index.html#featured')&&hash==='#featured')||(href===R('/apps.html')&&current.endsWith('/apps.html'))||(href===R('/chatgpt/rss-receiver.html')&&current.endsWith('/chatgpt/rss-receiver.html'))||(href===R('/privacy.html')&&current.endsWith('/privacy.html'));
  if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
 });
}
function install(){if(!document.querySelector('[data-cd-header]')){const legacyHeader=document.querySelector('body > header');if(legacyHeader)legacyHeader.remove();document.body.insertAdjacentHTML('afterbegin',nav);}ensurePrimaryNav();loadSharedDrawer();document.querySelectorAll('article.card[id]').forEach(decorateCard);loadPlatformCatalog();addGameMetadata();ensureFooterLinks();if(path.endsWith('/front-ends.html')){const webGrid=document.querySelector('#web-frontends .grid');if(webGrid)buildRails(webGrid,[...webGrid.children].filter(x=>x.matches('.card')));}if(path.endsWith('/terminal.html')){const tools=[...document.querySelectorAll('.command-tool-card')];if(tools.length){const parent=tools[0].parentElement,rail=document.createElement('div');rail.className='cd-app-rail';tools.forEach(card=>rail.append(card));parent.insertBefore(rail,parent.firstChild);}}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>{install();});else{install();}
})();

/* App icon status overlay. Only an explicit red status gets the banner; unknown is neutral. */
(function(){
  function applyBuildStatusOverlays(){
    document.querySelectorAll('[data-build-status]').forEach(function(card){
      var status=(card.getAttribute('data-build-status')||'').toLowerCase();
      var img=card.querySelector('img');
      if(!img || !['red','yellow','green'].includes(status)) return;
      var parent=img.parentElement;
      if(parent && parent.classList.contains('cd-app-icon-frame')){parent.dataset.buildStatus=status;return;}
      var frame=document.createElement('span');
      frame.className='cd-app-icon-frame';
      frame.dataset.buildStatus=status;
      img.parentNode.insertBefore(frame,img);
      frame.appendChild(img);
    });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',applyBuildStatusOverlays);
  else applyBuildStatusOverlays();
})();

/* Default Marvin-inspired featured-app card layout for every app card across the site. */
(function(){
  if(document.getElementById('cd-featured-app-card-style')) return;
  var style=document.createElement('style');
  style.id='cd-featured-app-card-style';
  style.textContent=`
    .card.featured-app-card{display:flex;flex-direction:column;gap:14px;min-height:300px}
    .card.featured-app-card .featured-app-heading{display:grid;grid-template-columns:112px minmax(0,1fr);align-items:center;gap:16px;min-height:112px}
    .card.featured-app-card .featured-app-labels{grid-column:2;grid-row:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:9px;min-width:0}
    .card.featured-app-card .featured-app-labels .status{margin:0;align-self:center;font-size:.72rem;padding:6px 10px;white-space:normal}
    .card.featured-app-card .featured-app-labels h2,.card.featured-app-card .featured-app-labels h3{margin:0;text-align:center;line-height:1.08;font-size:clamp(1.35rem,2.5vw,1.8rem);overflow-wrap:anywhere}
    .card.featured-app-card .icon-link{grid-column:1;grid-row:1;justify-self:start;align-self:center;line-height:0;margin:0}
    .card.featured-app-card .icon-link img,.card.featured-app-card .app-icon-placeholder{width:104px;height:104px;max-width:100%;border-radius:23px;object-fit:cover}
    .card.featured-app-card>p{margin:0;flex:1 0 auto;font-size:1rem;line-height:1.55}
    .card.featured-app-card>.links{margin-top:auto;padding-top:8px}
    .card.featured-app-card>.plats{margin-top:auto;padding-top:8px;font-size:.78rem;font-weight:800;letter-spacing:.07em;line-height:1.5;white-space:normal}
    @media(max-width:560px){.card.featured-app-card .featured-app-heading{grid-template-columns:104px minmax(0,1fr);min-height:104px;gap:12px}.card.featured-app-card .icon-link img,.card.featured-app-card .app-icon-placeholder{width:98px;height:98px}.card.featured-app-card .featured-app-labels h2,.card.featured-app-card .featured-app-labels h3{font-size:1.35rem}}
  `;
  document.head.appendChild(style);
  function apply(){
    document.querySelectorAll('article.card').forEach(function(card){
      if(card.classList.contains('featured-app-card')) return;
      var icon=card.querySelector(':scope > .icon-link');
      var status=card.querySelector(':scope > .status');
      var heading=card.querySelector(':scope > h2,:scope > h3');
      if(!icon||!status||!heading) return;
      card.classList.add('featured-app-card');
      var head=document.createElement('div');head.className='featured-app-heading';
      var labels=document.createElement('div');labels.className='featured-app-labels';
      labels.append(status,heading);head.append(labels,icon);card.insertBefore(head,card.firstChild);
      var links=card.querySelector(':scope > .links');
      if(links){var first=links.querySelector('a');if(first){var title=heading.textContent.trim();first.textContent='Explore '+title+' ↗';first.classList.add('featured-app-explore');}}
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply,{once:true});else apply();
})();
