{
const EDGE=[127.0626,37.5682,127.1028,37.6064];
const fade=()=>({type:'FeatureCollection',features:Array.from({length:22},(_,i)=>{const k=(21-i)/21,x=k*.0016,y=k*.0024,a=[EDGE[0]+x,EDGE[1]+y,EDGE[2]-x,EDGE[3]-y],o=[127.02,37.52,127.15,37.65],q=b=>[[b[0],b[1]],[b[2],b[1]],[b[2],b[3]],[b[0],b[3]],[b[0],b[1]]];return {type:'Feature',properties:{},geometry:{type:'Polygon',coordinates:[q(o),q(a).reverse()]}}})});
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const link=u=>/^https?:\/\//.test(u||'')?esc(u):'';
const SRC={"housingtimes.co.kr":"하우징타임즈","korea.kr":"정책브리핑","goodkyung.com":"굿모닝경제","khan.co.kr":"경향신문","dailian.co.kr":"데일리안","applyhome.co.kr":"청약홈","4th.kr":"포쓰저널","arunews.com":"한국주택경제신문","sijung.co.kr":"시정일보","urban.seoul.go.kr":"서울시 고시","news.seoul.go.kr":"서울시","heraldcorp.com":"헤럴드경제","housingherald.co.kr":"하우징헤럴드","eum.go.kr":"토지이음 고시","mt.co.kr":"머니투데이","ddmissue.com":"동대문이슈","cleanup.seoul.go.kr":"정비사업 정보몽땅","shinailbo.co.kr":"신아일보","hwasung.com":"HS화성","lh.or.kr":"LH","richgo.ai":"리치고","asiatoday.co.kr":"아시아투데이","sisaon.co.kr":"시사오늘","housingwatch.co.kr":"하우징워치","fnnews.com":"파이낸셜뉴스","kbthink.com":"KB의 생각","hankyung.com":"한국경제","newscj.com":"천지일보","inews24.com":"아이뉴스24","bloter.net":"블로터","wikileaks-kr.org":"위키리크스한국","ftoday.co.kr":"파이낸셜투데이","newssunday.co.kr":"선데이뉴스","ceoscoredaily.com":"CEO스코어데일리","metroseoul.co.kr":"메트로신문","asiae.co.kr":"아시아경제","job-post.co.kr":"잡포스트","kyongbuk.co.kr":"경북일보","newsis.com":"뉴시스","sedaily.com":"서울경제","seoul.co.kr":"서울신문","busan.com":"부산일보","businesspost.co.kr":"비즈니스포스트","mediahub.seoul.go.kr":"서울시","mtn.co.kr":"MTN","edaily.co.kr":"이데일리","straightnews.co.kr":"스트레이트뉴스","newswatch.kr":"뉴스워치","etoday.co.kr":"이투데이","jaegebal.com":"재개발닷컴","seoulapt.co.kr":"서울아파트신문","smarttoday.co.kr":"스마트투데이","tournews21.com":"투어코리아"};
const src=u=>{let h='';try{h=new URL(u).hostname}catch{return ''}const k=Object.keys(SRC).find(k=>h===k||h.endsWith('.'+k));return k?SRC[k]:h.replace(/^(www|m)\./,'')};
const TYPES=['모아','신통','재개발','역세권','공공','복합','시설','철도'];
const NAMES={'모아':'모아타운','신통':'신속통합','재개발':'재개발','역세권':'역세권','공공':'공공 주도','복합':'복합개발','시설':'공공시설','철도':'교통'};
const LONG={'모아':'모아타운·가로주택','신통':'신속통합기획 재개발','재개발':'재개발','역세권':'역세권 재개발','공공':'공공 주도','복합':'민간 복합개발','시설':'공공시설','철도':'철도·도로'};
const KIND={mml:'경전철',dbt:'지하도로와 공원'};
const STAGES=['준비 중','시공사 선정','인가 완료','공사 중'];
const COL={light:{stage:['#a6d2fb','#56abf4','#1c6fe0','#12398a'],type:{'모아':'#2dbfad','신통':'#f0326c','재개발':'#8a5cf0','역세권':'#2f8df2','공공':'#ffe45e','복합':'#46b85f','시설':'#13c4e6','철도':'#1b2a57'}},
dark:{stage:['#5c7fae','#3f93ea','#74c4ff','#e4f3ff'],type:{'모아':'#35cdb9','신통':'#ff4f83','재개발':'#a17bff','역세권':'#4da3ff','공공':'#ffe45e','복합':'#5fd079','시설':'#4fdcf5','철도':'#dfe6ff'}}};
const OP={light:[.62,.62,.62,.78],dark:[.4,.5,.56,.72]};
const PERMIT=/^(사업시행인가|관리처분인가|건축허가|사업계획 승인)$/;
/* 단계: 착공 > 인가 > 시공사 선정 > 준비. 데이터의 steps, done, contractor.state 로만 정한다 */
const stageOf=p=>{const d=p.steps.slice(0,p.done);return d.includes('착공')?3:d.some(s=>PERMIT.test(s))?2:p.contractor.state==='done'?1:0};
const HOME=[127.0819,37.5826];
const D2={land:'#eef0f3',water:'#b9d6ea',forest:'#cfe3cb',park:'#d5e8d1',school:'#e6e8ec',apt:'#fdfdfe',bld:'#d4dae4',minor:'#ffffff',road:'#ffffff',main:'#ffffff',exp:'#fff3cf',edge:'#ced3dc',rail:'#b4bac5',sub:'#a3a97a',line:'#1b2a57'};
const D3={...D2,land:'#99a6bc',water:'#4d93d6',forest:'#8db39b',park:'#93b9a1',school:'#a3aec2',apt:'#adb9cc',bld:'#adb9cc',minor:'#b6c0d1',road:'#c3ccda',main:'#cfd7e3',exp:'#d9dfe9',edge:'#8593ab',rail:'#76839b',sub:'#76839b'};
const DK={land:'#161c27',water:'#173450',forest:'#182c25',park:'#1b3029',school:'#1c2330',apt:'#263042',bld:'#48556b',minor:'#273142',road:'#303b4f',main:'#3b475d',exp:'#46506a',edge:'#10151e',rail:'#46516a',sub:'#5b6638',line:'#dfe6ff'};
const BASE={light:{d2:D2,d3:D3},dark:{d2:DK,d3:DK}};
const mode=()=>{const t=document.documentElement.dataset.theme;return t==='dark'||t==='light'?t:matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'};
const wide=()=>matchMedia('(min-width:760px)').matches;
const day=s=>{const p=String(s).split('-');return p.length===3?`${p[0]}.${+p[1]}.${+p[2]}`:p.length===2?`${p[0]}.${+p[1]}`:p[0]};
const md=s=>{const p=String(s).split('-');return `${+p[1]}월 ${+p[2]}일`};
const num=n=>Number(n).toLocaleString('ko-KR');

const NONE={type:'FeatureCollection',features:[]};
let data,zones,rail,map,C=null,byId={},feat={},fresh={},picked=null,view='type',key=null,flat=true,labs=[];
const ok=p=>key==null||(view==='stage'?p.s===key:p.type===key);
const tone=(p,m=mode())=>view==='stage'?COL[m].stage[p.s]:COL[m].type[p.type];
const duo=(k,v)=>k==='stage'?`light-dark(${COL.light.stage[v]},${COL.dark.stage[v]})`:`light-dark(${COL.light.type[v]},${COL.dark.type[v]})`;

const layers=m=>{const b=BASE[m][flat?'d2':'d3'],c=COL[m];
 const w=(a,z,e)=>['interpolate',['exponential',1.6],['zoom'],13,a,15,z,18,e];
 const sel=['boolean',['feature-state','sel'],false],hov=['boolean',['feature-state','hov'],false],dim=['boolean',['feature-state','dim'],false];
 const by=a=>['match',['get','s'],1,a[1],2,a[2],3,a[3],a[0]],col=view==='stage'?by(c.stage):['match',['get','t'],...Object.entries(c.type).flat(),c.type['시설']],full=!flat?['literal',.5]:view==='stage'?by(OP[m]):['literal',.52],op=picked?['case',sel,full,.2]:full;
 const L=(id,k,paint,extra={})=>({id,type:'line',source:'base',filter:['==',['get','k'],k],layout:{'line-cap':'round','line-join':'round'},paint,...extra});
 const F=(k,color)=>({id:k,type:'fill',source:'base',filter:['==',['get','k'],k],paint:{'fill-color':color}});
 return [{id:'land',type:'background',paint:{'background-color':b.land}},
 F('forest',b.forest),F('school',b.school),F('ipark',b.apt),F('park',b.park),F('water',b.water),F('ibld',b.bld),
 L('minor-e','minor',{'line-color':b.edge,'line-width':w(.8,3.4,20),'line-opacity':['interpolate',['linear'],['zoom'],14.2,0,15,1]}),
 L('collector-e','collector',{'line-color':b.edge,'line-width':w(2,6.6,30)}),
 L('secondary-e','secondary',{'line-color':b.edge,'line-width':w(3,9.5,42)}),
 L('primary-e','primary',{'line-color':b.edge,'line-width':w(4,12.5,54)}),
 L('minor','minor',{'line-color':b.minor,'line-width':w(.7,2.4,17),'line-opacity':['interpolate',['linear'],['zoom'],13.4,.55,14.6,1]}),
 L('collector','collector',{'line-color':b.road,'line-width':w(1.3,5.2,27)}),
 L('rail','rail',{'line-color':b.rail,'line-width':w(1.2,2.6,8)}),
 L('expressway-e','expressway',{'line-color':b.edge,'line-width':w(3,9,40)}),
 L('expressway','expressway',{'line-color':b.exp,'line-width':w(2,7,36)}),
 L('secondary','secondary',{'line-color':b.main,'line-width':w(2.2,8,38)}),
 L('primary','primary',{'line-color':b.main,'line-width':w(3,11,50)}),
 L('subway','subway',{'line-color':b.sub,'line-width':w(1.6,2.6,5),'line-dasharray':[2.2,1.8],'line-opacity':.75}),
 {id:'k-park',type:'fill',source:'park',paint:{'fill-color':m==='dark'?'#9ccf4a':'#b9e45a','fill-opacity':['case',dim,.12,flat?.72:.8]}},
 {id:'k-tree',type:'line',source:'trees',layout:{'line-cap':'round'},paint:{'line-color':m==='dark'?'#4f7f22':'#5c9e2b','line-width':w(1.6,4.2,22),'line-dasharray':[0,2.4],'line-opacity':['case',dim,.1,.85]}},
 {id:'r-hit',type:'line',source:'rail',layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':'#000','line-opacity':0,'line-width':26}},
{id:'r-edge',type:'line',source:'rail',layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':m==='dark'?'#0d121b':'#ffffff','line-width':['interpolate',['exponential',1.6],['zoom'],13,5,15,9,18,20],'line-opacity':['case',dim,.15,1]}},
 {id:'r-line',type:'line',source:'rail',filter:['!=',['get','id'],'dbt'],layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':b.line,'line-width':['interpolate',['exponential',1.6],['zoom'],13,['case',sel,4,2.6],15,['case',sel,7,5],18,['case',sel,15,12]],'line-opacity':['case',dim,.25,1]}},
 {id:'r-tun',type:'line',source:'rail',filter:['==',['get','id'],'dbt'],layout:{'line-join':'round'},paint:{'line-dasharray':[1.5,1.1],'line-color':b.line,'line-width':['interpolate',['exponential',1.6],['zoom'],13,['case',sel,4,2.6],15,['case',sel,7,5],18,['case',sel,15,12]],'line-opacity':['case',dim,.25,1]}},
 {id:'fade',type:'fill',source:'fade',paint:{'fill-color':b.land,'fill-opacity':.14,'fill-antialias':false}},{id:'fade-out',type:'fill',source:'edge',paint:{'fill-color':b.land,'fill-antialias':false}},
 {id:'z-fill',type:'fill',source:'zones',paint:{'fill-color':col,'fill-opacity':['case',dim,.06,hov,['+',op,.14],op]}},
 {id:'z-line',type:'line',source:'zones',layout:{'line-join':'round'},paint:{'line-color':col,'line-opacity':['case',dim,.25,1],'line-width':['case',sel,4,flat?1.4:2.2]}},
 ]};

function paint(){if(!map)return;const m=mode();for(const l of layers(m))for(const[k,v]of Object.entries(l.paint))map.getLayer(l.id)&&map.setPaintProperty(l.id,k,v);C&&C.theme(m)}
function mark(el,at,o={}){return new maplibregl.Marker({element:el,anchor:o.anchor||'center',offset:o.offset||[0,0]}).setLngLat(at).addTo(map)}
function node(tag,cls,html){const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}
/* 긴 이름은 가운데와 가까운 띄어쓰기에서 두 줄로 */
const two=t=>{if(t.length<8||!t.includes(' '))return esc(t);const m=t.length/2;let k=-1;for(let i=0;i<t.length;i++)if(t[i]===' '&&(k<0||Math.abs(i-m)<Math.abs(k-m)))k=i;return esc(t.slice(0,k))+'<br>'+esc(t.slice(k+1))};
const GROUP={'면목본동 86-3 모아타운':'면목역 모아타운','면목본동 297-28 모아타운':'면목본동 모아타운','면목본동 63-1 모아타운':'면목본동 남쪽 모아타운','면목5동 152-1 모아타운':'면목5동 모아타운'};

const MML=[127.0840,37.58727];
const onTun=y=>feat.dbt.line.reduce((a,b)=>Math.abs(b[1]-y)<Math.abs(a[1]-y)?b:a);
const edges=[];
function labels(){
 const groups={};
 const wrap=(el,at,o)=>{const w=node('div');w.append(el);labs.push({el,at,m:mark(w,at),...o})};
 for(const p of data.projects){
  const c=feat[p.id].c,f=!!fresh[p.id];
  if(f){const d=node('button','pin hide');d.type='button';d.setAttribute('aria-label',p.name+' 새 소식');d.onclick=e=>{e.stopPropagation();open(p.id)};wrap(d,c,{pin:1,p})}
  const b=node('button',p.type==='철도'?'lab line':'lab','<span>'+(f?'<i class="dot"></i>':'')+two(p.label)+'</span>');b.type='button';b.setAttribute('aria-label',p.name+(f?', 새 소식 있음':''));
  b.onclick=e=>{e.stopPropagation();open(p.id)};wrap(b,p.id==='mml'?MML:c,{p,size:p.type==='철도'?9999:p.type==='시설'||p.civic?5000:p.households||300,fac:!p.group&&p.type!=='철도'});
  if(p.group)(groups[p.group]??=[]).push(p);
 }
 for(const p of data.projects)if(p.type==='시설'||p.civic||p.id==='dbt'){const e=node('button','edge hide','<span>'+esc(p.label)+'</span>');e.type='button';e.setAttribute('aria-label',p.name);e.onclick=()=>open(p.id);$('#map').append(e);edges.push({el:e,at:feat[p.id].c,p})}
 for(const[g,ps]of Object.entries(groups)){
  const xs=ps.map(p=>feat[p.id].c),at=[0,1].map(i=>(Math.min(...xs.map(c=>c[i]))+Math.max(...xs.map(c=>c[i])))/2);
  const n=ps.some(p=>fresh[p.id]);
  const b=node('button','lab','<span>'+(n?'<i class="dot"></i>':'')+two(GROUP[g]||g)+'</span>');b.type='button';b.setAttribute('aria-label',g+' 확대');
  b.onclick=e=>{e.stopPropagation();close();fit(ps,17)};
  wrap(b,at,{group:g,ps,size:ps.reduce((a,p)=>a+(p.households||0),0)});
 }
 if(rail.features.length)for(const[n,x,y]of rail.stations){const w=node('div');const s=node('button','stn rst','<b></b><span>'+esc(n)+'정거장</span>');s.type='button';s.setAttribute('aria-label','면목선 '+n+'정거장 예정');s.onclick=e=>{e.stopPropagation();open('mml')};w.append(s);mark(w,[x,y],{anchor:'left',offset:[-5,0]});labs.push({el:s,at:[x,y],stn:1,rst:1})}
 for(const[t,x,y]of[['면목역',127.0876,37.588398],['사가정역',127.088491,37.580679],['용마산역',127.086575,37.574002],['상봉역',127.08559,37.596099],['중화역',127.07953,37.601493]]){const w=node('div');const s=node('div','stn','<b>7</b>'+t);w.append(s);mark(w,[x,y],{anchor:'left',offset:[-9,0]});labs.push({el:s,at:[x,y],stn:1})}
 wrap(node('div','home','<i class="cat">'+CAT+'</i><span>사가정 센트럴<br>아이파크</span>'),HOME,{home:1});
 for(const[t,x,y,c]of[['중랑천',127.0762,37.5832,'water'],['용마산',127.0957,37.5765,'green'],['겸재로',127.0812,37.58735,''],['사가정로',127.0858,37.58088,''],['동일로',127.07985,37.5905,''],['면목로',127.08615,37.5775,''],['용마산로',127.0935,37.5835,''],['망우로',127.0790,37.59425,''],['봉화산로',127.0843,37.60185,''],['상봉로',127.09335,37.5925,''],['장한로',127.0721,37.5757,''],['배봉산',127.0640,37.5835,'green']])wrap(node('div','geo '+c,t),[x,y],{geo:1,road:!c});
 if(byId.dbt)for(const[t,x,y,c]of[['지하 터널',...onTun(37.5868),''],['공원 예정',127.07835,37.5809,'green'],['공원 예정',127.0726,37.5851,'green']])wrap(node('div','geo dbt '+c,t),[x,y],{geo:1,road:0,dbt:1})
}
/* 고양이 먼지: 아이파크 자리를 알려 주는 얼굴 아이콘 */
const CAT='<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="2 2 116 116"><defs><radialGradient id="ag" gradientUnits="userSpaceOnUse" cx="47" cy="36" r="72"><stop offset="0" stop-color="#c3c5ce"/><stop offset=".5" stop-color="#9b9da8"/><stop offset="1" stop-color="#74768a"/></radialGradient><radialGradient id="ae" cx=".5" cy=".85" r=".85"><stop offset="0" stop-color="#f7f79a"/><stop offset=".55" stop-color="#c6d548"/><stop offset="1" stop-color="#7f9424"/></radialGradient><radialGradient id="ac" cx=".38" cy=".28" r=".85"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#e3dccd"/></radialGradient><radialGradient id="ap" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#f29aa6" stop-opacity=".75"/><stop offset="1" stop-color="#f29aa6" stop-opacity="0"/></radialGradient><radialGradient id="as" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><circle cx="101.9" cy="74.2" r="9.2" fill="url(#ac)"/><path fill="none" stroke="#cfc8ba" stroke-width="1.300" stroke-linecap="round" d="M98.3 75.2a4 4 0 1 1 4.600 3.400a2 2 0 0 1-1.500-2.600"/><circle cx="100.5" cy="83.3" r="9.2" fill="url(#ac)"/><path fill="none" stroke="#cfc8ba" stroke-width="1.300" stroke-linecap="round" d="M96.9 84.3a4 4 0 1 1 4.600 3.400a2 2 0 0 1-1.500-2.600"/><circle cx="94.9" cy="91.6" r="9.2" fill="url(#ac)"/><path fill="none" stroke="#cfc8ba" stroke-width="1.300" stroke-linecap="round" d="M91.3 92.6a4 4 0 1 1 4.600 3.400a2 2 0 0 1-1.500-2.600"/><circle cx="85.5" cy="98.2" r="9.2" fill="url(#ac)"/><path fill="none" stroke="#cfc8ba" stroke-width="1.300" stroke-linecap="round" d="M81.9 99.2a4 4 0 1 1 4.600 3.400a2 2 0 0 1-1.500-2.600"/><circle cx="73.5" cy="102.5" r="9.2" fill="url(#ac)"/><path fill="none" stroke="#cfc8ba" stroke-width="1.300" stroke-linecap="round" d="M69.9 103.5a4 4 0 1 1 4.600 3.400a2 2 0 0 1-1.500-2.600"/><circle cx="60" cy="104" r="9.2" fill="url(#ac)"/><path fill="none" stroke="#cfc8ba" stroke-width="1.300" stroke-linecap="round" d="M56.4 105a4 4 0 1 1 4.600 3.400a2 2 0 0 1-1.500-2.600"/><circle cx="46.5" cy="102.5" r="9.2" fill="url(#ac)"/><path fill="none" stroke="#cfc8ba" stroke-width="1.300" stroke-linecap="round" d="M42.9 103.5a4 4 0 1 1 4.600 3.400a2 2 0 0 1-1.500-2.600"/><circle cx="34.5" cy="98.2" r="9.2" fill="url(#ac)"/><path fill="none" stroke="#cfc8ba" stroke-width="1.300" stroke-linecap="round" d="M30.9 99.2a4 4 0 1 1 4.600 3.400a2 2 0 0 1-1.500-2.600"/><circle cx="25.1" cy="91.6" r="9.2" fill="url(#ac)"/><path fill="none" stroke="#cfc8ba" stroke-width="1.300" stroke-linecap="round" d="M21.5 92.6a4 4 0 1 1 4.600 3.400a2 2 0 0 1-1.500-2.600"/><circle cx="19.5" cy="83.3" r="9.2" fill="url(#ac)"/><path fill="none" stroke="#cfc8ba" stroke-width="1.300" stroke-linecap="round" d="M15.9 84.3a4 4 0 1 1 4.600 3.400a2 2 0 0 1-1.500-2.600"/><circle cx="18.1" cy="74.2" r="9.2" fill="url(#ac)"/><path fill="none" stroke="#cfc8ba" stroke-width="1.300" stroke-linecap="round" d="M14.5 75.2a4 4 0 1 1 4.600 3.400a2 2 0 0 1-1.500-2.600"/><circle cx="85.1" cy="84.8" r="9.5" fill="url(#ac)"/><path fill="none" stroke="#cfc8ba" stroke-width="1.300" stroke-linecap="round" d="M81.5 85.8a4 4 0 1 1 4.600 3.400a2 2 0 0 1-1.500-2.600"/><circle cx="79.3" cy="92.8" r="9.5" fill="url(#ac)"/><path fill="none" stroke="#cfc8ba" stroke-width="1.300" stroke-linecap="round" d="M75.7 93.8a4 4 0 1 1 4.600 3.400a2 2 0 0 1-1.500-2.600"/><circle cx="70.5" cy="98.1" r="9.5" fill="url(#ac)"/><path fill="none" stroke="#cfc8ba" stroke-width="1.300" stroke-linecap="round" d="M66.9 99.1a4 4 0 1 1 4.600 3.400a2 2 0 0 1-1.500-2.600"/><circle cx="60" cy="100" r="9.5" fill="url(#ac)"/><path fill="none" stroke="#cfc8ba" stroke-width="1.300" stroke-linecap="round" d="M56.4 101a4 4 0 1 1 4.600 3.400a2 2 0 0 1-1.500-2.600"/><circle cx="49.5" cy="98.1" r="9.5" fill="url(#ac)"/><path fill="none" stroke="#cfc8ba" stroke-width="1.300" stroke-linecap="round" d="M45.9 99.1a4 4 0 1 1 4.600 3.400a2 2 0 0 1-1.500-2.600"/><circle cx="40.7" cy="92.8" r="9.5" fill="url(#ac)"/><path fill="none" stroke="#cfc8ba" stroke-width="1.300" stroke-linecap="round" d="M37.1 93.8a4 4 0 1 1 4.600 3.400a2 2 0 0 1-1.500-2.600"/><circle cx="34.9" cy="84.8" r="9.5" fill="url(#ac)"/><path fill="none" stroke="#cfc8ba" stroke-width="1.300" stroke-linecap="round" d="M31.3 85.8a4 4 0 1 1 4.600 3.400a2 2 0 0 1-1.500-2.600"/><path fill="url(#ag)" d="M19 50C13.500 36 12.500 20 16 9.500 17 6.500 20 6 22.500 7.500 32.500 13 42 21 48 31Z"/><path fill="#d49aa3" d="M24 41C20 32 19 23 20.500 15.500 28 19.500 35 26 39.500 33Z"/><g transform="matrix(-1 0 0 1 120 0)"><path fill="url(#ag)" d="M19 50C13.500 36 12.500 20 16 9.500 17 6.500 20 6 22.500 7.500 32.500 13 42 21 48 31Z"/><path fill="#d49aa3" d="M24 41C20 32 19 23 20.500 15.500 28 19.500 35 26 39.500 33Z"/></g><circle cx="17" cy="66" r="10" fill="url(#ag)"/><circle cx="19" cy="76" r="9" fill="url(#ag)"/><circle cx="26" cy="84" r="8.5" fill="url(#ag)"/><circle cx="103" cy="66" r="10" fill="url(#ag)"/><circle cx="101" cy="76" r="9" fill="url(#ag)"/><circle cx="94" cy="84" r="8.5" fill="url(#ag)"/><path fill="url(#ag)" d="M60 25C85 25 104 41 104 62 104 82 86 95 60 95S16 82 16 62C16 41 35 25 60 25Z"/><ellipse cx="46" cy="39" rx="24" ry="11" fill="url(#as)"/><path fill="none" stroke="#c6c8d0" stroke-width="1.700" stroke-linecap="round" opacity=".9" d="M50 35a3.200 3.200 0 1 1 3.700 2.700a1.600 1.600 0 0 1-1.200-2"/><path fill="none" stroke="#c6c8d0" stroke-width="1.700" stroke-linecap="round" opacity=".9" d="M57.5 32.5a3.200 3.200 0 1 1 3.700 2.700a1.600 1.600 0 0 1-1.200-2"/><path fill="none" stroke="#c6c8d0" stroke-width="1.700" stroke-linecap="round" opacity=".9" d="M65 35a3.200 3.200 0 1 1 3.700 2.700a1.600 1.600 0 0 1-1.200-2"/><path fill="none" stroke="#c6c8d0" stroke-width="1.700" stroke-linecap="round" opacity=".9" d="M53.5 41.5a3.200 3.200 0 1 1 3.700 2.700a1.600 1.600 0 0 1-1.200-2"/><path fill="none" stroke="#c6c8d0" stroke-width="1.700" stroke-linecap="round" opacity=".9" d="M61.5 40.5a3.200 3.200 0 1 1 3.700 2.700a1.600 1.600 0 0 1-1.200-2"/><ellipse cx="24.500" cy="77" rx="9" ry="6" fill="url(#ap)"/><ellipse cx="95.500" cy="77" rx="9" ry="6" fill="url(#ap)"/><ellipse cx="38" cy="62.500" rx="11.600" ry="11" fill="#3b3a43"/><circle cx="38" cy="62.500" r="9.900" fill="url(#ae)"/><circle cx="38" cy="62.500" r="9.900" fill="none" stroke="#7f8f22" stroke-width="1" opacity=".6"/><ellipse cx="38.8" cy="62.500" rx="6" ry="7.600" fill="#121015"/><ellipse cx="41" cy="58.300" rx="3.100" ry="2.800" fill="#fff"/><circle cx="34.4" cy="67" r="1.400" fill="#fff" opacity=".75"/><ellipse cx="82" cy="62.500" rx="11.600" ry="11" fill="#3b3a43"/><circle cx="82" cy="62.500" r="9.900" fill="url(#ae)"/><circle cx="82" cy="62.500" r="9.900" fill="none" stroke="#7f8f22" stroke-width="1" opacity=".6"/><ellipse cx="81.2" cy="62.500" rx="6" ry="7.600" fill="#121015"/><ellipse cx="85" cy="58.300" rx="3.100" ry="2.800" fill="#fff"/><circle cx="78.4" cy="67" r="1.400" fill="#fff" opacity=".75"/><ellipse cx="70.500" cy="83" rx="11" ry="7.800" fill="#c4c5cc"/><path fill="url(#ac)" d="M60.500 76C55 74 51.500 70.500 49.800 66.500 48.200 71 45 74 40.500 76.500 42.500 77 43.500 77.600 44.200 78.600 42.600 80.500 42 82.500 42.200 85 43.500 84.500 44.800 84.600 46 85.200 47.500 90 52 92 56 91.200 59.500 90.400 61 87 60.500 83Z"/><path fill="#4d3f47" d="M54 75.200c3.600-1.700 8.400-1.700 12 0 .7 3-3.300 6-6 6s-6.700-3-6-6Z"/><ellipse cx="58" cy="76.300" rx="2" ry=".8" fill="#fff" opacity=".5"/><path fill="none" stroke="#4d3f47" stroke-width="2" stroke-linecap="round" d="M60 81v3c-1.600 3.300-5.800 3.900-8.600 2M60 84c1.600 3.300 5.800 3.900 8.600 2"/></svg>';
const need=z=>key!=null?0:z<14.55?950:z<15.1?(flat?600:450):z<15.5?300:0;
let queued=0;
function declutter(){if(queued)return;queued=requestAnimationFrame(()=>{queued=0;
 const z=map.getZoom(),near=z>=15.3,min=need(z),CW=map.getContainer().clientWidth,boxes=(wide()?['#side','#tools']:picked?['#title','#sheet']:['#title','#news','#tools','#dock',...($('#add')?['#add']:[])]).map(q=>$(q).getBoundingClientRect()).map(r=>[r.left,r.top,r.right,r.bottom]),hit=a=>a[0]<3||a[2]>CW-3||boxes.some(b=>a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1]);
 const shown=new Set(),size=l=>l.s??=[l.el.offsetWidth||40,l.el.offsetHeight||26];
 /* 3D에서는 가장 높은 동 위로 이름표를 띄우고 가는 선으로 잇는다 */
 const lift=l=>{const ys=feat[l.p.id].ring.map(q=>map.project(q).y),h=Math.max(...ys)-Math.min(...ys);return h<34?h/2+4:0}; /* 작은 시설은 이름이 구역을 덮지 않게 위로 */
 const spot=l=>{const g=map.project(l.at);if(!C||C.up()<.02||l.geo||l.stn||l.p&&l.p.type==='철도')return [g.x,g.y-(l.fac?lift(l):0),0,g];
  const t=l.home?C.tip(null,[0,0],96):C.tip((l.ps?l.ps.reduce((a,b)=>high(b)>high(a)?b:a):l.p).id,M(l.at),12);return t?[t[0],t[1]-size(l)[1]/2-(l.home?38:24)*C.up(),1,g]:[g.x,g.y,0,g]};
 const box=l=>{const[x,y,u,g]=spot(l),[w,h]=size(l);l.o=[x-g.x,y-g.y,u];return l.stn?(l.rst&&z<15.6?[g.x-5,g.y-5,g.x+5,g.y+5]:[g.x-9,g.y-10,g.x-9+w,g.y+10]):[x-w/2-2,y-h/2-1,x+w/2+2,y+h/2+(l.home?(u?56:0):1)]};
 const vis=(l,s)=>{l.el.classList.toggle('hide',!s);if(l.el.tagName==='BUTTON')l.el.tabIndex=s?0:-1;if(s)shown.add(l);if(l.m&&l.o&&(l.o[2]||l.up||l.fac)){l.m.setOffset([l.o[0],l.o[1]]);l.el.classList.toggle('up',!!l.o[2]);l.up=l.o[2]}};
 const lone=picked&&!wide();
 for(const l of labs)if(l.home){const b=box(l),s=!hit(b);if(!l.o[2])b[1]-=42;if(s)boxes.push(b);vis(l,s)}
 /* 도서관, 문화체육센터, 출렁다리는 첫 화면에서 늘 이름이 보이게: 화면 밖이면 가장자리에 */
 const area=[wide()?PANEL+20:0,CW],HH=map.getContainer().clientHeight,low=wide()?HH-150:$('#dock').getBoundingClientRect().top-30;
 for(const e of edges){const q=map.project(e.at),lab=labs.find(l=>l.p===e.p&&!l.pin),w=e.el.offsetWidth||110,left=q.x<(area[0]+area[1])/2;
  const m=lab?size(lab)[0]/2:40,under=q.y>(wide()?low+110:$('#dock').getBoundingClientRect().top),seen=lab&&under&&!picked&&!hit(box(lab)),out=!seen&&(under||q.x<area[0]+m+3||q.x>area[1]-m-3);if(lab)lab.keep=seen?1:0;let s=ok(e.p)&&!picked&&z<15.7&&out,y=Math.max(110,Math.min(low,q.y));
  if(s){const x=left?area[0]+(wide()?6:8):area[1]-w-8,at=t=>[x-2,t-18,x+w+2,t+18];let k=0;while(k<30&&boxes.some(b=>{const a=at(y);return a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1]}))y=Math.max(110,Math.min(low,q.y))+(++k%2?1:-1)*Math.ceil(k/2)*14;
   if(k>=30||y<60||y>low+(wide()?90:0))s=false;else{e.el.style.transform=`translate(${Math.round(x)}px,${Math.round(y-15)}px)`;boxes.push(at(y))}}
  e.el.classList.toggle('left',left);e.el.classList.toggle('down',under&&q.x>area[0]&&q.x<area[1]);e.el.classList.toggle('hide',!s);e.el.tabIndex=s?0:-1}
 const live=l=>l.ps?l.ps.some(ok):ok(l.p);
 for(const l of labs.filter(l=>(l.p||l.ps)&&!l.pin).sort((a,b)=>(b.keep||0)-(a.keep||0)||b.size-a.size)){
  const b=box(l);let s=live(l)&&(l.size>=min||l.p&&!l.p.group)&&!(l.p&&l.p.id===picked)&&(!lone||picked==='dbt'&&!!l.p&&/^m(8|10)$/.test(l.p.id));
  if(l.ps&&near||l.p&&l.p.group&&!near)s=false;
  if(s&&hit(b))s=false;if(s)boxes.push(b);vis(l,s)}
 for(const l of labs)if(l.stn){const b=box(l);l.el.classList.toggle('mute',!!l.rst&&z<15.6);const s=l.rst?true:!hit(b);if(s)boxes.push(b);vis(l,s)}
 for(const l of labs)if(l.geo){const b=box(l),s=(l.dbt?picked==='dbt'||z>=15.3&&!lone:(!l.road||flat&&z>14.9)&&!lone)&&ok(l.dbt?byId.dbt:{s:key,type:key})&&!hit(b);if(s)boxes.push(b);vis(l,s)}
 for(const l of labs)if(l.pin){box(l);vis(l,ok(l.p)&&!lone&&l.p.id!==picked&&![...shown].some(x=>x.p===l.p||x.ps&&x.ps.includes(l.p)))}
})}
const high=p=>p.hi??=parseInt((String(p.floors||'').match(/(\d+)층/)||[])[1])||p.households/50||1;

const fs=(id,st)=>{map.setFeatureState({source:feat[id].src||'zones',id:feat[id].n},st);if(id==='dbt')for(const s of['park','trees'])map.setFeatureState({source:s,id:1},st)};
const PANEL=386;
const pad=(k=24)=>wide()?{top:k+16,left:PANEL+k,right:k+60,bottom:k+20}:{top:92,left:k,right:k,bottom:$('#dock').offsetHeight+34+k/2};
const bounds=ps=>{const b=new maplibregl.LngLatBounds();ps.forEach(p=>feat[p.id].ring.forEach(q=>b.extend(q)));return b};
const TILT=50,TURN=24,calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
function fit(ps,maxZoom=16){const b=bounds(ps);if(b.isEmpty())return;const q=pad(wide()?50:26),c=map.cameraForBounds(b,{padding:q,maxZoom,bearing:flat?0:map.getBearing()});if(c)map.easeTo({center:b.getCenter(),zoom:Math.min(maxZoom,c.zoom+(flat?0:.35)),pitch:flat?0:TILT,bearing:flat?0:map.getBearing(),offset:[(q.left-q.right)/2,(q.top-q.bottom)/2],padding:{top:0,left:0,right:0,bottom:0},duration:900})}
/* 첫 화면: 바탕이 빈 곳 없이 화면을 채우도록 */
function home(){const el=map.getContainer(),W=el.clientWidth-(wide()?PANEL:0),H=el.clientHeight,k=512/360,la=Math.cos(37.587*Math.PI/180);
 const zh=Math.log2((H*(wide()?1:.93))*la/((EDGE[3]-EDGE[1])*k)),zw=Math.log2(W/((EDGE[2]-EDGE[0])*k)),padding=wide()?{left:PANEL,top:0,right:0,bottom:0}:{top:0,bottom:flat?0:60,left:0,right:0};
 return flat?{center:wide()?[127.0838,37.5872]:[127.0853,37.5868],zoom:wide()?Math.max(zh,Math.min(zw,zh+.55)):Math.max(zh,zw),pitch:0,bearing:0,padding}
 :{center:wide()?[127.0858,37.5856]:[127.0851,37.5851],zoom:(wide()?14.95:14.82)+Math.log2(H/844)*.8,pitch:TILT,bearing:TURN,padding}}
function all(anim){const o=home();anim?map.easeTo({...o,duration:900}):map.jumpTo(o)}
function look(f,go=true,ms=1100){if(!C)f=true;const was=flat;flat=f;document.querySelectorAll('#dim button').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.v==='2d')===flat));document.body.classList.toggle('is-3d',!flat);
 if(was!==flat)paint();if(go){if(picked)aim(picked);else map.easeTo({...home(),...(was===flat?{}:{duration:ms})})}declutter()}

const when=(t,x,did)=>{if(!x&&did)return `<div class="no"><span>${t}</span><strong>${did}</strong><em>날짜 미확인</em></div>`;if(!x)return `<div class="no"><span>${t}</span><strong>미정</strong><em>발표 없음</em></div>`;
 const k={off:'공식',tgt:'목표',est:'민간 추정'}[x.kind]||'';const by=x.kind==='off'?x.by:x.by.replace(/ 목표$/,'');
 const v=esc(x.v).replace(/^(\d{4}년) (\d+월|[상하]반기)$/,'$1<br>$2');const u=link(x.url);
 return `<${u?`a href="${u}" target="_blank" rel="noopener"`:'div'} class="${x.kind}"><span>${t}</span><strong>${v}</strong><em><b>${k}</b>${esc(by)}</em></${u?'a':'div'}>`};

const srcs=p=>{const g=[['철거',p.demolition],['착공',p.start],[p.type==='철도'?'개통':'준공',p.completion],['시공사',p.contractor]].filter(x=>x[1]&&link(x[1].url)&&(x[0]!=='시공사'||p.contractor.name)),m=new Map();
 g.forEach(([t,x])=>m.set(x.url,[...(m.get(x.url)||[]),t]));
 const a=[...m].map(([u,t])=>`<a href="${esc(u)}" target="_blank" rel="noopener">${t.join('·')} ${esc(src(u))}</a>`);
 return (a.length?`<p class="src">출처 ${a.join('')}</p>`:'')+(link(p.est)?`<p class="src">예상 일정은 <a href="${link(p.est)}" target="_blank" rel="noopener">재개발닷컴에서 보기</a></p>`:'')};
const eun=w=>w+(/[거가]$/.test(w)?'는':'은');
function dates(p){const i=p.steps.indexOf('착공'),on=i>=0&&p.done>i,rl=p.type==='철도';
 const a=[!rl&&!p.skip&&['철거',on||p.type==='시설'||p.civic?'철거':'철거 예상',p.demolition,on&&'완료'],['착공',on?'착공':rl?'착공 목표':'착공 예상',p.start,on&&'공사 중'],[rl?'개통':'준공',rl?'개통 목표':'준공 예상',p.completion]].filter(Boolean);
 const has=a.filter(x=>x[2]||x[3]),no=a.filter(x=>!x[2]&&!x[3]).map(x=>x[0]);
 return (has.length?`<div class="dates n${has.length}">${has.map(x=>when(x[1],x[2],x[3])).join('')}</div>`:'')+(no.length?`<p class="nodate">${eun(no.join('·'))} 아직 발표 전이에요.</p>`:'')}
const M=q=>[(q[0]-HOME[0])*88230,(q[1]-HOME[1])*110950];
function far(p){const r=feat[p.id].ring.map(M);let d=1e9;for(let i=1;i<r.length;i++){const a=r[i-1],b=r[i],vx=b[0]-a[0],vy=b[1]-a[1],t=Math.max(0,Math.min(1,-(a[0]*vx+a[1]*vy)/(vx*vx+vy*vy||1)));d=Math.min(d,Math.hypot(a[0]+t*vx,a[1]+t*vy))}return d}
const dist=d=>d<1000?Math.max(50,Math.round(d/50)*50)+'m':(d/1000).toFixed(1)+'km';
/* 이미 분양한 단지: 평형별 최고 분양가와 1순위 경쟁률 */
const won=m=>`${Math.floor(m/1e4)}억${m%1e4?' '+num(m%1e4)+'만':''}`;
let unit='py';
const size=(r,u=unit)=>{if(u!=='py'||!r.s)return r.t;const q=r.s.map(v=>Math.round(v/3.305785)),k=[...new Set(q)];return k.join('~')+'평'+r.t.replace(/^[\d.~]+㎡/,'')};
const unitTo=u=>{unit=u;body.querySelectorAll('#unit button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.u===u));const s=byId[picked]?.sale;if(!s)return;$('#size-h').textContent=u==='py'?'평형':'전용면적';body.querySelectorAll('.sale tbody th').forEach((h,i)=>h.textContent=size(s.rows[i]))};
const sale=p=>{const s=p.sale;if(!s)return '';const u=link(s.url),low=s.rows.some(r=>r.r<1);
 return `<div class="saleh"><h3>분양가와 경쟁률</h3><div class="seg" id="unit" role="group" aria-label="크기 단위"><button type="button" data-u="py" aria-pressed="${unit==='py'}">평</button><button type="button" data-u="m2" aria-pressed="${unit==='m2'}">㎡</button></div></div><table class="sale"><thead><tr><th scope="col" id="size-h">${unit==='py'?'평형':'전용면적'}</th><th scope="col">세대</th><th scope="col">최고 분양가</th><th scope="col">1순위</th></tr></thead><tbody>${s.rows.map(r=>`<tr><th scope="row">${esc(size(r))}</th><td>${num(r.n)}</td><td>${won(r.p)}</td><td${r.r<1?' class="low"':''}>${(Math.round(r.r*10)/10).toFixed(1)}<small>대 1</small></td></tr>`).join('')}</tbody></table>`+
 `<p class="nodate">평형은 공급면적, ㎡는 전용면적 기준이에요. 첫 분양 때 값이고 분양가는 크기별로 가장 비싼 집 기준이고, 경쟁률은 1순위 신청을 모집 세대수로 나눴어요.${low?' 1보다 작으면 신청이 모자랐다는 뜻이에요.':''}${s.special?` 특별공급 ${num(s.special[0])}세대에는 ${num(s.special[1])}건이 들어왔어요.`:''}</p><p class="src">${u?`<a href="${u}" target="_blank" rel="noopener">${esc(src(s.url))}</a>`:''}공고 ${day(s.notice)} · 1순위 ${day(s.first)}</p>`};
function card(p){const c=p.contractor,n=fresh[p.id],line=p.type==='철도',v=(t,x,did)=>`<div><dt>${t}${x&&x.kind==='tgt'?' 목표':x&&x.kind==='est'?' 추정':''}</dt><dd${x||did?'':' class="none"'}>${x?esc(x.v):did||'발표 전'}</dd></div>`,i=p.steps.indexOf('착공'),on=i>=0&&p.done>i;
 const facts=[['세대수',p.households&&num(p.households)+'세대'],['층수',p.floors],['임대',p.rental&&num(p.rental)+'세대'],['동수',p.buildings&&p.buildings+'개 동'],['면적',p.area&&num(p.area)+'㎡'],...(p.facts||[])].filter(f=>f[1]);
 const imgs=p.images||[],who=c.name||(c.state==='none'&&p.type!=='시설'&&!line?'미선정':p.type==='시설'&&on?'확인 안 됨':'발표 전');
 return `<div class="in" style="--c:${duo('stage',p.s)};--k:${duo('type',p.type)}"><div id="peek"><div class="head"><div><p class="kind"><i></i>${esc(KIND[p.id]||LONG[p.type])}</p><h2 id="sheet-name">${esc(p.name).replace(/·/g,"\u2060·")}</h2><p class="addr">${p.id==='mml'?'아이파크 앞을 지나는 새 경전철':`아이파크에서 직선 약 ${dist(p.d)}`}</p></div>${imgs[0]?`<button type="button" class="thumb" id="thumb-img" aria-label="조감도 크게 보기"><img src="${esc(imgs[0].f)}" alt=""></button>`:''}</div>`+
 `<div class="now"><h3>${esc(p.now)}</h3><div class="bar" role="img" aria-label="${p.steps.length}단계 중 ${p.done}단계 완료">${p.steps.map((_,i)=>`<i${i<p.done?' class="y"':''}></i>`).join('')}</div><div class="ends"><span><b>${esc(p.steps[p.done-1]||'')}</b> 완료</span>${p.steps[p.done]?`<span>다음 ${esc(p.steps[p.done])}</span>`:''}</div></div>`+(p.id==='dbt'?'<p class="keys"><span class="tun">지하 터널</span><span class="park">공원이 될 자리</span></p>':'')+
 `<dl class="trio">${v('착공',p.start,on&&'공사 중')}${v(line?'개통':'준공',p.completion)}<div><dt>시공사</dt><dd${c.name?'':' class="none"'}>${esc(who)}</dd></div></dl></div>`+
 (n?n.map(x=>{const u=link(x.u);return `<${u?`a href="${u}" target="_blank" rel="noopener"`:'div'} class="fresh"><i class="dot"></i><span>${esc(x.t)}<small>${md(x.d)} 소식</small></span></${u?'a':'div'}>`}).join(''):'')+
 (imgs.length?`<div class="hero" id="hero"><div class="reel">${imgs.map(i=>`<figure><img src="${esc(i.f)}" alt="${esc(p.name)} ${esc(i.cap)}" draggable="false"><figcaption>${esc(i.cap)}</figcaption></figure>`).join('')}</div>${imgs.length>1?`<div class="pages" aria-hidden="true">${imgs.map((_,i)=>`<i${i?'':' class="on"'}></i>`).join('')}</div>`:''}</div>`:'')+
 `<h3 class="t">일정</h3>`+dates(p)+(c.status?`<p class="nodate">시공사 ${c.name?esc(c.name)+' ':''}· ${esc(c.status)}${c.date?' · '+day(c.date):''}</p>`:'')+srcs(p)+sale(p)+
 (facts.length?`<dl class="facts">${facts.map(f=>`<div><dt>${f[0]}</dt><dd>${esc(f[1])}</dd></div>`).join('')}</dl>`:'')+
 (p.subs?`<ul class="subs">${p.subs.map(s=>`<li><b>${esc(s[0])}</b> ${num(s[1])}세대</li>`).join('')}</ul>`:'')+
 `<dl class="nxt"><dt>앞으로</dt><dd>${esc(p.next)}</dd><dt>${line?'구간':'위치'}</dt><dd>${esc(p.addr)}${p.group?'<br>'+esc(p.group):''}</dd></dl>`+(p.note?`<p class="note">${esc(p.note)}</p>`:'')+
 `<div class="log"><h3>진행 기록</h3>${p.history.map(h=>{const u=link(h.u);return u?`<a href="${u}" target="_blank" rel="noopener"><time>${day(h.d)}</time><span>${esc(h.t)}<small>${esc(src(h.u))}</small></span></a>`:`<div><time>${day(h.d)}</time><span>${esc(h.t)}</span></div>`}).join('')}</div>`+
 `<p class="foot">${md(p.checked)}에 확인했어요. 기록을 누르면 출처가 열려요.${line?'':' 경계와 3D 건물은 위치도와 조감도를 보고 어림한 거라 실제와 달라요.'}</p></div>`}
function list(){const by=view==='stage'?[3,2,1,0]:TYPES;return by.map(g=>{const ps=data.projects.filter(p=>(view==='stage'?p.s:p.type)===g&&ok(p)).sort((a,b)=>a.d-b.d);return ps.length?`<section style="--c:${duo(view,g)}"><h3><i></i>${view==='stage'?STAGES[g]:LONG[g]}<span>${ps.length}</span></h3>${ps.map(p=>`<button type="button" data-id="${esc(p.id)}"><b>${fresh[p.id]?'<i class="dot"></i>':''}${esc(p.name)}</b><span>${esc(p.now)}</span><small>${p.id==='mml'?'아이파크 앞을 지나요':'아이파크에서 '+dist(p.d)}</small>${p.images[0]?`<img src="${esc(p.images[0].f)}" alt="" loading="lazy">`:''}</button>`).join('')}</section>`:''}).join('')+`<p class="foot">경계와 3D 건물은 위치도와 조감도를 보고 어림한 거라 실제와 달라요. 지도 자료 © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>, <a href="https://docs.overturemaps.org/attribution/" target="_blank" rel="noopener">Overture Maps</a></p>`}

const sheet=$('#sheet'),body=$('#body');
let detent='mid';
const midH=()=>{const k=$('#peek');return Math.min(innerHeight*.72,k?k.offsetHeight+44:innerHeight*.6)},mid=()=>Math.max(0,sheet.offsetHeight-midH());
function rest(d){detent=d;sheet.classList.toggle('full',d==='full');sheet.style.setProperty('--y',d==='full'?'0px':mid()+'px');if(d!=='full')body.scrollTop=0}
function show(html,plain){body.innerHTML=html;body.scrollTop=0;sheet.classList.toggle('plain',plain);sheet.inert=false;sheet.setAttribute('aria-hidden','false');sheet.classList.add('open');document.body.classList.add('has-sheet');rest('mid');
 const r=body.querySelector('.reel');if(r)r.onscroll=()=>{const i=Math.round(r.scrollLeft/r.clientWidth);body.querySelectorAll('.pages i').forEach((e,j)=>e.classList.toggle('on',i===j))};const t=$('#thumb-img');if(t)t.onclick=()=>{rest('full');const h=$('#hero');setTimeout(()=>body.scrollTo({top:h.offsetTop-20,behavior:calm()?'auto':'smooth'}),wide()?0:260)}}
function pick(id){if(picked)fs(picked,{sel:false});picked=id;if(id)fs(id,{sel:true});paint();if(C)C.sign(null);declutter()}
const lum=c=>[1,3,5].reduce((a,i,k)=>a+parseInt(c.slice(i,i+2),16)/255*[.3,.59,.11][k],0);
const core=p=>{if(!C||flat||p.type==='철도')return null;const r=feat[p.id].ring.map(M);let a=0;r.forEach((q,i)=>{const n=r[(i+1)%r.length];a+=q[0]*n[1]-n[0]*q[1]});return C.body(p.id,Math.abs(a/2))};
const span=p=>{const r=feat[p.id].ring.map(M),f=i=>Math.max(...r.map(q=>q[i]))-Math.min(...r.map(q=>q[i]));return Math.max(f(0),f(1))};
const back=q=>[HOME[0]+q[0]/88230,HOME[1]+q[1]/110950];
function plate(p){if(!C||flat||p.type==='철도')return;const r=core(p)||feat[p.id].ring.map(M),c=core(p)?[(r[0][0]+r[2][0])/2,(r[0][1]+r[2][1])/2]:M(feat[p.id].c),w=Math.max(...r.map(q=>q[0]))-Math.min(...r.map(q=>q[0])),color=tone(p);
 C.sign({name:p.label,sub:[p.floors,p.households&&num(p.households)+'세대'].filter(Boolean).join('  '),color,ink:lum(color)>.62?'#14203c':'#ffffff',ring:r,at:c,width:Math.max(span(p)<120?84:130,Math.min(270,w*.85)),bearing:map.getBearing(),gap:span(p)<120?26:0})}
function aim(id){const p=byId[id],r=core(p),b=r?r.reduce((b,q)=>b.extend(back(q)),new maplibregl.LngLatBounds()):bounds([p]),H=innerHeight,top=wide()?0:50,bot=wide()?0:midH(),side=wide()?PANEL:0,up=flat?0:Math.min(120,high(p)*1.4),room=H-top-bot;
 const cam=map.cameraForBounds(b,{bearing:flat?0:map.getBearing(),padding:{top:top+(flat?40:Math.min(34+up*.35,room*.2)),bottom:bot+(flat?30:Math.min(52,room*.15)),left:side+(wide()?90:24),right:wide()?110:24},maxZoom:r||span(p)<120?17.1:wide()?16.5:16.1});
 if(cam)map.easeTo({center:b.getCenter(),zoom:cam.zoom,pitch:flat?0:54,bearing:flat?0:map.getBearing(),offset:[side/2,(top+H-bot)/2-H/2+(flat?0:up*.22-16)],padding:{top:0,left:0,right:0,bottom:0},duration:950});setTimeout(()=>picked===id&&plate(p),30)}
function open(id){const p=byId[id];if(!p)return;pick(id);show(card(p),true);aim(id);try{history.replaceState(null,'','#'+id)}catch{}}
function hideSheet(){sheet.classList.remove('open','drag');sheet.inert=true;sheet.setAttribute('aria-hidden','true');document.body.classList.remove('has-sheet')}
function close(){if(!sheet.classList.contains('open'))return;const had=picked;hideSheet();if(had){pick(null);map.easeTo({zoom:Math.min(map.getZoom(),15.4),duration:500});try{history.replaceState(null,'',location.pathname+location.search)}catch{}}}
const plain=(t,html)=>{if(picked)pick(null);show(`<div class="in"><h2 id="sheet-name">${t}</h2>${html}</div>`,true)};
function feed(){plain('새 소식',`<div class="feed">${live().map(c=>`<button type="button" data-id="${esc(c.id)}"><b>${esc(byId[c.id].name)}</b><time>${md(c.d)}</time><span>${esc(c.t)}</span></button>`).join('')}</div><p class="foot">매일 확인해서 새 소식이 있는 구역은 지도에 빨간 점으로 ${data.flagDays}일 동안 표시해요.</p>`)}
function listing(){plain(key==null?'가까운 사업':view==='stage'?STAGES[key]:LONG[key],`<div class="list">${list()}</div>`);rest('full')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(b)open(b.dataset.id);const u=e.target.closest('#unit button');if(u)unitTo(u.dataset.u)});$('#more').onclick=listing;
$('#close').onclick=close;$('#news').onclick=feed;
addEventListener('keydown',e=>e.key==='Escape'&&close());

{let y0,x0,base,on=0,v=0,last,t0;
 sheet.addEventListener('touchstart',e=>{if(wide())return;y0=last=e.touches[0].clientY;x0=e.touches[0].clientX;t0=e.timeStamp;base=detent==='full'?0:mid();on=0;v=0},{passive:true});
 sheet.addEventListener('touchmove',e=>{if(wide()||y0==null)return;const y=e.touches[0].clientY,dy=y-y0,dx=e.touches[0].clientX-x0;
  if(!on){if(Math.abs(dx)>Math.abs(dy)&&Math.abs(dx)>6){y0=null;return}if(Math.abs(dy)<6)return;if(detent==='full'&&(body.scrollTop>0||dy<0)){y0=null;return}on=1;sheet.classList.add('drag')}
  e.preventDefault();const dt=Math.max(1,e.timeStamp-t0);v=.6*v+.4*(y-last)/dt;last=y;t0=e.timeStamp;sheet.style.setProperty('--y',Math.max(0,base+dy)+'px')},{passive:false});
 const end=()=>{if(!on){y0=null;return}on=0;y0=null;sheet.classList.remove('drag');const y=parseFloat(sheet.style.getPropertyValue('--y')),m=mid();
  if(y>m+90||(v>.6&&y>m))close();else rest(v<-.3?'full':v>.3?'mid':y<m/2?'full':'mid')};
 sheet.addEventListener('touchend',end);sheet.addEventListener('touchcancel',end);
 sheet.addEventListener('wheel',e=>{if(!wide()&&detent==='mid'&&e.deltaY>0)rest('full')},{passive:true});
 sheet.addEventListener('focusin',e=>{if(!wide()&&detent==='mid'&&e.target.matches(':focus-visible')&&e.target.closest('.log'))rest('full')});
}

const today=()=>{const d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())};
const live=()=>data.changes.filter(c=>byId[c.id]&&(today()-Date.parse(c.at+'T00:00:00Z'))/864e5<data.flagDays).sort((a,b)=>b.d<a.d?-1:1);

/* 아래 판: 진행 현황(한 색의 농도)과 사업 종류(색깔별)를 바꿔 보고, 칸을 누르거나 밀어서 골라 본다 */
function legend(){const tr=$('#cells'),ks=view==='stage'?STAGES.map((_,i)=>i):TYPES;tr.className=view;tr.innerHTML='<i id="thumb"></i>'+ks.map(k=>`<button type="button" aria-pressed="false" style="--c:${duo(view,k)}"><i></i><b>${data.projects.filter(p=>(view==='stage'?p.s:p.type)===k).length}</b><span>${view==='stage'?STAGES[k]:NAMES[k]}</span></button>`).join('');tr.ks=ks}
function panel(){const tr=$('#cells');let from=null,moved=false,p0=null;
 const at=e=>{const r=tr.getBoundingClientRect(),n=tr.ks.length,rows=n/4,c=Math.max(0,Math.min(3,Math.floor((e.clientX-r.left)/r.width*4))),w=Math.max(0,Math.min(rows-1,Math.floor((e.clientY-r.top)/r.height*rows)));return tr.ks[w*4+c]};
 tr.addEventListener('pointerdown',e=>{if(e.button)return;from=key;moved=false;p0=[e.clientX,e.clientY];try{tr.setPointerCapture(e.pointerId)}catch{}set(at(e))});
 tr.addEventListener('pointermove',e=>{if(!p0)return;if(Math.hypot(e.clientX-p0[0],e.clientY-p0[1])>8)moved=true;if(moved)set(at(e))});
 tr.addEventListener('pointerup',e=>{if(!p0)return;p0=null;if(!moved&&from===at(e))set(null);frame()});tr.addEventListener('pointercancel',()=>{if(p0){p0=null;frame()}});
 tr.addEventListener('click',e=>{if(e.detail)return;const b=e.target.closest('button');if(b){const k=tr.ks[[...tr.querySelectorAll('button')].indexOf(b)];set(key===k?null:k);frame()}});
 const set=k=>{if(key===k)return;key=k;apply()};
 $('#views').onclick=e=>{const b=e.target.closest('button');if(!b||b.dataset.v===view)return;view=b.dataset.v;const had=key!=null;key=null;document.querySelectorAll('#views button').forEach(x=>x.setAttribute('aria-pressed',x===b));legend();paint();apply();if(picked)plate(byId[picked]);else if(had)all(true)};
 $('#dim').onclick=e=>{const b=e.target.closest('button');if(b)look(b.dataset.v==='2d')};
 legend();apply();const d=$('#dock'),z=()=>document.body.style.setProperty('--dock',d.offsetHeight+'px');z();new ResizeObserver(()=>{z();declutter()}).observe(d)}
function frame(){if(key==null)return picked||all(true);const ps=data.projects.filter(ok);if(ps.length)fit(ps)}
function apply(){if(picked&&!ok(byId[picked]))close();
 data.projects.forEach(p=>fs(p.id,{dim:!ok(p)}));
 const tr=$('#cells'),i=tr.ks.indexOf(key);tr.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
 if(i>=0){tr.style.setProperty('--x',i%4);tr.style.setProperty('--y',Math.floor(i/4))}tr.classList.toggle('on',i>=0);
 $('#more').textContent='목록 '+data.projects.filter(ok).length;$('#list').innerHTML=list();if(C)C.tint();declutter()}

async function start(){
 const get=u=>fetch(u).then(r=>{if(!r.ok)throw new Error(u);return r.json()});
 let base;[data,zones,base,rail]=await Promise.all([fetch('data/projects.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw new Error('data');return r.text()}).then(t=>JSON.parse(window.mapData=t)),get('map/zones.json?v=f2e58f9df0'),get('map/base.json?v=f2e58f9df0'),get('map/rail.json?v=f2e58f9df0')]);
 data.projects.forEach(p=>byId[p.id]=p);
 zones.features=zones.features.filter(f=>byId[f.properties.id]);
 zones.features.forEach(f=>{const id=f.properties.id;Object.assign(f.properties,{s:stageOf(byId[id]),t:byId[id].type});feat[id]={n:f.id,c:f.properties.c,ring:f.geometry.coordinates[0]}});
 rail.features=rail.features.filter(f=>byId[f.properties.id]);rail.features.forEach(f=>feat[f.properties.id]={n:f.id,src:'rail',c:f.properties.c,line:f.geometry.coordinates,ring:f.geometry.coordinates.filter(q=>f.properties.v?q[1]>f.properties.v[0]&&q[1]<f.properties.v[1]:q[0]>127.0735&&q[0]<127.089)});
 data.projects=data.projects.filter(p=>feat[p.id]&&TYPES.includes(p.type));
 data.projects.forEach(p=>{p.s=stageOf(p);p.d=p.id==='mml'?0:far(p)});
 live().forEach(c=>(fresh[c.id]??=[]).push(c));
 $('#checked').textContent=md(data.checked)+' 기준';
 const n=Object.keys(fresh).length;if(n){$('#news span').textContent='새 소식 '+n;$('#news').hidden=false}
 map=new maplibregl.Map({container:'map',attributionControl:false,style:{version:8,sources:{base:{type:'geojson',data:base,tolerance:.2},zones:{type:'geojson',data:zones,tolerance:.1},rail:{type:'geojson',data:{type:'FeatureCollection',features:rail.features},tolerance:.1},park:{type:'geojson',data:byId.dbt&&rail.park||NONE},trees:{type:'geojson',data:byId.dbt&&rail.trees||NONE},fade:{type:'geojson',data:fade()},edge:{type:'geojson',data:{type:'FeatureCollection',features:fade().features.slice(-1)}}},layers:layers(mode())},
  center:[127.0853,37.5834],zoom:14.4,maxZoom:18,maxPitch:60,maxBounds:[[127.0150,37.5500],[127.1405,37.6245]],antialias:true,pixelRatio:Math.min(devicePixelRatio||1,2)});
 all(false);labels();
 map.on('move',declutter);map.on('pitchend',e=>{if(!e.originalEvent)return;const p=map.getPitch();if(flat&&p>12)look(false,false);else if(!flat&&p<8)look(true,false)});map.on('resize',declutter);addEventListener('resize',declutter);declutter();document.fonts?.ready.then(()=>{labs.forEach(l=>l.s=null);declutter()});
 map.on('click',e=>{const t=C&&C.hit(e.point.x,e.point.y);if(t&&ok(byId[t]))return open(t);const f=map.queryRenderedFeatures(e.point,{layers:['z-fill','r-hit','k-park']}).find(f=>ok(byId[f.properties.id]));f?open(f.properties.id):close()});
 let hv=null;const hover=id=>{if(hv!=null)map.setFeatureState({source:'zones',id:hv},{hov:false});hv=id;if(id!=null)map.setFeatureState({source:'zones',id},{hov:true});map.getCanvas().style.cursor=id!=null?'pointer':''};
 map.on('mousemove','r-hit',()=>{if(hv==null)map.getCanvas().style.cursor='pointer'});map.on('mouseleave','r-hit',()=>{if(hv==null)map.getCanvas().style.cursor=''});map.on('mousemove','z-fill',e=>hover(e.features[0].id));map.on('mouseleave','z-fill',()=>hover(null));
 $('#zin').onclick=()=>map.zoomIn();$('#zout').onclick=()=>map.zoomOut();$('#home').onclick=()=>{if(picked||sheet.classList.contains('open'))close();if(key!=null){key=null;apply()}all(true)};
 new MutationObserver(paint).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});matchMedia('(prefers-color-scheme: dark)').addEventListener('change',paint);
 addEventListener('resize',()=>{if(sheet.classList.contains('open'))rest(detent)});
 map.once('load',async()=>{panel();const h=location.hash.slice(1);
  try{const[m,d]=await Promise.all([import('./city.js?v=f2e58f9df0'),get('map/city.json?v=f2e58f9df0')]);C=m.city(map,d,{home:base.features.find(f=>f.properties.k==='ipark')?.geometry.coordinates[0].map(M),get test(){return window.shineAt},picked:()=>picked,state:id=>ok(byId[id])?'on':'off',color:id=>byId[id]?tone(byId[id]):'#fff'});map.addLayer(C.layer);C.theme(mode())}
  catch(e){C=null;$('#dim').hidden=true;console.warn('3D',e)}
  if(byId[h]){look(false,false);if(C)map.jumpTo(home());open(h)}else if(C)look(false,true,calm()?0:1900);
  map.once('idle',()=>window.ready=true)});
 /* 기기 메모리가 모자라 그리기가 끊기면 2D로 이어 간다 */
 map.on('webglcontextlost',()=>{if(!C)return;C=null;try{map.removeLayer('city')}catch{}$('#dim').hidden=true;look(true)});
}
start().catch(()=>{$('#checked').textContent='지도를 불러오지 못했어요. 새로고침해 주세요.'});
}
