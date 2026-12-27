// 홈 화면에 추가 버튼. 새 주소(GitHub Pages)에만 넣는다. gh-build.py 가 복사한다.
(()=>{
const ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1),android=/Android/.test(ua);
if(!(ios||android)||navigator.standalone||matchMedia('(display-mode: standalone)').matches)return;
const store={get:()=>{try{return localStorage.getItem('add-home')}catch{return null}},set:()=>{try{localStorage.setItem('add-home','off')}catch{}}};
const kakao=/KAKAOTALK/i.test(ua),inapp=kakao||/NAVER\(|Instagram|FBAN|FBAV|FB_IAB|\bLine\/|DaumApps|BAND\/|; wv\)/i.test(ua)||(ios&&!/Safari\//.test(ua));
const URL0=location.origin+location.pathname;
let ask=null;
const I={dots:'<svg viewBox="0 0 24 24"><path d="M5.500 12h.01M12 12h.01M18.500 12h.01" stroke-width="3.200"/></svg>',vdots:'<svg viewBox="0 0 24 24"><path d="M12 5.500v.01M12 12v.01M12 18.500v.01" stroke-width="3.200"/></svg>',menu:'<svg viewBox="0 0 24 24"><path d="M5 7h14M5 12h14M5 17h14"/></svg>',
 share:'<svg viewBox="0 0 24 24"><path d="M12 15V3.500M8 7l4-3.800L16 7M8.500 10H6.500a1.500 1.500 0 0 0-1.500 1.500v8A1.500 1.500 0 0 0 6.500 21h11a1.500 1.500 0 0 0 1.500-1.500v-8a1.500 1.500 0 0 0-1.500-1.500h-2"/></svg>',
 plus:'<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8.500v7M8.500 12h7"/></svg>',x:'<svg viewBox="0 0 20 20"><path d="M5.500 5.500l9 9M14.500 5.500l-9 9"/></svg>'};
const rd=s=>`<span class="rd">${s}</span>`,row=t=>`<span class="row">${t}${I.plus}</span>`,ok=t=>`<span class="ok">${t}</span>`;
const LAST=[row('홈 화면에 추가'),'목록을 아래로 내려 <b>홈 화면에 추가</b>를 눌러요.','안 보이면 맨 아래 <b>동작 편집</b>에서 켤 수 있어요.'],DONE=[ok('추가'),'오른쪽 위 <b>추가</b>를 눌러요.','<b>웹 앱으로 열기</b>가 보이면 켜 두세요.'];
const steps=()=>/CriOS/.test(ua)?[[rd(I.share),'주소창 오른쪽의 <b>공유</b> 버튼을 눌러요.'],LAST,DONE]
 :ios&&/FxiOS|EdgiOS|OPiOS|OPT\/|Whale|DuckDuckGo/.test(ua)?[[rd(I.share),'브라우저 메뉴에서 <b>공유</b>를 눌러요.'],[LAST[0],LAST[1],'없으면 Safari에서 이 주소를 열어 추가해 주세요.'],DONE]
 :ios?[[rd(I.dots),'주소창 옆 <b>점 세 개</b> 버튼을 눌러요.','공유 버튼이 바로 보이면 다음 단계로 가세요.'],[rd(I.share),'<b>공유</b>를 눌러요.'],LAST,DONE]
 :/SamsungBrowser/.test(ua)?[[rd(I.menu),'오른쪽 아래 <b>메뉴</b>를 눌러요.'],[row('현재 페이지 추가'),'<b>현재 페이지 추가</b>를 눌러요.'],[row('홈 화면'),'<b>홈 화면</b>을 고르고 <b>추가</b>를 눌러요.']]
 :[[rd(I.vdots),'브라우저의 <b>점 세 개</b> 메뉴를 눌러요.'],[row('홈 화면에 추가'),'<b>홈 화면에 추가</b>를 눌러요.','<b>설치</b>나 <b>바로가기</b>를 물으면 설치를 골라 주세요.']];
const g=document.createElement('dialog');g.id='guide';g.setAttribute('aria-labelledby','guide-t');
const head=s=>`<header><img class="appicon" src="app-192.png" width="58" height="58" alt=""><div><h2 id="guide-t">홈 화면에 추가하기</h2><p>${s}</p></div></header><button type="button" class="x" data-g="x" aria-label="닫기">${I.x}</button>`;
function guide(){
 g.innerHTML=inapp?head('먼저 다른 브라우저로 열어야 해요')+`<p class="say">${kakao?'카카오톡':'이 앱'} 안에서는 홈 화면에 추가할 수 없어요. ${ios?'Safari나 Chrome':'Chrome이나 삼성 인터넷'}에서 열면 추가할 수 있어요.</p><div class="acts">${kakao||android?`<button type="button" class="big on" data-g="out">다른 브라우저로 열기</button>`:''}<button type="button" class="big${kakao||android?'':' on'}" data-g="copy">주소 복사하기</button></div><p class="say" style="font-size:13.5px;color:var(--sub);margin-top:12px" role="status">${kakao||android?'열리지 않으면 ':''}주소를 복사해서 ${ios?'Safari나 Chrome':'브라우저'} 주소창에 붙여 넣어 주세요.</p>`
  :head('주소창 없이 앱처럼 열려요')+`<ol>${steps().map(([p,t,s],i)=>`<li><span class="pic" aria-hidden="true">${p}</span><div>${i+1}. ${t}${s?`<small>${s}</small>`:''}</div></li>`).join('')}</ol><div class="acts"><button type="button" class="big" data-g="done">추가했어요</button></div>`;
 if(!g.open)g.showModal()}
const pill=document.createElement('div');pill.id='add';pill.className='glass';pill.innerHTML=`<button type="button" id="add-go"><img class="appicon" src="app-192.png" width="30" height="30" alt="">홈 화면에 추가</button><button type="button" id="add-x" aria-label="홈 화면에 추가 버튼 닫기">${I.x}</button>`;
const off=()=>{store.set();pill.remove();dispatchEvent(new Event('resize'))};
async function copy(){let ok=false;try{await navigator.clipboard.writeText(URL0);ok=true}catch{const t=document.createElement('textarea');t.value=URL0;t.readOnly=true;t.style.cssText='position:fixed;opacity:0';g.append(t);t.select();t.setSelectionRange(0,999);try{ok=document.execCommand('copy')}catch{}t.remove()}
 g.querySelector('[role=status]').textContent=ok?`복사했어요. ${ios?'Safari나 Chrome':'브라우저'} 주소창에 붙여 넣어 주세요.`:'복사하지 못했어요. 주소는 '+URL0.replace(/^https:\/\/|\/$/g,'')+' 이에요.'}
g.onclick=e=>{const b=e.target.closest('[data-g]'),k=b?b.dataset.g:e.target===g?'x':'';if(k==='x')g.close();else if(k==='done'){g.close();off()}else if(k==='copy')copy();
 else if(k==='out')location.href=kakao?'kakaotalk://web/openExternal?url='+encodeURIComponent(URL0+'#add'):'intent://'+location.host+location.pathname+'#Intent;scheme=https;action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;package=com.android.chrome;end'};
pill.querySelector('#add-x').onclick=off;
pill.querySelector('#add-go').onclick=async()=>{if(!ask)return guide();const a=ask;ask=null;a.prompt();const r=await a.userChoice.catch(()=>null);if(r&&r.outcome==='accepted')off()};
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e});addEventListener('appinstalled',off);
const from=location.hash==='#add';if(from)history.replaceState(null,'',location.pathname+location.search);
document.body.append(g);if(from||store.get()!=='off')document.body.append(pill);if(from&&!inapp)guide();
})();
