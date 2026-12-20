(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={walk:5,sprint:8,crouch:2.7,proneFactor:.75,proneEye:.38,slideEye:.67,jumpShotTime:.6,jumpShotReach:.47,overCoverReach:.36,overCoverRange:.72,overCoverClearance:.085,overCoverHold:1.05,slideTime:.58,slideSpeed:10,tracerTime:.025,acceleration:63,braking:82,eye:1.62,lowEye:.96,lean:.44,stanceSpeed:27,sensitivity:.002,horizontalFov:108,lensBend:.105,aimTime:.13,capacity:30,cooldown:.075,slideBack:.018,slideReturn:.059,reload:1.1,velocity:195,lifetime:1.1},t={capacity:e.capacity,reload:e.reload,aimTime:e.aimTime},n=[{name:`SSG1`,aimHeight:.055,profile:t,color:4384444,depth:.675},{name:`Hi-Capa`,aimHeight:.068,profile:{jumpShot:!0,capacity:20,reload:.85,aimTime:.09},color:15279938,depth:.54},{name:`ESG`,aimHeight:.055,profile:t,color:15347767,depth:.675},{name:`Rush-6`,aimHeight:.047,profile:{capacity:10,reload:1.25,aimTime:.15,cooldown:.46,pellets:6},color:12006949,depth:.66},{name:`ARP-9`,aimHeight:.055,profile:{capacity:30,reload:.95,aimTime:.11,aeg:!0},color:3718648,depth:.61},{name:`AAP-01`,aimHeight:.064,profile:{jumpShot:!0,capacity:20,reload:.85,aimTime:.085},color:9757252,depth:.53},{name:`ARP556`,aimHeight:.055,profile:{capacity:30,reload:1,aimTime:.125,aeg:!0},color:10202036,depth:.69},{name:`AAP-01C`,aimHeight:.064,profile:{jumpShot:!0,capacity:20,reload:.85,aimTime:.085},color:13675377,depth:.55},{name:`SCQB`,aimHeight:.047,profile:{capacity:10,reload:1.25,aimTime:.13,cooldown:.46,pellets:6},color:11495741,depth:.61},{name:`MP5`,aimHeight:.052,profile:{capacity:30,reload:1.08,aimTime:.105,aeg:!0,cooldown:.082},color:5331298,depth:.68},{name:`G17`,aimHeight:.071,profile:{jumpShot:!0,capacity:20,reload:.89,aimTime:.095,cooldown:.086},color:7831174,depth:.55},{name:`AA12`,aimHeight:.046,profile:{capacity:30,reload:1.6,aimTime:.19,cooldown:.23,pellets:3,aeg:!0},color:4475216,depth:.76}];function r(e){return`pellets`in e.profile&&e.profile.pellets?`Shotguns`:`jumpShot`in e.profile&&e.profile.jumpShot?`Pistols`:`Rifles`}function i(t,n){if(t.jumpShot&&(n===`angled`||n===`hpa`))return e.capacity;let r=n===`drum`?15:n===`extended`?10:0;return t.capacity+Math.round(r/(t.pellets??1))}function a({capacity:e,pellets:t}){return t?e+` shots · `+e*t+` BBs`:e+` BBs`}var o=(e,t,n,r)=>({id:e,name:t,url:n,note:r}),s=(e,t,n,r)=>({id:e,name:t,url:n,setup:r}),c=(e,t,...n)=>({key:e,label:t,options:n}),l=`https://pts-steelshop.com/collections/pts-ep-series-magazines-epm1-epm-shock-plates`,u=o(`tracer`,`PRISM Optics Beam C`,`https://www.acetk.com/en/products/brighter-c-1`),d=c(`muzzle`,`Tracer unit · required`,u,o(`bifrost`,`PRISM Optics Spectrum`,`https://www.acetk.com/en/blog/posts/bifros-tracer-unit-overview`),o(`red`,`PRISM Optics Beam R`,`https://www.acetk.com/products/brighter-r-tracer-unit-1`),o(`bt`,`PRISM Optics Spectrum BT`,`https://www.acetk.com/products/bifrost-bt-1-1`)),f=o(`short`,`EPM-X Shift S`,l,`Check seating and feeding with this receiver.`),p=o(`epm`,`EPM-X Core`,`https://pts-steelshop.com/products/pts-epm-aeg`),m=o(`standard`,`EPM-X Shift`,l,`Check seating and feeding with this receiver.`),h=c(`optic`,`Sight`,o(`open`,`Factory sights`),o(`reddot`,`VECTRA Orbit 1×22 GenII`,`https://www.redwolfairsoft.com/vector-optics-maverick-1x22-genii-red-dot-sight-black.html`,`Check rail clearance and mount height.`),o(`rmr`,`VECTRA Arc FA`,`https://www.redwolfairsoft.com/vector-optics-frenzy-fa-1x17x20-red-dot-sight-mrt-aspheric-lens-edc.html`,`Confirm the footprint and a matching rail mount.`)),g=c(`under`,`Accessory rail`,o(`clean`,`No accessory`),o(`light`,`TACT-X Ray 3`,`https://www.redwolfairsoft.com/sotac-x300-flashlight-weapon-light-black.html`,`Check mount and trigger guard clearance.`)),_=`https://jagprecision.com/products/jag-arms-scattergun-ts-gas-shotgun-airsoft-gun-without-side-saddle`,v=`https://laairsoft.com/products/tokyo-marui-5-1-black`,y=`https://www.redwolfairsoft.com/g-g-ssg-1-aeg-rifle-black.html`,b=`#232629`,x=`https://www.redwolfairsoft.com/g-g-arp556-2-0-airsoft-aeg-rifle-black.html`,S=`https://www.redwolfairsoft.com/action-army-aap-01-c-gbb-airsoft-pistol.html`,C=`https://jagprecision.com/products/jag-arms-gas-scattergun-super-cqb-in-black`,w={SSG1:{title:`G&R Tactical SSG-X`,variants:[s(`black`,`G&R Tactical SSG-X · Black`,y,{shell:b,accent:b,trigger:`blade`,mag:`standard`,muzzle:`tracer`}),s(`red`,`SSG-X + G&R Tactical Red Outer Barrel Set`,`https://akiba-airsoft97.com/products/detail/7444`,{shell:b,accent:`#bf2126`,trigger:`blade`,mag:`short`,muzzle:`bifrost`})],slots:[c(`barrel`,`SSG-X muzzle adapter`,o(`adapter`,`G&R Tactical SSG-X 14 mm CCW Adapter`,`https://www.redwolfairsoft.com/g-g-ssg-1-14mm-ccw-muzzle-adaptor.html`)),d,c(`trigger`,`SSG-X trigger`,o(`blade`,`G&R Tactical SSG-X long trigger`,y),o(`flat`,`KINETIC 3D STC`,`https://www.airtechstudios.com/products/speed-trigger-converter-stc-g-g-ssg1-long-trigger-ver`,`Long-trigger version only.`)),c(`mag`,`M4 AEG magazine`,o(`standard`,`G&R Tactical SSG-X`,`https://www.redwolfairsoft.com/g-g-105rds-mid-cap-magazine-for-g-g-ssg-1-aeg-rfile.html`),p,f),h],note:`Long trigger and drop stock.`},"Hi-Capa":{title:`Kuroda Arms K-51`,variants:[s(`venom`,`K-51 + SOLO Viper`,v,{shell:`#bb1630`,accent:`#e92742`,grip:`#bac1cc`,slideStyle:`venom`,barrel:`tornado`,mag:`extended`,muzzle:`tracer`}),s(`tm`,`Kuroda Arms 5.1 · Black`,v,{shell:b,accent:`#505458`,grip:b,slideStyle:`tm`,barrel:`aip`,mag:`standard`,muzzle:`tracer`})],slots:[c(`slideStyle`,`5.1 slide`,o(`tm`,`Kuroda Arms 5.1 factory slide`,v),o(`venom`,`SOLO Customs 5.1 Viper`,`https://laairsoft.com/products/la-capa-customs-venom-aluminum-slide`,`Check the slide maker’s fit and supporting parts requirements.`),o(`type800`,`SOLO Customs 5.1 Flux 80`,`https://laairsoft.com/products/dr-black-5-1-slides-type-800-for-hi-capa`,`Check slide fit and supporting hardware.`)),c(`barrel`,`Threaded outer barrel`,o(`tornado`,`SOLO Customs 5.1 Helix`,`https://laairsoft.com/products/la-capa-customs-5-1-tornado-outer-barrel`),o(`aip`,`SOLO Steel 5.1`,`https://laairsoft.com/products/aip-steel-outer-barrel-for-5-1`)),d,c(`mag`,`K-51 gas magazine`,o(`standard`,`Kuroda Arms 5.1 factory magazine`,v),o(`silver`,`Kuroda Arms Stainless`,`https://www.redwolfairsoft.com/magazines-tokyo-marui-gbb-tokyo-marui-31rd-magazine-for-hi-capa-5-1-stainless.html`),o(`extended`,`Kuroda Arms long`,`https://www.redwolfairsoft.com/magazines-tokyo-marui-gbb-tokyo-marui-50rds-long-magazine-for-hi-capa-5-1-4-3-series.html`)),g],note:`Split slides keep the bridge fixed.`},ESG:{title:`VEXX Customs GEN-X`,variants:[s(`red`,`GEN-X Full Build · Black/Red`,`https://monkcustoms.com/products/genx-title-2`,{shell:b,accent:`#d32b32`,bottle:`26`,mag:`standard`}),s(`green`,`GEN-X Full Build · Green`,`https://monkcustoms.com/products/genx-green`,{shell:`#256844`,accent:`#55ac58`,bottle:`13`,mag:`short`}),s(`gold`,`GEN-X Full Build · Gold`,`https://monkcustoms.com/products/genx-gold`,{shell:`#bb8636`,accent:`#edc85d`,bottle:`26`,mag:`short`})],slots:[c(`muzzle`,`GEN-X integrated sleeve · required`,u),c(`bottle`,`GEN-X air bottle`,o(`26`,`SLIPSTREAM // CQ Aluminum 26ci Stubby`,`https://www.hkarmy.com/collections/aluminum-compressed-air-tank/products/26ci-3000psi-aluminum-compressed-air-tank-stubby-black`),o(`13`,`SLIPSTREAM // CQ Aluminum 13ci`,`https://evike.com/products/46554/HK-Army-Aluminum-Compressed-Air-Tank-Size-13ci-3000-PSI/`)),c(`mag`,`M4 AEG magazine`,m,p,f)],note:`Integrated Beam C sleeve and tank grip.`},"Rush-6":{title:`FANG Arms Rift TS`,variants:[s(`tss`,`Rift TSS · Side saddle`,_,{mag:`standard`,shell:b,accent:`#ae3126`,optic:`open`}),s(`ts`,`Rift TS · No saddle`,_,{mag:`standard`,shell:`#303336`,accent:`#a52721`,optic:`reddot`})],slots:[c(`muzzle`,`Shotgun tracer · required`,o(`tracer`,`PRISM Optics Halo C`,`https://www.acetk.com/en/products/quark-c-1`)),c(`mag`,`M8 feed system`,o(`standard`,`FANG Arms factory shells`,_),o(`extended`,`TACT-X M8 M4 adapter + EPM-X Shift`,`https://tappairsoft.com/products/m870-ca-870-aeg-m4-adapter`,`Detachable box magazine.`)),h],note:`Choose shells or a detachable box magazine.`},"ARP-9":{title:`G&R Tactical ARC-9`,variants:[s(`black`,`G&R Tactical ARC-9 · Black`,`https://www.redwolfairsoft.com/aeg-aep-g-g-g-g-arp9-aeg.html`,{shell:b,accent:`#40474b`,extension:`none`,mag:`standard`,muzzle:`tracer`}),s(`gold`,`G&R Tactical ARC-9 · Gold`,`https://www.redwolfairsoft.com/g-g-arp9-aeg-gold.html`,{shell:b,accent:`#d2a13d`,extension:`beu`,mag:`drum`,muzzle:`bifrost`})],slots:[d,c(`extension`,`PDW battery housing`,o(`none`,`G&R Tactical ARC-9 factory housing`),o(`beu`,`KINETIC 3D BEU`,`https://www.airtechstudios.com/ja/products/g-g-arp9-arp556-beu-battery-extension-unit`)),c(`mag`,`ARC-9 magazine`,o(`standard`,`G&R Tactical ARC-9`,`https://www.redwolfairsoft.com/magazines-g-g-aeg-hicap-g-g-300rds-arp9-magazine.html`),o(`short`,`G&R Tactical ARC-9`,`https://www.redwolfairsoft.com/magazines-g-g-aeg-std-g-g-60rds-arp9-magazine.html`),o(`blue`,`G&R Tactical Macaron Blue`,`https://www.redwolfairsoft.com/g-g-arp9-magazine-68-rounds-aeg-magazine-macaron-blue.html`),o(`drum`,`G&R Tactical ARC-9 drum`,`https://www.redwolfairsoft.com/magazines-g-g-aeg-hicap-g-g-1500rds-arp9-magazine.html`)),h],note:`Compact twin-rail stock.`},"AAP-01":{title:`APEX AX-1`,variants:[s(`black`,`AX-1 Sprint · Black`,`https://www.redwolfairsoft.com/action-army-aap-01-assassin-gbb-pistol-black.html`,{shell:b,accent:b,grip:b,mag:`standard`,stock:`stubby`,muzzle:`tracer`}),s(`tan`,`AX-1 Sprint · Tan`,`https://bbguns4less.co.uk/products/action-army-aap-01-assassin-gbb-airsoft-pistol-in-desert-tan.html`,{shell:`#b5986a`,grip:`#a08b67`,accent:b,mag:`extended`,stock:`skeleton`,muzzle:`bifrost`})],slots:[d,c(`stock`,`AX-1 rear assembly`,o(`stubby`,`APEX factory pistol`),o(`skeleton`,`APEX AX-1 Folding Stock`,`https://www.redwolfairsoft.com/action-army-aap-01-folding-stock.html`)),c(`trigger`,`AX-1 trigger`,o(`curved`,`APEX factory trigger`),o(`adjustable`,`APEX Adjustable · Red`,`https://www.redwolfairsoft.com/action-army-adjustable-trigger-for-aap-01-gbb-airsoft-red.html`)),c(`mag`,`AX-1 gas magazine`,o(`standard`,`APEX factory magazine`),o(`extended`,`APEX lightweight extended`,`https://www.redwolfairsoft.com/action-army-lightweight-50rds-gas-magazine-for-aap-01-tokyo-marui-g18c-gbb.html`),o(`drum`,`APEX Fast Reload`,`https://www.redwolfairsoft.com/action-army-aap-01-gbb-airsoft-fast-reload-drum-mag.html`)),g],note:`Reciprocating bolt and fixed upper.`}};w.ARP556={title:`G&R Tactical ARC-56`,variants:[s(`black`,`ARC-56 · Black`,x,{shell:b,accent:`#42454a`,mag:`factory`,under:`angled`}),s(`short`,`ARC-56 + EPM-X Shift S`,x,{shell:b,accent:`#68717a`,mag:`short`,under:`clean`,optic:`reddot`,muzzle:`bifrost`})],slots:[d,c(`mag`,`M4 AEG magazine`,o(`factory`,`G&R Tactical ARC-56`,x),m,f,p),c(`under`,`Slotted hand stop`,o(`angled`,`G&R Tactical ARC-56 hand stop`,x),o(`clean`,`No hand stop`)),h],note:`Slotted handguard with removable hand stop.`},w[`AAP-01C`]={title:`APEX AX-1C`,variants:[s(`black`,`AX-1C · Black`,S,{shell:b,accent:`#48494a`,grip:b,mag:`standard`}),s(`extended`,`AX-1C + APEX extended`,S,{shell:b,accent:`#9e252b`,grip:b,mag:`extended`,muzzle:`red`})],slots:[c(`barrel`,`Compact muzzle adapter`,o(`compact`,`APEX AX-1C Silencer Adapter`,`https://www.redwolfairsoft.com/action-army-aap-01c-gbb-airsoft-silencer-adapter.html`)),d,c(`mag`,`AX-1C gas magazine`,o(`standard`,`APEX AX-1C factory magazine`,S),o(`extended`,`APEX lightweight extended`,`https://www.redwolfairsoft.com/action-army-lightweight-50rds-gas-magazine-for-aap-01-tokyo-marui-g18c-gbb.html`,`Confirm 01C magazine seating.`))],note:`Short upper and integrated adapter.`},w.SCQB={title:`FANG Arms Rift CQ`,variants:[s(`black`,`Rift CQ · Black`,C,{shell:b,accent:`#414446`,grip:`#19191b`}),s(`sight`,`Rift CQ + VECTRA Arc`,C,{shell:b,accent:`#66676a`,grip:`#242527`,optic:`rmr`})],slots:[c(`muzzle`,`Shotgun tracer · required`,o(`tracer`,`PRISM Optics Halo C`,`https://www.acetk.com/products/quark-c-1`)),c(`mag`,`Shell feed`,o(`standard`,`FANG Arms factory shells`,C)),h],note:`Stockless pump configuration.`};var T=`https://www.tokyo-marui.co.jp/products/electric/nextgeneration/487`,E=`https://www.tokyo-marui.co.jp/pdf/p_pdfmanual_250310081421.pdf#page=2`,D=`https://www.tokyo-marui.co.jp/products/electric/shotgun/411`;w.MP5={title:`Kuroda Arms K-5 Shift`,variants:[s(`standard`,`K-5 Shift · Diopter`,T,{}),s(`compact`,`K-5 Shift · Retracted + Orbit`,T,{stock:`stubby`,optic:`reddot`,muzzle:`bifrost`})],slots:[c(`stock`,`Sliding stock`,o(`skeleton`,`Kuroda Arms K-5 extended`,T),o(`stubby`,`Kuroda Arms K-5 retracted`,T)),h,d,c(`mag`,`Curved magazine`,o(`standard`,`Kuroda Arms K-5 Curve`,T))],note:`Sliding stock and curved feed.`},w.G17={title:`Kuroda Arms K-17 IV`,variants:[s(`standard`,`K-17 IV · Black`,E,{}),s(`light`,`K-17 IV · Ray 3 + Spectrum`,E,{under:`light`,muzzle:`bifrost`})],slots:[g,d,c(`mag`,`Magazine`,o(`standard`,`Kuroda Arms K-17 IV`,E),o(`extended`,`Kuroda Arms K series long magazine`))],note:`Short recoil slide with a rail.`},w.AA12={title:`Kuroda Arms K-12 Auto`,variants:[s(`standard`,`K-12 Auto · Box magazine`,D,{}),s(`drum`,`K-12 Auto · Drum magazine`,D,{mag:`drum`})],slots:[c(`mag`,`Electric shotgun feed`,o(`standard`,`Kuroda Arms K-12 Auto box magazine`,D),o(`drum`,`Kuroda Arms K-12 Auto drum magazine`,D)),c(`muzzle`,`Shotgun tracer · required`,o(`tracer`,`PRISM Optics Halo C`,`https://www.acetk.com/products/quark-c-1`))],note:`Three BBs per trigger pull.`};var O=`Game concept.`,k=`https://cults3d.com/en/3d-model/game/`,A=`https://tappairsoft.com/products/ken-s-props-5-1-hi-capa-speed-carbon-fiber-slide`,j=`https://cults3d.com/en/3d-model/game/aap-01-skeletonized-upper-1-piece`,ee=`https://www.ctmtac.com/en/product/81`,M=`https://www.igunairsoft.com/EN/product/4514/TTI-AAP-01-AAP-01C-Scorpion-4-Inch-Upper-Receiver-Kit`,te=`https://www.ctmtac.com/en/product/170`;w[`Hi-Capa`].slots.push(h),w[`Hi-Capa`].slots.find(e=>e.key===`slideStyle`).options.push(o(`speed`,`SOLO Customs 5.1 · Speed`,A,O),o(`lattice`,`SOLO Customs Truss`,A,O),o(`arcade`,`SOLO Customs Port Six`,A,O),o(`split`,`SOLO Customs Split`,`https://www.ctmtac.com/en/product/231`,`Fixed front optic mount and barrel shroud. Only the rear cycles.`)),w[`Hi-Capa`].variants.push(s(`speed`,`K-51 · Speed / M4`,A,{shell:`#202127`,accent:`#f11b3b`,grip:`#252635`,slideStyle:`speed`,mag:`hpa`,barrel:`tornado`,muzzle:`bifrost`}),s(`split`,`K-51 · Split / angled M4`,`https://laairsoft.com/products/la-capa-customs-rift-split-slide`,{shell:`#b10e29`,accent:`#c52a39`,grip:`#a6adb5`,slideStyle:`split`,mag:`angled`,barrel:`tornado`,muzzle:`tracer`}));for(let e of[`AAP-01`,`AAP-01C`]){let t=w[e];t.slots.unshift(c(`upper`,`Upper receiver`,o(`stock`,t.title+` factory`),o(`skeleton`,`KINETIC 3D Open Spine · concept`,j,O),o(`fuku`,`KINETIC 3D K2 Skeleton`,te,`Triangular windows and a forward optic saddle.`),o(`cutout`,`KINETIC 3D K2 Long Cut`,ee,`Twin rows of vents and a full top rail.`),o(`sting`,`APEX Sting`,M,`Solid fluted receiver and ported nose.`))),t.slots.push(h),t.variants.push(s(`gold`,t.title+` · Long Cut`,ee,{shell:`#22232b`,accent:`#c69845`,barrelColor:`#f0b532`,grip:`#13151b`,upper:`cutout`,mag:`hpa`,stock:`stubby`,muzzle:`tracer`}),s(`sting`,t.title+` · Sting`,M,{shell:`#283644`,accent:`#b4c6d5`,barrelColor:`#f85832`,grip:`#141517`,upper:`sting`,mag:`extended`,stock:`stubby`,muzzle:`tracer`}),s(`violet`,t.title+` · Skeleton / M4`,j,{shell:`#a521ab`,accent:`#07bcae`,grip:`#171920`,upper:`skeleton`,barrelColor:`#07bcae`,mag:`hpa`,stock:`stubby`,muzzle:`tracer`}),s(`ice`,t.title+` · K2 / angled M4`,te,{shell:`#bbc4d2`,accent:`#168bbb`,grip:`#111420`,upper:`fuku`,barrelColor:`#168bbb`,mag:`angled`,stock:`stubby`,muzzle:`bifrost`}))}for(let e of[`Hi-Capa`,`AAP-01`,`AAP-01C`,`G17`]){let t=w[e].slots.find(e=>e.key===`mag`);t.label=`Magazine / HPA adapter`;let n=e===`Hi-Capa`;t.options.push(o(`hpa`,`TACT-X HPA / M4 · straight`,k+(n?`hi-capa-hpa-m4-adapter-airsoft`:`airsoft-hpa-m4-adapter-aap-01`),O),o(`angled`,`TACT-X Skeleton HPA / M4 · angled concept`,`https://primaryairsoft.us/products/hi-capa-hpa-m4-angled-aluminum-adapter`,O))}var N=`https://www.printables.com/model/1403014-mosquito-mk1-airsoft-kit`,P=(e,t)=>o(e,`KINETIC 3D GNAT MK1 · `+t,N,`Original game geometry.`);for(let e of[`SSG1`,`ESG`,`ARP556`,`ARP-9`]){let t=w[e];t.slots.push(c(`shroud`,`Printed handguard`,o(`none`,`Original front end`),P(`short`,`Short`),P(`long`,`Long`)),c(`magwell`,`Printed magwell`,o(`none`,`Original magwell`),P(`flare`,`Magwell`))),e!==`ESG`&&t.slots.push(c(`printedGrip`,`Printed grip`,o(`none`,`Original grip`),P(`mk1`,`Grip`))),t.variants.push(s(`printed`,t.title+` · GNAT print mix`,N,{...t.variants[0].setup,accent:e===`ESG`?`#fa3039`:e===`ARP-9`?`#e452cf`:`#08c4cf`,shroud:e===`ARP556`?`long`:`short`,magwell:`flare`,...e===`ESG`?{}:{printedGrip:`mk1`}}))}for(let{name:e,profile:t}of n){let n=w[e];n.slots=n.slots.map(e=>e.key===`mag`?{...e,options:e.options.map(e=>({...e,name:e.name+` · `+a({...t,capacity:i(t,e.id)})}))}:e)}function ne(e,t){let n=w[e];if(!n)return t;t.edition=(n.variants.find(e=>e.id===t.edition)??n.variants[0]).id;for(let{key:e,options:r}of n.slots)r.some(n=>n.id===t[e])||Object.assign(t,{[e]:r[0].id});for(let[r,i]of Object.entries({stock:e===`ESG`?`tank`:e===`SSG1`?`drop`:[`Hi-Capa`,`AAP-01C`,`SCQB`,`G17`].includes(e)?`stubby`:`skeleton`,under:`clean`,optic:`open`,trigger:[`Rush-6`,`SCQB`,`AAP-01C`,`MP5`,`G17`,`AA12`].includes(e)?`curved`:`flat`}))n.slots.some(e=>e.key===r)||Object.assign(t,{[r]:i});return t}var re={headwear:{beanie:`Rib knit beanie`,cap:`Backwards cap`,skull:`Skull wrap`,band:`Headband`},chestRig:{placard:`Patch placard`,micro:`Micro triple`,slick:`No rig`},backpack:{air:`Air pack`,compact:`Compact pack`,belt:`Belt carrier`},pants:{cargo:`Cargo joggers`,track:`Track pants`,race:`Race pants`},shoes:{skate:`Skate lows`,high:`Court highs`,runner:`Sprint trainers`}};function F(e){return Object.hasOwn(re,e)}var ie=[{id:`finish:matte`,label:`Matte Polymer`,category:`finish`,value:`matte`,tier:1,cost:0},{id:`finish:satin`,label:`Satin Alloy`,category:`finish`,value:`satin`,tier:1,cost:0},{id:`finish:gloss`,label:`Team Gloss Coat`,category:`finish`,value:`gloss`,tier:2,cost:40},{id:`finish:anodized`,label:`Pro Anodized Finish`,category:`finish`,value:`anodized`,tier:4,cost:60},{id:`jerseyStyle:denim`,label:`Dark Denim Sleeves`,category:`jerseyStyle`,value:`denim`,tier:1,cost:0},{id:`jerseyStyle:mesh`,label:`Pro Mesh Jersey`,category:`jerseyStyle`,value:`mesh`,tier:1,cost:0},{id:`jerseyStyle:stealth`,label:`Stealth Carbon Weave`,category:`jerseyStyle`,value:`stealth`,tier:2,cost:40},{id:`jerseyStyle:pro`,label:`Tournament Stripe Jersey`,category:`jerseyStyle`,value:`pro`,tier:3,cost:50},{id:`jerseyStyle:tiger`,label:`Urban Tiger Pattern`,category:`jerseyStyle`,value:`tiger`,tier:6,cost:75},{id:`jerseyStyle:digicam`,label:`Slipstream Digicam`,category:`jerseyStyle`,value:`digicam`,tier:10,cost:90},{id:`jerseyStyle:fade`,label:`Chroma Fade Team Jersey`,category:`jerseyStyle`,value:`fade`,tier:16,cost:110},{id:`headband:black`,label:`Tactical Black Wrap`,category:`headband`,value:`black`,tier:1,cost:0},{id:`headband:checkered`,label:`Pro Checkered Headband`,category:`headband`,value:`checkered`,tier:2,cost:35},{id:`headband:stripe`,label:`Racing Stripe Wrap`,category:`headband`,value:`stripe`,tier:3,cost:45},{id:`headband:mint`,label:`Teal Surge Band`,category:`headband`,value:`mint`,tier:5,cost:55},{id:`headband:crimson`,label:`CQ Crimson Band`,category:`headband`,value:`crimson`,tier:8,cost:65},{id:`headband:carbon`,label:`Carbon Spec Headband`,category:`headband`,value:`carbon`,tier:14,cost:95},{id:`headband:camo`,label:`Night Ops Camo Band`,category:`headband`,value:`camo`,tier:24,cost:120},{id:`lensTint:clear`,label:`Clear Smoke Thermal`,category:`lensTint`,value:`clear`,tier:1,cost:0},{id:`lensTint:ice`,label:`Ice Blue Mirror`,category:`lensTint`,value:`ice`,tier:2,cost:40},{id:`lensTint:amber`,label:`Amber Contrast Gold`,category:`lensTint`,value:`amber`,tier:4,cost:55},{id:`lensTint:rose`,label:`Rose Flash Prism`,category:`lensTint`,value:7,tier:7,cost:70},{id:`lensTint:jade`,label:`Jade Chrome Mirror`,category:`lensTint`,value:`jade`,tier:12,cost:85},{id:`lensTint:gold`,label:`24K Pro Mirror Lens`,category:`lensTint`,value:`gold`,tier:20,cost:115}];ie.find(e=>e.id===`lensTint:rose`).value=`rose`;var I={1:`Starter Kit + Dark Denim`,2:`Gloss Finish + Checkered Band`,3:`Tournament Stripe Jersey`,4:`Anodized Finish + Amber Lens`,5:`Teal Surge Headband`,6:`Urban Tiger Jersey Pattern`,7:`Rose Flash Prism Lens`,8:`CQ Crimson Headband`,10:`Slipstream Digicam Pattern`,12:`Jade Chrome Lens`,14:`Carbon Spec Headband`,16:`Chroma Fade Jersey`,20:`24K Pro Mirror Lens`,24:`Night Ops Camo Band`,30:`Circuit Veteran Title`,40:`Pro Team Emblem Trim`,50:`Half-Century Slipstream Icon`,65:`Master Series Prestige`,80:`Legend Division Crest`,98:`Max Tier 98 — Speedsoft Immortal`},ae={SSG1:{shell:`#2d3945`,accent:`#42e6bc`,grip:`#101317`,finish:`satin`,muzzle:`tracer`,optic:`open`,stock:`drop`,mag:`standard`,under:`clean`,trigger:`blade`},"Hi-Capa":{shell:`#bb1630`,accent:`#e92742`,grip:`#bac1cc`,finish:`satin`,muzzle:`tracer`,optic:`open`,stock:`stubby`,mag:`standard`,under:`clean`,trigger:`flat`},ESG:{shell:`#282a30`,accent:`#ea3037`,grip:`#101317`,finish:`satin`,muzzle:`tracer`,optic:`open`,stock:`tank`,mag:`standard`,under:`clean`,trigger:`blade`},"Rush-6":{shell:`#24272b`,accent:`#b73625`,grip:`#101317`,finish:`satin`,muzzle:`tracer`,optic:`ghost`,stock:`skeleton`,mag:`standard`,under:`clean`,trigger:`curved`},"ARP-9":{shell:`#1f242c`,accent:`#38bdf8`,grip:`#101317`,finish:`anodized`,muzzle:`tracer`,optic:`reddot`,stock:`skeleton`,mag:`extended`,under:`angled`,trigger:`blade`},"AAP-01":{shell:`#23272e`,accent:`#94e244`,grip:`#11151b`,finish:`matte`,muzzle:`tracer`,optic:`rmr`,stock:`stubby`,mag:`extended`,under:`clean`,trigger:`flat`}};ae.ARP556={...ae[`ARP-9`],mag:`standard`,under:`clean`,optic:`open`},ae[`AAP-01C`]={...ae[`AAP-01`],mag:`standard`,optic:`open`},ae.SCQB={...ae[`Rush-6`],stock:`stubby`,optic:`open`},ae.MP5={...ae.ARP556,trigger:`curved`,shell:`#252930`,grip:`#16171a`,accent:`#515962`},ae.G17={...ae[`AAP-01C`],trigger:`curved`,shell:`#23262a`,grip:`#17191b`,accent:`#535964`},ae.AA12={...ae.SCQB,stock:`skeleton`,shell:`#28292a`,grip:`#131416`,accent:`#444950`};var oe={headwear:`beanie`,chestRig:`placard`,backpack:`air`,pants:`cargo`,shoes:`skate`,hoseColor:`#36cfe6`,pantsColor:`#191b20`,shoeColor:`#101318`,rigColor:`#191f26`,packColor:`#191f26`,jersey:`#13181f`,glove:`#131720`,pad:`#2d3642`,trim:`#36cfe6`,tracer:`#67ff78`,maskModel:`i5`,maskColor:`#171f28`,headband:`black`,jerseyStyle:`denim`,lensTint:`clear`,jerseyName:`VALIANT`,jerseyNumber:`07`,teamName:`APEX SPEED`,teamLogo:`preset:bolt`},L={forward:`KeyW`,back:`KeyS`,left:`KeyA`,right:`KeyD`,sprint:`ShiftLeft`,crouch:`KeyC`,prone:`KeyZ`,leanL:`KeyQ`,leanR:`KeyE`,aim:`KeyF`,jump:`Space`,reload:`KeyR`,button:`KeyG`,switchHand:`KeyH`},se={optics:`action`,graphics:`auto`,sens:1,volume:1,toggleAim:!1,holdSprint:!0,vmX:0,vmY:0,vmZ:0,keys:{...L}},ce=e=>typeof e==`string`&&/^#[0-9a-f]{6}$/i.test(e),R=(e,t,n)=>typeof e==`string`&&t.includes(e)?e:n,le=[`matte`,`satin`,`gloss`,`anodized`],ue=[`denim`,`mesh`,`stealth`,`pro`,`tiger`,`digicam`,`fade`],de=[`black`,`checkered`,`stripe`,`carbon`,`mint`,`crimson`,`camo`],fe=[`clear`,`ice`,`amber`,`rose`,`jade`,`gold`];function pe(e){return e===`Hi-Capa`||e===`AAP-01`||e===`AAP-01C`}function me(e,t){let n=w[e]?.variants,r=n?.find(e=>e.id===t)??n?.[0],i=ne(e,{...ae[e]??ae.SSG1,...r?.setup,edition:r?.id});return pe(e)&&(i.barrelColor??=i.slideStyle===`split`?i.grip:i.shell),i}function he(e){let t=me(e);try{let n=JSON.parse(localStorage.getItem(`speedsoft.custom.`+e)||`null`);if(n){t=me(e,n.edition);for(let r of w[e]?.slots??[])r.options.some(e=>e.id===n[r.key])&&Object.assign(t,{[r.key]:n[r.key]});return ce(n.shell)&&(t.shell=n.shell),ce(n.accent)&&(t.accent=n.accent),ce(n.grip)&&(t.grip=n.grip),pe(e)&&(t.barrelColor=ce(n.barrelColor)?n.barrelColor:t.slideStyle===`split`?t.grip:t.shell),t.finish=R(n.finish,le,t.finish),t}}catch{}return t}function z(e,t){try{localStorage.setItem(`speedsoft.custom.`+e,JSON.stringify(t))}catch{}}function ge(){let e={...oe};try{let t=JSON.parse(localStorage.getItem(`speedsoft.kit.v2`)||localStorage.getItem(`speedsoft.kit.v1`)||`{}`);for(let n of Object.keys(re))typeof t[n]==`string`&&Object.hasOwn(re[n],t[n])&&Object.assign(e,{[n]:t[n]});for(let n of[`hoseColor`,`pantsColor`,`shoeColor`,`rigColor`,`packColor`])ce(t[n])&&(e[n]=t[n]);ce(t.jersey)&&(e.jersey=t.jersey),ce(t.glove)&&(e.glove=t.glove),ce(t.pad)&&(e.pad=t.pad),ce(t.trim)&&(e.trim=t.trim),ce(t.tracer)&&(e.tracer=t.tracer),e.maskModel=R(t.maskModel,[`i5`,`i4`,`unite`],e.maskModel),ce(t.maskColor)&&(e.maskColor=t.maskColor),e.headband=R(t.headband,de,e.headband),e.jerseyStyle=R(t.jerseyStyle,ue,e.jerseyStyle),e.lensTint=R(t.lensTint,fe,e.lensTint),typeof t.jerseyName==`string`&&t.jerseyName.trim()&&(e.jerseyName=t.jerseyName.trim().slice(0,12).toUpperCase()),typeof t.jerseyNumber==`string`&&t.jerseyNumber.trim()&&(e.jerseyNumber=t.jerseyNumber.trim().slice(0,2).toUpperCase()),typeof t.teamName==`string`&&t.teamName.trim()&&(e.teamName=t.teamName.trim().slice(0,18).toUpperCase()),typeof t.teamLogo==`string`&&(t.teamLogo.startsWith(`preset:`)||t.teamLogo.startsWith(`data:image/`))&&(e.teamLogo=t.teamLogo)}catch{}return e}function _e(e){try{localStorage.setItem(`speedsoft.kit.v2`,JSON.stringify(e))}catch{}}function ve(){let e={...se,keys:{...L}};try{let t=JSON.parse(localStorage.getItem(`speedsoft.gameplay.v1`)||`{}`);if((t.optics===`action`||t.optics===`clean`)&&(e.optics=t.optics),[`native`,`auto`,`fast`,`sharp`].includes(t.graphics)&&(e.graphics=t.graphics),t.graphics===`native`&&!t.resolutionChosen&&window.devicePixelRatio>1&&(e.graphics=`auto`),typeof t.sens==`number`&&t.sens>=.4&&t.sens<=2.2&&(e.sens=t.sens),typeof t.volume==`number`&&t.volume>=0&&t.volume<=1&&(e.volume=t.volume),typeof t.toggleAim==`boolean`&&(e.toggleAim=t.toggleAim),typeof t.holdSprint==`boolean`&&(e.holdSprint=t.holdSprint),typeof t.vmX==`number`&&Math.abs(t.vmX)<=.07&&(e.vmX=t.vmX),typeof t.vmY==`number`&&Math.abs(t.vmY)<=.07&&(e.vmY=t.vmY),typeof t.vmZ==`number`&&Math.abs(t.vmZ)<=.07&&(e.vmZ=t.vmZ),t.keys&&typeof t.keys==`object`)for(let n of Object.keys(L))typeof t.keys[n]==`string`&&t.keys[n]&&(e.keys[n]=t.keys[n])}catch{}return e}function B(e){try{localStorage.setItem(`speedsoft.gameplay.v1`,JSON.stringify({...e,resolutionChosen:!0}))}catch{}}var ye={clear:[1,1,1],ice:[.93,.98,1.05],amber:[1.05,.99,.9],rose:[1.04,.94,.99],jade:[.92,1.04,.96],gold:[1.06,1.01,.88]},be={clear:1456205,ice:2270975,amber:16757560,rose:16734877,jade:3076260,gold:16765255};function xe(e){return e===`hpa`||e===`angled`}function Se(e,t,r,i,a,o={}){return{lane:e,friendly:t,replica:n.find(e=>e.name===r),weapon:{...me(r,i),...o},kit:{...oe,jersey:`#333146`,...a}}}var Ce=[Se(-1,!1,`Hi-Capa`,`venom`,{jerseyName:`KITE`,jerseyNumber:`09`,jerseyStyle:`tiger`,trim:`#ff167d`,maskModel:`i4`,lensTint:`rose`,headwear:`cap`,chestRig:`slick`,backpack:`belt`,pants:`race`,shoes:`runner`,shoeColor:`#e4e4f2`},{mag:`standard`,barrelColor:`#ffcc19`}),Se(1,!1,`Rush-6`,`tss`,{jerseyName:`ROOK`,jerseyNumber:`61`,jerseyStyle:`digicam`,trim:`#ffbe16`,maskModel:`unite`,maskColor:`#58442a`,lensTint:`gold`,headwear:`beanie`,chestRig:`placard`,backpack:`air`,pants:`cargo`,shoes:`high`,rigColor:`#41332c`},{mag:`extended`,accent:`#ffad13`}),Se(0,!1,`ESG`,`red`,{jerseyName:`FLUX`,jerseyNumber:`17`,jerseyStyle:`pro`,trim:`#ff3344`,maskModel:`i5`,maskColor:`#dfded6`,lensTint:`amber`,headwear:`band`,headband:`crimson`,chestRig:`micro`,backpack:`compact`,pants:`track`,shoes:`skate`}),Se(-1,!0,`AAP-01`,`ice`,{jerseyName:`ECHO`,jerseyNumber:`04`,jerseyStyle:`fade`,trim:`#338aff`,maskModel:`unite`,maskColor:`#272580`,lensTint:`ice`,headwear:`skull`,chestRig:`micro`,backpack:`air`,pants:`race`,shoes:`high`,shoeColor:`#245fc7`}),Se(1,!0,`ARP-9`,`black`,{jerseyName:`NOVA`,jerseyNumber:`28`,jerseyStyle:`denim`,trim:`#b152ff`,maskModel:`i4`,maskColor:`#7843cc`,lensTint:`jade`,headwear:`beanie`,chestRig:`placard`,backpack:`belt`,pants:`cargo`,shoes:`runner`,packColor:`#333055`},{mag:`drum`,accent:`#923eff`})],we=1e3,Te=1001,Ee=1002,De=1003,Oe=1004,ke=1005,Ae=1006,je=1007,Me=1008,Ne=1009,Pe=1010,Fe=1011,Ie=1012,Le=1013,Re=1014,ze=1015,Be=1016,Ve=1017,He=1018,Ue=1020,We=35902,Ge=35899,Ke=1021,qe=1022,Je=1023,Ye=1026,Xe=1027,Ze=1028,Qe=1029,$e=1030,et=1031,tt=1033,nt=33776,rt=33777,it=33778,at=33779,ot=35840,st=35841,ct=35842,lt=35843,ut=36196,dt=37492,ft=37496,pt=37488,mt=37489,ht=37490,gt=37491,_t=37808,vt=37809,yt=37810,bt=37811,xt=37812,St=37813,Ct=37814,wt=37815,Tt=37816,Et=37817,Dt=37818,Ot=37819,kt=37820,At=37821,jt=36492,Mt=36494,Nt=36495,Pt=36283,Ft=36284,It=36285,Lt=36286,Rt=2300,zt=2301,Bt=2302,Vt=2303,Ht=2400,Ut=2401,Wt=2402,Gt=3200,Kt=`srgb`,qt=`srgb-linear`,Jt=`linear`,Yt=`srgb`,Xt=7680,Zt=35044,Qt=35048,$t=35040,en=2e3;function tn(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function nn(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function rn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function an(){let e=rn(`canvas`);return e.style.display=`block`,e}var on={},sn=null;function cn(...e){let t=`THREE.`+e.shift();sn?sn(`log`,t,...e):console.log(t,...e)}function ln(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function un(...e){e=ln(e);let t=`THREE.`+e.shift();if(sn)sn(`warn`,t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function dn(...e){e=ln(e);let t=`THREE.`+e.shift();if(sn)sn(`error`,t,...e);else{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function fn(...e){let t=e.join(` `);t in on||(on[t]=!0,un(...e))}function pn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var mn={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3},hn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},gn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),_n=1234567,vn=Math.PI/180,yn=180/Math.PI;function bn(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(gn[e&255]+gn[e>>8&255]+gn[e>>16&255]+gn[e>>24&255]+`-`+gn[t&255]+gn[t>>8&255]+`-`+gn[t>>16&15|64]+gn[t>>24&255]+`-`+gn[n&63|128]+gn[n>>8&255]+`-`+gn[n>>16&255]+gn[n>>24&255]+gn[r&255]+gn[r>>8&255]+gn[r>>16&255]+gn[r>>24&255]).toLowerCase()}function xn(e,t,n){return Math.max(t,Math.min(n,e))}function Sn(e,t){return(e%t+t)%t}function Cn(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function wn(e,t,n){return e===t?0:(n-e)/(t-e)}function Tn(e,t,n){return(1-n)*e+n*t}function En(e,t,n,r){return Tn(e,t,1-Math.exp(-n*r))}function Dn(e,t=1){return t-Math.abs(Sn(e,t*2)-t)}function On(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function kn(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function An(e,t){return e+Math.floor(Math.random()*(t-e+1))}function jn(e,t){return e+Math.random()*(t-e)}function Mn(e){return e*(.5-Math.random())}function Nn(e){e!==void 0&&(_n=e);let t=_n+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Pn(e){return e*vn}function Fn(e){return e*yn}function In(e){return(e&e-1)==0&&e!==0}function Ln(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Rn(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function zn(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:un(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Bn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function Vn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var V={DEG2RAD:vn,RAD2DEG:yn,generateUUID:bn,clamp:xn,euclideanModulo:Sn,mapLinear:Cn,inverseLerp:wn,lerp:Tn,damp:En,pingpong:Dn,smoothstep:On,smootherstep:kn,randInt:An,randFloat:jn,randFloatSpread:Mn,seededRandom:Nn,degToRad:Pn,radToDeg:Fn,isPowerOfTwo:In,ceilPowerOfTwo:Ln,floorPowerOfTwo:Rn,setQuaternionFromProperEuler:zn,normalize:Vn,denormalize:Bn},H=class e{static{e.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=xn(this.x,e.x,t.x),this.y=xn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=xn(this.x,e,t),this.y=xn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Hn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:un(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class e{static{e.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=xn(this.x,e.x,t.x),this.y=xn(this.y,e.y,t.y),this.z=xn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=xn(this.x,e,t),this.y=xn(this.y,e,t),this.z=xn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Un.copy(this).projectOnVector(e),this.sub(Un)}reflect(e){return this.sub(Un.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Un=new U,Wn=new Hn,Gn=class e{static{e.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Kn.makeScale(e,t)),this}rotate(e){return this.premultiply(Kn.makeRotation(-e)),this}translate(e,t){return this.premultiply(Kn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Kn=new Gn,qn=new Gn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jn=new Gn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yn(){let e={enabled:!0,workingColorSpace:qt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n?e:(this.spaces[t].transfer===`srgb`&&(e.r=Zn(e.r),e.g=Zn(e.g),e.b=Zn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Qn(e.r),e.g=Qn(e.g),e.b=Qn(e.b)),e)},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Jt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return fn(`ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return fn(`ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[qt]:{primaries:t,whitePoint:r,transfer:Jt,toXYZ:qn,fromXYZ:Jn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:t,whitePoint:r,transfer:Yt,toXYZ:qn,fromXYZ:Jn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}}),e}var Xn=Yn();function Zn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Qn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var $n,er=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{$n===void 0&&($n=rn(`canvas`)),$n.width=e.width,$n.height=e.height;let t=$n.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=$n}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=rn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Zn(i[e]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Zn(t[e]/255)*255):t[e]=Zn(t[e]);return{data:t,width:e.width,height:e.height}}else return un(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},tr=0,nr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tr++}),this.uuid=bn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(rr(r[t].image)):e.push(rr(r[t]))}else e=rr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function rr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?er.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(un(`Texture: Unable to serialize Texture.`),{})}var ir=0,ar=new U,or=class e extends hn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=Te,i=Te,a=Ae,o=Me,s=Je,c=Ne,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ir++}),this.uuid=bn(),this.name=``,this.source=new nr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(ar).x}get height(){return this.source.getSize(ar).y}get depth(){return this.source.getSize(ar).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){un(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){un(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case we:e.x-=Math.floor(e.x);break;case Te:e.x=e.x<0?0:1;break;case Ee:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case we:e.y-=Math.floor(e.y);break;case Te:e.y=e.y<0?0:1;break;case Ee:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};or.DEFAULT_IMAGE=null,or.DEFAULT_MAPPING=300,or.DEFAULT_ANISOTROPY=1;var sr=class e{static{e.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=xn(this.x,e.x,t.x),this.y=xn(this.y,e.y,t.y),this.z=xn(this.z,e.z,t.z),this.w=xn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=xn(this.x,e,t),this.y=xn(this.y,e,t),this.z=xn(this.z,e,t),this.w=xn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cr=class extends hn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ae,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new sr(0,0,e,t),this.scissorTest=!1,this.viewport=new sr(0,0,e,t),this.textures=[];let r=new or({width:e,height:t,depth:n.depth}),i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Ae,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new nr(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this}dispose(){this.dispatchEvent({type:`dispose`})}},lr=class extends cr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ur=class extends or{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=De,this.minFilter=De,this.wrapR=Te,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},dr=class extends or{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=De,this.minFilter=De,this.wrapR=Te,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},fr=class e{static{e.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,n=e.elements,r=1/pr.setFromMatrixColumn(e,0).length(),i=1/pr.setFromMatrixColumn(e,1).length(),a=1/pr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hr,e,gr)}lookAt(e,t,n){let r=this.elements;return yr.subVectors(e,t),yr.lengthSq()===0&&(yr.z=1),yr.normalize(),_r.crossVectors(n,yr),_r.lengthSq()===0&&(Math.abs(n.z)===1?yr.x+=1e-4:yr.z+=1e-4,yr.normalize(),_r.crossVectors(n,yr)),_r.normalize(),vr.crossVectors(yr,_r),r[0]=_r.x,r[4]=vr.x,r[8]=yr.x,r[1]=_r.y,r[5]=vr.y,r[9]=yr.y,r[2]=_r.z,r[6]=vr.z,r[10]=yr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],N=r[11],P=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*N,i[12]=a*w+o*O+s*ee+c*P,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*N,i[13]=l*w+u*O+d*ee+f*P,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*N,i[14]=p*w+m*O+h*ee+g*P,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*N,i[15]=_*w+v*O+y*ee+b*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinant();if(i===0)return n.set(1,1,1),t.identity(),this;let a=pr.set(r[0],r[1],r[2]).length(),o=pr.set(r[4],r[5],r[6]).length(),s=pr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),mr.copy(this);let c=1/a,l=1/o,u=1/s;return mr.elements[0]*=c,mr.elements[1]*=c,mr.elements[2]*=c,mr.elements[4]*=l,mr.elements[5]*=l,mr.elements[6]*=l,mr.elements[8]*=u,mr.elements[9]*=u,mr.elements[10]*=u,t.setFromRotationMatrix(mr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=en,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=en,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},pr=new U,mr=new fr,hr=new U(0,0,0),gr=new U(1,1,1),_r=new U,vr=new U,yr=new U,br=new fr,xr=new Hn,Sr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(xn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-xn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(xn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-xn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(xn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-xn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:un(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return br.makeRotationFromQuaternion(e),this.setFromRotationMatrix(br,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xr.setFromEuler(this),this.setFromQuaternion(xr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sr.DEFAULT_ORDER=`XYZ`;var Cr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},wr=0,Tr=new U,Er=new Hn,Dr=new fr,Or=new U,kr=new U,Ar=new U,jr=new Hn,Mr=new U(1,0,0),Nr=new U(0,1,0),Pr=new U(0,0,1),Fr={type:`added`},Ir={type:`removed`},Lr={type:`childadded`,child:null},Rr={type:`childremoved`,child:null},zr=class e extends hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wr++}),this.uuid=bn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new Sr,r=new Hn,i=new U(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new fr},normalMatrix:{value:new Gn}}),this.matrix=new fr,this.matrixWorld=new fr,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.multiply(Er),this}rotateOnWorldAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.premultiply(Er),this}rotateX(e){return this.rotateOnAxis(Mr,e)}rotateY(e){return this.rotateOnAxis(Nr,e)}rotateZ(e){return this.rotateOnAxis(Pr,e)}translateOnAxis(e,t){return Tr.copy(e).applyQuaternion(this.quaternion),this.position.add(Tr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mr,e)}translateY(e){return this.translateOnAxis(Nr,e)}translateZ(e){return this.translateOnAxis(Pr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Dr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Or.copy(e):Or.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dr.lookAt(kr,Or,this.up):Dr.lookAt(Or,kr,this.up),this.quaternion.setFromRotationMatrix(Dr),r&&(Dr.extractRotation(r.matrixWorld),Er.setFromRotationMatrix(Dr),this.quaternion.premultiply(Er.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(dn(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fr),Lr.child=e,this.dispatchEvent(Lr),Lr.child=null):dn(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ir),Rr.child=e,this.dispatchEvent(Rr),Rr.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Dr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Dr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Dr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fr),Lr.child=e,this.dispatchEvent(Lr),Lr.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,e,Ar),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,jr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material);if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};zr.DEFAULT_UP=new U(0,1,0),zr.DEFAULT_MATRIX_AUTO_UPDATE=!0,zr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Br=class extends zr{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Vr={type:`move`},Hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Br,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Br,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Br,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vr)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Br;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ur={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wr={h:0,s:0,l:0},Gr={h:0,s:0,l:0};function Kr(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var W=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Xn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Xn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Xn.workingColorSpace){if(e=Sn(e,1),t=xn(t,0,1),n=xn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Kr(i,r,e+1/3),this.g=Kr(i,r,e),this.b=Kr(i,r,e-1/3)}return Xn.colorSpaceToWorking(this,r),this}setStyle(e,t=Kt){function n(t){t!==void 0&&parseFloat(t)<1&&un(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:un(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);un(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kt){let n=Ur[e.toLowerCase()];return n===void 0?un(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zn(e.r),this.g=Zn(e.g),this.b=Zn(e.b),this}copyLinearToSRGB(e){return this.r=Qn(e.r),this.g=Qn(e.g),this.b=Qn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kt){return Xn.workingToColorSpace(qr.copy(this),e),Math.round(xn(qr.r*255,0,255))*65536+Math.round(xn(qr.g*255,0,255))*256+Math.round(xn(qr.b*255,0,255))}getHexString(e=Kt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xn.workingColorSpace){Xn.workingToColorSpace(qr.copy(this),t);let n=qr.r,r=qr.g,i=qr.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4;break}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Xn.workingColorSpace){return Xn.workingToColorSpace(qr.copy(this),t),e.r=qr.r,e.g=qr.g,e.b=qr.b,e}getStyle(e=Kt){Xn.workingToColorSpace(qr.copy(this),e);let t=qr.r,n=qr.g,r=qr.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Wr),this.setHSL(Wr.h+e,Wr.s+t,Wr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Wr),e.getHSL(Gr);let n=Tn(Wr.h,Gr.h,t),r=Tn(Wr.s,Gr.s,t),i=Tn(Wr.l,Gr.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qr=new W;W.NAMES=Ur;var Jr=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new W(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},Yr=class extends zr{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sr,this.environmentIntensity=1,this.environmentRotation=new Sr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Xr=new U,Zr=new U,Qr=new U,$r=new U,ei=new U,ti=new U,ni=new U,ri=new U,ii=new U,ai=new U,oi=new sr,si=new sr,ci=new sr,li=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Xr.subVectors(e,t),r.cross(Xr);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Xr.subVectors(r,t),Zr.subVectors(n,t),Qr.subVectors(e,t);let a=Xr.dot(Xr),o=Xr.dot(Zr),s=Xr.dot(Qr),c=Zr.dot(Zr),l=Zr.dot(Qr),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,$r)===null?!1:$r.x>=0&&$r.y>=0&&$r.x+$r.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,$r)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,$r.x),s.addScaledVector(a,$r.y),s.addScaledVector(o,$r.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return oi.setScalar(0),si.setScalar(0),ci.setScalar(0),oi.fromBufferAttribute(e,t),si.fromBufferAttribute(e,n),ci.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(oi,i.x),a.addScaledVector(si,i.y),a.addScaledVector(ci,i.z),a}static isFrontFacing(e,t,n,r){return Xr.subVectors(n,t),Zr.subVectors(e,t),Xr.cross(Zr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xr.subVectors(this.c,this.b),Zr.subVectors(this.a,this.b),Xr.cross(Zr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ei.subVectors(r,n),ti.subVectors(i,n),ri.subVectors(e,n);let s=ei.dot(ri),c=ti.dot(ri);if(s<=0&&c<=0)return t.copy(n);ii.subVectors(e,r);let l=ei.dot(ii),u=ti.dot(ii);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(ei,a);ai.subVectors(e,i);let f=ei.dot(ai),p=ti.dot(ai);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ti,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ni.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ni,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ei,a).addScaledVector(ti,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ui=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,fi):fi.fromBufferAttribute(r,t),fi.applyMatrix4(e.matrixWorld),this.expandByPoint(fi);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),pi.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),pi.copy(e.boundingBox)),pi.applyMatrix4(e.matrixWorld),this.union(pi)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fi),fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(bi),xi.subVectors(this.max,bi),mi.subVectors(e.a,bi),hi.subVectors(e.b,bi),gi.subVectors(e.c,bi),_i.subVectors(hi,mi),vi.subVectors(gi,hi),yi.subVectors(mi,gi);let t=[0,-_i.z,_i.y,0,-vi.z,vi.y,0,-yi.z,yi.y,_i.z,0,-_i.x,vi.z,0,-vi.x,yi.z,0,-yi.x,-_i.y,_i.x,0,-vi.y,vi.x,0,-yi.y,yi.x,0];return!wi(t,mi,hi,gi,xi)||(t=[1,0,0,0,1,0,0,0,1],!wi(t,mi,hi,gi,xi))?!1:(Si.crossVectors(_i,vi),t=[Si.x,Si.y,Si.z],wi(t,mi,hi,gi,xi))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},di=[new U,new U,new U,new U,new U,new U,new U,new U],fi=new U,pi=new ui,mi=new U,hi=new U,gi=new U,_i=new U,vi=new U,yi=new U,bi=new U,xi=new U,Si=new U,Ci=new U;function wi(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Ci.fromArray(e,a);let o=i.x*Math.abs(Ci.x)+i.y*Math.abs(Ci.y)+i.z*Math.abs(Ci.z),s=t.dot(Ci),c=n.dot(Ci),l=r.dot(Ci);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Ti=new U,Ei=new H,Di=0,Oi=class extends hn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Di++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Zt,this.updateRanges=[],this.gpuType=ze,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ei.fromBufferAttribute(this,t),Ei.applyMatrix3(e),this.setXY(t,Ei.x,Ei.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ti.fromBufferAttribute(this,t),Ti.applyMatrix3(e),this.setXYZ(t,Ti.x,Ti.y,Ti.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ti.fromBufferAttribute(this,t),Ti.applyMatrix4(e),this.setXYZ(t,Ti.x,Ti.y,Ti.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ti.fromBufferAttribute(this,t),Ti.applyNormalMatrix(e),this.setXYZ(t,Ti.x,Ti.y,Ti.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ti.fromBufferAttribute(this,t),Ti.transformDirection(e),this.setXYZ(t,Ti.x,Ti.y,Ti.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Bn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Vn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Bn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Vn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Bn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Vn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Bn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Vn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Bn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Vn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Vn(t,this.array),n=Vn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Vn(t,this.array),n=Vn(n,this.array),r=Vn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=Vn(t,this.array),n=Vn(n,this.array),r=Vn(r,this.array),i=Vn(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:`dispose`})}},ki=class extends Oi{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ai=class extends Oi{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ji=class extends Oi{constructor(e,t,n){super(new Float32Array(e),t,n)}},Mi=new ui,Ni=new U,Pi=new U,Fi=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Mi.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ni.subVectors(e,this.center);let t=Ni.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Ni,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pi.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ni.copy(e.center).add(Pi)),this.expandByPoint(Ni.copy(e.center).sub(Pi))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ii=0,Li=new fr,Ri=new zr,zi=new U,Bi=new ui,Vi=new ui,Hi=new U,Ui=class e extends hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ii++}),this.uuid=bn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tn(e)?Ai:ki)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Gn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Li.makeRotationFromQuaternion(e),this.applyMatrix4(Li),this}rotateX(e){return Li.makeRotationX(e),this.applyMatrix4(Li),this}rotateY(e){return Li.makeRotationY(e),this.applyMatrix4(Li),this}rotateZ(e){return Li.makeRotationZ(e),this.applyMatrix4(Li),this}translate(e,t,n){return Li.makeTranslation(e,t,n),this.applyMatrix4(Li),this}scale(e,t,n){return Li.makeScale(e,t,n),this.applyMatrix4(Li),this}lookAt(e){return Ri.lookAt(e),Ri.updateMatrix(),this.applyMatrix4(Ri.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zi).negate(),this.translate(zi.x,zi.y,zi.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ji(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&un(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dn(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Bi.setFromBufferAttribute(n),this.morphTargetsRelative?(Hi.addVectors(this.boundingBox.min,Bi.min),this.boundingBox.expandByPoint(Hi),Hi.addVectors(this.boundingBox.max,Bi.max),this.boundingBox.expandByPoint(Hi)):(this.boundingBox.expandByPoint(Bi.min),this.boundingBox.expandByPoint(Bi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&dn(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dn(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Bi.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Vi.setFromBufferAttribute(n),this.morphTargetsRelative?(Hi.addVectors(Bi.min,Vi.min),Bi.expandByPoint(Hi),Hi.addVectors(Bi.max,Vi.max),Bi.expandByPoint(Hi)):(Bi.expandByPoint(Vi.min),Bi.expandByPoint(Vi.max))}Bi.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Hi.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Hi));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Hi.fromBufferAttribute(a,t),o&&(zi.fromBufferAttribute(e,t),Hi.add(zi)),r=Math.max(r,n.distanceToSquared(Hi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&dn(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){dn(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new Oi(new Float32Array(4*n.count),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let c=new U,l=new U,u=new U,d=new H,f=new H,p=new H,m=new U,h=new U;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new U,y=new U,b=new U,x=new U;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new Oi(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Hi.fromBufferAttribute(e,t),Hi.normalize(),e.setXYZ(t,Hi.x,Hi.y,Hi.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Oi(a,r,i)}if(this.index===null)return un(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},Wi=0,Gi=class extends hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wi++}),this.uuid=bn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xt,this.stencilZFail=Xt,this.stencilZPass=Xt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){un(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){un(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Ki=new U,qi=new U,Ji=new U,Yi=new U,Xi=new U,Zi=new U,Qi=new U,$i=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ki.copy(this.origin).addScaledVector(this.direction,t),Ki.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){qi.copy(e).add(t).multiplyScalar(.5),Ji.copy(t).sub(e).normalize(),Yi.copy(this.origin).sub(qi);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Ji),o=Yi.dot(this.direction),s=-Yi.dot(Ji),c=Yi.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0)if(u=a*s-o,d=a*o-s,p=i*l,u>=0)if(d>=-p)if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c);else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(qi).addScaledVector(Ji,d),f}intersectSphere(e,t){Ki.subVectors(e.center,this.origin);let n=Ki.dot(this.direction),r=Ki.dot(Ki)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ki)!==null}intersectTriangle(e,t,n,r,i){Xi.subVectors(t,e),Zi.subVectors(n,e),Qi.crossVectors(Xi,Zi);let a=this.direction.dot(Qi),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Yi.subVectors(this.origin,e);let s=o*this.direction.dot(Zi.crossVectors(Yi,Zi));if(s<0)return null;let c=o*this.direction.dot(Xi.cross(Yi));if(c<0||s+c>a)return null;let l=-o*Yi.dot(Qi);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ea=class extends Gi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new W(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ta=new fr,na=new $i,ra=new Fi,ia=new U,aa=new U,oa=new U,sa=new U,ca=new U,la=new U,ua=new U,da=new U,G=class extends zr{constructor(e=new Ui,t=new ea){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){la.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ca.fromBufferAttribute(s,e),a?la.addScaledVector(ca,r):la.addScaledVector(ca.sub(t),r))}t.add(la)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(i),na.copy(e.ray).recast(e.near),!(ra.containsPoint(na.origin)===!1&&(na.intersectSphere(ra,ia)===null||na.origin.distanceToSquared(ia)>(e.far-e.near)**2))&&(ta.copy(i).invert(),na.copy(e.ray).applyMatrix4(ta),!(n.boundingBox!==null&&na.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,na)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null)if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=pa(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=pa(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}else if(s!==void 0)if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=pa(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=pa(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}};function fa(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;da.copy(s),da.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(da);return l<n.near||l>n.far?null:{distance:l,point:da.clone(),object:e}}function pa(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,aa),e.getVertexPosition(c,oa),e.getVertexPosition(l,sa);let u=fa(e,t,n,r,aa,oa,sa,ua);if(u){let e=new U;li.getBarycoord(ua,aa,oa,sa,e),i&&(u.uv=li.getInterpolatedAttribute(i,s,c,l,e,new H)),a&&(u.uv1=li.getInterpolatedAttribute(a,s,c,l,e,new H)),o&&(u.normal=li.getInterpolatedAttribute(o,s,c,l,e,new U),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new U,materialIndex:0};li.getNormal(aa,oa,sa,t.normal),u.face=t,u.barycoord=e}return u}var ma=class extends or{constructor(e=null,t=1,n=1,r,i,a,o,s,c=De,l=De,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ha=class extends Oi{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ga=new fr,_a=new fr,va=[],ya=new ui,ba=new fr,xa=new G,Sa=new Fi,Ca=class extends G{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ha(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ba)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ui),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ga),ya.copy(e.boundingBox).applyMatrix4(ga),this.boundingBox.union(ya)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ga),Sa.copy(e.boundingSphere).applyMatrix4(ga),this.boundingSphere.union(Sa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(xa.geometry=this.geometry,xa.material=this.material,xa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sa.copy(this.boundingSphere),Sa.applyMatrix4(n),e.ray.intersectsSphere(Sa)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ga),_a.multiplyMatrices(n,ga),xa.matrixWorld=_a,xa.raycast(e,va);for(let e=0,n=va.length;e<n;e++){let n=va[e];n.instanceId=i,n.object=this,t.push(n)}va.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ha(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ma(new Float32Array(r*this.count),r,this.count,Ze,ze));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:`dispose`}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},wa=new U,Ta=new U,Ea=new Gn,Da=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=wa.subVectors(n,t).cross(Ta.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(wa),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ea.getNormalMatrix(e),r=this.coplanarPoint(wa).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Oa=new Fi,ka=new H(.5,.5),Aa=new U,ja=class{constructor(e=new Da,t=new Da,n=new Da,r=new Da,i=new Da,a=new Da){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=en,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Oa.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Oa.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Oa)}intersectsSprite(e){return Oa.center.set(0,0,0),Oa.radius=.7071067811865476+ka.distanceTo(e.center),Oa.applyMatrix4(e.matrixWorld),this.intersectsSphere(Oa)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Aa.x=r.normal.x>0?e.max.x:e.min.x,Aa.y=r.normal.y>0?e.max.y:e.min.y,Aa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Aa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ma=class extends or{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=De,this.minFilter=De,this.generateMipmaps=!1,this.needsUpdate=!0}},Na=class extends or{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Pa=class extends or{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Fa=class extends or{constructor(e,t,n=Re,r,i,a,o=De,s=De,c,l=Ye,u=1){if(l!==1026&&l!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ia=class extends Fa{constructor(e,t=Re,n=301,r,i,a=De,o=De,s,c=Ye){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},La=class extends or{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ra=class e extends Ui{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ji(c,3)),this.setAttribute(`normal`,new ji(l,3)),this.setAttribute(`uv`,new ji(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},za=class e extends Ui{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new U,l=new H;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new ji(a,3)),this.setAttribute(`normal`,new ji(o,3)),this.setAttribute(`uv`,new ji(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ba=class e extends Ui{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new ji(u,3)),this.setAttribute(`normal`,new ji(d,3)),this.setAttribute(`uv`,new ji(f,2));function _(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new H,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Va=class e extends Ui{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new ji(i,3)),this.setAttribute(`normal`,new ji(i.slice(),3)),this.setAttribute(`uv`,new ji(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new U,r=new U,i=new U;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new U;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new U;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new U,t=new U,n=new U,r=new U,o=new H,s=new H,c=new H;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Ha=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){un(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new H:new U);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,r=[],i=[],a=[],o=new U,s=new fr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new U)}i[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(xn(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(xn(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ua=class extends Ha{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new H){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Wa=class extends Ua{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Ga(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Ka=new U,qa=new U,Ja=new Ga,Ya=new Ga,Xa=new Ga,Za=class extends Ha{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(qa.subVectors(r[0],r[1]).add(r[0]),c=qa);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Ka.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Ka),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Ja.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Ya.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Xa.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Ja.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Ya.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Xa.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Ja.calc(s),Ya.calc(s),Xa.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Qa(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function $a(e,t){let n=1-e;return n*n*t}function eo(e,t){return 2*(1-e)*e*t}function to(e,t){return e*e*t}function no(e,t,n,r){return $a(e,t)+eo(e,n)+to(e,r)}function ro(e,t){let n=1-e;return n*n*n*t}function io(e,t){let n=1-e;return 3*n*n*e*t}function ao(e,t){return 3*(1-e)*e*e*t}function oo(e,t){return e*e*e*t}function so(e,t,n,r,i){return ro(e,t)+io(e,n)+ao(e,r)+oo(e,i)}var co=class extends Ha{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(so(e,r.x,i.x,a.x,o.x),so(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lo=class extends Ha{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(so(e,r.x,i.x,a.x,o.x),so(e,r.y,i.y,a.y,o.y),so(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},uo=class extends Ha{constructor(e=new H,t=new H){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fo=class extends Ha{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},po=class extends Ha{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(no(e,r.x,i.x,a.x),no(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mo=class extends Ha{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(no(e,r.x,i.x,a.x),no(e,r.y,i.y,a.y),no(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ho=class extends Ha{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new H){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Qa(o,s.x,c.x,l.x,u.x),Qa(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this}},go=Object.freeze({__proto__:null,ArcCurve:Wa,CatmullRomCurve3:Za,CubicBezierCurve:co,CubicBezierCurve3:lo,EllipseCurve:Ua,LineCurve:uo,LineCurve3:fo,QuadraticBezierCurve:po,QuadraticBezierCurve3:mo,SplineCurve:ho}),_o=class extends Ha{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new go[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new go[n.type]().fromJSON(n))}return this}},vo=class extends _o{constructor(e){super(),this.type=`Path`,this.currentPoint=new H,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new uo(this.currentPoint.clone(),new H(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new po(this.currentPoint.clone(),new H(e,t),new H(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new co(this.currentPoint.clone(),new H(e,t),new H(n,r),new H(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new ho([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Ua(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},yo=class extends vo{constructor(e){super(e),this.uuid=bn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new vo().fromJSON(n))}return this}};function bo(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=xo(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=Oo(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Co(a,o,n,s,c,l,0),o}function xo(e,t,n,r,i){let a;if(i===Qo(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Yo(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Yo(i/r|0,e[i],e[i+1],a);return a&&Vo(a,a.next)&&(Xo(a),a=a.next),a}function So(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Vo(n,n.next)||Bo(n.prev,n,n.next)===0)){if(Xo(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Co(e,t,n,r,i,a,o){if(!e)return;!o&&a&&No(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?To(e,r,i,a):wo(e)){t.push(c.i,e.i,l.i),Xo(e),e=l.next,s=l.next;continue}if(e=l,e===s){o?o===1?(e=Eo(So(e),t),Co(e,t,n,r,i,a,2)):o===2&&Do(e,t,n,r,i,a):Co(So(e),t,n,r,i,a,1);break}}}function wo(e){let t=e.prev,n=e,r=e.next;if(Bo(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Ro(i,s,a,c,o,l,m.x,m.y)&&Bo(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function To(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Bo(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Fo(p,m,t,n,r),v=Fo(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ro(s,u,c,d,l,f,y.x,y.y)&&Bo(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Ro(s,u,c,d,l,f,b.x,b.y)&&Bo(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ro(s,u,c,d,l,f,y.x,y.y)&&Bo(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Ro(s,u,c,d,l,f,b.x,b.y)&&Bo(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Eo(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Vo(r,i)&&Ho(r,n,n.next,i)&&Ko(r,i)&&Ko(i,r)&&(t.push(r.i,n.i,i.i),Xo(n),Xo(n.next),n=e=i),n=n.next}while(n!==e);return So(n)}function Do(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&zo(o,e)){let s=Jo(o,e);o=So(o,o.next),s=So(s,s.next),Co(o,t,n,r,i,a,0),Co(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Oo(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=xo(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Io(o))}i.sort(ko);for(let e=0;e<i.length;e++)n=Ao(i[e],n);return n}function ko(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function Ao(e,t){let n=jo(e,t);if(!n)return t;let r=Jo(n,e);return So(r,r.next),So(n,n.next)}function jo(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Vo(e,n))return n;do{if(Vo(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Lo(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Ko(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Mo(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Mo(e,t){return Bo(e.prev,e,t.prev)<0&&Bo(t.next,e,e.next)<0}function No(e,t,n,r){let i=e;do i.z===0&&(i.z=Fo(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Po(i)}function Po(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Fo(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Io(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Lo(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Ro(e,t,n,r,i,a,o,s){return!(e===o&&t===s)&&Lo(e,t,n,r,i,a,o,s)}function zo(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Go(e,t)&&(Ko(e,t)&&Ko(t,e)&&qo(e,t)&&(Bo(e.prev,e,t.prev)||Bo(e,t.prev,t))||Vo(e,t)&&Bo(e.prev,e,e.next)>0&&Bo(t.prev,t,t.next)>0)}function Bo(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Vo(e,t){return e.x===t.x&&e.y===t.y}function Ho(e,t,n,r){let i=Wo(Bo(e,t,n)),a=Wo(Bo(e,t,r)),o=Wo(Bo(n,r,e)),s=Wo(Bo(n,r,t));return!!(i!==a&&o!==s||i===0&&Uo(e,n,t)||a===0&&Uo(e,r,t)||o===0&&Uo(n,e,r)||s===0&&Uo(n,t,r))}function Uo(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Wo(e){return e>0?1:e<0?-1:0}function Go(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Ho(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Ko(e,t){return Bo(e.prev,e,e.next)<0?Bo(e,t,e.next)>=0&&Bo(e,e.prev,t)>=0:Bo(e,t,e.prev)<0||Bo(e,e.next,t)<0}function qo(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Jo(e,t){let n=Zo(e.i,e.x,e.y),r=Zo(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Yo(e,t,n,r){let i=Zo(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Xo(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Zo(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Qo(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var $o=class{static triangulate(e,t,n=2){return bo(e,t,n)}},es=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];ts(e),ns(n,e);let a=e.length;t.forEach(ts);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,ns(n,t[e]);let o=$o.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function ts(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function ns(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var rs=class e extends Ui{constructor(e=new yo([new H(.5,.5),new H(-.5,.5),new H(-.5,-.5),new H(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++){let n=e[t];a(n)}this.setAttribute(`position`,new ji(r,3)),this.setAttribute(`uv`,new ji(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0?!0:t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?is:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new U,b=new U,x=new U}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!es.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];es.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));if(s<=10000000000000001e-36*c*c){e.splice(r,1),n--;continue}t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||dn(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new H(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new H(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let ee=[],M,te=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);ee.push(M),te=te.concat(M)}let N;if(p===0)N=es.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);I(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=ee[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);I(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}N=es.triangulateShape(e,t)}let P=N.length,ne=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],te[e],ne):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),I(x.x,x.y,x.z)):I(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],te[t],ne):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),I(x.x,x.y,x.z)):I(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);I(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=ee[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?I(i.x,i.y+g[s-1].y,g[s-1].x+n):I(i.x,i.y,c+n)}}}re(),F();function re(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<P;e++){let n=N[e];ae(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<P;e++){let n=N[e];ae(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<P;e++){let t=N[e];ae(t[2],t[1],t[0])}for(let e=0;e<P;e++){let t=N[e];ae(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function F(){let e=r.length/3,t=0;ie(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ie(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function ie(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);oe(t+r+n,t+i+n,t+i+a,t+r+a)}}}function I(e,t,n){a.push(e),a.push(t),a.push(n)}function ae(e,t,i){L(e),L(t),L(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);se(o[0]),se(o[1]),se(o[2])}function oe(e,t,i,a){L(e),L(t),L(a),L(t),L(i),L(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);se(s[0]),se(s[1]),se(s[3]),se(s[1]),se(s[2]),se(s[3])}function L(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function se(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return as(t,n,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new go[i.type]().fromJSON(i)),new e(r,t.options)}},is={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new H(a,o),new H(s,c),new H(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new H(o,1-c),new H(l,1-d),new H(f,1-m),new H(h,1-_)]:[new H(s,1-c),new H(u,1-d),new H(p,1-m),new H(g,1-_)]}};function as(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var os=class e extends Va{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ss=class e extends Ui{constructor(e=[new H(0,-.5),new H(.5,0),new H(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=xn(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new U,d=new H,f=new U,p=new U,m=new U,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new ji(a,3)),this.setAttribute(`uv`,new ji(o,2)),this.setAttribute(`normal`,new ji(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},cs=class e extends Ui{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ji(p,3)),this.setAttribute(`normal`,new ji(m,3)),this.setAttribute(`uv`,new ji(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ls=class e extends Ui{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new U,p=new H;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new ji(s,3)),this.setAttribute(`normal`,new ji(c,3)),this.setAttribute(`uv`,new ji(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},us=class e extends Ui{constructor(e=new mo(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,s=new U,c=new H,l=new U,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new ji(u,3)),this.setAttribute(`normal`,new ji(d,3)),this.setAttribute(`uv`,new ji(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new go[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ds(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ps(i))i.isRenderTargetTexture?(un(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i))if(ps(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice();else t[n][r]=i}}return t}function fs(e){let t={};for(let n=0;n<e.length;n++){let r=ds(e[n]);for(let e in r)t[e]=r[e]}return t}function ps(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ms(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function hs(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Xn.workingColorSpace}var gs={clone:ds,merge:fs},_s=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vs=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ys=class extends Gi{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_s,this.fragmentShader=vs,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ds(e.uniforms),this.uniformsGroups=ms(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},bs=class extends ys{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},xs=class extends Gi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new W(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ss=class extends Gi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new W(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sr,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cs=class extends Gi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Gt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ws=class extends Gi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ts(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}var Es=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},Ds=class extends Es{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ht,endingEnd:Ht}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ut:i=e,o=2*t-n;break;case Wt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ut:a=e,s=2*n-t;break;case Wt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Os=class extends Es{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ks=class extends Es{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},As=class extends Es{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.settings||this.DefaultSettings_,u=l.inTangents,d=l.outTangents;if(!u||!d){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let f=o*2,p=e-1;for(let l=0;l!==o;++l){let o=a[c+l],m=a[s+l],h=p*f+l*2,g=d[h],_=d[h+1],v=e*f+l*2,y=u[v],b=u[v+1],x=(n-t)/(r-t),S,C,w,T,E;for(let e=0;e<8;e++){S=x*x,C=S*x,w=1-x,T=w*w,E=T*w;let e=E*t+3*T*x*g+3*w*S*y+C*r-n;if(Math.abs(e)<1e-10)break;let i=3*T*(g-t)+6*w*x*(y-g)+3*S*(r-y);if(Math.abs(i)<1e-10)break;x-=e/i,x=Math.max(0,Math.min(1,x))}i[l]=E*o+3*T*x*_+3*w*S*b+C*m}return i}},js=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Ts(t,this.TimeBufferType),this.values=Ts(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ts(e.times,Array),values:Ts(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ks(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Os(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ds(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new As(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case Rt:t=this.InterpolantFactoryMethodDiscrete;break;case zt:t=this.InterpolantFactoryMethodLinear;break;case Bt:t=this.InterpolantFactoryMethodSmooth;break;case Vt:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t);return un(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rt;case this.InterpolantFactoryMethodLinear:return zt;case this.InterpolantFactoryMethodSmooth:return Bt;case this.InterpolantFactoryMethodBezier:return Vt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(dn(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(dn(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){dn(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){dn(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&nn(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){dn(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Bt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0]))if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};js.prototype.ValueTypeName=``,js.prototype.TimeBufferType=Float32Array,js.prototype.ValueBufferType=Float32Array,js.prototype.DefaultInterpolation=zt;var Ms=class extends js{constructor(e,t,n){super(e,t,n)}};Ms.prototype.ValueTypeName=`bool`,Ms.prototype.ValueBufferType=Array,Ms.prototype.DefaultInterpolation=Rt,Ms.prototype.InterpolantFactoryMethodLinear=void 0,Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Ns=class extends js{constructor(e,t,n,r){super(e,t,n,r)}};Ns.prototype.ValueTypeName=`color`;var Ps=class extends js{constructor(e,t,n,r){super(e,t,n,r)}};Ps.prototype.ValueTypeName=`number`;var Fs=class extends Es{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Hn.slerpFlat(i,0,a,c-o,a,c,s);return i}},Is=class extends js{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Fs(this.times,this.values,this.getValueSize(),e)}};Is.prototype.ValueTypeName=`quaternion`,Is.prototype.InterpolantFactoryMethodSmooth=void 0;var Ls=class extends js{constructor(e,t,n){super(e,t,n)}};Ls.prototype.ValueTypeName=`string`,Ls.prototype.ValueBufferType=Array,Ls.prototype.DefaultInterpolation=Rt,Ls.prototype.InterpolantFactoryMethodLinear=void 0,Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends js{constructor(e,t,n,r){super(e,t,n,r)}};Rs.prototype.ValueTypeName=`vector`;var zs={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Bs(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Bs(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Bs(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var Vs=class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},Hs=new Vs,Us=class{constructor(e){this.manager=e===void 0?Hs:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Us.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Ws=new WeakMap,Gs=class extends Us{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=zs.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=Ws.get(a);e===void 0&&(e=[],Ws.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=rn(`img`);function s(){l(),t&&t(this);let n=Ws.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}Ws.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),zs.remove(`image:${e}`);let n=Ws.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}Ws.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),zs.add(`image:${e}`,o),i.manager.itemStart(e),o.src=e,o}},Ks=class extends Us{constructor(e){super(e)}load(e,t,n,r){let i=new or,a=new Gs(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},qs=class extends zr{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new W(e),this.intensity=t}dispose(){this.dispatchEvent({type:`dispose`})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Js=class extends qs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(zr.DEFAULT_UP),this.updateMatrix(),this.groundColor=new W(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ys=new fr,Xs=new U,Zs=new U,Qs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.mapType=Ne,this.map=null,this.mapPass=null,this.matrix=new fr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ja,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new sr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Xs.setFromMatrixPosition(e.matrixWorld),t.position.copy(Xs),Zs.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zs),t.updateMatrixWorld(),Ys.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ys,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===2001||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ys)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},$s=new U,ec=new Hn,tc=new U,nc=class extends zr{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new fr,this.projectionMatrix=new fr,this.projectionMatrixInverse=new fr,this.coordinateSystem=en,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose($s,ec,tc),tc.x===1&&tc.y===1&&tc.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($s,ec,tc.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose($s,ec,tc),tc.x===1&&tc.y===1&&tc.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($s,ec,tc.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},rc=new U,ic=new H,ac=new H,oc=class extends nc{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=yn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(vn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yn*2*Math.atan(Math.tan(vn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){rc.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rc.x,rc.y).multiplyScalar(-e/rc.z),rc.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rc.x,rc.y).multiplyScalar(-e/rc.z)}getViewSize(e,t){return this.getViewBounds(e,ic,ac),t.subVectors(ac,ic)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(vn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},sc=class extends Qs{constructor(){super(new oc(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=yn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},cc=class extends qs{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(zr.DEFAULT_UP),this.updateMatrix(),this.target=new zr,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new sc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},lc=class extends Qs{constructor(){super(new oc(90,1,.5,500)),this.isPointLightShadow=!0}},uc=class extends qs{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new lc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},dc=class extends nc{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},fc=class extends Qs{constructor(){super(new dc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pc=class extends qs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(zr.DEFAULT_UP),this.updateMatrix(),this.target=new zr,this.shadow=new fc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},mc=-90,hc=1,gc=class extends zr{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new oc(mc,hc,e,t);r.layers=this.layers,this.add(r);let i=new oc(mc,hc,e,t);i.layers=this.layers,this.add(i);let a=new oc(mc,hc,e,t);a.layers=this.layers,this.add(a);let o=new oc(mc,hc,e,t);o.layers=this.layers,this.add(o);let s=new oc(mc,hc,e,t);s.layers=this.layers,this.add(s);let c=new oc(mc,hc,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},_c=class extends oc{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},vc=`\\[\\]\\.:\\/`,yc=RegExp(`[\\[\\]\\.:\\/]`,`g`),bc=`[^\\[\\]\\.:\\/]`,xc=`[^`+vc.replace(`\\.`,``)+`]`,Sc=`((?:WC+[\\/:])*)`.replace(`WC`,bc),Cc=`(WCOD+)?`.replace(`WCOD`,xc),wc=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,bc),Tc=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,bc),Ec=RegExp(`^`+Sc+Cc+wc+Tc+`$`),Dc=[`material`,`materials`,`bones`,`map`],Oc=class{constructor(e,t,n){let r=n||kc.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},kc=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(yc,``)}static parseTrackName(e){let t=Ec.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Dc.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){un(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){dn(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){dn(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){dn(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){dn(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){dn(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){dn(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){dn(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;dn(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){dn(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){dn(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kc.Composite=Oc,kc.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},kc.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},kc.prototype.GetterByBindingType=[kc.prototype._getValue_direct,kc.prototype._getValue_array,kc.prototype._getValue_arrayElement,kc.prototype._getValue_toArray],kc.prototype.SetterByBindingTypeAndVersioning=[[kc.prototype._setValue_direct,kc.prototype._setValue_direct_setNeedsUpdate,kc.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kc.prototype._setValue_array,kc.prototype._setValue_array_setNeedsUpdate,kc.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kc.prototype._setValue_arrayElement,kc.prototype._setValue_arrayElement_setNeedsUpdate,kc.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kc.prototype._setValue_fromArray,kc.prototype._setValue_fromArray_setNeedsUpdate,kc.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class e{static{e.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function Ac(e,t,n,r){let i=jc(r);switch(n){case Ke:return e*t;case Ze:return e*t/i.components*i.byteLength;case Qe:return e*t/i.components*i.byteLength;case $e:return e*t*2/i.components*i.byteLength;case et:return e*t*2/i.components*i.byteLength;case qe:return e*t*3/i.components*i.byteLength;case Je:return e*t*4/i.components*i.byteLength;case tt:return e*t*4/i.components*i.byteLength;case nt:case rt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case it:case at:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case st:case lt:return Math.max(e,16)*Math.max(t,8)/4;case ot:case ct:return Math.max(e,8)*Math.max(t,8)/2;case ut:case dt:case pt:case mt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ft:case ht:case gt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case _t:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case vt:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case yt:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case bt:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case xt:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case St:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ct:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case wt:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Tt:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Et:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Dt:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ot:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case kt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case At:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case jt:case Mt:case Nt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Pt:case Ft:return Math.ceil(e/4)*Math.ceil(t/4)*8;case It:case Lt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function jc(e){switch(e){case Ne:case Pe:return{byteLength:1,components:1};case Ie:case Fe:case Be:return{byteLength:2,components:1};case Ve:case He:return{byteLength:2,components:4};case Re:case Le:case ze:return{byteLength:4,components:1};case We:case Ge:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`184`}})),typeof window<`u`&&(window.__THREE__?un(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`184`);function Mc(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Nc(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Pc={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = inverseTransformDirection( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},K={common:{diffuse:{value:new W(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gn},alphaMap:{value:null},alphaMapTransform:{value:new Gn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gn}},envmap:{envMap:{value:null},envMapRotation:{value:new Gn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gn},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new U},probesMax:{value:new U},probesResolution:{value:new U}},points:{diffuse:{value:new W(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gn},alphaTest:{value:0},uvTransform:{value:new Gn}},sprite:{diffuse:{value:new W(16777215)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gn},alphaMap:{value:null},alphaMapTransform:{value:new Gn},alphaTest:{value:0}}},Fc={basic:{uniforms:fs([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:Pc.meshbasic_vert,fragmentShader:Pc.meshbasic_frag},lambert:{uniforms:fs([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:Pc.meshlambert_vert,fragmentShader:Pc.meshlambert_frag},phong:{uniforms:fs([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Pc.meshphong_vert,fragmentShader:Pc.meshphong_frag},standard:{uniforms:fs([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pc.meshphysical_vert,fragmentShader:Pc.meshphysical_frag},toon:{uniforms:fs([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new W(0)}}]),vertexShader:Pc.meshtoon_vert,fragmentShader:Pc.meshtoon_frag},matcap:{uniforms:fs([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:Pc.meshmatcap_vert,fragmentShader:Pc.meshmatcap_frag},points:{uniforms:fs([K.points,K.fog]),vertexShader:Pc.points_vert,fragmentShader:Pc.points_frag},dashed:{uniforms:fs([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pc.linedashed_vert,fragmentShader:Pc.linedashed_frag},depth:{uniforms:fs([K.common,K.displacementmap]),vertexShader:Pc.depth_vert,fragmentShader:Pc.depth_frag},normal:{uniforms:fs([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:Pc.meshnormal_vert,fragmentShader:Pc.meshnormal_frag},sprite:{uniforms:fs([K.sprite,K.fog]),vertexShader:Pc.sprite_vert,fragmentShader:Pc.sprite_frag},background:{uniforms:{uvTransform:{value:new Gn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pc.background_vert,fragmentShader:Pc.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gn}},vertexShader:Pc.backgroundCube_vert,fragmentShader:Pc.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pc.cube_vert,fragmentShader:Pc.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pc.equirect_vert,fragmentShader:Pc.equirect_frag},distance:{uniforms:fs([K.common,K.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pc.distance_vert,fragmentShader:Pc.distance_frag},shadow:{uniforms:fs([K.lights,K.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:Pc.shadow_vert,fragmentShader:Pc.shadow_frag}};Fc.physical={uniforms:fs([Fc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gn},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gn},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gn},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gn},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gn},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gn},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gn}}]),vertexShader:Pc.meshphysical_vert,fragmentShader:Pc.meshphysical_frag};var Ic={r:0,b:0,g:0},Lc=new fr,Rc=new Gn;Rc.set(-1,0,0,0,1,0,0,0,1);function zc(e,t,n,r,i,a){let o=new W(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new G(new Ra(1,1,1),new ys({name:`BackgroundCubeMaterial`,uniforms:ds(Fc.backgroundCube.uniforms),vertexShader:Fc.backgroundCube.vertexShader,fragmentShader:Fc.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Lc.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Rc),l.material.toneMapped=Xn.getTransfer(i.colorSpace)!==Yt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new G(new cs(2,2),new ys({name:`BackgroundMaterial`,uniforms:ds(Fc.background.uniforms),vertexShader:Fc.background.vertexShader,fragmentShader:Fc.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Xn.getTransfer(i.colorSpace)!==Yt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Ic,hs(e)),n.buffers.color.setClear(Ic.r,Ic.g,Ic.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Bc(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Vc(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function Hc(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return!(t!==1023&&r.convert(t)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(un(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&f===!1&&un(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Uc(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Da,s=new Gn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Wc=4,Gc=[.125,.215,.35,.446,.526,.582],Kc=20,qc=256,Jc=new dc,Yc=new W,Xc=null,Zc=0,Qc=0,$c=!1,el=new U,tl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=el}=i;Xc=this._renderer.getRenderTarget(),Zc=this._renderer.getActiveCubeFace(),Qc=this._renderer.getActiveMipmapLevel(),$c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Xc,Zc,Qc),this._renderer.xr.enabled=$c,e.scissorTest=!1,il(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xc=this._renderer.getRenderTarget(),Zc=this._renderer.getActiveCubeFace(),Qc=this._renderer.getActiveMipmapLevel(),$c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ae,minFilter:Ae,generateMipmaps:!1,type:Be,format:Je,colorSpace:qt,depthBuffer:!1},r=rl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rl(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=nl(r)),this._blurMaterial=ol(r,e,t),this._ggxMaterial=al(r,e,t)}return r}_compileMaterial(e){let t=new G(new Ui,e);this._renderer.compile(t,Jc)}_sceneToCubeUV(e,t,n,r,i){let a=new oc(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(Yc),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new G(new Ra,new ea({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(Yc),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;il(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=cl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sl());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;il(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,Jc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(0+c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-Wc?n-d+Wc:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,il(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,Jc),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,il(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,Jc)}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&dn(`blur direction must be either latitudinal or longitudinal!`);let l=this._lodMeshes[r];l.material=c;let u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/(2*Kc-1),p=i/f,m=isFinite(i)?1+Math.floor(3*p):Kc;m>Kc&&un(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Kc}`);let h=[],g=0;for(let e=0;e<Kc;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];il(t,3*v*(r>_-Wc?r-_+Wc:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,Jc)}};function nl(e){let t=[],n=[],r=[],i=e,a=e-Wc+1+Gc.length;for(let o=0;o<a;o++){let a=2**i;t.push(a);let s=1/a;o>e-Wc?s=Gc[o-e+Wc-1]:o===0&&(s=0),n.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new Ui;h.setAttribute(`position`,new Oi(f,3)),h.setAttribute(`uv`,new Oi(p,2)),h.setAttribute(`faceIndex`,new Oi(m,1)),r.push(new G(h,null)),i>Wc&&i--}return{lodMeshes:r,sizeLods:t,sigmas:n}}function rl(e,t,n){let r=new lr(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function il(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function al(e,t,n){return new ys({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:qc,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ll(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function ol(e,t,n){let r=new Float32Array(Kc),i=new U(0,1,0);return new ys({name:`SphericalGaussianBlur`,defines:{n:Kc,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ll(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function sl(){return new ys({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:ll(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function cl(){return new ys({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ll(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function ll(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}var ul=class extends lr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Na(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Ra(5,5,5),i=new ys({name:`CubemapFromEquirect`,uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new G(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Ae),new gc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function dl(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304)if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}else{let r=n.image;if(r&&r.height>0){let i=new ul(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}else return null}}return n}function o(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new tl(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new tl(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function fl(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&fn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function pl(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0?t:(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++,t)}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?Ai:ki)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function ml(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function hl(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:dn(`WebGLInfo: Unknown draw mode:`,r);break}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function gl(e,t,n){let r=new WeakMap,i=new sr;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ur(h,p,m,u);g.type=ze,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new H(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function _l(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var vl={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function yl(e,t,n,r,i){let a=new lr(t,n,{type:e,depthBuffer:r,stencilBuffer:i,depthTexture:r?new Fa(t,n):void 0}),o=new lr(t,n,{type:Be,depthBuffer:!1,stencilBuffer:!1}),s=new Ui;s.setAttribute(`position`,new ji([-1,3,0,-1,-1,0,3,-1,0],3)),s.setAttribute(`uv`,new ji([0,2,0,0,2,0],2));let c=new bs({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),l=new G(s,c),u=new dc(-1,1,1,-1,0,1),d=null,f=null,p=!1,m,h=null,g=[],_=!1;this.setSize=function(e,t){a.setSize(e,t),o.setSize(e,t);for(let n=0;n<g.length;n++){let r=g[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){g=e,_=g.length>0&&g[0].isRenderPass===!0;let t=a.width,n=a.height;for(let e=0;e<g.length;e++){let r=g[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(p||e.toneMapping===0&&g.length===0)return!1;if(h=t,t!==null){let e=t.width,n=t.height;(a.width!==e||a.height!==n)&&this.setSize(e,n)}return _===!1&&e.setRenderTarget(a),m=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return _},this.end=function(e,t){e.toneMapping=m,p=!0;let n=a,r=o;for(let i=0;i<g.length;i++){let a=g[i];if(a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1)){let e=n;n=r,r=e}}if(d!==e.outputColorSpace||f!==e.toneMapping){d=e.outputColorSpace,f=e.toneMapping,c.defines={},Xn.getTransfer(d)===`srgb`&&(c.defines.SRGB_TRANSFER=``);let t=vl[f];t&&(c.defines[t]=``),c.needsUpdate=!0}c.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(h),e.render(l,u),h=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.depthTexture&&a.depthTexture.dispose(),a.dispose(),o.dispose(),s.dispose(),c.dispose()}}var bl=new or,xl=new Fa(1,1),Sl=new ur,Cl=new dr,wl=new Na,Tl=[],El=[],Dl=new Float32Array(16),Ol=new Float32Array(9),kl=new Float32Array(4);function Al(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Tl[i];if(a===void 0&&(a=new Float32Array(i),Tl[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function jl(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Ml(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Nl(e,t){let n=El[t];n===void 0&&(n=new Int32Array(t),El[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Pl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Fl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(jl(n,t))return;e.uniform2fv(this.addr,t),Ml(n,t)}}function Il(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(jl(n,t))return;e.uniform3fv(this.addr,t),Ml(n,t)}}function Ll(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(jl(n,t))return;e.uniform4fv(this.addr,t),Ml(n,t)}}function Rl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(jl(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ml(n,t)}else{if(jl(n,r))return;kl.set(r),e.uniformMatrix2fv(this.addr,!1,kl),Ml(n,r)}}function zl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(jl(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ml(n,t)}else{if(jl(n,r))return;Ol.set(r),e.uniformMatrix3fv(this.addr,!1,Ol),Ml(n,r)}}function Bl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(jl(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ml(n,t)}else{if(jl(n,r))return;Dl.set(r),e.uniformMatrix4fv(this.addr,!1,Dl),Ml(n,r)}}function Vl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Hl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(jl(n,t))return;e.uniform2iv(this.addr,t),Ml(n,t)}}function Ul(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(jl(n,t))return;e.uniform3iv(this.addr,t),Ml(n,t)}}function Wl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(jl(n,t))return;e.uniform4iv(this.addr,t),Ml(n,t)}}function Gl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Kl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(jl(n,t))return;e.uniform2uiv(this.addr,t),Ml(n,t)}}function ql(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(jl(n,t))return;e.uniform3uiv(this.addr,t),Ml(n,t)}}function Jl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(jl(n,t))return;e.uniform4uiv(this.addr,t),Ml(n,t)}}function Yl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(xl.compareFunction=n.isReversedDepthBuffer()?518:515,a=xl):a=bl,n.setTexture2D(t||a,i)}function Xl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Cl,i)}function Zl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||wl,i)}function Ql(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Sl,i)}function $l(e){switch(e){case 5126:return Pl;case 35664:return Fl;case 35665:return Il;case 35666:return Ll;case 35674:return Rl;case 35675:return zl;case 35676:return Bl;case 5124:case 35670:return Vl;case 35667:case 35671:return Hl;case 35668:case 35672:return Ul;case 35669:case 35673:return Wl;case 5125:return Gl;case 36294:return Kl;case 36295:return ql;case 36296:return Jl;case 35678:case 36198:case 36298:case 36306:case 35682:return Yl;case 35679:case 36299:case 36307:return Xl;case 35680:case 36300:case 36308:case 36293:return Zl;case 36289:case 36303:case 36311:case 36292:return Ql}}function eu(e,t){e.uniform1fv(this.addr,t)}function tu(e,t){let n=Al(t,this.size,2);e.uniform2fv(this.addr,n)}function nu(e,t){let n=Al(t,this.size,3);e.uniform3fv(this.addr,n)}function ru(e,t){let n=Al(t,this.size,4);e.uniform4fv(this.addr,n)}function iu(e,t){let n=Al(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function au(e,t){let n=Al(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ou(e,t){let n=Al(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function su(e,t){e.uniform1iv(this.addr,t)}function cu(e,t){e.uniform2iv(this.addr,t)}function lu(e,t){e.uniform3iv(this.addr,t)}function uu(e,t){e.uniform4iv(this.addr,t)}function du(e,t){e.uniform1uiv(this.addr,t)}function fu(e,t){e.uniform2uiv(this.addr,t)}function pu(e,t){e.uniform3uiv(this.addr,t)}function mu(e,t){e.uniform4uiv(this.addr,t)}function hu(e,t,n){let r=this.cache,i=t.length,a=Nl(n,i);jl(r,a)||(e.uniform1iv(this.addr,a),Ml(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?xl:bl;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function gu(e,t,n){let r=this.cache,i=t.length,a=Nl(n,i);jl(r,a)||(e.uniform1iv(this.addr,a),Ml(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Cl,a[e])}function _u(e,t,n){let r=this.cache,i=t.length,a=Nl(n,i);jl(r,a)||(e.uniform1iv(this.addr,a),Ml(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||wl,a[e])}function vu(e,t,n){let r=this.cache,i=t.length,a=Nl(n,i);jl(r,a)||(e.uniform1iv(this.addr,a),Ml(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Sl,a[e])}function yu(e){switch(e){case 5126:return eu;case 35664:return tu;case 35665:return nu;case 35666:return ru;case 35674:return iu;case 35675:return au;case 35676:return ou;case 5124:case 35670:return su;case 35667:case 35671:return cu;case 35668:case 35672:return lu;case 35669:case 35673:return uu;case 5125:return du;case 36294:return fu;case 36295:return pu;case 36296:return mu;case 35678:case 36198:case 36298:case 36306:case 35682:return hu;case 35679:case 36299:case 36307:return gu;case 35680:case 36300:case 36308:case 36293:return _u;case 36289:case 36303:case 36311:case 36292:return vu}}var bu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$l(t.type)}},xu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yu(t.type)}},Su=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Cu=/(\w+)(\])?(\[|\.)?/g;function wu(e,t){e.seq.push(t),e.map[t.id]=t}function Tu(e,t,n){let r=e.name,i=r.length;for(Cu.lastIndex=0;;){let a=Cu.exec(r),o=Cu.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){wu(n,l===void 0?new bu(s,e,t):new xu(s,e,t));break}else{let e=n.map[s];e===void 0&&(e=new Su(s),wu(n,e)),n=e}}}var Eu=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Tu(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Du(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Ou=37297,ku=0;function Au(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var ju=new Gn;function Mu(e){Xn._getMatrix(ju,Xn.workingColorSpace,e);let t=`mat3( ${ju.elements.map(e=>e.toFixed(4))} )`;switch(Xn.getTransfer(e)){case Jt:return[t,`LinearTransferOETF`];case Yt:return[t,`sRGBTransferOETF`];default:return un(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Nu(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Au(e.getShaderSource(t),r)}else return i}function Pu(e,t){let n=Mu(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}var Fu={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Iu(e,t){let n=Fu[t];return n===void 0?(un(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Lu=new U;function Ru(){return Xn.getLuminanceCoefficients(Lu),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Lu.x.toFixed(4)}, ${Lu.y.toFixed(4)}, ${Lu.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function zu(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Hu).join(`
`)}function Bu(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Vu(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Hu(e){return e!==``}function Uu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Wu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Gu=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ku(e){return e.replace(Gu,Ju)}var qu=new Map;function Ju(e,t){let n=Pc[t];if(n===void 0){let e=qu.get(t);if(e!==void 0)n=Pc[e],un(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return Ku(n)}var Yu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xu(e){return e.replace(Yu,Zu)}function Zu(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Qu(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var $u={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function ed(e){return $u[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var td={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`};function nd(e){return e.envMap===!1?`ENVMAP_TYPE_CUBE`:td[e.envMapMode]||`ENVMAP_TYPE_CUBE`}var rd={302:`ENVMAP_MODE_REFRACTION`};function id(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:rd[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var ad={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function od(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:ad[e.combine]||`ENVMAP_BLENDING_NONE`}function sd(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function cd(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=ed(n),l=nd(n),u=id(n),d=od(n),f=sd(n),p=zu(n),m=Bu(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Hu).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Hu).join(`
`),_.length>0&&(_+=`
`)):(g=[Qu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Hu).join(`
`),_=[Qu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Pc.tonemapping_pars_fragment,n.toneMapping===0?``:Iu(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Pc.colorspace_pars_fragment,Pu(`linearToOutputTexel`,n.outputColorSpace),Ru(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Hu).join(`
`)),o=Ku(o),o=Uu(o,n),o=Wu(o,n),s=Ku(s),s=Uu(s,n),s=Wu(s,n),o=Xu(o),s=Xu(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=Du(i,i.VERTEX_SHADER,y),S=Du(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.morphTargets===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1)if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=Nu(i,x,`vertex`),n=Nu(i,S,`fragment`);dn(`THREE.WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}else o===``?(s===``||c===``)&&(u=!1):un(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new Eu(i,h),T=Vu(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,Ou)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ku++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var ld=0,ud=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new dd(e),t.set(e,n)),n}},dd=class{constructor(e){this.id=ld++,this.code=e,this.usedTimes=0}};function fd(e){return e===1030||e===37490||e===36285}function pd(e,t,n,r,i,a){let o=new Cr,s=new ud,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}function h(i,o,l,u,h,g){let _=u.fog,v=h.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=x&&x.mapping===306?x.image.height:null,C=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision),f!==i.precision&&un(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`));let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0;v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3);let D,O,k,A;if(C){let e=Fc[C];D=e.vertexShader,O=e.fragmentShader}else D=i.vertexShader,O=i.fragmentShader,s.update(i),k=s.getVertexShaderID(i),A=s.getFragmentShaderID(i);let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=h.isInstancedMesh===!0,te=h.isBatchedMesh===!0,N=!!i.map,P=!!i.matcap,ne=!!x,re=!!i.aoMap,F=!!i.lightMap,ie=!!i.bumpMap,I=!!i.normalMap,ae=!!i.displacementMap,oe=!!i.emissiveMap,L=!!i.metalnessMap,se=!!i.roughnessMap,ce=i.anisotropy>0,R=i.clearcoat>0,le=i.dispersion>0,ue=i.iridescence>0,de=i.sheen>0,fe=i.transmission>0,pe=ce&&!!i.anisotropyMap,me=R&&!!i.clearcoatMap,he=R&&!!i.clearcoatNormalMap,z=R&&!!i.clearcoatRoughnessMap,ge=ue&&!!i.iridescenceMap,_e=ue&&!!i.iridescenceThicknessMap,ve=de&&!!i.sheenColorMap,B=de&&!!i.sheenRoughnessMap,ye=!!i.specularMap,be=!!i.specularColorMap,xe=!!i.specularIntensityMap,Se=fe&&!!i.transmissionMap,Ce=fe&&!!i.thicknessMap,we=!!i.gradientMap,Te=!!i.alphaMap,Ee=i.alphaTest>0,De=!!i.alphaHash,Oe=!!i.extensions,ke=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ke=e.toneMapping);let Ae={shaderID:C,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:te,batchingColor:te&&h._colorsTexture!==null,instancing:M,instancingColor:M&&h.instanceColor!==null,instancingMorph:M&&h.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Xn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:N,matcap:P,envMap:ne,envMapMode:ne&&x.mapping,envMapCubeUVHeight:S,aoMap:re,lightMap:F,bumpMap:ie,normalMap:I,displacementMap:ae,emissiveMap:oe,normalMapObjectSpace:I&&i.normalMapType===1,normalMapTangentSpace:I&&i.normalMapType===0,packedNormalMap:I&&i.normalMapType===0&&fd(i.normalMap.format),metalnessMap:L,roughnessMap:se,anisotropy:ce,anisotropyMap:pe,clearcoat:R,clearcoatMap:me,clearcoatNormalMap:he,clearcoatRoughnessMap:z,dispersion:le,iridescence:ue,iridescenceMap:ge,iridescenceThicknessMap:_e,sheen:de,sheenColorMap:ve,sheenRoughnessMap:B,specularMap:ye,specularColorMap:be,specularIntensityMap:xe,transmission:fe,transmissionMap:Se,thicknessMap:Ce,gradientMap:we,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Te,alphaTest:Ee,alphaHash:De,combine:i.combine,mapUv:N&&m(i.map.channel),aoMapUv:re&&m(i.aoMap.channel),lightMapUv:F&&m(i.lightMap.channel),bumpMapUv:ie&&m(i.bumpMap.channel),normalMapUv:I&&m(i.normalMap.channel),displacementMapUv:ae&&m(i.displacementMap.channel),emissiveMapUv:oe&&m(i.emissiveMap.channel),metalnessMapUv:L&&m(i.metalnessMap.channel),roughnessMapUv:se&&m(i.roughnessMap.channel),anisotropyMapUv:pe&&m(i.anisotropyMap.channel),clearcoatMapUv:me&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:he&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:B&&m(i.sheenRoughnessMap.channel),specularMapUv:ye&&m(i.specularMap.channel),specularColorMapUv:be&&m(i.specularColorMap.channel),specularIntensityMapUv:xe&&m(i.specularIntensityMap.channel),transmissionMapUv:Se&&m(i.transmissionMap.channel),thicknessMapUv:Ce&&m(i.thicknessMap.channel),alphaMapUv:Te&&m(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(I||ce),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!v.attributes.uv&&(N||Te),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&I===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:h.isSkinnedMesh===!0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ke,decodeVideoTexture:N&&i.map.isVideoTexture===!0&&Xn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&Xn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Oe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Oe&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ae.vertexUv1s=c.has(1),Ae.vertexUv2s=c.has(2),Ae.vertexUv3s=c.has(3),c.clear(),Ae}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),e.push(o.mask)}function y(e){let t=p[e.type],n;if(t){let e=Fc[t];n=gs.clone(e.uniforms)}else n=e.uniforms;return n}function b(t,n){let r=u.get(n);return r===void 0?(r=new cd(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function S(e){s.remove(e)}function C(){s.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:l,dispose:C}}function md(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function hd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function gd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function _d(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||hd),r.length>1&&r.sort(t||gd),i.length>1&&i.sort(t||gd)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function vd(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new _d,e.set(t,[i])):n>=r.length?(i=new _d,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function yd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new U,color:new W};break;case`SpotLight`:n={position:new U,direction:new U,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new U,halfWidth:new U,halfHeight:new U};break}return e[t.id]=n,n}}}function bd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var xd=0;function Sd(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Cd(e){let t=new yd,n=bd(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new U);let i=new U,a=new fr,o=new fr;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(Sd);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=null;if(y.shadow&&y.shadow.map&&(C=y.shadow.map.texture.format===1030?y.shadow.map.texture:y.shadow.map.depthTexture||y.shadow.map.texture),y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=xd++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}}return{setup:s,setupView:c,state:r}}function wd(e){let t=new Cd(e),n=[],r=[],i=[];function a(e){d.camera=e,n.length=0,r.length=0,i.length=0}function o(e){n.push(e)}function s(e){r.push(e)}function c(e){i.push(e)}function l(){t.setup(n)}function u(e){t.setupView(n,e)}let d={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:s,pushLightProbeGrid:c}}function Td(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new wd(e),t.set(n,[a])):r>=i.length?(a=new wd(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ed=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dd=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Od=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],kd=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Ad=new fr,jd=new U,Md=new U;function Nd(e,t,n){let r=new ja,i=new H,a=new H,o=new sr,s=new Cs,c=new ws,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new ys({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:Ed,fragmentShader:Dd}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Ui;m.setAttribute(`position`,new Oi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new G(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(un(`WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){un(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){un(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new lr(i.x,i.y,{format:$e,type:Be,minFilter:Ae,magFilter:Ae,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Fa(i.x,i.y,ze),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=Ye,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=De,d.map.depthTexture.magFilter=De}else l.isPointLight?(d.map=new ul(i.x),d.map.depthTexture=new Ia(i.x,Re)):(d.map=new lr(i.x,i.y),d.map.depthTexture=new Fa(i.x,i.y,Re)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=Ye,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=Ae,d.map.depthTexture.magFilter=Ae):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=De,d.map.depthTexture.magFilter=De);d.camera.updateProjectionMatrix()}let g=d.map.isWebGLCubeRenderTarget?6:1;for(let t=0;t<g;t++){if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),jd.setFromMatrixPosition(l.matrixWorld),e.position.copy(jd),Md.copy(e.position),Md.add(Od[t]),e.up.copy(kd[t]),e.lookAt(Md),e.updateMatrixWorld(),n.makeTranslation(-jd.x,-jd.y,-jd.z),Ad.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Ad,e.coordinateSystem,e.reversedDepth)}else d.updateMatrices(l);r=d.getFrustum(),b(n,s,d.camera,l,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new lr(i.x,i.y,{format:$e,type:Be})),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value=n.mapSize,f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=y(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)b(c[e],i,a,o,s)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Pd(e,t){function n(){let t=!1,n=new sr,r=null,i=new sr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?L(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=mn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?L(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new W(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,te=0,N=e.getParameter(e.VERSION);N.indexOf(`WebGL`)===-1?N.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),M=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(N)[1]),M=te>=1);let P=null,ne={},re=e.getParameter(e.SCISSOR_BOX),F=e.getParameter(e.VIEWPORT),ie=new sr().fromArray(re),I=new sr().fromArray(F);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),L(e.DEPTH_TEST),o.setFunc(3),me(!1),he(1),L(e.CULL_FACE),fe(0);function L(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function se(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ce(t,n){return f[t]===n?!1:(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function R(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function le(t){return h===t?!1:(e.useProgram(t),h=t,!0)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0){g===!0&&(se(e.BLEND),g=!1);return}if(g===!1&&(L(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:dn(`WebGLState: Invalid blending: `,t);break}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:dn(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:dn(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:dn(`WebGLState: Invalid blending: `,t);break}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}return}a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(ue[n],ue[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function pe(t,n){t.side===2?se(e.CULL_FACE):L(e.CULL_FACE);let r=t.side===1;n&&(r=!r),me(r),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ge(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?L(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)}function me(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function he(t){t===0?se(e.CULL_FACE):(L(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function z(t){t!==k&&(M&&e.lineWidth(t),k=t)}function ge(t,n,r){t?(L(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n),e.polygonOffset(n,r))):se(e.POLYGON_OFFSET_FILL)}function _e(t){t?L(e.SCISSOR_TEST):se(e.SCISSOR_TEST)}function ve(t){t===void 0&&(t=e.TEXTURE0+ee-1),P!==t&&(e.activeTexture(t),P=t)}function B(t,n,r){r===void 0&&(r=P===null?e.TEXTURE0+ee-1:P);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(P!==r&&(e.activeTexture(r),P=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)}function ye(){let t=ne[P];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function be(){try{e.compressedTexImage2D(...arguments)}catch(e){dn(`WebGLState:`,e)}}function xe(){try{e.compressedTexImage3D(...arguments)}catch(e){dn(`WebGLState:`,e)}}function Se(){try{e.texSubImage2D(...arguments)}catch(e){dn(`WebGLState:`,e)}}function Ce(){try{e.texSubImage3D(...arguments)}catch(e){dn(`WebGLState:`,e)}}function we(){try{e.compressedTexSubImage2D(...arguments)}catch(e){dn(`WebGLState:`,e)}}function Te(){try{e.compressedTexSubImage3D(...arguments)}catch(e){dn(`WebGLState:`,e)}}function Ee(){try{e.texStorage2D(...arguments)}catch(e){dn(`WebGLState:`,e)}}function De(){try{e.texStorage3D(...arguments)}catch(e){dn(`WebGLState:`,e)}}function Oe(){try{e.texImage2D(...arguments)}catch(e){dn(`WebGLState:`,e)}}function ke(){try{e.texImage3D(...arguments)}catch(e){dn(`WebGLState:`,e)}}function Ae(t){return d[t]===void 0?e.getParameter(t):d[t]}function je(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Me(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))}function Ne(t){I.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),I.copy(t))}function Pe(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function Fe(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function Ie(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},P=null,ne={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new W(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ie.set(0,0,e.canvas.width,e.canvas.height),I.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:L,disable:se,bindFramebuffer:ce,drawBuffers:R,useProgram:le,setBlending:fe,setMaterial:pe,setFlipSided:me,setCullFace:he,setLineWidth:z,setPolygonOffset:ge,setScissorTest:_e,activeTexture:ve,bindTexture:B,unbindTexture:ye,compressedTexImage2D:be,compressedTexImage3D:xe,texImage2D:Oe,texImage3D:ke,pixelStorei:je,getParameter:Ae,updateUBOMapping:Pe,uniformBlockBinding:Fe,texStorage2D:Ee,texStorage3D:De,texSubImage2D:Se,texSubImage3D:Ce,compressedTexSubImage2D:we,compressedTexSubImage3D:Te,scissor:Me,viewport:Ne,reset:Ie}}function Fd(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new H,u=new WeakMap,d=new Set,f,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function h(e,t){return m?new OffscreenCanvas(e,t):rn(`canvas`)}function g(e,t,n){let r=1,i=be(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1)if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=h(n,a));let o=t?h(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),un(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}else return`data`in e&&un(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e;return e}function _(e){return e.generateMipmaps}function v(t){e.generateMipmap(t)}function y(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function b(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];un(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||un(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Jt:Xn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function x(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,un(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function S(e,t){return _(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function C(e){let t=e.target;t.removeEventListener(`dispose`,C),T(t),t.isVideoTexture&&u.delete(t),t.isHTMLTexture&&d.delete(t)}function w(e){let t=e.target;t.removeEventListener(`dispose`,w),D(t)}function T(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&E(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function E(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function D(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(i[t])}r.remove(t)}let O=0;function k(){O=0}function A(){return O}function j(e){O=e}function ee(){let e=O;return e>=i.maxTextures&&un(`WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+i.maxTextures),O+=1,e}function M(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function te(t,i){let a=r.get(t);if(t.isVideoTexture&&B(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)un(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)un(`WebGLRenderer: Texture marked for update but image is incomplete`);else{se(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function N(t,i){let a=r.get(t);if(t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version){se(a,t,i);return}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i)}function P(t,i){let a=r.get(t);if(t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version){se(a,t,i);return}n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function ne(t,i){let a=r.get(t);if(t.isCubeDepthTexture!==!0&&t.version>0&&a.__version!==t.version){ce(a,t,i);return}n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let re={[we]:e.REPEAT,[Te]:e.CLAMP_TO_EDGE,[Ee]:e.MIRRORED_REPEAT},F={[De]:e.NEAREST,[Oe]:e.NEAREST_MIPMAP_NEAREST,[ke]:e.NEAREST_MIPMAP_LINEAR,[Ae]:e.LINEAR,[je]:e.LINEAR_MIPMAP_NEAREST,[Me]:e.LINEAR_MIPMAP_LINEAR},ie={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function I(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&un(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,re[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,re[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,re[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,F[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,F[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ie[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ae(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,C));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=M(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&E(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function oe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function L(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=oe(n.start,r.width,4),c=oe(t.start,r.width,4);n.start<=i+1&&a===c&&oe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function se(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ae(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Xn.getPrimaries(Xn.workingColorSpace),r=o.colorSpace===``?null:Xn.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=g(o.image,!1,i.maxTextureSize);t=ye(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=b(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);I(c,o);let h,y=o.mipmaps,C=o.isVideoTexture!==!0,w=f.__version===void 0||l===!0,T=u.dataReady,E=S(o,t);if(o.isDepthTexture)m=x(o.format===Xe,o.type),w&&(C?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture)if(y.length>0){C&&w&&n.texStorage2D(e.TEXTURE_2D,E,m,y[0].width,y[0].height);for(let t=0,i=y.length;t<i;t++)h=y[t],C?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else C?(w&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&L(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data);else if(o.isCompressedTexture)if(o.isCompressedArrayTexture){C&&w&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,y[0].width,y[0].height,t.depth);for(let i=0,a=y.length;i<a;i++)if(h=y[i],o.format!==1023)if(r!==null)if(C){if(T)if(o.layerUpdates.size>0){let t=Ac(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}o.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0);else un(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`);else C?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data)}else{C&&w&&n.texStorage2D(e.TEXTURE_2D,E,m,y[0].width,y[0].height);for(let t=0,i=y.length;t<i;t++)h=y[t],o.format===1023?C?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?un(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):C?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}else if(o.isDataArrayTexture)if(C){if(w&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T)if(o.layerUpdates.size>0){let i=Ac(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isData3DTexture)C?(w&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(w)if(C)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}let r=e.RGBA,i=e.RGBA,a=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,r,i,a,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(y.length>0){if(C&&w){let t=be(y[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=y.length;t<i;t++)h=y[t],C?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(C){if(w){let r=be(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);_(o)&&v(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ce(t,o,s){if(o.image.length!==6)return;let c=ae(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Xn.getPrimaries(Xn.workingColorSpace),r=o.colorSpace===``?null:Xn.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=g(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ye(o,m[e]);let h=m[0],y=a.convert(o.format,o.colorSpace),x=a.convert(o.type),C=b(o.internalFormat,y,x,o.normalized,o.colorSpace),w=o.isVideoTexture!==!0,T=u.__version===void 0||c===!0,E=l.dataReady,D=S(o,h);I(e.TEXTURE_CUBE_MAP,o);let O;if(f){w&&T&&n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,h.width,h.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let r=0;r<O.length;r++){let i=O[r];o.format===1023?w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,y,x,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,y,x,i.data):y===null?un(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):w?E&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,y,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,i.data)}}}else{if(O=o.mipmaps,w&&T){O.length>0&&D++;let t=be(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,t.width,t.height)}for(let t=0;t<6;t++)if(p){w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,y,x,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,m[t].width,m[t].height,0,y,x,m[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,y,x,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,i.width,i.height,0,y,x,i.data)}}else{w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,y,x,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,y,x,m[t]);for(let r=0;r<O.length;r++){let i=O[r];w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,y,x,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,y,x,i.image[t])}}}_(o)&&v(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function R(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=b(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ve(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,_e(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function le(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=x(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ve(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,_e(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=b(o.internalFormat,c,l,o.normalized,o.colorSpace);ve(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,_e(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ue(t,i,o){let c=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let l=r.get(i.depthTexture);if(l.__renderTarget=i,(!l.__webglTexture||i.depthTexture.image.width!==i.width||i.depthTexture.image.height!==i.height)&&(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),c){if(l.__webglInit===void 0&&(l.__webglInit=!0,i.depthTexture.addEventListener(`dispose`,C)),l.__webglTexture===void 0){l.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,l.__webglTexture),I(e.TEXTURE_CUBE_MAP,i.depthTexture);let t=a.convert(i.depthTexture.format),r=a.convert(i.depthTexture.type),o;i.depthTexture.format===1026?o=e.DEPTH_COMPONENT24:i.depthTexture.format===1027&&(o=e.DEPTH24_STENCIL8);for(let n=0;n<6;n++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0,o,i.width,i.height,0,t,r,null)}}else te(i.depthTexture,0);let u=l.__webglTexture,d=_e(i),f=c?e.TEXTURE_CUBE_MAP_POSITIVE_X+o:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ve(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ve(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`Unknown depthTexture format`)}function de(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer)if(a)for(let e=0;e<6;e++)ue(i.__webglFramebuffer[e],t,e);else{let e=t.texture.mipmaps;e&&e.length>0?ue(i.__webglFramebuffer[0],t,0):ue(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),le(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),le(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function fe(t,n,i){let a=r.get(t);n!==void 0&&R(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&de(t)}function pe(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,w);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ve(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=b(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=_e(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),le(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),I(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)R(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else R(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);_(i)&&v(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),I(c,a),R(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),_(a)&&v(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),I(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)R(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else R(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);_(i)&&v(r),n.unbindTexture()}t.depthBuffer&&de(t)}function me(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(_(a)){let t=y(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),v(t),n.unbindTexture()}}}let he=[],z=[];function ge(t){if(t.samples>0){if(ve(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer);let f=t.texture.mipmaps;f&&f.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(he.length=0,z.length=0,he.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.resolveDepthBuffer===!1&&(he.push(l),z.push(l),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,z)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,he))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function _e(e){return Math.min(i.maxSamples,e.samples)}function ve(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function B(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function ye(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Xn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&un(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):dn(`WebGLTextures: Unsupported texture color space:`,n)),t}function be(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=ee,this.resetTextureUnits=k,this.getTextureUnits=A,this.setTextureUnits=j,this.setTexture2D=te,this.setTexture2DArray=N,this.setTexture3D=P,this.setTextureCube=ne,this.rebindTextures=fe,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=me,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=R,this.useMultisampledRTT=ve,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function Id(e,t){function n(n,r=``){let i,a=Xn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(a===`srgb`)if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491)if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Ld=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rd=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,zd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new La(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ys({vertexShader:Ld,fragmentShader:Rd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new G(new cs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bd=class extends hn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new zd,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new H,C=null,w=new oc;w.viewport=new sr;let T=new oc;T.viewport=new sr;let E=[w,T],D=new _c,O=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Hr,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Hr,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Hr,b[e]=t),t.getHandSpace()};function A(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function j(){r.removeEventListener(`select`,A),r.removeEventListener(`selectstart`,A),r.removeEventListener(`selectend`,A),r.removeEventListener(`squeeze`,A),r.removeEventListener(`squeezestart`,A),r.removeEventListener(`squeezeend`,A),r.removeEventListener(`end`,j),r.removeEventListener(`inputsourceschange`,ee);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}O=null,k=null,h.reset();for(let e in g)delete g[e];e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&un(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&un(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,A),r.addEventListener(`selectstart`,A),r.addEventListener(`selectend`,A),r.addEventListener(`squeeze`,A),r.addEventListener(`squeezestart`,A),r.addEventListener(`squeezeend`,A),r.addEventListener(`end`,j),r.addEventListener(`inputsourceschange`,ee),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?Xe:Ye,a=_.stencil?Ue:Re);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new lr(d.textureWidth,d.textureHeight,{format:Je,type:Ne,depthTexture:new Fa(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new lr(f.framebufferWidth,f.framebufferHeight,{format:Je,type:Ne,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function ee(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}let M=new U,te=new U;function N(e,t,n){M.setFromMatrixPosition(t.matrixWorld),te.setFromMatrixPosition(n.matrixWorld);let r=M.distanceTo(te),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),D.near=T.near=w.near=t,D.far=T.far=w.far=n,(O!==D.near||k!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,k=D.far),D.layers.mask=e.layers.mask|6,w.layers.mask=D.layers.mask&-5,T.layers.mask=D.layers.mask&-3;let i=e.parent,a=D.cameras;P(D,i);for(let e=0;e<a.length;e++)P(a[e],i);a.length===2?N(D,w,T):D.projectionMatrix.copy(w.projectionMatrix),ne(e,D,i)};function ne(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=yn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(D)},this.getCameraTexture=function(e){return g[e]};let re=null;function F(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==D.cameras.length&&(D.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=E[n];o===void 0&&(o=new oc,o.layers.enable(n),o.viewport=new sr,E[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(D.matrix.copy(o.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),i===!0&&D.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new La,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let ie=new Mc;ie.setAnimationLoop(F),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},Vd=new fr,Hd=new Gn;Hd.set(-1,0,0,0,1,0,0,0,1);function Ud(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,hs(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Vd.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Hd),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Wd(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(m(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return dn(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(p(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=h(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):ArrayBuffer.isView(o)?i.__data.set(new o.constructor(o.buffer,o.byteOffset,i.__data.length)):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return typeof i==`number`||typeof i==`boolean`?r[a]=i:ArrayBuffer.isView(i)?r[a]=i.slice():r[a]=i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=h(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?un(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):un(`WebGLRenderer: Unsupported uniform value type.`,e),t}function g(t){let n=t.target;n.removeEventListener(`dispose`,g);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:_}}var Gd=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Kd=null;function qd(){return Kd===null&&(Kd=new ma(Gd,16,16,$e,Be),Kd.name=`DFG_LUT`,Kd.minFilter=Ae,Kd.magFilter=Ae,Kd.wrapS=Te,Kd.wrapT=Te,Kd.generateMipmaps=!1,Kd.needsUpdate=!0),Kd}var Jd=class{constructor(e={}){let{canvas:t=an(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Ne}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([tt,et,Qe]),g=new Set([Ne,Re,Ie,Ue,Ve,He]),_=new Uint32Array(4),v=new Int32Array(4),y=new U,b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null;this._outputColorSpace=Kt;let O=0,k=0,A=null,j=-1,ee=null,M=new sr,te=new sr,N=null,P=new W(0),ne=0,re=t.width,F=t.height,ie=1,I=null,ae=null,oe=new sr(0,0,re,F),L=new sr(0,0,re,F),se=!1,ce=new ja,R=!1,le=!1,ue=new fr,de=new U,fe=new sr,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},me=!1;function he(){return A===null?ie:1}let z=n;function ge(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r184`),t.addEventListener(`webglcontextlost`,Ye,!1),t.addEventListener(`webglcontextrestored`,Xe,!1),t.addEventListener(`webglcontextcreationerror`,Ze,!1),z===null){let t=`webgl2`;if(z=ge(t,e),z===null)throw ge(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw dn(`WebGLRenderer: `+e.message),e}let _e,ve,B,ye,be,xe,Se,Ce,we,Te,Ee,De,Oe,ke,Ae,je,Pe,Fe,Le,ze,We,Ge,Ke;function qe(){_e=new fl(z),_e.init(),We=new Id(z,_e),ve=new Hc(z,_e,e,We),B=new Pd(z,_e),ve.reversedDepthBuffer&&d&&B.buffers.depth.setReversed(!0),ye=new hl(z),be=new md,xe=new Fd(z,_e,B,be,ve,We,ye),Se=new dl(T),Ce=new Nc(z),Ge=new Bc(z,Ce),we=new pl(z,Ce,ye,Ge),Te=new _l(z,we,Ce,Ge,ye),Fe=new gl(z,ve,xe),Ae=new Uc(be),Ee=new pd(T,Se,_e,ve,Ge,Ae),De=new Ud(T,be),Oe=new vd,ke=new Td(_e),Pe=new zc(T,Se,B,Te,p,s),je=new Nd(T,Te,ve),Ke=new Wd(z,ye,ve,B),Le=new Vc(z,_e,ye),ze=new ml(z,_e,ye),ye.programs=Ee.programs,T.capabilities=ve,T.extensions=_e,T.properties=be,T.renderLists=Oe,T.shadowMap=je,T.state=B,T.info=ye}qe(),m!==1009&&(w=new yl(m,t.width,t.height,r,i));let Je=new Bd(T,z);this.xr=Je,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let e=_e.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=_e.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(e){e!==void 0&&(ie=e,this.setSize(re,F,!1))},this.getSize=function(e){return e.set(re,F)},this.setSize=function(e,n,r=!0){if(Je.isPresenting){un(`WebGLRenderer: Can't change size while VR device is presenting.`);return}re=e,F=n,t.width=Math.floor(e*ie),t.height=Math.floor(n*ie),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.getDrawingBufferSize=function(e){return e.set(re*ie,F*ie).floor()},this.setDrawingBufferSize=function(e,n,r){re=e,F=n,ie=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009){dn(`THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);return}if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){un(`THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])},this.getCurrentViewport=function(e){return e.copy(M)},this.getViewport=function(e){return e.copy(oe)},this.setViewport=function(e,t,n,r){e.isVector4?oe.set(e.x,e.y,e.z,e.w):oe.set(e,t,n,r),B.viewport(M.copy(oe).multiplyScalar(ie).round())},this.getScissor=function(e){return e.copy(L)},this.setScissor=function(e,t,n,r){e.isVector4?L.set(e.x,e.y,e.z,e.w):L.set(e,t,n,r),B.scissor(te.copy(L).multiplyScalar(ie).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(e){B.setScissorTest(se=e)},this.setOpaqueSort=function(e){I=e},this.setTransparentSort=function(e){ae=e},this.getClearColor=function(e){return e.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(A!==null){let t=A.texture.format;e=h.has(t)}if(e){let e=A.texture.type,t=g.has(e),n=Pe.getClearColor(),r=Pe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,z.clearBufferuiv(z.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,z.clearBufferiv(z.COLOR,0,v))}else r|=z.COLOR_BUFFER_BIT}t&&(r|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&z.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Ye,!1),t.removeEventListener(`webglcontextrestored`,Xe,!1),t.removeEventListener(`webglcontextcreationerror`,Ze,!1),Pe.dispose(),Oe.dispose(),ke.dispose(),be.dispose(),Se.dispose(),Te.dispose(),Ge.dispose(),Ke.dispose(),Ee.dispose(),Je.dispose(),Je.removeEventListener(`sessionstart`,st),Je.removeEventListener(`sessionend`,ct),lt.stop()};function Ye(e){e.preventDefault(),cn(`WebGLRenderer: Context Lost.`),E=!0}function Xe(){cn(`WebGLRenderer: Context Restored.`),E=!1;let e=ye.autoReset,t=je.enabled,n=je.autoUpdate,r=je.needsUpdate,i=je.type;qe(),ye.autoReset=e,je.enabled=t,je.autoUpdate=n,je.needsUpdate=r,je.type=i}function Ze(e){dn(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function $e(e){let t=e.target;t.removeEventListener(`dispose`,$e),nt(t)}function nt(e){rt(e),be.remove(e)}function rt(e){let t=be.get(e).programs;t!==void 0&&(t.forEach(function(e){Ee.releaseProgram(e)}),e.isShaderMaterial&&Ee.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=pe);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=yt(e,t,n,r,i);B.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=we.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ge.setup(i,r,s,n,c);let h,g=Le;if(c!==null&&(h=Ce.get(c),g=ze,g.setIndex(h)),i.isMesh)r.wireframe===!0?(B.setLineWidth(r.wireframeLinewidth*he()),g.setMode(z.LINES)):g.setMode(z.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),B.setLineWidth(e*he()),i.isLineSegments?g.setMode(z.LINES):i.isLineLoop?g.setMode(z.LINE_LOOP):g.setMode(z.LINE_STRIP)}else i.isPoints?g.setMode(z.POINTS):i.isSprite&&g.setMode(z.TRIANGLES);if(i.isBatchedMesh)if(_e.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ce.get(c).bytesPerElement:1,o=be.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(z,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function it(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ht(e,t,n),e.side=0,e.needsUpdate=!0,ht(e,t,n),e.side=2):ht(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),x=ke.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t)if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];it(a,n,e),r.add(a)}else it(t,n,e),r.add(t)}),x=C.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){if(r.forEach(function(e){be.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0){t(e);return}setTimeout(n,10)}_e.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let at=null;function ot(e){at&&at(e)}function st(){lt.stop()}function ct(){lt.start()}let lt=new Mc;lt.setAnimationLoop(ot),typeof self<`u`&&lt.setContext(self),this.setAnimationLoop=function(e){at=e,Je.setAnimationLoop(e),e===null?lt.stop():lt.start()},Je.addEventListener(`sessionstart`,st),Je.addEventListener(`sessionend`,ct),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){dn(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=Je.enabled===!0&&Je.isPresenting===!0,r=w!==null&&(A===null||n)&&w.begin(T,A);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Je.enabled===!0&&Je.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Je.cameraAutoUpdate===!0&&Je.updateCamera(t),t=Je.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,A),x=ke.get(e,C.length),x.init(t),x.state.textureUnits=xe.getTextureUnits(),C.push(x),ue.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),ce.setFromProjectionMatrix(ue,en,t.reversedDepth),le=this.localClippingEnabled,R=Ae.init(this.clippingPlanes,le),b=Oe.get(e,S.length),b.init(),S.push(b),Je.enabled===!0&&Je.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&ut(e,t,-1/0,T.sortObjects)}ut(e,t,0,T.sortObjects),b.finish(),T.sortObjects===!0&&b.sort(I,ae),me=Je.enabled===!1||Je.isPresenting===!1||Je.hasDepthSensing()===!1,me&&Pe.addToRenderList(b,e),this.info.render.frame++,R===!0&&Ae.beginShadows();let i=x.state.shadowsArray;if(je.render(i,e,t),R===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];ft(n,r,e,a)}me&&Pe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];dt(b,e,n,n.viewport)}}else r.length>0&&ft(n,r,e,t),me&&Pe.render(e),dt(b,e,t)}A!==null&&k===0&&(xe.updateMultisampleRenderTarget(A),xe.updateRenderTargetMipmap(A)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),Ge.resetDefaultState(),j=-1,ee=null,C.pop(),C.length>0?(x=C[C.length-1],xe.setTextureUnits(x.state.textureUnits),R===!0&&Ae.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function ut(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)x.pushLightProbeGrid(e);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||ce.intersectsSprite(e)){r&&fe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ue);let t=Te.update(e),i=e.material;i.visible&&b.push(e,t,i,n,fe.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||ce.intersectsObject(e))){let t=Te.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),fe.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),fe.copy(e.boundingSphere.center)),fe.applyMatrix4(e.matrixWorld).applyMatrix4(ue)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&b.push(e,t,s,n,fe.z,o)}}else i.visible&&b.push(e,t,i,n,fe.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ut(i[e],t,n,r)}function dt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),R===!0&&Ae.setGlobalState(T.clippingPlanes,n),r&&B.viewport(M.copy(r)),i.length>0&&pt(i,t,n),a.length>0&&pt(a,t,n),o.length>0&&pt(o,t,n),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function ft(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=_e.has(`EXT_color_buffer_half_float`)||_e.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new lr(1,1,{generateMipmaps:!0,type:e?Be:Ne,minFilter:Me,samples:Math.max(4,ve.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xn.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||M;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(P),ne=T.getClearAlpha(),ne<1&&T.setClearColor(16777215,.5),T.clear(),me&&Pe.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),R===!0&&Ae.setGlobalState(T.clippingPlanes,r),pt(e,n,r),xe.updateMultisampleRenderTarget(a),xe.updateRenderTargetMipmap(a),_e.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,mt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(xe.updateMultisampleRenderTarget(a),xe.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(P,ne),d!==void 0&&(r.viewport=d),T.toneMapping=u}function pt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&mt(o,t,n,s,l,c)}}function mt(e,t,n,r,i,a){e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function ht(e,t,n){t.isScene!==!0&&(t=pe);let r=be.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Ee.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Ee.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Se.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,$e),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return _t(e,s),d}else s.uniforms=Ee.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Ee.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ae.uniform),_t(e,s),r.needsLights=xt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=x.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function gt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Eu.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function _t(e,t){let n=be.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function vt(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];y.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(y))return n}return null}function yt(e,t,n,r,i){t.isScene!==!0&&(t=pe),xe.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=A===null?T.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Xn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Se.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=be.get(r),y=x.state.lights;if(R===!0&&(le===!0||e!==ee)){let t=e===ee&&r.id===j;Ae.setState(r,e,t)}let b=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version?b=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ae.numPlanes||v.numIntersection!==Ae.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h&&v.morphTargetsCount===_?!!v.lightProbeGrid!=x.state.lightProbeGridArray.length>0&&(b=!0):b=!0:b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;b===!0&&(S=ht(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,S,v));let C=!1,w=!1,E=!1,O=S.getUniforms(),k=v.uniforms;if(B.useProgram(S.program)&&(C=!0,w=!0,E=!0),r.id!==j&&(j=r.id,w=!0),v.needsLights){let e=vt(x.state.lightProbeGridArray,i);v.lightProbeGrid!==e&&(v.lightProbeGrid=e,w=!0)}if(C||ee!==e){B.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(z,`projectionMatrix`,e.projectionMatrix),O.setValue(z,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(z,de.setFromMatrixPosition(e.matrixWorld)),ve.logarithmicDepthBuffer&&O.setValue(z,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(z,`isOrthographic`,e.isOrthographicCamera===!0),ee!==e&&(ee=e,w=!0,E=!0)}if(v.needsLights&&(y.state.directionalShadowMap.length>0&&O.setValue(z,`directionalShadowMap`,y.state.directionalShadowMap,xe),y.state.spotShadowMap.length>0&&O.setValue(z,`spotShadowMap`,y.state.spotShadowMap,xe),y.state.pointShadowMap.length>0&&O.setValue(z,`pointShadowMap`,y.state.pointShadowMap,xe)),i.isSkinnedMesh){O.setOptional(z,i,`bindMatrix`),O.setOptional(z,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(z,`boneTexture`,e.boneTexture,xe))}i.isBatchedMesh&&(O.setOptional(z,i,`batchingTexture`),O.setValue(z,`batchingTexture`,i._matricesTexture,xe),O.setOptional(z,i,`batchingIdTexture`),O.setValue(z,`batchingIdTexture`,i._indirectTexture,xe),O.setOptional(z,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(z,`batchingColorTexture`,i._colorsTexture,xe));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&Fe.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(z,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=qd()),w){if(O.setValue(z,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&bt(k,E),a&&r.fog===!0&&De.refreshFogUniforms(k,a),De.refreshMaterialUniforms(k,r,ie,F,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.lightProbeGrid){let e=v.lightProbeGrid;k.probesSH.value=e.texture,k.probesMin.value.copy(e.boundingBox.min),k.probesMax.value.copy(e.boundingBox.max),k.probesResolution.value.copy(e.resolution)}Eu.upload(z,gt(v),k,xe)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Eu.upload(z,gt(v),k,xe),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(z,`center`,i.center),O.setValue(z,`modelViewMatrix`,i.modelViewMatrix),O.setValue(z,`normalMatrix`,i.normalMatrix),O.setValue(z,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Ke.update(n,S),Ke.bind(n,S)}}return S}function bt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function xt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(e,t,n){let r=be.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),be.get(e.texture).__webglTexture=t,be.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=be.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0};let St=z.createFramebuffer();this.setRenderTarget=function(e,t=0,n=0){A=e,O=t,k=n;let r=null,i=!1,a=!1;if(e){let o=be.get(e);if(o.__useDefaultFramebuffer!==void 0){B.bindFramebuffer(z.FRAMEBUFFER,o.__webglFramebuffer),M.copy(e.viewport),te.copy(e.scissor),N=e.scissorTest,B.viewport(M),B.scissor(te),B.setScissorTest(N),j=-1;return}else if(o.__webglFramebuffer===void 0)xe.setupRenderTarget(e);else if(o.__hasExternalTextures)xe.rebindTextures(e,be.get(e.texture).__webglTexture,be.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&be.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);xe.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=be.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&xe.useMultisampledRTT(e)===!1?be.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,M.copy(e.viewport),te.copy(e.scissor),N=e.scissorTest}else M.copy(oe).multiplyScalar(ie).floor(),te.copy(L).multiplyScalar(ie).floor(),N=se;if(n!==0&&(r=St),B.bindFramebuffer(z.FRAMEBUFFER,r)&&B.drawBuffers(e,r),B.viewport(M),B.scissor(te),B.setScissorTest(N),i){let r=be.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=be.get(e.textures[t]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=be.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,t.__webglTexture,n)}j=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){dn(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=be.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){B.bindFramebuffer(z.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s),!ve.textureFormatReadable(c)){dn(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!ve.textureTypeReadable(l)){dn(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&z.readPixels(t,n,r,i,We.convert(c),We.convert(l),a)}finally{let e=A===null?null:be.get(A).__webglFramebuffer;B.bindFramebuffer(z.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=be.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c)if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){B.bindFramebuffer(z.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s),!ve.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!ve.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,d),z.bufferData(z.PIXEL_PACK_BUFFER,a.byteLength,z.STREAM_READ),z.readPixels(t,n,r,i,We.convert(l),We.convert(u),0);let f=A===null?null:be.get(A).__webglFramebuffer;B.bindFramebuffer(z.FRAMEBUFFER,f);let p=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await pn(z,p,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,d),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,a),z.deleteBuffer(d),z.deleteSync(p),a}else throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;xe.setTexture2D(e,0),z.copyTexSubImage2D(z.TEXTURE_2D,n,0,0,o,s,i,a),B.unbindTexture()};let Ct=z.createFramebuffer(),wt=z.createFramebuffer();this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=We.convert(t.format),_=We.convert(t.type),v;t.isData3DTexture?(xe.setTexture3D(t,0),v=z.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(xe.setTexture2DArray(t,0),v=z.TEXTURE_2D_ARRAY):(xe.setTexture2D(t,0),v=z.TEXTURE_2D),B.activeTexture(z.TEXTURE0),B.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,t.flipY),B.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),B.pixelStorei(z.UNPACK_ALIGNMENT,t.unpackAlignment);let y=B.getParameter(z.UNPACK_ROW_LENGTH),b=B.getParameter(z.UNPACK_IMAGE_HEIGHT),x=B.getParameter(z.UNPACK_SKIP_PIXELS),S=B.getParameter(z.UNPACK_SKIP_ROWS),C=B.getParameter(z.UNPACK_SKIP_IMAGES);B.pixelStorei(z.UNPACK_ROW_LENGTH,h.width),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,h.height),B.pixelStorei(z.UNPACK_SKIP_PIXELS,l),B.pixelStorei(z.UNPACK_SKIP_ROWS,u),B.pixelStorei(z.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=be.get(e),r=be.get(t),h=be.get(n.__renderTarget),g=be.get(r.__renderTarget);B.bindFramebuffer(z.READ_FRAMEBUFFER,h.__webglFramebuffer),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,be.get(e).__webglTexture,i,d+n),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,be.get(t).__webglTexture,a,m+n)),z.blitFramebuffer(l,u,o,s,f,p,o,s,z.DEPTH_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||be.has(e)){let n=be.get(e),r=be.get(t);B.bindFramebuffer(z.READ_FRAMEBUFFER,Ct),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,wt);for(let e=0;e<c;e++)w?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,n.__webglTexture,i),T?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,r.__webglTexture,a),i===0?T?z.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):z.copyTexSubImage2D(v,a,f,p,l,u,o,s):z.blitFramebuffer(l,u,o,s,f,p,o,s,z.COLOR_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?z.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h);B.pixelStorei(z.UNPACK_ROW_LENGTH,y),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,b),B.pixelStorei(z.UNPACK_SKIP_PIXELS,x),B.pixelStorei(z.UNPACK_SKIP_ROWS,S),B.pixelStorei(z.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&z.generateMipmap(v),B.unbindTexture()},this.initRenderTarget=function(e){be.get(e).__webglFramebuffer===void 0&&xe.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?xe.setTextureCube(e,0):e.isData3DTexture?xe.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?xe.setTexture2DArray(e,0):xe.setTexture2D(e,0),B.unbindTexture()},this.resetState=function(){O=0,k=0,A=null,B.reset(),Ge.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return en}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Xn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xn._getUnpackColorSpace()}};function Yd(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Ui,l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Xd(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Xd(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Xd(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Oi(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var Zd=new Map;function Qd(e){if(e.index)return e.clone();let t=e.attributes.position.count,n=Math.sqrt(t/36);if(e.type!==`RoundedBoxGeometry`||!Number.isInteger(n)){let n=e.clone();return n.setIndex(Array.from({length:t},(e,t)=>t)),n}let r=Zd.get(n);r||(r=new Ra(1,1,1,n,n,n).index,Zd.set(n,r));let i=new Ui().setIndex(r.clone());for(let[a,o]of Object.entries(e.attributes)){if(!(o instanceof Oi))return e.clone().setIndex(Array.from({length:t},(e,t)=>t));let s=new Oi(new Float32Array(6*(n+1)**2*o.itemSize),o.itemSize);for(let e=0;e<t;e++)s.copyAt(r.getX(e),o,e);i.setAttribute(a,s)}return i}function $d(e){for(let t of e.children.slice())if(t.userData.rigidSocket){t.updateMatrix(),t.matrixAutoUpdate=!1;for(let n of t.children.slice())n instanceof G&&(n.applyMatrix4(t.matrix),e.add(n))}let t=new Map;for(let n of e.children){if(n instanceof Br&&$d(n),!(n instanceof G)||n instanceof Ca)continue;let e=n.renderOrder+`:`+n.material.uuid+`:`+n.layers.mask+`:`+Number(n.castShadow)+Number(n.receiveShadow);t.has(e)||t.set(e,[]),t.get(e).push(n)}for(let n of t.values()){if(n.length<2)continue;let t=Yd(n.map(e=>(e.updateMatrix(),Qd(e.geometry).applyMatrix4(e.matrix))));if(!t)continue;let r=new G(t,n[0].material);r.name=n[0].name,r.renderOrder=n[0].renderOrder,r.layers.mask=n[0].layers.mask,r.castShadow=n[0].castShadow,r.receiveShadow=n[0].receiveShadow,e.remove(...n),e.add(r)}}function ef(e,t,n,r){let i=new Br;return i.name=t,i.userData.rigidSocket=!0,i.position.set(0,-r/1e3,-n/1e3),e.add(i),i}function tf(e,t,n,r,i=3){let a=Math.min(i,r*.4,n*.4);return[[e+a,t],[e+n-a,t],[e+n,t+a],[e+n,t+r-a],[e+n-a,t+r],[e+a,t+r],[e,t+r-a],[e,t+a]]}function nf(e,t,n,r,i,a=6){return Array.from({length:n},(n,o)=>{let s=e+o*r;return[[s+a,t],[s+r-5+a,t],[s+r-5,t+i],[s,t+i]]})}function rf(e,t=!0){function n(t,n,r,i,a=0){let o=new G(n,t);return o.name=t.name,o.position.set(a/1e3,-i/1e3,-r/1e3),e.add(o),o}function r(e,r,i,a=[],o=0,s=.65){let c=e=>e.map(([e,t])=>new H(e,-t)),l=new yo(c(i));for(let e of a)l.holes.push(new vo(c(e)));let u=!t&&r<=2?0:Math.min(s,r*.24),d=new rs(l,{depth:r-2*u,bevelEnabled:u>0,bevelSegments:1,bevelThickness:u,bevelSize:u,curveSegments:1});d.translate(0,0,u-r/2).rotateY(Math.PI/2).scale(.001,.001,.001);let{position:f,normal:p,uv:m}=d.attributes;for(let e=0;e<f.count;e++){let t=Math.abs(p.getX(e))>.5?f.getZ(e):f.getX(e),n=Math.abs(p.getY(e))>.5?f.getZ(e):f.getY(e);m.setXY(e,t*8,n*8)}return n(e,d,0,0,o)}function i(e,t,r,i,a,o=a,s=0,c=12){return n(e,new Ba(o/1e3,a/1e3,i/1e3,c).rotateX(-Math.PI/2),t+i/2,r,s)}function a(e,t,r,i,a){return n(e,new Ba(a/1e3,a/1e3,i/1e3,12,1,!0).rotateX(-Math.PI/2),t+i/2,r)}function o(e,t,r,i,a,o,s=0){return n(e,new Ra(o/1e3,a/1e3,i/1e3),t,r,s)}function s(e,t,r=!1){let i=[],a=[],o=[],s=t.map(([e,t,n,i,a=i*.4])=>{let o=Math.min(a,i*.88,(n-t)*.45);return[[o-i,t],[i-o,t],[i,t+o],[i,n-o],[i-o,n],[o-i,n],[-i,n-o],[-i,t+o]].map(([t,n])=>r?[t,-e,-n]:[t,-n,-e])});if(r)for(let e of s)e.reverse();function c(e,t,n){i.push(e[0]*.001,e[1]*.001,e[2]*.001),a.push(t*.008,n*.008)}for(let e=0;e<8;e++){let n=(e+1)%8;s.forEach((r,a)=>{let s=i.length/3;c(r[e],t[a][0],0),c(r[n],t[a][0],Math.hypot(...r[e].map((e,t)=>e-r[n][t]))),a&&o.push(s-2,s-1,s,s,s-1,s+1)})}for(let e of[0,s.length-1]){let t=i.length/3;for(let t of s[e])c(t,t[0],r?t[2]:t[1]);for(let n=1;n<7;n++)o.push(t,t+n+ +!e,t+n+ +!!e)}let l=new Ui;return l.setAttribute(`position`,new ji(i,3)),l.setAttribute(`uv`,new ji(a,2)),l.setIndex(o),l.computeVertexNormals(),n(e,l,0,0)}function c(e,t,r,i=16){return n(e,new ss(r.map(([e,t])=>new H(t*.001,e*.001)),i).rotateX(-Math.PI/2),0,t)}return{plate:r,tube:i,band:a,bar:o,add:n,shell:s,turned:c}}function af(e,t,n,r,i,a,o=0){let s=e.getObjectByName(t)?.material??new ea({transparent:!0,depthWrite:!1,opacity:0}),c=new G(new cs(n,n),s);return c.name=t,c.position.set(r,i,a),c.rotation.y=o,e.add(c),c}var of={i5:{title:`KRYO V5`,detail:`Deep V chin · radial tension dial`,url:`https://shop.dyepaintball.com/collections/dye-i5-goggle`},i4:{title:`KRYO V4`,detail:`Low profile · swept cheek vents`,url:`https://shop.dyepaintball.com/collections/i4/products/winter-deal-dye-i4-goggle-black`},unite:{title:`PULSE Union`,detail:`Split bridge · hexagonal temples`,url:`https://pushpaintball.eu/collections/frontpage/products/unite-base-model`}};function sf(e,t,n,r,i,a){let o=new Br;o.name=of[e].title,o.userData.id=e;let s=e===`i4`,c=e===`unite`,l=s?.135:c?.145:.141,u=s?.155:c?.169:.163,{plate:d,add:f,bar:p}=rf(o,!1),m=U,h=s?[-15,-27,-44,-48,-42,-35,-27,-18,-9,-3,1]:c?[-21,-30,-47,-52,-52,-48,-42,-34,-21,-5,2]:[-8,-29,-56,-68,-62,-51,-39,-27,-14,-5,1],g=s?[64,65,65,65,64,62,60,57,52,44,33]:c?[72,71,71,70,69,68,64,57,48,36,29]:[64,67,71,75,76,74,70,66,60,49,34],_=s?[-118,-117,-112,-102,-93,-84,-74,-64,-55,-45,-34]:c?[-139,-138,-136,-130,-120,-109,-94,-76,-63,-52,-40]:[-155,-153,-147,-136,-122,-105,-87,-71,-58,-48,-40];function v(e,t){let n=Math.min(9,Math.floor(t*10));return V.lerp(e[n],e[n+1],t*10-n)*.001}function y(e,t,n=0){let r=Math.abs(e),i=e*1.43,a=V.lerp(v(h,r),v(g,r),t),o=n+.01-.016*((a-.01)/.08)**2;return new m((l+o)*Math.sin(i),a,.006+(u+o)*Math.cos(i))}function b(e,t,n=0){let r=Math.abs(e),i=e*1.43,a=y(e,0),o=Math.max(0,1-r*3.4),l=new m((c?.128:s?.113:.105)*Math.sin(i),v(_,r),(s?.134:c?.161:.151)*Math.cos(i)+.018*o).lerp(a,t),u=.011*Math.sin(Math.PI*t);return l.x+=(u+n)*Math.sin(i),l.z+=(n+u*(1+o))*Math.cos(i),l}function x(e,t,n,r,i=!1){let a=[],o=[],s=[];for(let e=0;e<=n;e++)for(let i=0;i<=t;i++){let c=e*(t+1)+i;a.push(...r(i/t,e/n).toArray()),o.push(i/t,e/n),i<t&&e<n&&s.push(c,c+1,c+t+1,c+1,c+t+2,c+t+1)}let c=new Ui;c.setAttribute(`position`,new ji(a,3)),c.setAttribute(`uv`,new ji(o,2)),c.setIndex(s);let l=i?c:c.toNonIndexed();l.computeVertexNormals(),f(e,l,0,0)}x(n,40,7,(e,t)=>y(2*e-1,t),!0),x(t,40,2,(e,t)=>y(2*e-1,.953+t*.144,.001+.003*Math.sin(Math.PI*t)),!0),x(r,40,1,(e,t)=>y(2*e-1,1.023+t*.022,.0043)),x(t,40,1,(e,t)=>y(2*e-1,1.097-t*.02,.001-.022*t)),x(t,40,1,(e,t)=>y(2*e-1,t*.065,.002)),x(t,40,2,(e,t)=>b(2*e-1,.79+.21*t,.002)),x(r,40,1,(e,t)=>b(2*e-1,.81+.034*t,.003)),x(t,40,1,(e,t)=>b(2*e-1,.12*t,.002)),x(i,40,1,(e,t)=>b(2*e-1,.01*t,-.016+.018*t));let S=new ea({color:461069});S.name=`Liner`,x(S,24,3,(e,t)=>b(2*e-1,t,-.012),!0);for(let e of[-1,1]){function n(t,n,r,i,a,o=0,s=.002){x(t,Math.max(1,Math.ceil((r-n)*22)),3,(t,c)=>{let l=e>0?t:1-t;return b(e*(n+(r-n)*l+o*c),i+(a-i)*c,s)})}if(s){n(t,0,.032,.08,.88);for(let e=0;e<10;e++)n(t,.04+e*.067,.069+e*.067,.09,.81,.105);n(t,.704,1,.08,.82);for(let e=0;e<3;e++)n(r,.75,.928,.22+e*.17,.255+e*.17,.024,.004)}else if(c){for(let e=0;e<4;e++){let r=.096+e*.175;n(t,0,.5,r,r+.045);for(let i=0;i<6;i++){let a=.08*i,o=e%2?-.031:.031;n(t,a+.017,a+.049,r+.04,r+.18,o)}}n(t,0,.045,.09,.9,0,.004),n(t,.47,.55,.09,.84,.01,.004);for(let e=0;e<4;e++)n(t,.54,.931,.1+e*.18,.19+e*.18,.04);n(r,.51,.53,.15,.8,.01,.005),n(t,.93,1,.08,.84)}else{for(let e=0;e<5;e++){let i=.072*e;n(t,i,i+.025,.09,.45,.074),n(t,i+.074,i+.099,.45,.8,-.074),n(r,i,i+.008,.09,.45,.074,.003),n(r,i+.074,i+.082,.45,.8,-.074,.003)}n(t,0,.42,.423,.49,0,.004),n(t,0,.033,.1,.88),n(t,.35,.415,.09,.84,.065,.004);for(let e=0;e<6;e++)n(t,.41+e*.081,.45+e*.081,.1,.81,.09);n(t,.882,1,.08,.85),n(r,.365,.38,.16,.76,.067,.006)}x(t,4,4,(t,n)=>{let r=e>0?t:1-t;return b(e*.88,n).lerp(new m(e*(l-.003),-.043+.06*n,.003),r)});let u=e*(l*1e3-5);d(t,11,s?[[-47,-44],[25,-33],[81,-8],[65,35],[22,48],[-38,25]]:c?[[-52,-42],[29,-33],[77,-22],[86,16],[54,49],[-4,57],[-49,28]]:[[-51,-51],[18,-41],[83,-8],[77,38],[32,61],[-33,44],[-55,18]],s?[tf(8,-9,49,9),tf(5,5,41,8)]:c?Array.from({length:4},(e,t)=>tf(8+t*14,-8,8,33,3)):[[[-3,-10],[56,1],[54,9],[-5,-2]],[[-5,7],[51,17],[47,25],[-6,15]]],u),d(r,2,[[-37,20],[16,38],[47,33],[20,46],[-35,28]],[],u+e*6);for(let[n,r,o]of[[24,7,t],[20,10,a],[17,12,i]])f(o,new Ba(n*.001,n*.001,.004,c?6:20).rotateZ(Math.PI/2),-23,-12,u+e*r);af(o,e===1?`Emblem_Slot`:`Number_Slot`,.024,(u+e*15)/1e3,.012,.023,e*Math.PI/2)}if(c)p(t,-194,45,12,28,21).rotation.z=.785,p(a,-201,45,4,12,12).rotation.z=.785,p(r,-204,45,3,7,7).rotation.z=.785;else{p(t,-u*1e3-9,-67,11,13,44);for(let e=-1;e<=1;e++)p(a,-u*1e3-15,-67,2,6,5,e*7).rotation.z=-.38}if(f(i,new Ba(.133,.135,s?.033:.052,28,1,!0,Math.PI/2,Math.PI).scale(1,1,1.18),18,-12),e===`i5`){for(let[e,n,a]of[[.044,175,t],[.036,182,r],[.032,188,i]])f(a,new Ba(e,e,.01,20).rotateX(Math.PI/2),n,-12);for(let e=0;e<12;e++){let n=e*Math.PI/6;p(t,193,-12-25*Math.cos(n),5,9,4,25*Math.sin(n)).rotation.z=-n}}else for(let e of[-1,1])p(a,152,-12,8,46,14,e*63).rotation.y=-e*.48;return $d(o),o}var cf=`speedsoft.squad.v1`,lf=Ce.filter(e=>e.friendly),uf={maskModel:Object.fromEntries(Object.entries(of).map(([e,t])=>[e,t.title])),lensTint:{clear:`Smoke`,ice:`Ice`,amber:`Amber`,rose:`Rose`,jade:`Jade`,gold:`Gold`},...re};function df(e){let{jerseyName:t,jerseyNumber:n,maskColor:r,maskModel:i,lensTint:a,headwear:o,chestRig:s,backpack:c,pants:l,shoes:u}=e.kit;return{jerseyName:t,jerseyNumber:n,maskColor:r,maskModel:i,lensTint:a,headwear:o,chestRig:s,backpack:c,pants:l,shoes:u,replica:``}}function ff(){let e=[];try{e=JSON.parse(localStorage.getItem(cf)??`[]`)}catch{}return lf.map((t,r)=>{let i=df(t),a=e?.[r];if(!a)return i;for(let e of Object.keys(uf)){let t=a[e];t&&Object.hasOwn(uf[e],t)&&Object.assign(i,{[e]:t})}for(let e of[`jerseyName`,`jerseyNumber`]){let t=a[e];typeof t==`string`&&t.trim()&&(i[e]=t.trim().toUpperCase().slice(0,e===`jerseyName`?12:2))}return a.maskColor&&/^#[0-9a-f]{6}$/i.test(a.maskColor)&&(i.maskColor=a.maskColor),a.replica&&n.some(e=>e.name===a.replica)&&(i.replica=a.replica),i})}function pf(e){try{localStorage.setItem(cf,JSON.stringify(e))}catch{}}function mf(e,t,r,i){let a=lf[e],{replica:o,...s}=t,c=n.findIndex(e=>e.name===o),{jersey:l,trim:u,jerseyStyle:d,teamName:f,teamLogo:p}=r;return{...a,kit:{...a.kit,...s,jersey:l,trim:u,jerseyStyle:d,teamName:f,teamLogo:p},replica:c<0?a.replica:n[c],weapon:c<0?a.weapon:{...i[c]}}}function hf(e,t,r){let i=ff(),a=e=>document.getElementById(e),o=document.getElementById(`memberReplica`),s={maskModel:`Mask`,lensTint:`Lens`,headwear:`Headwear`,chestRig:`Chest rig`,backpack:`Pack`,pants:`Pants`,shoes:`Shoes`},c=-1,l=n=>mf(n,i[n],e(),t),u=e=>{pf(i),r(e)},d=Object.keys(uf).map(e=>{let t=document.createElement(`label`);t.className=`fieldBox`,t.textContent=s[e];let n=document.createElement(`select`);for(let[t,r]of Object.entries(uf[e]))n.add(new Option(r,t));return t.append(n),a(`memberGear`).append(t),n.onchange=()=>{Object.assign(i[c],{[e]:n.value}),u([`headwear`,`maskModel`,`lensTint`].includes(e)?`head`:e===`backpack`?`side`:`front`)},{key:e,select:n}});o.add(new Option(`Original build`,``));for(let e of n)o.add(new Option(w[e.name].title,e.name));o.onchange=()=>{i[c].replica=o.value,u(`front`)},a(`memberMask`).oninput=()=>{i[c].maskColor=a(`memberMask`).value,u(`head`)};for(let[e,t]of[[`memberName`,`jerseyName`],[`memberNumber`,`jerseyNumber`]])a(e).oninput=()=>{i[c][t]=a(e).value.trim().toUpperCase()||lf[c].kit[t],u(`back`)};return{get index(){return c+1},get active(){return c>=0},get selected(){return c>=0?l(c):void 0},builds(){return i.map((e,t)=>l(t))},reset(){i[c]=df(lf[c]),u(`front`)},render(t,n){let s=e();if(a(`squadJersey`).value=s.jersey,a(`squadTrim`).value=s.trim,a(`memberEditor`).hidden=c<0,a(`playerBrand`).hidden=c>=0,c>=0){let e=i[c];o.options[0].text=`Original · `+w[lf[c].replica.name].title,o.value=e.replica;for(let[t,n]of[[`memberName`,e.jerseyName],[`memberNumber`,e.jerseyNumber],[`memberMask`,e.maskColor]])document.activeElement!==a(t)&&(a(t).value=n);for(let{key:t,select:n}of d)n.value=e[t]}for(let e of[0,-1,1]){let i=e<0?void 0:l(e),a=i?.kit??s,o=document.createElement(`button`);o.className=`squadCard`,o.setAttribute(`aria-pressed`,String(e===c)),o.style.setProperty(`--shirt`,s.jersey),o.style.setProperty(`--stripe`,s.trim);let u=document.createElement(`small`),d=document.createElement(`strong`),f=document.createElement(`b`),p=document.createElement(`small`);u.textContent=e<0?`You · captain`:`AI / 0`+(e+1),d.textContent=a.jerseyName,f.textContent=a.jerseyNumber,p.textContent=w[i?.replica.name??n].title,o.append(u,d,f,p),o.onclick=()=>{c=e,r(`front`)},t.append(o)}}}}function gf(){let e=new Ui,t=new Oi(new Float32Array(342),3),n=new Oi(new Float32Array(t.array.length),3);e.setAttribute(`position`,t.setUsage(Qt)),e.setAttribute(`normal`,n.setUsage(Qt));let r=[];for(let e=0;e<18;e++)for(let t=0;t<6;t++){let n=e*6+t,i=e*6+(t+1)%6;r.push(n,i,n+6,i,i+6,n+6)}e.setIndex(r);let i=new G(e,new xs({roughness:.52}));i.name=`HPA line`,i.frustumCulled=!1,i.visible=!1;let a=new U,o=new U,s=new U,c=new U,l=Array.from({length:6},(e,t)=>new H(Math.cos(t*Math.PI/3),Math.sin(t*Math.PI/3))),u=new lo;function d(){o.set(1,0,0);for(let e=0;e<=18;e++){let r=e/18;u.getPoint(r,c),a.subVectors(u.v1,u.v0).multiplyScalar((1-r)**2).addScaledVector(s.subVectors(u.v2,u.v1),2*r*(1-r)).addScaledVector(s.subVectors(u.v3,u.v2),r*r).normalize(),s.crossVectors(a,o).normalize(),o.crossVectors(s,a);for(let r=0;r<6;r++){let i=e*6+r,{x:a,y:u}=l[r],d=o.x*a+s.x*u,f=o.y*a+s.y*u,p=o.z*a+s.z*u;n.setXYZ(i,d,f,p),t.setXYZ(i,c.x+.0045*d,c.y+.0045*f,c.z+.0045*p)}}t.needsUpdate=n.needsUpdate=!0}return{mesh:i,curve:u,update:d}}function _f(e,t,n=!0){let r=wf(416),i=new Uint8Array(16384*4);for(let e=0;e<16384;e++){let t=e%128,a=e>>7,o=(t===3||t===7)&&a%8<6,s=t+2*(a>>2)&7,c=188+36*Math.sin(s*Math.PI/4)+17*Math.cos(a*Math.PI/2),l=n?Math.min(255,(o?235:t<10?128:c)+r()*18):Math.min(255,156+r()*108);i.set([l,l,l,255],4*e)}let a=new ma(i,128,128);return a.wrapS=a.wrapT=we,a.repeat.set(e,t),a.generateMipmaps=!0,a.magFilter=Ae,a.minFilter=Me,a.anisotropy=2,a.needsUpdate=!0,a}function vf(e,t,n=1){let r=new Uint8Array(16384*4);for(let e=0;e<16384;e++){let t=e%128,i=e>>7,a=Math.sin(t*.25+Math.cos(i*.19)*2.1)*18,o=(Math.random()-.5)*90*n,s=Math.max(0,Math.min(255,128+a+o));r.set([s,s,s,255],e*4)}let i=new ma(r,128,128);return i.wrapS=i.wrapT=we,i.repeat.set(e,t),i.generateMipmaps=!0,i.minFilter=Me,i.magFilter=Ae,i.needsUpdate=!0,i}function yf(e=4){let t=new Uint8Array(4096*4);for(let e=0;e<64;e++)for(let n=0;n<64;n++){let r=Math.sin(n/64*Math.PI*8),i=Math.max(0,Math.min(255,128+r*95+(Math.random()-.5)*14));t.set([i,i,i,255],(e*64+n)*4)}let n=new ma(t,64,64);return n.wrapS=n.wrapT=we,n.repeat.set(e,1),n.generateMipmaps=!0,n.minFilter=Me,n.magFilter=Ae,n.needsUpdate=!0,n}function bf(e){let t=document.createElement(`canvas`);t.width=640,t.height=896;let n=t.getContext(`2d`);n.fillStyle=`#50535c`,n.fillRect(0,0,640,896),n.translate(320,448),n.scale(32,32);for(let e=-12;e<=12;e+=4)for(let t of[-6,0,6]){let r=n.createRadialGradient(t,e,0,t,e,4.5);r.addColorStop(0,`#ecf9ff`),r.addColorStop(1,`#cdeaff00`),n.fillStyle=r,n.fillRect(t-5,e-5,10,10)}n.fillStyle=`#07132250`,n.shadowColor=`#06112791`,n.shadowBlur=16;for(let{min:t,max:r}of e)n.fillRect(t.x+.12,t.z-.16,r.x-t.x+.22,r.z-t.z+.2);n.fillStyle=`#10141b`,n.shadowColor=`#060911ee`;for(let t of[28,8,2]){n.shadowBlur=t;for(let{min:t,max:r}of e)n.fillRect(t.x,t.z,r.x-t.x,r.z-t.z)}let r=new Pa(t);return r.colorSpace=Kt,r.anisotropy=4,r}function xf(e,t,n,r){for(let i of[1,-1]){e.save(),i<0&&(e.translate(t,n),e.rotate(Math.PI)),e.scale(t/512,n/512);for(let[t,n]of[`#4732fa`,`#ff167d`,r,`#28edff`].entries()){e.fillStyle=n;let r=t*68;e.beginPath(),e.moveTo(0,r-45),e.lineTo(150-t*19,r-112),e.lineTo(53,r+45),e.lineTo(105,r+25),e.lineTo(0,r+208),e.fill()}e.fillStyle=`#100737`;for(let t=0;t<9;t++)for(let n=0;n<23;n++)e.beginPath(),e.arc(t*10,74+n*10-t*6,4-t*.42,0,2*Math.PI),e.fill();e.restore()}}function Sf(e,t,n){let r=document.createElement(`canvas`);r.width=2048,r.height=256;let i=r.getContext(`2d`),a=i.createLinearGradient(0,0,0,256);a.addColorStop(0,`#152331`),a.addColorStop(.4,`#2b3c48`),a.addColorStop(1,`#101822`),i.fillStyle=a,i.fillRect(0,0,2048,256);for(let e=0;e<2048;e+=256){i.fillStyle=`#0a141d`,i.fillRect(e,0,3,256),i.fillStyle=`#50616b`;for(let t of[16,234])i.fillRect(e+10,t,5,5)}i.textAlign=`center`,xf(i,2048,256,n),i.font=`italic 1000 132px Arial`,i.fillStyle=`#eff7ff`,i.fillText(e,1024,177,1200),i.fillStyle=n,i.fillRect(0,246,2048,10);for(let e of[255,1793])i.font=`bold 32px monospace`,i.fillText(`A R E N A`,e,78),i.font=`italic 900 126px Arial`,i.fillText(t,e,196);let o=new Pa(r);return o.colorSpace=Kt,o.anisotropy=2,o}function Cf(e,t){let n=document.createElement(`canvas`);n.width=1024,n.height=448;let r=n.getContext(`2d`);function i(e,t,n,i){let a=r.createLinearGradient(0,e,0,e+t);a.addColorStop(0,n),a.addColorStop(1,i),r.fillStyle=a,r.fillRect(0,e,1024,t)}i(0,448,`#0b131d`,`#263340`),i(30,146,t?`#ffe4aa`:`#d3f3ff`,t?`#936244`:`#427292`),r.fillStyle=`#ffffff2b`,r.transform(1,0,-.6,1,0,0);for(let e=0;e<1200;e+=256)r.fillRect(e,30,58,146),r.fillRect(e+66,30,11,146);r.resetTransform();for(let e=0;e<1024;e+=128)r.fillStyle=`#101c26`,r.fillRect(e,20,9,166),r.fillStyle=`#668192`,r.fillRect(e+9,30,2,146);r.fillStyle=`#15212c`,r.fillRect(0,106,1024,6),i(182,14,`#688398`,`#13202c`),i(200,180,`#111d29`,`#283846`);for(let e=0;e<1024;e+=16)r.fillStyle=`#08111b50`,r.fillRect(e,200,4,180);r.save(),r.transform(1,0,-.52,1,0,0);for(let t=220;t<570;t+=70)r.fillStyle=t===500?e:`#415566`,r.fillRect(t,200,44,180);r.restore(),r.fillStyle=`#e4f0f7`,r.font=`italic 900 70px Arial`,r.fillText(t?`FREIGHT`:`SPEEDSOFT`,544,318,425),i(384,64,`#0e1923`,`#344756`),r.fillStyle=e,r.fillRect(0,387,1024,7);let a=new Pa(n);return a.colorSpace=Kt,a.wrapS=we,a.repeat.x=3.5,a.offset.x=.25,a.anisotropy=4,a}function wf(e){return()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296}var Tf;function Ef(){if(Tf)return Tf;let e=wf(338),t=new Uint8Array(512*512*4);for(let n=0;n<512*512;n++){let r=n%512,i=n>>9,a=Math.sin(r*Math.PI/32)*Math.cos(i*Math.PI/64),o=.67+e()*.6+.07*a+(r<256?.04:0),s=e()<.045,c=4*n;t[c]=s?18:32*o,t[c+1]=s?39:107*o,t[c+2]=s?36:82*o,t[c+3]=255}for(let n=0;n<52e3;n++){let n=e()*512|0,r=e()*512|0,i=Math.sin(n*Math.PI/32)+e()-.5,a=.45+e()*.97;for(let e=0;e<3;e++){let o=4*((r+e&511)*512+(n+Math.round(e*i)&511)),s=a*(.79+e*.19);t[o]=38*s,t[o+1]=123*s,t[o+2]=94*s}}let n=new ma(t,512,512);return n.colorSpace=Kt,n.wrapS=n.wrapT=we,n.repeat.set(6,8.4),n.generateMipmaps=!0,n.minFilter=Me,n.magFilter=Ae,n.anisotropy=2,n.needsUpdate=!0,Tf=n,n}function Df(e,t){e.save(),e.resetTransform();let{width:n,height:r}=e.canvas,i=wf(n+r),a=e.createLinearGradient(0,0,0,r);a.addColorStop(0,`#0c10162b`),a.addColorStop(.08,`#fff7e909`),a.addColorStop(.62,`#14202a00`),a.addColorStop(.96,`#18232e50`),a.addColorStop(1,`#0e1018a6`),e.fillStyle=a,e.fillRect(0,0,n,r);let o=e.getImageData(0,0,n,r),s=o.data;for(let e=0;e<n;e++){let t=(i()-.5)*6;for(let r=e*4;r<s.length;r+=4*n){let e=t+(i()-.5)*24;s[r]+=e,s[r+1]+=e,s[r+2]+=e}}e.putImageData(o,0,0);for(let a=0;a<1200;a++){let o=i()*n,s=r*(1-i()**2),c=1+i()**5*(t?12:35);e.strokeStyle=a%3?`#10171d23`:`#fff9ea36`,e.lineWidth=.5+i()*1.5,e.beginPath(),e.moveTo(o,s),e.lineTo(o+c,s+c*(i()-.5)),e.stroke()}e.restore()}function Of(e,t){let n=document.createElement(`canvas`);n.width=e?512:1024,n.height=e?1024:512;let r=n.getContext(`2d`);r.scale(n.width/512,n.height/512);let i=e?`#25282c`:`#e4e5da`,a=e?t:`#16181c`;r.fillStyle=i,r.fillRect(0,0,512,512),r.save(),r.transform(1,0,-.33,1,0,0);for(let t=0;t<6;t++)r.fillStyle=e?`#07080966`:`#64716b30`,r.fillRect(130+t*17,0,6+t,512);r.fillRect(229,0,29,512),r.restore(),xf(r,512,512,t),r.textAlign=`center`,r.fillStyle=a,e?(r.font=`italic 1000 84px Arial`,r.fillText(`CQ`,256,277,205),r.font=`bold 19px monospace`,r.fillText(`C I R C U I T`,256,308)):(r.font=`italic 1000 96px Arial`,r.fillText(`SLIPSTREAM`,266,274,210),r.font=`bold 24px monospace`,r.fillText(`A I R S O F T`,260,326,120));let o=r.createLinearGradient(0,0,0,512);o.addColorStop(0,`#ffffff48`),o.addColorStop(.18,`#ffffff12`),o.addColorStop(.5,`#00000000`),o.addColorStop(.86,`#00133220`),o.addColorStop(1,`#0010287a`),r.fillStyle=o,r.fillRect(0,0,512,512),r.fillStyle=`#08183328`;for(let e of[48,464])r.fillRect(0,e,512,4);for(let e of[16,492])r.fillRect(e,0,4,512);Df(r,!0);let s=new Pa(n);return s.colorSpace=Kt,s.anisotropy=4,s}function kf(e,t,n,r){let i=document.createElement(`canvas`),a=i.width=e?512:1024,o=i.height=e?768:512,s=i.getContext(`2d`);s.fillStyle=`#151d24`,s.fillRect(0,0,a,o),s.fillStyle=e?`#303237`:`#c5c8c2`,s.fillRect(13,13,a-26,o-26),s.fillStyle=t,s.fillRect(14,14,a-28,10),s.fillRect(14,o-34,a-28,5);for(let e of[24,a-24])for(let t of[38,o/2,o-50])s.fillStyle=`#10191d`,s.beginPath(),s.arc(e,t,4,0,Math.PI*2),s.fill(),s.fillStyle=`#849198`,s.fillRect(e-2,t-2,4,2);s.save(),s.beginPath(),s.rect(14,26,a-28,o-60),s.clip(),xf(s,a,o,t),s.transform(1,0,-.32,1,0,0),s.fillStyle=e?`#ffffff0b`:`#13151a16`;for(let e=0;e<8;e++)s.fillRect(a*.64+e*27,0,21-e*2,o);s.fillStyle=e?t:`#16181b`;for(let e=0;e<3;e++)s.fillRect(a*.24+e*23,0,15,o*.14);s.restore(),s.textAlign=`left`,s.fillStyle=e?`#e4e6dc`:`#23262b`,s.font=`bold 20px monospace`,s.fillText(`SS  /  `+r+`   +   `+(e?`HIGH`:`LOW`),52,o-61),s.save(),s.translate(a/2,o/2),s.transform(1,0,-.28,1,0,0),s.fillStyle=e?`#eef3f4`:`#1b2831`,s.font=`900 68px Arial`,s.textAlign=`center`,s.fillText(n,0,12,a*.71),s.font=`bold 18px monospace`,s.fillText(`P R O   C I R C U I T`,0,49),s.restore(),Df(s,!1);let c=new Pa(i);return c.colorSpace=Kt,c.anisotropy=4,c}var Af=new U;function jf(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;Af.copy(t),Af[r]=0,Af.normalize();let l=.5*o/(o+s),u=1-Af.angleTo(e)/c;return Math.sign(Af[n])===1?u*l:s/(o+s)+l+l*(1-u)}var Mf=class e extends Ra{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new U,c=new U,l=new U(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new U,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=jf(m,c,`z`,`y`,i,n),f[a+1]=1-jf(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-jf(m,c,`z`,`y`,i,n),f[a+1]=1-jf(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-jf(m,c,`x`,`z`,i,e),f[a+1]=jf(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-jf(m,c,`x`,`z`,i,e),f[a+1]=1-jf(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-jf(m,c,`x`,`y`,i,e),f[a+1]=1-jf(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=jf(m,c,`x`,`y`,i,e),f[a+1]=1-jf(m,c,`y`,`x`,i,t);break}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function Nf(e,t,n,r){let i=e.getContext(`2d`),a=e.width,o=e.height;i.clearRect(0,0,a,o);let s=t.jersey,c=t.trim,l=t.jerseyStyle;if(l===`fade`){let e=i.createLinearGradient(0,0,0,o);e.addColorStop(0,c),e.addColorStop(.45,s),e.addColorStop(1,`#101820`),i.fillStyle=e,i.fillRect(0,0,a,o)}else i.fillStyle=s,i.fillRect(0,0,a,o);if(l===`mesh`){i.fillStyle=`#0000002c`;for(let e=0;e<o;e+=12)for(let t=e%24==0?0:6;t<a;t+=12)i.fillRect(t,e,5,5)}else if(l===`pro`)i.save(),i.fillStyle=c,i.globalAlpha=.85,i.beginPath(),i.moveTo(0,o*.65),i.lineTo(a,o*.28),i.lineTo(a,o*.44),i.lineTo(0,o*.81),i.fill(),i.fillStyle=`#ffffff`,i.globalAlpha=.35,i.fillRect(0,o*.1,a,12),i.restore();else if(l===`tiger`){i.fillStyle=`#0c121877`;for(let e=0;e<14;e++){i.beginPath();let t=e*40;i.moveTo(0,t),i.quadraticCurveTo(a*.5,t+(e%2?26:-26),a,t+14),i.lineTo(a,t+28),i.quadraticCurveTo(a*.5,t+(e%2?42:-10),0,t+18),i.fill()}}else if(l===`digicam`)for(let e=0;e<o;e+=28)for(let t=0;t<a;t+=28){let n=(t*7+e*13>>4)%5;i.fillStyle=n===0?`#0d141a88`:n===1?`#ffffff24`:n===2?c+`55`:`transparent`,i.fillRect(t,e,28,28)}else l===`stealth`&&(i.strokeStyle=c,i.lineWidth=5,i.strokeRect(24,24,a-48,o-48));if(l===`denim`){i.strokeStyle=`#a3b6ca44`,i.lineWidth=1.4,i.setLineDash([14,3,6,1]);for(let e=-16;e<=16;e++)for(let t of[-1,1]){i.beginPath();for(let n=0;n<=32;n++){let r=e*37+t*n*15+6*Math.sin(n*2+e)+4*Math.sin(n+e*11);i.lineTo(n*16,r)}i.stroke()}i.setLineDash([])}if(l===`denim`||l===`tiger`){i.save(),i.translate(a*.5,o*.82),i.rotate(-.38);for(let e=0;e<7;e++)i.fillStyle=e%3==0?c:e%3==1?`#6740ff`:`#ff287c`,i.beginPath(),i.moveTo(-270,e*12),i.lineTo(230-e*29,e*12-48),i.lineTo(-270,e*12+10),i.fill();i.restore()}for(let e of[-1,1]){i.save(),e<0&&(i.translate(a,0),i.scale(-1,1)),i.fillStyle=c,i.beginPath(),i.moveTo(0,0),i.lineTo(173,0),i.lineTo(76,119),i.lineTo(53,274),i.lineTo(112,512),i.lineTo(0,512),i.fill(),i.fillStyle=s;for(let e=0;e<3;e++)i.beginPath(),i.moveTo(0,361+e*27),i.lineTo(70,332+e*27),i.lineTo(72,344+e*27),i.lineTo(0,373+e*27),i.fill();i.restore()}if(i.fillStyle=c,i.fillRect(0,0,a,12),i.fillRect(0,o-4,a,4),n===`back`){let e=(t.jerseyName||`PLAYER`).toUpperCase().slice(0,12),n=(t.jerseyNumber||`07`).toUpperCase().slice(0,2);i.textAlign=`center`,i.fillStyle=`#060c12aa`,i.fillRect(46,56,a-92,66),i.font=`italic 900 44px Arial, sans-serif`,i.fillStyle=`#ffffff`,i.fillText(e,a/2,106,a-110),i.font=`italic 1000 220px Arial, sans-serif`,i.lineWidth=14,i.strokeStyle=`#070e14`,i.strokeText(n,a/2,348),i.fillStyle=l===`stealth`?c:`#ffffff`,i.fillText(n,a/2,348),i.font=`bold 20px monospace`,i.fillStyle=c,i.fillText((t.teamName||`SPEEDSOFT`).toUpperCase().slice(0,16),a/2,430,a-90)}else i.fillStyle=c,i.textAlign=`center`,i.font=`italic 900 28px Arial`,i.fillText(`SLIPSTREAM // CQ`,256,78,175),i.font=`italic 900 32px Arial`,i.fillText(t.teamName,256,393,178)}function Pf(e,t,n,r,i){if(e.save(),e.translate(n,r),e.fillStyle=`#091119cc`,e.strokeStyle=i,e.lineWidth=7,e.beginPath(),e.arc(0,0,74,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle=i,t===`preset:crown`)e.beginPath(),e.moveTo(-40,26),e.lineTo(-44,-22),e.lineTo(-16,4),e.lineTo(0,-34),e.lineTo(16,4),e.lineTo(44,-22),e.lineTo(40,26),e.closePath(),e.fill();else if(t===`preset:crosshair`){e.beginPath(),e.arc(0,0,32,0,2*Math.PI),e.stroke();for(let t=0;t<4;t++)e.rotate(Math.PI/2),e.fillRect(-4,18,8,34)}else if(t===`preset:wing`)for(let t of[-1,1]){e.save(),e.scale(t,1);for(let t=0;t<3;t++){let n=16-t*15;e.beginPath(),e.moveTo(3,n),e.lineTo(28+12*t,n-19),e.lineTo(19+12*t,n-4),e.lineTo(3,n+11),e.fill()}e.restore()}else if(t===`preset:hex`)for(let t of[46,22]){e.beginPath();for(let n=0;n<6;n++)e.lineTo(t*Math.sin(n*Math.PI/3),t*Math.cos(n*Math.PI/3));e.closePath(),e.stroke()}else if(t===`preset:shield`)e.beginPath(),e.moveTo(0,-40),e.lineTo(36,-24),e.lineTo(30,14),e.lineTo(0,44),e.lineTo(-30,14),e.lineTo(-36,-24),e.closePath(),e.fill();else if(t===`preset:vortex`)for(let t=0;t<4;t++)e.rotate(Math.PI/2),e.fillRect(8,-28,16,36);else t===`preset:skull`?(e.beginPath(),e.arc(0,-8,30,0,Math.PI*2),e.fill(),e.fillRect(-16,12,32,20),e.fillStyle=`#091119`,e.fillRect(-14,-14,10,10),e.fillRect(4,-14,10,10),e.fillRect(-3,2,6,10)):(e.beginPath(),e.moveTo(10,-44),e.lineTo(-26,4),e.lineTo(-2,4),e.lineTo(-14,44),e.lineTo(28,-4),e.lineTo(4,-4),e.closePath(),e.fill());e.restore()}function Ff(e,t,n){let r=e.getContext(`2d`),i=e.width,a=e.height;if(r.fillStyle=t===`mint`?`#20b494`:t===`crimson`?`#b82532`:t===`camo`?`#36443a`:`#141920`,r.fillRect(0,0,i,a),t===`checkered`){r.fillStyle=`#e8f0f6`;for(let e=0;e<a;e+=16)for(let t=0;t<i;t+=16)(t+e)/16%2==0&&r.fillRect(t,e,16,16)}else if(t===`stripe`)r.fillStyle=n,r.fillRect(0,a*.34,i,a*.32);else if(t===`carbon`){r.fillStyle=`#2c3540`;for(let e=0;e<a;e+=8)for(let t=0;t<i;t+=8)(t^e)&8&&r.fillRect(t,e,6,6)}else if(t===`camo`){r.fillStyle=`#1b241d`;for(let e=0;e<18;e++)r.fillRect(e*37%i,e*19%a,26,14);r.fillStyle=`#5e6b58`;for(let e=0;e<14;e++)r.fillRect((e*53+12)%i,(e*23+7)%a,18,12)}}function If(e=!1){let t=new Map;function n(n,r,i,a,o=1){if(!e)return;let s=new fr().makeTranslation(r).invert();if(a){let e=a.clone().sub(r),t=o/e.length(),n=new Hn().setFromUnitVectors(e.normalize(),new U(0,-1,0));s.premultiply(new fr().makeRotationFromQuaternion(n)),s.premultiply(new fr().makeScale(1,t,1))}for(let e of i)t.set(e,{index:n,inverse:s})}let r=new Br,i=new Br;r.add(i),i.name=`SLIPSTREAM // CQ`;let a=[`Emblem_Slot`,`Number_Slot`].map(()=>{let e=document.createElement(`canvas`);e.width=e.height=192;let t=new Pa(e);return t.colorSpace=Kt,t.anisotropy=4,t});function o(e){e.traverse(e=>{!(e instanceof G)||e.name!==`Emblem_Slot`&&e.name!==`Number_Slot`||(e.material.map=a[e.name===`Emblem_Slot`?0:1],e.material.opacity=1)})}let s=document.createElement(`canvas`);s.width=512,s.height=512;let c=document.createElement(`canvas`);c.width=512,c.height=512;let l=document.createElement(`canvas`);l.width=256,l.height=64;let u=new Pa(s);u.colorSpace=Kt;let d=new Pa(c);d.colorSpace=Kt;let f=new Pa(l);f.colorSpace=Kt;let p=new xs({color:1053464,roughness:.75,metalness:.12}),m=new xs({color:1645344,roughness:.84,metalness:.06}),h=new xs({color:1646374,roughness:.58,metalness:.22}),g=new xs({color:1996916,roughness:.82,metalness:.04});u.anisotropy=d.anisotropy=4;let _=new xs({map:u,roughness:.76,metalness:.04}),v=new xs({map:d,roughness:.76,metalness:.04});_.name=v.name=`JerseyPrint`;let y=new xs({color:2683080,roughness:.42,metalness:.32}),b=new xs({color:2963010,roughness:.46,metalness:.28}),x=new xs({color:1251104,roughness:.72,metalness:.1}),S=new xs({color:1515304,roughness:.38,metalness:.35}),C=new xs({color:2270975,roughness:.055,metalness:.96}),w=document.createElement(`canvas`);w.width=1024,w.height=512;let T=w.getContext(`2d`),E=T.createLinearGradient(0,0,0,512);for(let[e,t]of[[0,`#202335`],[.36,`#10101b`],[.49,`#859cbc`],[.51,`#936c53`],[.61,`#273f56`],[1,`#10131b`]])E.addColorStop(e,t);T.fillStyle=E,T.fillRect(0,0,1024,512);for(let e=0;e<1024;e+=128){let t=19+12*Math.cos(e*.08);T.fillStyle=`#263345`,T.fillRect(e,255-t,60,t+25),T.fillRect(e+27,164,9,110),T.fillStyle=`#f4faff`,T.fillRect(e,149,36,8),T.fillRect(e+5,189,16,4),T.fillRect(e+94,188,6,39)}let D=new Pa(w);D.mapping=303,D.colorSpace=Kt,C.envMap=D;let O=new xs({map:f,roughness:.85,metalness:.02}),k=new xs({color:1317152,roughness:.28,metalness:.72}),A=new xs({color:10005176,roughness:.24,metalness:.85}),j=new xs({color:15463676,roughness:.65,metalness:.05});S.name=`Body_Mesh`,y.name=`Accent_Mesh`,C.name=`Lens_Mesh`,x.name=`Grip_Mesh`,b.name=`Pad_Mesh`,g.name=`Jersey_Mesh`;for(let e of[g,y,S,x,b,C])e.color.setHex(8421504);let ee=vf(4,3);m.map=g.map=x.map=_f(3,2);for(let e of[g,_,v,O,m,x,b])e.bumpMap=ee,e.bumpScale=.0016,e.roughness=.85;let M=(t,n,r,a,o=0,s=0,c=0,l=.02,u=i)=>{let d=new G(l===0||e?new Ra(t,n,r):new Mf(t,n,r,1,Math.min(.0015,l)),a);return d.position.set(o,s,c),u.add(d),d},te=new G(new Ba(.56,.62,.05,48),new xs({color:1120802,roughness:.45,metalness:.55}));te.position.y=-.025,e||r.add(te);let N=new G(new ls(.54,.565,48),new ea({color:5504975,side:2}));N.rotation.x=-Math.PI/2,N.position.y=.002,e||r.add(N);function P(t,n,r,i,a=!1){let o=[],s=[],c=[],l=e?14:24;r.forEach(([e,t,a,u],d)=>{for(let f=0;f<=l;f++){let p=f/l,m=(2*p-1)*i,h=n===_||n===v?Math.cos(m)*Math.sin(5*m+d*1.9)*(d<2?.004:.011):0;o.push(t*Math.sin(m),e+h,u+a*Math.cos(m)+h*.54),s.push(p,(e-r[0][0])/(r[r.length-1][0]-r[0][0]));let g=d*(l+1)+f;f<l&&d<r.length-1&&c.push(g,g+1,g+l+1,g+1,g+l+2,g+l+1)}});let u=new Ui;u.setAttribute(`position`,new ji(o,3)),u.setAttribute(`uv`,new ji(s,2)),u.setIndex(c),u.computeVertexNormals();let d=new G(u,n);return a&&(d.rotation.y=Math.PI),t.add(d),d}let ne=new ss([[0,-1],[.62,-.91],[.94,-.54],[1,.21],[.92,.63],[.61,.91],[0,1]].map(([e,t])=>new H(e,t)),e?9:16);function re(e,t,n,r,i,a,o,s){let c=new G(t===b||t===h?new Ba(.82,1,1.75,8).rotateX(Math.PI/2):ne,t);return c.position.set(n,r,i),c.scale.set(a,o,s),e.add(c),c}function F(t,n,r,a,o=a){let s=new G(new Ba(o,a,n.distanceTo(r),e?10:20),t);return s.position.lerpVectors(n,r,.5),s.quaternion.setFromUnitVectors(new U(0,1,0),r.clone().sub(n).normalize()),i.add(s),s}function ie(t,n,r,a,o=1){let s=r.clone().sub(n),c=s.length(),l=new G(new ss(a.map(([e,t])=>new H(t,e*c)),e?10:14),t),u=l.geometry.attributes.position;for(let e=0;e<u.count;e++){let t=u.getY(e)/c,r=Math.atan2(u.getX(e),u.getZ(e)),i=Math.sin(Math.PI*Math.max(t,0))*Math.sin(r*3+t*11+n.x*13);u.setY(e,t*c+.014*i),u.setX(e,u.getX(e)*(1+.052*i)),u.setZ(e,u.getZ(e)*(1+.068*i))}l.geometry.computeVertexNormals(),l.position.copy(n),l.scale.z=o,l.quaternion.setFromUnitVectors(new U(0,1,0),s.normalize()),i.add(l)}let I=U,ae=[[.928,.213,.146,0],[.952,.214,.15,0],[.979,.209,.14,0],[1.025,.198,.131,0],[1.044,.205,.139,0],[1.07,.187,.122,0],[1.095,.188,.125,0],[1.14,.171,.114,0],[1.18,.182,.12,0],[1.235,.197,.134,0],[1.29,.214,.14,0],[1.36,.228,.134,0],[1.408,.209,.107,0],[1.449,.099,.088,0]];P(i,_,ae,Math.PI/2),P(i,v,ae,Math.PI/2,!0),P(i,m,[[.791,.127,.077,0],[.841,.195,.114,0],[.899,.209,.131,0],[.946,.203,.138,0],[.985,.19,.128,0]],Math.PI);let oe=h.clone(),L=h.clone(),se=p.clone(),ce=[];function R(e,t){let n=new Br;return e.add(n),ce.push({node:n,show:t}),n}if(!e){P(i,p,[[.907,.21,.143,0],[.913,.217,.149,0],[.961,.22,.157,0],[.968,.214,.151,0]],Math.PI),M(.093,.043,.015,A,0,.94,.157,.001),M(.078,.032,.018,h,0,.94,.157,.001);for(let e of[-1,1]){M(.012,.034,.021,b,e*.038,.94,.158,0);for(let t of[.35,.85,1.48,2.24,2.78])M(.022,.07,.012,h,e*.217*Math.sin(t),.938,.155*Math.cos(t),0).rotation.y=e*t;for(let t=0;t<4;t++)M(.012,.004,.003,y,e*(.064+.015*t),.94,.155-.006*t,0).rotation.y=e*.38}}let le=R(i,e=>e.chestRig===`placard`),ue=R(i,e=>e.chestRig===`micro`),de=R(i,e=>e.chestRig!==`slick`||e.backpack!==`belt`),fe=new Br;i.add(fe),rf(le).shell(oe,[[-1326,-154,-98,121],[-1308,-171,-90,137,10],[-1169,-171,-84,137,10],[-1155,-149,-89,108]],!0),M(.252,.008,.006,p,0,1.202,.173,0,le),M(.012,.031,.006,A,.109,1.19,.179,.001,le).rotation.z=-.27,af(le,`Emblem_Slot`,.089,-.077,1.26,.175),af(le,`Number_Slot`,.065,.089,1.261,.175);let pe=document.createElement(`canvas`);pe.width=256,pe.height=192;let me=pe.getContext(`2d`);me.fillStyle=`#eee4cf`,me.fillRect(0,0,256,72),me.fillStyle=`#14161b`,me.font=`italic 900 42px Arial`,me.fillText(`SLIPSTREAM`,8,52,238),me.fillStyle=`#da492e`,me.fillRect(0,82,112,110),me.fillStyle=`#14161b`,me.font=`italic 900 68px Arial`,me.fillText(`CQ`,3,161,102);for(let e=128;e<245;e+=39)me.fillStyle=`#92bacc`,me.beginPath(),me.moveTo(e,184),me.lineTo(e+22,88),me.lineTo(e+43,88),me.lineTo(e+21,184),me.fill();let he=new Pa(pe);he.colorSpace=Kt;let z=new G(new cs(.086,.065),new xs({map:he,transparent:!0}));z.position.set(.011,1.261,.175),le.add(z);for(let e of[-1,0,1]){let t=e*.083;M(.077,.078,.04,p,t,1.149,.14,.002,le),M(.069,.062,.008,oe,t,1.15,.163,.002,le),M(.066,.019,.032,y,t,1.104,.141,.002,le)}P(le,p,[[1.125,.19,.13,0],[1.154,.194,.13,0]],Math.PI),M(.275,.09,.057,oe,0,1.204,.128,.002,ue);for(let e of[-.085,0,.085])M(.074,.134,.045,p,e,1.243,.162,.002,ue),M(.079,.092,.052,oe,e,1.205,.166,.002,ue),M(.064,.012,.047,y,e,1.309,.162,.001,ue),M(.074,.016,.005,p,e,1.222,.194,0,ue);af(ue,`Emblem_Slot`,.054,0,1.198,.198);for(let e of[-1,1]){let t=[new I(.086,1.153,.126),new I(.105,1.29,.131),new I(.132,1.386,.106),new I(.145,1.435,.036),new I(.145,1.436,-.034),new I(.127,1.395,-.1),new I(.104,1.29,-.132),new I(.085,1.15,-.12)];for(let n of t)n.x*=e;for(let e=1;e<t.length;e++){let n=t[e].clone().sub(t[e-1]),r=M(.031,n.length()+.007,.012,oe,0,0,0,0,de);r.position.lerpVectors(t[e-1],t[e],.5),r.quaternion.setFromUnitVectors(new I(0,1,0),n.normalize())}M(.037,.029,.018,b,e*.121,1.342,.122,.002,de).rotation.z=-e*.25,M(.029,.007,.019,y,e*.121,1.342,.123,0,de).rotation.z=-e*.25}P(i,p,[[1.41,.102,.095,0],[1.449,.099,.096,0],[1.462,.102,.099,0],[1.472,.097,.09,0],[1.488,.099,.098,0],[1.504,.104,.105,0],[1.556,.087,.098,0]],Math.PI);let ge=R(fe,e=>e.backpack===`air`),_e=R(fe,e=>e.backpack===`compact`),ve=R(fe,e=>e.backpack===`belt`),B=gf();P(_e,L,[[1.113,.048,.021,-.141],[1.13,.1,.055,-.152],[1.326,.097,.064,-.163],[1.37,.078,.046,-.148],[1.389,.053,.032,-.135],[1.39,0,0,-.132]],Math.PI),M(.149,.123,.05,L,0,1.213,-.205,.002,_e),M(.148,.012,.007,p,0,1.255,-.233,.001,_e),M(.019,.027,.012,y,.051,1.247,-.238,.001,_e),P(ve,p,[[.953,.217,.156,0],[1.014,.214,.154,0]],Math.PI);let ye=new G(new Ba(.072,.072,.298,16).rotateZ(Math.PI/2),L);ye.position.set(0,1.013,-.174),ve.add(ye);for(let e of[-1,1])M(.032,.146,.147,p,e*.092,1.013,-.174,.002,ve);P(ge,L,[[1.033,.061,.035,-.133],[1.057,.119,.075,-.15],[1.132,.14,.08,-.151],[1.329,.126,.065,-.163],[1.388,.098,.052,-.146],[1.416,.055,.031,-.119],[1.42,0,0,-.11]],Math.PI);function xe(t,n,r,i){let a=new G(new us(new Za(i.map(([e,t,n])=>new I(e,t,n))),e?10:26,r,e?4:6),n);return t.add(a),a}for(let e of[-1,1])xe(ge,k,.008,[[e*.09,1.06,-.188],[e*.113,1.14,-.201],[e*.103,1.33,-.198],[e*.065,1.385,-.19],[0,1.4,-.179]]),M(.05,.012,.015,h,e*.105,1.36,.122,.001,de).rotation.z=-e*.23;let Se=new Br;Se.position.set(0,1.589,.043),e||Se.scale.set(.786,.818,.798),n(1,Se.position,[Se]),i.add(Se);let Ce=m.clone();Ce.color.setHex(1710880);let Te=R(Se,e=>e.headwear===`beanie`),Ee=R(Se,e=>e.headwear===`cap`),De=R(Se,e=>e.headwear===`skull`),Oe=R(Se,e=>e.headwear!==`skull`),ke=new xs({color:9657925,roughness:.84}),Ae=new xs({color:3220510,roughness:.96,bumpMap:ee,bumpScale:.002});P(Oe,ke,[[-.12,.084,.096,-.014],[-.083,.103,.119,-.015],[-.026,.115,.135,-.017],[.045,.122,.139,-.018],[.1,.119,.133,-.02],[.14,.098,.107,-.02],[.16,0,0,-.021]],Math.PI),P(Oe,Ae,[[-.059,.108,.13,-.017],[-.04,.117,.139,-.018],[.048,.126,.144,-.018],[.094,.124,.14,-.02],[.124,.106,.115,-.021]],Math.PI*.63,!0).position.z=-.038,P(De,p,[[-.116,.063,.089,-.017],[-.075,.107,.117,-.014],[.038,.121,.139,-.017],[.104,.122,.134,-.019],[.132,.102,.116,-.024],[.159,.067,.078,-.025],[.167,0,0,-.026]],Math.PI),P(Ee,h,[[.095,.128,.146,-.022],[.126,.12,.141,-.023],[.156,.1,.122,-.022],[.176,.066,.076,-.022],[.184,0,0,-.022]],Math.PI);let je=new Ra(.204,.009,.128,16,1,4),Me=je.attributes.position;for(let e=0;e<Me.count;e++){let t=Me.getX(e)/.102,n=Me.getZ(e)/.128;Me.setY(e,Me.getY(e)+.104-.028*t*t+.016*n),Me.setZ(e,Me.getZ(e)-.192+.031*t**4)}je.computeVertexNormals(),Ee.add(new G(je,h));for(let e of[-1,1])xe(Ee,p,.002,[[0,.185,-.022],[e*.054,.17,-.084],[e*.084,.135,-.121],[e*.089,.097,-.124]]);M(.083,.016,.007,y,0,.102,.126,.002,Ee),M(.027,.019,.009,p,.023,.102,.13,.001,Ee),P(Te,Ce,[[.066,.124,.14,-.02],[.088,.134,.15,-.021],[.144,.122,.133,-.027],[.166,.111,.121,-.033],[.189,.078,.091,-.047],[.2,.041,.049,-.057],[.204,0,0,-.06]],Math.PI),P(Te,Ce,[[.063,.124,.141,-.021],[.067,.14,.155,-.021],[.105,.138,.153,-.023],[.11,.13,.145,-.023]],Math.PI),M(.005,.022,.033,p,.139,.087,-.034,.001,Te);for(let e=-1;e<=1;e++)M(.002,.011,.003,j,.142,.087,-.034+e*.006,0,Te).rotation.x=.38;let Ne=document.createElement(`canvas`);Ne.width=256,Ne.height=2;let Pe=Ne.getContext(`2d`);for(let e=0;e<256;e+=2)Pe.fillStyle=e%4?`#a6a6a6`:`#ffffff`,Pe.fillRect(e,0,2,2);Ce.map=new Pa(Ne),Ce.map.wrapS=we,Ce.map.repeat.x=2;let Fe=new G(new ss([[.134,-.028],[.137,-.025],[.135,-.019],[.134,-.015],[.132,-.006],[.13,0],[.13,.004],[.125,.018],[.123,.026],[.118,.028]].map(([e,t])=>new H(e,t)),32),O);Fe.position.set(0,.094,-.018),Fe.scale.z=1.12;let Ie=R(Se,e=>e.headwear===`band`);Ie.add(Fe),P(Ie,Ae,[[.104,.119,.131,-.021],[.132,.11,.122,-.024],[.155,.079,.095,-.027],[.168,.04,.048,-.029],[.17,0,0,-.029]],Math.PI);for(let e of[-1,1]){let t=new cs(.043,.32,1,10),n=t.attributes.position;for(let t=0;t<n.count;t++){let r=Math.floor(t/2)/10;n.setXYZ(t,n.getX(t)+e*(.072+.065*r+.012*Math.sin(r*8)),.079-r*(e===1?.29:.33),-.137+.106*r+.014*Math.sin(11*r))}t.computeVertexNormals(),O.side=2,Ie.add(new G(t,O))}let Le=Object.keys(of).map(e=>{let t=sf(e,S,C,y,p,A);return Se.add(t),t});for(let t of[-1,1]){let r=t<0?2:6,a=new I(t*.097,.886,0),o=new I(t*.146,.494,.082+t*.068),s=new I(t*.182,.105,-.022+t*.105),c=i.children.length;ie(m,a,o,[[0,.103],[.23,.119],[.51,.11],[.63,.102],[.74,.11],[.82,.093],[.9,.105],[1,.092]],1.08),re(i,m,o.x,o.y,o.z,.096,.103,.104),ie(m,o,s,[[0,.094],[.12,.099],[.17,.088],[.25,.096],[.34,.091],[.49,.081],[.62,.086],[.7,.078],[.77,.088],[.81,.078],[.84,.052],[.85,.045],[1,.045]],1.06);let l=R(i,e=>e.pants!==`track`);l.add(...i.children.slice(c,-1));let u=R(i,e=>e.pants===`track`),d=i.children.length;ie(m,a,o,[[0,.106],[.17,.11],[.56,.09],[.86,.077],[1,.078]]),re(i,m,o.x,o.y,o.z,.082,.082,.082),ie(m,o,s,[[0,.078],[.28,.081],[.67,.058],[.89,.046],[1,.044]]),u.add(...i.children.slice(d)),xe(u,y,.006,[[t*.204,.891,0],[t*.218,.753,o.z*.32],[t*.226,.5,o.z],[t*.237,.39,o.z*.72+s.z*.28],[t*.232,.169,s.z]]);let f=R(i,e=>e.pants===`cargo`),g=R(i,e=>e.pants===`race`);for(let e of[.642,.682])M(.16,.02,.008,y,t*.128,e,o.z*.57+.107,.001,g).rotation.z=t*.27;let _=M(.035,.145,.138,h,t*.22,.692,o.z*.5,.002,f);_.rotation.z=t*.12,M(.041,.033,.14,p,t*.216,.746,o.z*.5,.002,f).rotation.z=t*.12;let v=R(i,e=>e.pants!==`track`);if(v.position.copy(o),rf(v).shell(b,[[-88,-88,-49,35],[-52,-101,-62,56],[8,-111,-67,65],[48,-105,-51,58],[78,-88,-43,43]],!0),!e){rf(v).shell(h,[[-73,-98,-85,30],[-41,-112,-88,47],[5,-122,-94,52],[41,-115,-88,46],[65,-101,-78,32]],!0);for(let e=-2;e<=2;e++){let t=.124-Math.abs(e)*.004;M(.073-.009*Math.abs(e),.008,.006,b,0,.017*e,t,0,v).rotation.x=e*.13}for(let e of[-.095,.089]){let n=Math.abs(e)/.39,r=o.clone().lerp(e>0?a:s,n),c=F(h,r.clone().add(new I(0,-.013,0)),r.clone().add(new I(0,.013,0)),.103,.104);c.scale.z=1.08,i.remove(c),l.add(c),M(.025,.024,.015,p,t*.082,e,.069,0,v).rotation.y=t*.67,M(.015,.008,.016,y,t*.084,e,.071,0,v).rotation.y=t*.67}for(let e of[-1,1])M(.008,.057,.005,y,.046*e,.001,.109,0,v).rotation.z=e*.12;M(.036,.011,.01,p,t*.219,.714,o.z*.5+.072,0,f),M(.015,.035,.009,y,t*.219,.702,o.z*.5+.078,0,f),xe(l,h,.0025,[[a.x,.875,.102],[t*.14,.774,o.z*.28+.115],[t*.17,.697,o.z*.5+.113],[t*.162,.61,o.z*.72+.106]])}let x=F(p,o.clone().lerp(s,.8),s,.049,.046);n(r,a,[l.children[0],f,g],o,.425),n(r+1,o,[l.children[2],x],s,.425),n(r+2,o,[v,l.children[1]]);let S=new Br;S.position.set(s.x,0,s.z),S.rotation.y=t*.33,n(r+3,new I(s.x,.067,s.z),[S]),i.add(S);let C=rf(S);if(C.shell(j,[[-174,-47,-24,39],[-143,-43,-5,65],[-69,-44,-2,72],[-10,-43,-7,59],[64,-46,-3,67],[84,-43,-12,54]]),C.shell(se,[[-171,-49,-34,37],[-137,-77,-31,62],[-76,-98,-33,68],[-27,-139,-36,60],[52,-138,-37,62],[79,-79,-37,53]]),e)for(let e=0;e<4;e++)M(.068,.009,.013,b,0,.122-e*.006,.046+e*.018,.004,S);else{C.shell(p,[[-168,-26,-20,38],[-141,-17,-5,64],[-73,-13,-1,71],[46,-15,-2,64],[80,-18,-10,55]]);for(let e of[-1,1]){for(let t=0;t<4;t++){let n=.136-t*.011,r=.037+t*.018;M(.073,.005,.006,b,0,n,r,0,S).rotation.set(.52,e*.26,0,`XYZ`),M(.012,.005,.012,A,.037*e,n-.004,r,0,S).rotation.x=.52}M(.009,.036,.014,y,.058*e,.091,-.037,0,S).rotation.x=-.45}M(.042,.022,.007,y,0,.14,.027,0,S).rotation.x=.64,M(.03,.007,.008,p,0,.141,.028,0,S).rotation.x=.64}let w=R(S,e=>e.shoes===`high`);P(w,se,[[.089,.064,.079,-.006],[.139,.066,.074,-.006],[.177,.062,.07,-.009],[.18,.047,.057,-.009]],Math.PI),P(w,y,[[.146,.067,.075,-.006],[.161,.066,.073,-.008]],Math.PI);let T=R(S,e=>e.shoes===`runner`);rf(T).shell(y,[[-163,-34,-18,49],[-126,-39,-7,71],[-25,-46,-15,69],[67,-57,-9,68]]);for(let e=0;e<3;e++)M(.011,.052,.014,y,t*.064,.069,.016+e*.025,.001,T).rotation.x=.48;xe(R(S,e=>e.shoes===`skate`),j,.006,[[t*.058,.093,-.051],[t*.062,.072,.004],[t*.066,.08,.045],[t*.067,.058,.098]])}let Re=new Br;Re.position.set(.16,1.325,.345),Re.rotation.set(-.59,1.39,.03,`YXZ`),i.add(Re);let ze=new Br;i.add(ze);let Be=[-1,1].map(t=>{let r=i.children.length,a=t<0?10:13,o=new I(.192*t,1.348,.002),s=new I(.228*t,t>0?1.087:1.03,.144);ie(g,o,s,[[-.26,0],[-.23,.04],[-.14,.062],[0,.072],[.15,.074],[.24,.069],[.32,.071],[.39,.067],[.53,.062],[.81,.056],[.84,.062],[.9,.057],[.95,.062],[1,.055]]);let c=e=>o.clone().lerp(s,e);F(y,c(.61),c(.79),.064,.059);let l=c(.28);if(M(.072,.065,.009,h,l.x,l.y,l.z+.068,.001,i).rotation.z=t*.16,e)for(let e of[-1,0,1])M(.008,.034,.003,y,l.x+e*.014,l.y,l.z+.074,0,i).rotation.z=-.32;else{af(i,`Number_Slot`,.066,l.x,l.y,l.z+.076).rotation.z=t*.16;for(let e of[-1,1])M(.065,.003,.003,b,l.x,l.y+e*.03,l.z+.074,0,i).rotation.z=t*.16}F(j,c(.57),c(.59),.064,.064),re(i,g,s.x,s.y,s.z,.06,.062,.061),n(a,o,i.children.slice(r),s,.285),ze.add(...i.children.slice(r));let u=new Br,d=new Br;i.add(u,d),u.position.copy(s),u.scale.set(.85,1,.85),d.scale.setScalar(.91),e&&(u.rotation.x=Math.PI,u.scale.y=.273,n(a+1,s,[u]),n(a+2,new I,[d]));function f(t,n,r,i,a){let o=new G(new Ba(i,r,n-t,e?10:16,1,e),a);o.position.y=(t+n)/2,u.add(o)}if(f(0,.09,.067,.068,g),f(.09,.15,.068,.062,g),f(.15,.21,.062,.069,g),f(.21,.38,.069,.059,g),f(.38,.46,.062,.061,p),f(.46,.72,.061,.048,b),f(.68,.705,.052,.051,y),f(.72,1,.049,.041,x),!e){f(.88,.935,.046,.045,p),f(.933,.945,.045,.045,y);for(let e=0;e<4;e++)M(.009,.12,.006,p,(e-1.5)*.013,.575,.054-.003*Math.abs(e-1.5),0,u).rotation.z=.08}let m=new Br,_=new Br;d.add(m,_),m.visible=!e,re(d,x,0,0,0,.047,.056,.032),re(d,b,0,0,.024,.033,.034,.009);for(let e=0;e<4;e++)re(m,x,(e-1.5)*.021,.066-.005*Math.abs(e-1),-.006,.011,.047-.005*Math.abs(e-1),.013);re(d,x,-t*.042,.01,.012,.021,.046,.021).rotation.z=t*.62;for(let e=0;e<4;e++){let n=.034-e*.022;re(_,x,-t*.027,n,-.02,.028,.012,.029),re(_,x,-t*.012,n,-.04,.033,.012,.013),M(.025,.009,.004,h,0,n,.033,.002,_)}return{fore:u,palm:d,side:t,fist:_,fingers:m}});i.traverse(e=>{e instanceof G&&!e.name&&(e.name=e.material.name)}),e||$d(i),o(i),e||i.add(B.mesh);let Ve=new Br;e||i.add(Ve);for(let e of[-1,1]){let t=[[.814,.303,.039,.048],[.842,.304,.038,.048],[.85,.305,.038,.046],[.865,.306,.035,.054],[.888,.306,.033,.051],[.96,.303,.024,.065],[1.017,.298,.019,.07],[1.033,.294,.016,.065],[1.048,.292,.014,.073],[1.063,.29,.012,.068],[1.086,.285,.01,.074],[1.16,.272,.008,.079],[1.19,.264,.006,.084],[1.202,.26,.004,.08],[1.25,.248,0,.09],[1.31,.232,0,.096],[1.35,.218,0,.094],[1.391,.202,0,.076],[1.412,.188,0,.054],[1.425,.175,0,.026],[1.43,.16,0,.001]],n=new Ui,r=[],i=[],a=[];t.forEach(([o,s,c,l],u)=>{for(let n=0;n<=16;n++){let d=2*Math.PI*n/16,f=l*(.815+.028*Math.sin(d*4+u));r.push((s-.012)*e+f*Math.sin(d),o,c+f*Math.cos(d)),i.push(n/16,(o-.814)/.616);let p=u*17+n;n<16&&u<t.length-1&&a.push(p,p+1,p+16+1,p+1,p+16+2,p+16+1)}if(u<t.length-1){let e=u<3?2:u<8?3:+(u===10),t=n.groups[n.groups.length-1];t?.materialIndex===e?t.count+=96:n.addGroup(u*16*6,96,e)}}),n.setAttribute(`position`,new ji(r,3)),n.setAttribute(`uv`,new ji(i,2)),n.setIndex(a),n.computeVertexNormals();let o=new G(n,[g,y,x,b]);o.renderOrder=2,Ve.add(o)}let He=!1;function Ue(e,t){Re.position.x=(He?-.075:.026)+.019*t,Re.position.y=(He?1.277:1.325)+.004*e-.043*t,Re.rotation.x=(He?-.44:-.65)+.012*e+.18*t,Re.rotation.y=1.39-.1*t,Re.updateMatrix()}let We=new I(0,1,0),Ge=new I,Ke,qe=``,Je,Ye;function Xe(e){let t=a[0].image.getContext(`2d`),n=a[1].image.getContext(`2d`);if(t.clearRect(0,0,192,192),n.clearRect(0,0,192,192),Je?.naturalWidth&&e.teamLogo===qe){let e=Je.naturalWidth,n=Je.naturalHeight,r=188/Math.max(e,n);t.drawImage(Je,96-e*r/2,96-n*r/2,e*r,n*r)}else Pf(t,e.teamLogo,96,96,e.trim);n.textAlign=`center`,n.font=`italic 900 142px Arial`,n.fillStyle=e.trim,n.fillText(e.jerseyNumber,94,147,174);for(let e of a)e.needsUpdate=!0;Nf(s,e,`front`,Je),Nf(c,e,`back`,Je),Ff(l,e.headband,e.trim),u.needsUpdate=!0,d.needsUpdate=!0,f.needsUpdate=!0}function Ze(e,t){Ye=e;for(let{node:t,show:n}of ce)t.visible=n(e);oe.color.set(e.rigColor),L.color.set(e.packColor),B.mesh.material.color.set(e.hoseColor),se.color.set(e.shoeColor),m.color.set(e.pantsColor),g.color.set(e.jersey),x.color.set(e.glove),b.color.set(e.pad),y.color.set(e.trim);for(let t of Le)t.visible=t.userData.id===e.maskModel;if(S.color.set(e.maskColor),C.color.setHex(be[e.lensTint]??be.clear),C.emissive.copy(C.color).multiplyScalar(.018),C.envMapIntensity=2.35,e.lensTint===`clear`&&C.color.setHex(11779784),N.material.color.set(e.trim),e.teamLogo.startsWith(`data:image/`)&&e.teamLogo!==qe){Je=void 0,qe=e.teamLogo;let n=new Image;n.onload=()=>{qe===n.src&&(Je=n,Ye&&Xe(Ye),t?.())},n.src=e.teamLogo}else e.teamLogo.startsWith(`data:image/`)||(qe=``,Je=void 0);Xe(e)}let Qe;function $e(e,t,n){if(Ke===e)return!1;Ke=e,He=t,Qe=n,o(e);let r=e.clone();return r.visible=!0,r.position.z+=t?.355:.267,Re.clear().add(r),!0}function et(e,t=0,n=!1,a=!1,o=0){Re.visible=ze.visible=!n,Ve.visible=n,fe.visible=!a;let s=Math.sin(e*1.72)+.15*Math.sin(e*3.44-.6),c=e%9,l=V.smoothstep(c,3,3.45)-V.smoothstep(c,4.4,5.15),u=V.smoothstep(c,3.2,3.95)-V.smoothstep(c,4.6,5.6);if(i.rotation.y=.045*u,i.scale.y=1+.0015*s,i.rotation.z=(n?0:.033)+.007*Math.sin(e*.93),Se.rotation.y=(n?0:-.14)+.135*o+.043*Math.sin(e*.79)+.19*l,Se.rotation.x=(n?0:.08)+.017*s+.04*(l-u),Ue(s+u*1.7,o),B.mesh.visible=!n&&!!Qe,Qe&&!n){let e=Ye?.backpack===`belt`,{v0:t,v1:n,v2:r,v3:i}=B.curve;t.set(e?.143:.066,e?1.022:1.3,-.18),n.set(.32,e?.88:1.12,-.167),r.set(.31,.67,.39),i.copy(Qe),i.z+=He?.355:.267,i.applyMatrix4(Re.matrix),B.update()}for(let{fore:e,palm:t,side:r,fist:i,fingers:a}of Be)a.visible=n,i.visible=!n,e.visible=!n,r>0?t.position.set(-.026,-.177,.017):He?t.position.set(-.029,-.185,-.049):t.position.set(-.022,-.121,-.222),n?t.position.set(.29*r,.794,.038):t.position.applyMatrix4(Re.matrix),n?t.rotation.set(3.08,r*1.2,0):t.rotation.set(0,0,r<0&&!He?-.9:.67),Ge.subVectors(t.position,e.position),e.scale.y=Ge.length(),e.quaternion.setFromUnitVectors(We,Ge.normalize());r.rotation.y=t}function tt(e,t){let n=e?.68:1;te.scale.set(n,1,n),N.scale.set(n,n,1),N.material.color.set(t?`#cdff39`:Ye?.trim??`#53ffcf`),N.material.color.multiplyScalar(e&&!t?.25:1)}return{group:r,joints:t,setKit:Ze,setReplica:$e,bindBadges:o,animate:et,stand:tt}}var Lf={d:286,h:301,angle:-1.32},Rf=58,zf=(Lf.d+Math.sin(Lf.angle)*Rf)/1e3,Bf=(Lf.h+Math.cos(Lf.angle)*Rf)/1e3,Vf={"Hi-Capa":[.313,.242,.13],"AAP-01":[.313,.242,.04],"AAP-01C":[.313,.242,.08],G17:[.313,.232,.1],SSG1:[.39,.225,.09],ESG:[.39,.225,.03],ARP556:[.39,.225,.16],"ARP-9":[.384,.212,.12],MP5:[.402,.227,.18],AA12:[.392,.239,-.08],"Rush-6":[.36,.148,-.22],SCQB:[.36,.148,-.3]};function Hf(e,t,n,r,i,a,o){let s=a&&xe(t.mag),c=s&&t.mag===`angled`,[l,u,d]=Vf[e],f=t.mag===`drum`,p=e===`Rush-6`||e===`SCQB`,m=c?zf:s?.31:p&&!o?.38:l,h=o?.136:c?Bf:s?.335:p?.23:f?.26:a?u:t.mag===`short`?.194:u,g=c?Lf.angle:a&&!s?-.31:e===`MP5`?.26:.055,_=V.smoothstep,v=new U,y=new Hn,b=new U,x=new U(0,-h,-m),S={reach:0,curl:0,pump:0,wrist:new U,rotation:new Hn},C=c?.086:o?.104:f?.172:a&&!s?.127:.154,w=new U(f?-.076:o?-.03:-.041,o?-.03:-.045,o?.046:.06),T=new Hn().setFromAxisAngle(new U(1,0,0),o?-.85:g),E,D=!0;function O(e,t,n,r,i){e.rotation.set(r,i*d*n,i*-.23*n);let a=c?.036*_(t,.042,.072):0;b.set(-i*.121*n,-h-t*Math.cos(g)-a,-m-t*Math.sin(g)+n*.024),e.position.copy(x).applyQuaternion(e.quaternion).negate().add(b)}return(e,t,c,l=1)=>{if(e>=1||e<=0){D&&=(n.position.set(0,0,0),n.rotation.set(0,0,0),n.visible=!o,E?.parent&&i.remove(E),!1);return}D=!0;let u=_(e,.012,.14)-_(e,.755,.92),f=_(e,.18,.355),m=_(e,.515,.703),h=Math.sin(Math.PI*_(e,.687,.749));v.set(0,-1,0),c&&(c.position.y+=u*(s?.165:a?.123:.126)+h*.006,c.position.z-=u*(a?.108:.083),c.rotation.z+=(d-(a?.85:.64)-c.rotation.z)*u,c.rotation.y+=(.32-c.rotation.y)*u,c.position.x+=(.235-c.position.x)*u,c.rotation.x+=.032*h,v.applyQuaternion(y.copy(c.quaternion).invert()),v.x*=l),v.divide(i.scale);let g=e>=.36,x=_(e,.36,.47),k=g?1-_(e,.5,.614):_(e,.285,.36),A=_(e,.36,.452)*(1-_(e,.46,.59)),j=C*(f-m),ee=.42+.76*A;if(O(n,j-.006*h,k*ee,(.4*x-.17)*k,l),n.position.addScaledVector(v,.38*A),b.addScaledVector(v,.38*A),n.visible=(!o||e>.145&&e<.72)&&(e<.36||e>=.46),g&&e<.65){E||(E=n.clone(),E.name=`Released feed`),E.parent||i.add(E),E.visible=!0;let t=(e-.36)/.29;S.wrist.copy(b),O(E,C,.42-.36*t,-.17-.95*t,l),E.position.addScaledVector(v,.72*t*t),b.copy(S.wrist)}else E?.parent&&i.remove(E);if(a&&e>.73&&(r.position.z*=1-_(e,.73,.84)),S.pump=p?.05*Math.sin(Math.PI*_(e,.87,.995)):0,p&&e>.87&&(r.position.z=S.pump),!(!t||!c))return S.reach=u,S.curl=_(e,.115,.174)-_(e,.342,.399)+_(e,.422,.48)-_(e,.735,.8),b.multiply(i.scale).add(i.position),b.x*=l,S.rotation.copy(n.quaternion),S.rotation.y*=l,S.rotation.z*=l,S.rotation.multiply(T),S.wrist.copy(w).applyQuaternion(S.rotation).add(b),S.wrist.x-=.038*(1-S.curl),t.position.copy(S.wrist).multiplyScalar(u),S}}function Uf(t,n){let{name:r}=t,i={...ae[r],...n},a=`jumpShot`in t.profile&&!!t.profile.jumpShot,o=r===`Hi-Capa`,s=r===`AAP-01C`,c=s||r===`AAP-01`,l=r===`G17`,u=r===`ESG`,d=r===`ARP-9`||r===`ARP556`,f=r===`ARP-9`,p=r===`MP5`,m=r===`SCQB`,h=m||r===`Rush-6`,g=r===`AA12`,_=a&&xe(i.mag),v=i.mag===`angled`,y=h&&i.mag!==`extended`,b=new Br;b.name=w[r].title,b.scale.set(a?.74:.71,a?.84:.77,1),b.position.y=-.11*(1-b.scale.y);let x=new Br,S=new Br;x.name=h?`Pump travel`:`Slide travel`,S.name=`Magazine travel`,(a||h)&&b.add(x),b.add(S),S.visible=!y;let C=y?new Br:S;y&&(C.name=`Shell travel`,b.add(C));function T(e){let t=new xs({color:8421504});return t.name=e+`_Mesh`,t}let E=T(`Body`),D=T(`Accent`),O=T(`Grip`),k=T(`Lens`);k.transparent=!0,k.opacity=.24,k.roughness=.08,k.depthWrite=!1;let A=new ea({color:8421504});A.name=`Emissive_Mesh`;let j=o||c?T(`Barrel`):void 0,ee={barrelColor:i.barrelColor??(i.slideStyle===`split`?i.grip:i.shell),shell:i.shell,accent:i.accent,grip:i.grip,finish:i.finish};function M(e){e.barrelColor&&j?.color.set(e.barrelColor),e.shell&&E.color.set(e.shell),e.accent&&D.color.set(e.accent),e.grip&&O.color.set(e.grip),e.tracer&&A.color.set(e.tracer);let[t,n]={matte:[.72,.08],satin:[.38,.48],gloss:[.17,.26],anodized:[.29,.76]}[e.finish??i.finish];for(let e of[E,D,O,j])e&&(e.roughness=t,e.metalness=n,e.envMapIntensity=.78)}M({...ee,tracer:i.accent});let{plate:te,bar:N,tube:P,band:ne,shell:re}=rf(b,!1),F=[-1,1],ie=c||g||h?92:a?98:u?84:d||p?106:110,I=s?456:c?516:o?535:l?513:u?597:d?f?559:618:p?623:g?678:h?m?554:604:593,oe=a?351:265,L=(e,t,n,r=b)=>rf(ef(r,e,t,n),!1),se=L(i.printedGrip===`mk1`?`KINETIC 3D GNAT grip`:`Grip`,oe,130),ce=i.printedGrip===`mk1`||h,R=h?45:p?49:31;if(ce){se.plate(O,39,[[-51,-7],[14,-7],[11,16],[3,26],[6,36],[-R+9,117],[-R+5,124],[-R-47,124],[-R-50,116],[-44,26],[-47,8]],[[[-34,23],[-5,23],[-R-5,108],[-R-35,108]]]);for(let e=0;e<4;e++)se.bar(E,-R+18-e*4.5,77+10*e,10,3,40)}else if(u){se.shell(O,[[-6,-49,12,21],[18,-46,6,21],[46,-46,10,20],[81,-44,8,20],[107,-47,9,21],[118,-54,13,23]],!0),se.shell(E,[[106,-54,9,23],[111,-63,14,25],[136,-63,14,25],[143,-56,10,21]],!0),se.tube(O,12,124,4,13);for(let e of F)for(let t=0;t<3;t++)se.bar(D,-18,43+t*19,43,4,1,e*20).rotation.x=.36}else{let e=a?l?[[-5,-55,13,20],[11,-58,12,20],[26,-51,6,19],[42,-54,5,20],[74,-67,-1,21],[104,-70,-8,20]]:c?[[-6,-57,14,19],[14,-53,9,20],[29,-51,4,18],[64,-56,-1,20],[104,-67,-12,21]]:[[-4,-61,16,20],[10,-58,14,21],[26,-51,9,19],[43,-56,4,20],[99,-68,-10,21],[107,-70,-9,22]]:[[-8,-53,13,21],[11,-53,12,22],[27,-47,4,19],[48,-57,-2,20],[92,-R-37,15-R,21],[120,-R-48,10-R,23]];se.shell(O,e,!0);let t=a?104:120,n=a?-39:-R-19;se.shell(o?D:O,[[t-5,n-30,n+29,21],[t+1,n-34,n+32,24],[t+6,n-35,n+33,o?28:23]],!0);for(let e of F){let t=a?[[-46,22],[-1,22],[-16,96],[-59,96],[-56,70],[-47,39]]:[[-41,22],[-6,25],[-R+1,109],[-R-39,110],[-R-32,87]];se.plate(o?E:O,2,t,[],e*20,.25);let n=o?8:l?4:c?5:3;for(let t=0;t<n;t++){let r=t/n;se.bar(o?O:E,-24-r*(a?15:R*.78),34+r*64,30,1.7,1,e*21.3).rotation.x=o?.23:c?-.46:.08}}}let le=u||r===`SSG1`?187:l?169:a?173:175;te(E,14,[[oe+4,128],[oe+64,128],[oe+62,le-15],[oe+56,le-6],[oe+45,le],[oe-3,le],[oe-2,le-5],[oe+44,le-5],[oe+53,le-10],[oe+57,le-18],[oe+58,132],[oe+4,132]]);let ue=L(`Trigger`,oe+35,130),de=i.trigger===`blade`,fe=i.trigger===`flat`;if(ue.plate(D,9,[[-4,0],[6,0],[fe?5:0,20],[de?10:5,de?36:29],[-3,de?36:29],[fe?-4:-8,19]]),i.trigger===`adjustable`&&ue.bar(O,0,25,13,5,12),_){let e=L(v?`Angled M4 adapter`:`Straight M4 adapter`,313,238);if(v){e.plate(E,42,[[-27,0],[25,0],[26,16],[38,35],[27,92],[-9,104],[-32,26]],[[[-19,31],[-2,25],[-8,63]],[[4,46],[28,38],[19,80],[11,85]]]),e.bar(O,-23,64,8,80,49).rotation.x=.25;for(let t of F)e.plate(D,2,[[-16,36],[-10,34],[5,97],[-2,100]],[],t*22),e.bar(O,11,26,17,6,3,t*22);e.turned(D,15,[[-54,0],[-54,5],[-48,5],[-46,4],[-43,6],[-34,6],[-32,8],[-24,8]],10)}else e.plate(E,47,tf(-35,0,70,56,7),[tf(-24,10,48,34,5)]),e.bar(D,-3,53,74,7,51),e.tube(D,-55,28,28,7)}let pe=ef(S,`Magazine`,_?v?Lf.d:310:a?313:h?367:f?380:385,_?v?Lf.h:295:a?237:146),me=rf(pe,!1);if(a&&!_&&i.mag!==`drum`){pe.rotation.x=-.31;let e=i.mag===`extended`?67:10;if(me.plate(i.mag===`silver`?D:O,28,tf(-17,-89,34,89+e)),me.plate(i.mag===`silver`?E:D,42,tf(-28,e-5,56,11,2)),e>10)for(let e=0;e<4;e++)me.bar(D,0,9+e*11,31,3,30)}else if(i.mag!==`drum`||y){pe.rotation.x=v?Lf.angle:_?.04:p?.13:f||g?0:.055;let e=v?154:_?110:i.mag===`short`?83:i.mag===`extended`&&f?186:i.mag===`blue`?116:p?166:g?184:151,t=f?14:p?15:g?23:19,n=f?16:p?20:g?37:32,r=v?10:p?29:f||g?0:_?6:12,a=i.mag===`blue`?D:O,o=[-.06,.12,.32,.55,.78,1].map(i=>[e*i,r*i*i-n,r*i*i+n,t,5]);me.shell(a,o,!0),me.shell(g||p?O:D,[[e-6,r-n-1,r+n+1,t+1],[e,r-n-3,r+n+3,t+2],[e+4,r-n-2,r+n+2,t+1]],!0);for(let n of F)if(v){me.plate(E,2,tf(8,26,12,68,4),[],n*t);for(let e=0;e<7;e++)me.bar(D,14,33+e*8,6,4,1,n*(t+1));for(let e=0;e<4;e++)me.bar(E,8,121+e*6,42,2,1,n*t)}else if(p||f)for(let i of[-7,7])me.plate(E,1,[[i,26],[i+2,26],[i+r*.3+2,e*.56],[i+r+1,e-9],[i+r-1,e-9],[i+r*.3,e*.56]],[],n*t,0);else if(!g){for(let i=0;i<3;i++){let o=-20+i*19;me.plate(a,1.6,[[o-4,25],[o+4,25],[o+r+3,e-15],[o+r-3,e-15]],[],n*t,.2)}if(i.mag===`epm`||i.mag===`factory`)for(let r=0;r<5;r++)me.bar(a,5,e-20-r*8,51,3,2,n*(t+1))}}if(i.mag===`drum`&&!y){me.bar(E,0,23,42,62,33);let e=f?58:a?49:73;me.tube(O,-31,e+3,62,e,e,0,12),me.tube(D,-34,e+3,5,e*.88),me.tube(E,-37,e+3,4,e*.7),me.tube(D,-40,e+3,4,e*.26)}if(y){let e=L(`Shell`,360,136,C);e.tube(D,-19,0,43,10),e.tube(O,-26,0,8,11)}let he=o&&i.slideStyle===`split`;if(o){let e=L(`Chamber`,333,ie);e.tube(j,0,0,49,11.8,11.8,0,20),e.band(he?E:O,43,0,5,12.2),e.tube(j,47,0,9,11.8,9);let t=L(`Rear insert`,307,ie,x);t.tube(O,0,0,60,10),t.band(E,14,0,9,10.5)}let z;r===`SSG1`?(L(`Air fitting`,215,252).add(O,new Ba(.007,.005,.022,10),0,10),z=new U(0,-.272,-.215)):_&&(z=v?new U(0,-.253,-.259):new U(0,-.266,-.258)),z?.multiply(b.scale).add(b.position);let ge=c?343:a?365:405,_e=L(`Outer barrel`,ge,ie),ve=I-ge;if(_e.tube(j??(a||h||p?E:D),0,0,ve,a?9:h?16:u?13:12),_e.tube(j??O,ve-12,0,12,a?11:16),_e.band(j??D,ve-8,0,4,a?12:17),i.barrel===`tornado`)for(let e=0;e<4;e++){let t=Array.from({length:13},(t,n)=>{let r=e*Math.PI/2+n*.38;return new U(Math.cos(r)*.0085,Math.sin(r)*.0085,-.035-n*.0097)});_e.add(j??O,new us(new Za(t),12,.0016,3),0,0)}if(a){let e=I-(s?17:11),t=c?s?e:422:l?e-14:e-3;re(E,[[281,118,125,11],[298,113,134,19],[322,113,139,21],[373,113,139,21],[402,113,136,20],[t-7,113,133,18],[t,115,127,16]]);for(let e of F)te(O,2,[[298,117],[357,117],[351,135],[311,135]],[],e*21,.3),N(D,379,123,28,6,3,e*21);for(let e=0;e<(c?3:5);e++)N(O,409+e*(t-413)/5,132,4,5,32);let n=i.slideStyle===`split`,r=i.slideStyle===`speed`,a=n?410:e,o=L(n?`Split rear`:r?`Speed slide`:c?`Bolt`:`Slide`,292,ie,x);if(c){o.turned(O,0,[[-12,0],[-12,13],[-9,17],[-2,17],[1,14],[59,14]]);for(let e of F)o.plate(O,6,[[-12,-8],[4,-13],[3,12],[-9,8]],[],e*17);let t=L(`Upper `+i.upper,337,ie),n=e-337;if(t.tube(j,-19,0,51,12,9),t.bar(O,-21,-19,43,5,20),t.bar(E,5,18,77,10,31),i.upper===`skeleton`){t.shell(E,[[-44,-14,13,15],[-37,-18,18,19],[16,-18,19,19],[30,-13,14,15]]),t.shell(D,[[8,-19,-13,13],[29,-22,-12,12],[n-13,-19,-14,7],[n,-13,-9,7]]),t.turned(E,0,[[n-19,9],[n-19,14],[n-14,17],[n-2,17],[n,14],[n,9]],10),t.band(D,n-10,0,5,17.5);for(let e of F)t.plate(D,3,[[-32,-10],[10,-10],[19,1],[-12,1]],[],e*19,0)}else if(i.upper===`fuku`||i.upper===`cutout`){let e=i.upper===`fuku`,r=e=>e.map(([e,t])=>[-40+(n+40)*e/200,t]),a=r([[0,-11],[7,-18],[70,-18],[78,-22],[190,-22],[200,-13],[200,16],[189,25],[97,25],[85,17],[9,17],[0,9]]),o=[[[9,-9],[64,-9],[51,10],[14,10]]];if(e)o.push([[61,10],[77,-13],[91,10]],[[84,-15],[121,-15],[100,10]],[[108,12],[128,-12],[141,12]],[[135,-15],[168,-15],[149,10]],[[156,12],[176,-13],[191,12]],[[182,-15],[191,-15],[195,2]]);else{for(let e=0;e<4;e++){let t=77+e*28;o.push([[t,-16],[t+19,-16],[t+11,1],[t-8,1]])}o.push([[85,6],[135,6],[129,16],[97,16]],[[142,6],[191,6],[186,16],[136,16]])}let c=o.map(r);for(let e of F)t.plate(E,5,a,c,e*16,0);if(t.turned(O,0,[[-45,14],[-42,18],[-33,18],[-32,14]],12),t.bar(D,(n-40)/2,-16,n+32,4,29),t.bar(D,n*.69,21,n*.57,6,30),t.tube(E,n-8,0,9,17,15,0,10),e)t.bar(O,n*.21,-21,s?36:52,5,23);else for(let e=0;e<8;e++)t.bar(O,n*(.32+e*.083),-23,n*.052,5,26)}else if(i.upper===`sting`){let e=n-(s?28:39);t.shell(E,[[-45,-13,13,15],[-38,-18,18,19],[e-10,-18,18,19],[e,-14,15,15]]);for(let r of F)t.plate(O,1,tf(-31,-7,e+20,10,4),[],r*19,0),t.plate(D,4,[[e-3,-14],[n-6,-14],[n,-6],[n,14],[n-6,20],[e-3,20]],[0,1,2].map(t=>tf(e+1+(n-e-3)*t/3,-7,(n-e-3)*.23,17,2)),r*14,0);t.bar(D,(e+n)/2,-12,n-e,4,27),t.bar(O,(e+n)/2,18,n-e,6,27);for(let e=0;e<5;e++)t.bar(D,10+e*11,-20,7,5,25)}else t.turned(E,0,[[-45,15],[-42,20],[59,20],[68,16],[68,10]]),t.turned(j,0,[[65,10],[66,16],[n-14,14],[n-8,16],[n,16],[n,9]]),t.band(D,68,0,6,17),t.band(O,n-12,0,5,16.5);if(i.stock===`skeleton`){let e=L(`Folding stock`,300,112);e.plate(O,27,[[-258,35],[-8,-4],[6,9],[-4,29],[-221,69],[-242,112],[-259,111]],[[[-229,44],[-34,12],[-36,22],[-222,56]]]),e.bar(D,-257,73,9,80,34),e.bar(E,-3,12,19,42,36)}}else{let e=a-292;if(l){o.shell(E,[[0,-12,14,17],[4,-18,16,20,4],[e-10,-18,16,20,4],[e,-13,15,18]]),o.shell(O,[[62,-18.5,-16,15],[110,-18.5,-16,15]]),o.bar(O,1,0,4,25,29);for(let e of F)for(let t=0;t<7;t++)o.bar(O,11+t*5,-1,2.5,24,1.6,e*20)}else{let t=i.slideStyle===`venom`,a=i.slideStyle===`lattice`,s=i.slideStyle===`arcade`,c=t?[[[34,-8],[75,-8],[60,9],[24,9]],[[84,-8],[98,9],[68,9]],[[103,9],[90,-8],[147,-8],[163,9]],[[158,-8],[207,-8],[193,9],[174,9]]]:r?[tf(32,-10,49,20,5),tf(89,-10,90,20,6),tf(187,-10,25,20,5)]:n?[[[34,-10],[56,-10],[43,9],[25,9]],[[63,-10],[97,-10],[103,-4],[89,9],[51,9]]]:a?Array.from({length:9},(e,t)=>{let n=27+t*20,r=t%2?10:-10;return[[n,r],[n+30,r],[n+15,-r]]}):s?Array.from({length:6},(e,t)=>tf(30+t*31,-9,23,18,7)):i.slideStyle===`type800`?nf(30,-10,7,(e-58)/7,20,-8):[];for(let t of F){o.plate(D,5,[[0,-11],[7,-16],[e-14,-16],[e,-8],[e,16],[0,16]],c,t*16);for(let e=0;e<5;e++)o.bar(O,5+e*4,0,1.8,21,1.5,t*18.7).rotation.x=.32}if(o.shell(D,[[0,-12,14,16],[8,-19,14,18],[24,-19,14,18]]),o.bar(D,e/2,14,e,4,30),o.shell(D,[[e-19,-19,-10,18],[e-7,-17,-10,16],[e,-11,-9,13]]),!c.length)o.turned(D,0,[[12,16],[22,19],[e-16,19],[e-6,15]]);else{for(let t of F)o.bar(D,e/2,-15,e-30,4,6,t*14);if(!r){let e=n?[58]:t?[75,150]:a?[64,122,182]:s?[55,117,179]:[49,99,149,199];for(let t of e)o.bar(D,t,-15,a?5:9,4,26).rotation.y=a?.5:0}}if(n){let e=L(`Split bridge`,412,ie);for(let t of F)e.plate(E,5,[[0,-9],[6,-17],[48,-17],[55,-14],[102,-14],[112,-7],[112,12],[105,16],[0,16]],[tf(8,-8,30,17,4),[[44,9],[55,-8],[75,-8],[64,9]],[[72,9],[83,-8],[99,-8],[96,9]]],t*16),e.bar(D,77,-13,53,4,5,t*14),o.bar(O,11,-7,15,8,10,t*22);e.bar(E,27,-15,51,5,34),e.bar(E,55,14,110,4,32),e.tube(E,102,0,10,15),e.band(D,108,0,4,15.6)}te(E,19,[[281,116],[299,118],[313,131],[291,132],[267,124],[259,116],[270,119]]),te(O,10,tf(273,97,22,21,8),[tf(278,101,11,11,4)])}}if(i.under===`light`){let e=L(`TACT-X Ray 3`,426,135);e.plate(O,34,tf(0,0,64,29,6)),e.tube(E,44,15,38,16),e.tube(D,76,15,7,17),e.tube(k,83,15,2,13)}}else{let e=i.magwell===`flare`,t=u?62:71;if(g){let e=L(`Stock`,205,0);e.shell(E,[[-172,59,166,21],[-159,53,167,29],[-113,53,154,28],[-45,53,134,25],[-20,53,131,24],[0,53,140,24]]),e.shell(O,[[-181,63,162,23],[-173,56,169,28],[-168,56,168,29]]),re(E,[[205,53,140,24],[222,53,148,28],[317,53,137,29],[355,53,152,29],[410,53,154,30],[622,53,141,28],[634,59,135,24]]);for(let e of F){te(O,2,[[429,72],[613,73],[611,126],[430,137]],[],e*29);for(let t=0;t<11;t++)N(E,458+t*13,102,4,45,2,e*30);te(O,2,tf(267,75,100,24,6),[],e*29),N(D,311,87,73,13,3,e*30)}te(O,13,[[222,244],[234,251],[280,263],[337,265],[337,159],[343,159],[343,273],[278,271],[209,251]]),te(E,54,tf(342,139,84,34,4))}else if(p){P(E,164,96,266,23),P(O,186,77,407,10),re(E,[[186,100,118,18],[203,94,134,22],[241,94,141,23],[330,94,139,23],[364,96,132,20]]),te(E,41,[[351,107],[405,109],[413,151],[368,166],[351,158]]);for(let e of F)N(O,305,93,209,5,6,22*e),N(D,267,119,21,5,3,24*e).rotation.x=.28,N(O,253,110,87,3,3,e*23);let e=L(`Stock`,182,96),t=i.stock===`stubby`?28:147;e.tube(O,-16,0,39,26);for(let n of F)e.tube(O,-t,6,t+27,4,4,n*23,8);e.shell(O,[[-t-11,-21,89,13],[-t,-24,92,21],[-t+9,-18,35,18],[-t+19,-8,12,10]]);let n=L(`Fore-end`,414,106);n.shell(O,[[0,-25,34,23],[8,-26,37,29],[153,-25,20,21],[162,-22,17,18]]),n.tube(E,161,0,12,20),n.bar(D,74,-29,18,9,55),n.bar(E,78,-36,27,10,24,-26)}else if(h){re(E,[[191,103,127,17],[210,85,138,22],[236,66,142,24],[263,61,143,25],[397,61,142,25],[417,72,131,20]]);for(let e of F)te(O,2,[[213,118],[240,86],[278,72],[302,76],[285,92],[292,130],[229,133]],[],e*24),te(O,2,tf(309,76,86,24,9),[],e*25),N(D,337,88,41,13,3,e*26),N(E,378,88,26,16,4,e*26);if(m)re(O,[[165,105,121,12],[179,95,130,19],[207,88,134,22]]),P(D,160,113,14,9);else{let e=L(`Stock`,207,113);e.turned(O,0,[[-181,0],[-181,16],[-175,20],[-156,20],[-153,16],[-56,16],[-52,20],[-44,20],[0,25]]),e.plate(E,30,[[-180,0],[-28,6],[-41,23],[-156,26],[-163,66],[-174,84],[-180,82]]),e.bar(O,-181,40,6,81,33),e.band(D,-60,0,5,18)}P(O,396,134,I-420,14);let e=L(`Fore-end`,m?427:440,130,x),t=m?94:133;if(e.shell(O,[[0,-15,22,20],[8,-22,27,28],[t-13,-21,24,27],[t,-12,17,22]]),m){for(let t=0;t<8;t++)e.tube(E,10+t*10,3,5,27,27,0,12);e.plate(O,30,[[37,15],[82,15],[70,69],[38,71]])}else{for(let t of F)for(let n=0;n<7;n++)e.bar(E,20+n*14,6,5,27,2,t*27).rotation.x=.48;e.plate(E,26,[[72,19],[109,19],[107,45],[95,40]]),P(O,I-96,99,65,14,15,-32),P(E,I-42,99,14,16,16,-32),N(E,I-77,102,44,15,23,-19)}if(i.edition===`tss`){N(O,266,100,87,25,12,-26);for(let e=0;e<4;e++)P(D,236+20*e,95,55,9,9,-34,10).rotation.x=Math.PI/2,P(E,236+20*e,119,10,10,10,-34,10).rotation.x=Math.PI/2}y||te(O,52,tf(326,132,82,36))}else{let n=u?193:208;if(re(E,[[n,t+12,119,15],[n+14,t,132,21],[254,t,137,22],[326,t,136,23],[350,t,145,23],[400,t,147,23],[419,t+9,130,20]]),u){P(D,180,86,20,23,25,0,10),P(O,199,86,16,26,26,0,10),P(D,211,84,209,19);let e=L(`VEXX tank`,223,245),t=i.bottle===`13`?34:46;e.turned(O,0,[[-207,0],[-205,t*.38],[-199,t*.67],[-187,t*.9],[-173,t],[-109,t],[-94,t*.95],[-83,t*.82],[-73,t*.56],[-69,17],[-66,15],[-66,0]],20),e.turned(E,0,[[-68,14],[-59,14],[-57,18],[-48,18],[-47,12],[-9,12],[-5,20],[0,21]]),e.tube(D,-61,0,4,17),e.tube(E,-41,0,40,9,9,0,10).rotation.x=Math.PI/2;for(let n of[-169,-116,-111])e.band(D,n,0,3,t+.35)}else{P(E,199,94,213,19),N(E,316,72,175,8,23);let e=L(`Stock`,213,98);if(d){let t=f?151:177;for(let n of F)e.tube(O,-t,11,t+35,5,5,n*22,10);e.tube(E,-75,0,80,19),i.extension===`beu`&&e.tube(O,-114,0,43,20),e.band(D,-74,0,8,20),e.shell(E,[[-t-9,-18,72,16],[-t,-24,75,23],[-t+13,-21,48,23],[-t+34,-11,19,18]]),e.bar(O,-t-10,25,7,87,35)}else e.tube(O,-35,0,42,23),e.plate(E,35,[[-78,26],[-39,-12],[-11,-12],[-7,17],[-38,54],[-80,60]]),e.tube(O,-181,46,131,20),e.plate(E,37,[[-187,30],[-140,24],[-74,39],[-82,61],[-146,99],[-161,127],[-185,131]],[[[-164,61],[-104,59],[-154,89]],[[-178,82],[-165,91],[-174,115]]]),e.bar(O,-188,82,9,101,45),e.band(D,-75,46,9,21)}let r=L(e?`KINETIC 3D GNAT magwell`:`Magwell`,378,137),a=f?24:41;r.shell(E,[[-41,-22,4,20],[-a+6,-27,21,24],[a,-24,20,24],[a+4,-11,11,22]]),r.shell(e?D:E,[[-a,17,24,e?31:25],[-a+7,14,29,e?34:27],[a,14,28,e?34:27]]);for(let e of F)N(O,303,104,183,4,4,e*22),te(O,2,tf(302,79,85,18,5),[],e*22),N(D,341,88,64,8,2,e*23),N(O,261,119,26,7,4,e*23).rotation.x=-.23,N(D,375,131,5,33,2,e*24).rotation.x=.2;let o=i.shroud===`short`||i.shroud===`long`;if(d||o){let e=o&&i.shroud===`short`?102:I-427,t=L(o?`KINETIC 3D GNAT `+i.shroud:`Fore-end`,411,ie),n=o?4:f?3:5;for(let r of F){let i=o?nf(10,-15,n,(e-28)/n,30,10):Array.from({length:n},(t,r)=>tf(10+r*(e-16)/n,-7,(e-16)/n-7,14,6));t.plate(o?D:E,5,tf(0,-21,e,43,5),i,r*23);for(let n of[-1,1])t.bar(E,e/2,n*21,e-4,6,17,r*16).rotation.z=n*r*-.66}if(t.bar(O,e/2,26,e-4,5,26),t.bar(E,e/2,-26,e-4,6,26),!o)for(let n=0;n<6;n++)t.bar(O,13+n*(e-26)/5,-30,8,4,30);i.under===`angled`&&L(`Hand stop`,477,130).plate(O,34,[[0,0],[72,0],[55,28],[47,29],[42,9],[0,8]])}else{P(D,408,ie,I-424,u?15:16);for(let e of[414,426,I-27])ne(O,e,ie,4,17)}}}let B=(t.aimHeight+b.position.y)*1e3/b.scale.y,ye=he&&(i.optic===`rmr`||i.optic===`reddot`),be=c&&i.upper===`fuku`&&(i.optic===`rmr`||i.optic===`reddot`),Se=L(`Sight`,ye?434:be?s?351:365:a?312:p?218:g?245:u?208:328,B,a&&!c&&!ye?x:b),Ce=a?ie-17-B:u?62-B:h?61-B:g?53-B:p?67-B:71-B;if(i.optic===`reddot`||i.optic===`rmr`){let e=i.optic===`reddot`,t=e?60:30;Se.plate(O,38,tf(-20,19,61,Math.max(6,Ce-17),4),Ce>35?[tf(-13,24,47,Ce-29)]:[]),Se.bar(D,8,Ce-1,63,5,41);let n=new yo;n.absarc(0,0,.025,0,Math.PI*2,!1);let r=new vo;r.absarc(0,0,.021,0,Math.PI*2,!0),n.holes.push(r);let a=new rs(n,{depth:e?.06:.008,curveSegments:e?10:4,bevelEnabled:!1});Se.add(E,a,e?39:t,0),Se.add(k,new za(.021,24),e?36:26,0),Se.add(A,new za(8e-4,8),e?35:25,0)}else if(p||g){let e=L(`Front post`,g?615:577,B);for(let[t,n]of[[Se,Ce],[e,g?Ce:68-B]])if(p)t.turned(O,0,[[-7,10],[-7,14],[6,14],[6,10],[-7,10]]),t.plate(E,21,[[-8,11],[7,11],[14,n+3],[-13,n+3]]);else{for(let e of F)t.plate(E,4,[[0,-5],[6,-5],[15,n],[-9,n]],[],e*11);t.bar(O,2,n-2,30,6,29)}e.bar(D,0,7,5,14,4),e.bar(A,-3,1,2,2,3)}else{Se.plate(O,28,[[-10,5],[8,5],[19,Ce+1],[-18,Ce+1]],Ce>29?[tf(-7,11,14,Ce-17,2)]:[]);for(let e of F)Se.bar(E,0,3,19,13,9,e*11),Se.bar(A,-10,1,1,3,3,e*11);let e=L(`Front post`,I-23,B,a&&!c&&!i.slideStyle?.includes(`split`)?x:b),t=Math.max(4,ie-(a?14:12)-B);e.plate(E,7,[[0,0],[5,0],[10,t],[-14,t]]),e.bar(A,-1,2,3,4,3)}let we=i.muzzle===`bt`?91:i.muzzle===`bifrost`?79:i.muzzle===`red`?70:h||g?85:59,Te=h||g?23:i.muzzle===`bt`?19:a?14:17,Ee=L(`PRISM Optics`,I,ie),De=h||g?21:a?6:12;if(Ee.turned(O,0,[[0,Te-5],[De-2,Te-1],[De+1,Te-1]],12),Ee.tube(D,De-2,0,4,Te),Ee.turned(E,0,[[De+2,Te],[we-12,Te],[we-9,Te-1]],12),Ee.band(A,we-10,0,1.5,Te),Ee.turned(O,0,[[we-9,Te-1],[we-7,Te],[we-2,Te],[we,Te-3],[we,6],[we-9,6],[we-9,0]],12),h||g)for(let e of F)for(let t=0;t<4;t++)Ee.bar(O,De+8+t*9,0,3,14,2,e*(Te-1)).rotation.x=.34;else if(!a)for(let e of F)Ee.bar(O,we-24,0,18,6,1,e*Te);let Oe=new U(0,-ie/1e3,-(I+we)/1e3).multiply(b.scale).add(b.position),ke=a?.0227:g?.0305:h?.027:.0245;for(let e of F)af(b,`Emblem_Slot`,.014,e*ke,a?-.128:-.12,a?-.32:-.307,e*Math.PI/2),af(b,`Number_Slot`,.014,e*ke,a?-.128:-.12,a?-.339:-.327,e*Math.PI/2);function Ae(t,n=!1){h&&(x.position.z=.056*Math.sin(Math.PI*V.smoothstep(t,.065,.41))),a&&(x.position.z=.032*(V.smoothstep(t,0,e.slideBack)-(n?0:V.smoothstep(t,e.slideBack,e.slideReturn))))}let je=Hf(r,i,C,x,b,a,y);return je(1),{origin:Oe,airPort:z,group:b,slide:x,magazine:S,feed:C,defaults:ee,paint:M,animate:Ae,reload:je}}var Wf=new Yr;Wf.background=new W(2106153);var Gf=new pc(16775148,3.5);Gf.position.set(3,4,-1);var Kf=new pc(12508415,3);Kf.position.set(-2,2,1),Wf.add(Gf,Kf,new Js(16777215,7963802,1.9));var qf=new dc(-1,1,1,-1,.01,6),Jf=new Map,Yf=[];function Xf(){Yf.length=0}function Zf(){Yf.shift()?.()}function Qf(e,t,r,i,a,o,s,c,l={}){let u=F(s)||[`maskModel`,`jerseyStyle`,`headband`,`lensTint`].includes(s),d=JSON.stringify([a,s,c,i.teamLogo,i.jerseyNumber,i.trim,u?{...i,...l,[s]:c}:o]),f=document.createElement(`canvas`);f.width=256,f.height=148;let p=f.getContext(`2d`),m=Jf.get(d);return m?p.drawImage(m,0,0):Yf.push(()=>{if(!f.isConnected)return;let m=e.getPixelRatio(),h=f.width/m,g=f.height/m,_=e.domElement;if(!(_.width<f.width||_.height<f.height)){e.setViewport(0,0,h,g),e.setScissor(0,0,h,g),e.setScissorTest(!0),e.clear();try{let m=(e,t,n,r,i)=>{qf.left=-r/2,qf.right=r/2,qf.top=r*g/h/2,qf.bottom=-qf.top,qf.position.set(e+(i?2:s===`maskModel`?1.65:.45),t+.2,n+(i?.14:2)),qf.lookAt(e,t,n),qf.updateProjectionMatrix()};if(u){r.setKit({...i,...l,...s===`headband`?{headwear:`band`}:{},[s]:c});let n=s===`jerseyStyle`;if(m(0,n?1.235:s===`headband`?1.685:s===`maskModel`?1.588:1.61,.06,n?.94:.56,!1),F(s)){let[e,t,n]={headwear:[1.643,.59,2.25],chestRig:[1.234,.68,.3],backpack:[1.215,1.05,3.55],pants:[.56,1.49,.42],shoes:[.128,.72,.85]}[s];m(0,e,0,t,!1),qf.position.set(2*Math.sin(n),e+.28,2*Math.cos(n)),qf.lookAt(0,e,0)}try{e.render(t,qf)}finally{r.setKit(i)}}else{let i=n[a],c=Uf(i,o),l=c.group;$d(l),r.bindBadges(l),Wf.environment=t.environment,Wf.add(l);let u=new ui().setFromObject(l,!0),d=u.getCenter(new U),f=u.getSize(new U),p=`jumpShot`in i.profile&&!!i.profile.jumpShot,h={shroud:[.51,-.1,.27],magwell:[.378,-.157,.175],printedGrip:[.24,-.195,.245],muzzle:[-c.origin.z-.04,c.origin.y,.2],upper:i.name===`AAP-01C`?[.366,-.094,.205]:[.397,-.094,.28],slideStyle:[.42,-.096,.28],barrel:[p?.47:.58,-.1,.19],bottle:[.13,-.215,.33],stock:[.205,-.155,.32],extension:[.17,-.11,.19],mag:p&&o.mag===`angled`?[.24,-.27,.275]:p&&o.mag===`hpa`?[.31,-.3,.32]:[p?.33:.39,-.212,.38],optic:[.335,-.04,.2],under:[.46,-.14,.18],trigger:[p?.402:.31,-.14,.145]}[s];h?m(0,h[1],-h[0],h[2],!0):m(d.x,d.y,d.z,Math.max(f.z*1.12,f.y*1.96),!0),e.render(Wf,qf),Wf.remove(l),$f(l)}p.drawImage(_,0,_.height-f.height,f.width,f.height,0,0,f.width,f.height),Jf.size>=64&&Jf.delete(Jf.keys().next().value);let v=document.createElement(`canvas`);v.width=f.width,v.height=f.height,v.getContext(`2d`).drawImage(f,0,0),Jf.set(d,v)}finally{e.setScissorTest(!1),e.setViewport(0,0,_.width/m,_.height/m)}}}),f}function $f(e){let t=new Set;e.traverse(e=>{if(e instanceof G){e.geometry.userData.sharedReplica||e.geometry.dispose(),e instanceof Ca&&e.dispose();for(let n of Array.isArray(e.material)?e.material:[e.material])t.add(n)}}),t.forEach(e=>e.dispose())}function ep(e,t,n){let r=[-1,1].map(t=>{let r=If();e.add(r.group);let i,a=``,o=``;return{side:t,model:r,update(e){let t=JSON.stringify([e.replica.name,e.weapon]);if(t!==o){let n=i;i=Uf(e.replica,e.weapon),$d(i.group),r.setReplica(i.group,`jumpShot`in e.replica.profile,i.airPort),n&&$f(n.group),o=t}let s=JSON.stringify(e.kit);s!==a&&(r.setKit(e.kit,n),a=s)}}}),i=[{model:t,side:0},...r],a=new dc(-1,1,1,-1,.05,12);return{sync(e){r.forEach((t,n)=>t.update(e[n]))},pose(e,t,n,r,o,s,c,l){let u=Math.max(c?.52:n&&l?1.18:2.08,(c?.58:n?1.34:3.04)/s)*.5;a.left=-u*s,a.right=u*s,a.top=u,a.bottom=-u;let d=c?1.59:n&&l?1.23:.87;return a.position.set(0,d+5*Math.sin(o),5*Math.cos(o)),a.lookAt(0,d,0),a.updateProjectionMatrix(),i.forEach(({model:i,side:a},o)=>{let s=o===t;i.group.visible=!n||s,i.group.visible&&(i.group.position.set(n?0:a*.93,0,0),i.stand(!0,s),i.animate(e+2.65*o,-r-(n?0:a*.23),!1,l,n?0:a))}),a},hide(){for(let{model:e}of r)e.group.visible=!1;t.group.visible=!0,t.group.position.set(0,0,0),t.group.rotation.y=0,t.stand(!1,!1)}}}function tp(e,t,n){let r=e*t*n**2,i=Math.min(r,512e4);return{floor:Math.min(i,Math.max(144e4,i*.72)),ceiling:i}}var np=new WeakMap,rp={vinyl:.26,solid:.065,panel:.014};function ip(e,t){return np.set(e,{radius:rp[t],center:e.getCenter(new U),size:e.getSize(new U)}),e}function ap(e){let t=np.get(e),{size:n,radius:r}=t;return t.geometry??=new Mf(n.x,n.y,n.z,r===rp.vinyl?2:1,r)}function op(e){let t=new ui;for(let n of e)t.expandByPoint(n.a).expandByPoint(n.b).expandByPoint(n.c);if(e.length<=8)return{bounds:t,faces:e};let{x:n,y:r,z:i}=t.getSize(new U),a=n>=r&&n>=i?`x`:r>=i?`y`:`z`;e.sort((e,t)=>e.a[a]+e.b[a]+e.c[a]-t.a[a]-t.b[a]-t.c[a]);let o=e.length>>1;return{bounds:t,left:op(e.slice(0,o)),right:op(e.slice(o))}}function sp(e){let t=ap(e).getAttribute(`position`),n=[],r=new U;for(let e=0;e<t.count;e+=3){let i=new U().fromBufferAttribute(t,e),a=new U().fromBufferAttribute(t,e+1),o=new U().fromBufferAttribute(t,e+2),s=new U().subVectors(a,i).cross(r.subVectors(o,i));n.push({a:i,b:a,c:o,normal:s,plane:s.dot(i)})}return op(n)}var cp=new $i,lp=new U;function up(e,t,n,r){let i=np.get(t);if(!i)return r;let{radius:a,center:o}=i;if(Number(n.x<t.min.x+a||n.x>t.max.x-a)+Number(n.y<t.min.y+a||n.y>t.max.y-a)+Number(n.z<t.min.z+a||n.z>t.max.z-a)<2)return r;let s=i.tree??=sp(t);return cp.copy(e),cp.origin.sub(o),dp(s)}function dp(e){if(!cp.intersectsBox(e.bounds))return 1/0;if(!(`faces`in e)){let t=dp(e.left);return t<1/0?t:dp(e.right)}for(let t of e.faces)if(!(cp.origin.dot(t.normal)<t.plane-1e-12||cp.direction.dot(t.normal)>=0)&&cp.intersectTriangle(t.a,t.b,t.c,!0,lp))return lp.distanceTo(cp.origin);return 1/0}var fp=[[0,-14,20,.4,6],[0,14,20,.4,6],[-10,0,.4,28,6],[10,0,.4,28,6]],pp=[[-4,6,3,1,2.3],[3.8,6,3.6,1,1.18],[-6,1,1,4,2.4],[0,1,3,1,1.2],[5,0,1,4,2.4],[-3,-5,2,3,2.25],[3,-6,4,1,1.2],[0,-10,2,1,2.3]];function mp(e,t,n,r,i,a=i/2){return new ui().setFromCenterAndSize(new U(e,a,t),new U(n,i,r))}var hp=[[-7.5,0,1,4.5,1.12],[7.5,0,1,4.5,1.12]];for(let e of[-1,1]){hp.push([0,e*6.8,3.4,1.15,1.18]);for(let t of[-1,1])hp.push([t*5.5,e*8,1.6,1.6,2.24],[t*7.5,e*4.6,2,1,1.17],[t*3.25,e*3,1.35,1.35,2.15])}var gp=[];for(let e of[-1,1])gp.push([e*4.5,e*7.9,5,1.35,2.45],[-e*5.7,e*6,1.45,5,1.2],[-e*1.7,e*4.7,3,1.3,2.1],[e*3.6,e*1.2,1.4,5.5,2.45],[e*7.5,-e*.9,2.4,1.35,1.15]);var _p=[[-2.05,0,1.35,1.95,1.28],[2.05,0,1.35,1.95,1.28],[-7.9,0,.95,4.4,1.15],[7.9,0,.95,4.4,1.15]];for(let e of[-1,1]){_p.push([0,e*7.1,3.1,1.1,1.18],[-4.3,e*3.1,1.5,1.25,2.25],[4.3,e*3.1,1.5,1.25,2.25]);for(let t of[-1,1])_p.push([t*6.4,e*8.2,1.45,1.65,2.3],[t*2.5,e*4.9,1.6,1.05,1.14],[t*7.6,e*4.5,1.85,.95,1.12])}var vp=[];for(let e of[-1,1]){vp.push([0,8.45*e,2.8,.2,1.18],[0,3.6*e,1.36,.2,2.16]);for(let t of[-1,1])vp.push([t*5.7,e*8.65,1.95,.2,2.18],[t*4.83,e*7.76,.2,1.6,1.16],[t*2.55,e*5.88,1.8,.2,1.14],[t*7.45,e*5.2,2,.2,1.15],[t*5.25,e*2.92,1.7,.2,2.12],[t*3.32,e*1.84,.2,2.15,1.18]);vp.push([e*1.77,0,.2,1.45,1.24],[e*7.82,0,.2,3.7,1.14])}function yp(e){return e.map(([e,t,n,r,i])=>{let a=i>2?.2:.16;return[e,t,n<r?a:n,n<r?r:a,i]})}function bp(e,t,n,r=0,i=`panel`){let a=t.map(([e,t,n,r,a])=>ip(mp(e,t,n,r,a),i)),o=[...fp.map(([e,t,n,r,i])=>mp(e,t,n,r,i)),...a],s=n.map(([e,t])=>mp(e,t,.78,.16,.84,1.62)),c=[...o,...s],l=(e,t)=>e.map(e=>e.clone().expandByScalar(t)),u=l(c,.29),d=l(c,.09),f=[mp(0,0,20,28,.1,-.05),mp(0,0,20,28,.1,6)],p=[...c,...f],m=[...o,...f];return{name:e,style:i,barricades:a,solids:o,targets:s,center:new U(0,.5,r),obstacles:c,body:u,view:d,arenaBody:u.slice(0,o.length),arenaView:d.slice(0,o.length),surfaces:p,matchSurfaces:m,bounds:l(p,.018),matchBounds:l(m,.018)}}function xp(e){let t=e*1664525+1013904223>>>0,n=()=>(t=t*1664525+1013904223>>>0)/4294967296,r=+(2.15+n()*.75).toFixed(2),i=+(1.15+n()*.45).toFixed(2),a=+(1.4+n()*.6).toFixed(2),o=n()>.45?1.24:2.1,s=[[-r,0,i,a,o],[r,0,i,a,o]];for(let e of[{xMin:2.3,xSpan:1.4,zMin:2.9,zSpan:1.2,w:1.35,d:1.15,h:1.15},{xMin:5.2,xSpan:1.5,zMin:3.1,zSpan:1.4,w:1.45,d:1.35,h:2.22},{xMin:4.8,xSpan:1.7,zMin:7.4,zSpan:1.2,w:1.55,d:1.25,h:2.22}]){let t=+(e.xMin+n()*e.xSpan).toFixed(2),r=+(e.zMin+n()*e.zSpan).toFixed(2);for(let n of[-1,1])for(let i of[-1,1])s.push([n*t,i*r,e.w,e.d,e.h])}let c=+(3.4+n()*1.4).toFixed(2),l=+(2.6+n()*1).toFixed(2);for(let e of[-1,1])s.push([0,e*6.9,l,1.05,1.18]);return s.push([-7.95,0,.95,c,1.15],[7.95,0,.95,c,1.15]),yp(s)}var Sp={realstrike:{accent:`#ff653c`,code:`01`,label:`REALSTRIKE`},cup:{accent:`#cdff39`,code:`02`,label:`SLIPSTREAM`},cqb:{accent:`#7fd8ff`,code:`03`,label:`PROJECT N1`},yard:{accent:`#ffb727`,code:`04`,label:`TAC CITY`},arena:{accent:`#57ebc7`,code:`05`,label:`SHOOTHOUSE`},tourney:{accent:`#ceafff`,code:`06`,label:`PRO CIRCUIT`}},Cp={realstrike:bp(`Realstrike Arena`,yp(vp),[[0,6],[4,4.6],[-4,4.6],[0,0],[6.8,-3],[-6.8,-3],[0,-6]]),cup:bp(`Slipstream Turf Arena`,hp,[[0,4],[-5,5],[5,5],[0,-2],[-6,-6],[6,-6],[0,-10]],0,`vinyl`),cqb:bp(`Project N1`,yp(_p),[[0,4.2],[-5.2,5.6],[5.2,5.6],[0,-2.6],[-5.5,-5.8],[5.5,-5.8],[0,-9.8]]),yard:bp(`Tac City Yard`,gp,[[-3,8],[1,6],[7,4],[0,0],[-7,-4],[5,-6],[1,-10]],0,`solid`),arena:bp(`Shoothouse 01`,pp,[[0,-1],[4,4],[-2,2],[-8,-8],[8,-5],[3,-8],[-5,-11]],-1.25,`solid`)},wp=Cp.arena,{solids:Tp,barricades:Ep,targets:Dp,surfaces:Op,matchSurfaces:kp,center:Ap}=wp;function jp(e){wp=Cp[e],{solids:Tp,barricades:Ep,targets:Dp,surfaces:Op,matchSurfaces:kp,center:Ap}=wp}function Mp(e){wp=bp(`CQB Layout #`+String(e).padStart(2,`0`),xp(e),Cp.cup.targets.map(e=>{let t=e.getCenter(new U);return[t.x,t.z]})),{solids:Tp,barricades:Ep,targets:Dp,surfaces:Op,matchSurfaces:kp,center:Ap}=wp}function Np(e,t){let n=e?1:-1;return new U((-6.2+t*1.15)*n,.5,12.85*n)}var Pp=class{held=new Set;ammo;profile;baseProfile;reloadDuration=0;constructor(t=e){this.profile=t,this.baseProfile=t,this.ammo=t.capacity}setMagazine(e){let t=i(this.baseProfile,e);t!==this.profile.capacity&&(this.profile=t===this.baseProfile.capacity?this.baseProfile:{...this.baseProfile,capacity:t},this.ammo=t,this.reloading=0)}lastShot=-1/0;ready=0;reloading=0;press(t,n){return t!==0&&t!==2||this.held.has(t)||(this.held.add(t),!this.ammo||this.reloading||n<this.ready)?!1:(this.lastShot=n,this.ammo--,this.ready=n+(this.profile.cooldown??e.cooldown),!0)}pattern(e,t=Math.random){let n=[e],r=(this.profile.pellets??1)-1;if(!r)return n;let i=new U(0,1,0).cross(e);i.lengthSq()<1e-8&&i.set(1,0,0),i.normalize();let a=2*Math.PI/r,o=t()*a;for(let s=0;s<r;s++){let r=o+(s+t()*.3)*a,c=i.clone().applyAxisAngle(e,r);n.push(e.clone().addScaledVector(c,.009+.009*t()).normalize())}return n}reload(e,t=1){this.reloading||this.ammo>=this.profile.capacity||(this.reloadDuration=this.profile.reload/t,this.reloading=e+this.reloadDuration)}reloadProgress(e){return this.reloading?Math.max(0,Math.min(1,1-(this.reloading-e)/this.reloadDuration)):1}update(e){this.reloading&&e>=this.reloading&&(this.reloading=0,this.ammo=this.profile.capacity)}},Fp=new $i,Ip=new U;function Lp(e,t,n){let r=Math.min(e.x,t.x),i=Math.max(e.x,t.x),a=Math.min(e.y,t.y),o=Math.max(e.y,t.y),s=Math.min(e.z,t.z),c=Math.max(e.z,t.z);Fp.origin.copy(e);let l=Fp.direction.subVectors(t,e).length();if(!l)return!1;Fp.direction.multiplyScalar(1/l);for(let t of n){if(t.max.x<r||t.min.x>i||t.max.z<s||t.min.z>c||t.max.y<a||t.min.y>o||!Fp.intersectBox(t,Ip))continue;let n=Ip.distanceTo(e);if(n<=l&&up(Fp,t,Ip,n)<=l)return!0}return!1}function Rp(e,t,n,r=wp.obstacles){Fp.set(e,t);let i,a=e.x+t.x*n,o=e.y+t.y*n,s=e.z+t.z*n,c=Math.min(a,e.x),l=Math.max(a,e.x),u=Math.min(o,e.y),d=Math.max(o,e.y),f=Math.min(s,e.z),p=Math.max(s,e.z);for(let t of r){if(t.max.x<c||t.min.x>l||t.max.z<f||t.min.z>p||t.max.y<u||t.min.y>d||!Fp.intersectBox(t,Ip))continue;let r=Ip.distanceTo(e);if(r>n)continue;let a=up(Fp,t,Ip,r);a<=n&&(n=a,i=t)}return{hit:i,distance:n}}var zp=class{practice=!0;position=new U(0,e.eye,11);velocity=new U;eye=new U;yaw=0;pitch=0;lean=0;aim=0;prone=!1;overCover=0;overLift=0;overHold=0;overTargetLift=0;stayLow=!1;crouching=!1;slideLeft=0;jumpLeft=0;peak=0;popping=!1;pop=0;stanceVelocity=0;wish=new U;side=new U;coverRay=new $i;coverPoint=new U;coverDir=new U;nearbyCover(){let{x:t,z:n}=this.position;return Ep.find(r=>Math.hypot(Math.max(r.min.x-t,0,t-r.max.x),Math.max(r.min.z-n,0,n-r.max.z))<=e.jumpShotReach)}overCoverBarrier(){if(this.prone||this.slideLeft>0||this.jumpLeft>0||this.popping||this.pop>=.25||this.pitch<=-.35||this.pitch>=.75)return;let{x:t,z:n}=this.position,r=this.eye.y;this.coverDir.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),this.coverRay.set(this.eye,this.coverDir);let i,a=1/0;for(let o of Ep){if(o.max.y<=r+.02||o.max.y>r+e.overCoverReach||Math.hypot(Math.max(o.min.x-t,0,t-o.max.x),Math.max(o.min.z-n,0,n-o.max.z))>e.overCoverRange||!this.coverRay.intersectBox(o,this.coverPoint))continue;let s=this.coverPoint.distanceTo(this.eye);s<=1.1&&s<a&&(a=s,i=o)}return i}triggerOverCover(t=e.overCoverHold,n){let r=this.overCoverBarrier();return!r||n&&(!n.intersectBox(r,this.coverPoint)||!Number.isFinite(up(n,r,this.coverPoint,this.coverPoint.distanceTo(n.origin))))?0:(this.overHold=t,this.overTargetLift=Math.min(.42,Math.max(.16,r.max.y+e.overCoverClearance-this.eye.y)),this.overTargetLift)}cancelOverCover(e=!1){this.overHold=this.overTargetLift=0,e&&(this.overCover=this.overLift=0)}coverAction(t,n){if(!t.ammo||t.reloading||n<t.ready||this.prone||this.slideLeft||this.jumpLeft||this.popping)return;let r=this.nearbyCover();if(r){if(r.max.y<e.eye)return this.crouching?{label:`POT SHOT`,peak:e.eye}:void 0;if(t.profile.jumpShot)return{label:`JUMP SHOT`,peak:r.max.y+.46}}}beginJumpShot(t,n){let r=this.coverAction(t,n);if(r){if(this.cancelOverCover(),this.velocity.set(0,0,0),r.label===`POT SHOT`){this.popping=!0;return}this.jumpLeft=e.jumpShotTime,this.peak=r.peak}}cancelCoverAction(){this.jumpLeft=this.pop=0,this.popping=!1,this.cancelOverCover(!0)}toggleProne(){this.jumpLeft||this.popping||(this.pop=0,this.stayLow=!1,this.prone=!this.prone,this.slideLeft=0,this.cancelOverCover())}movementPress(e,t){if(e===`KeyZ`)return this.toggleProne();(e===`KeyC`||e===`ControlLeft`||e===`ControlRight`)&&(this.stayLow=this.prone,this.prone=!1,!this.stayLow&&(t.has(`ShiftLeft`)||t.has(`ShiftRight`))&&this.beginSlide()),(e===`ShiftLeft`||e===`ShiftRight`)&&this.low(t)&&this.beginSlide(this.moveDirection(t))}low(e){return this.stayLow||e.has(`ControlLeft`)||e.has(`ControlRight`)||e.has(`KeyC`)}moveDirection(e){let t=Number(e.has(`KeyD`))-Number(e.has(`KeyA`)),n=Number(e.has(`KeyS`))-Number(e.has(`KeyW`)),r=Math.cos(this.yaw),i=Math.sin(this.yaw);return this.wish.set(t*r+n*i,0,n*r-t*i).normalize()}beginSlide(t){if(!(this.jumpLeft||this.popping||this.prone||this.slideLeft>0)){if(t){if(!t.lengthSq())return;this.velocity.copy(t)}else if(this.velocity.length()<e.sprint*.75)return;this.pop=0,this.cancelOverCover(),this.slideLeft=e.slideTime,this.velocity.setLength(e.slideSpeed)}}step(t,n,r=e.aimTime,i=!1){let a=e=>Number(n.has(e));this.popping&&!this.low(n)&&(this.stayLow=!0),n.has(`Space`)||(this.popping=!1),this.pop=Math.max(0,Math.min(1,this.pop+t*(this.popping?9:-11)));let o=this.low(n);this.crouching=o;let s=Math.cos(this.yaw),c=Math.sin(this.yaw),l=this.jumpLeft>0,u=e.jumpShotTime/2;if(this.jumpLeft=Math.max(0,this.jumpLeft-t),l||this.popping)this.velocity.set(0,0,0);else if(this.slideLeft>0){this.slideLeft=Math.max(0,this.slideLeft-t);let n=this.slideLeft/e.slideTime,r=n*n*(3-2*n);this.velocity.setLength(e.crouch+(e.slideSpeed-e.crouch)*r)}else{let r=a(`ShiftLeft`)||a(`ShiftRight`),i=this.prone?e.walk*e.proneFactor:o?e.crouch:r?e.sprint:e.walk,s=this.moveDirection(n).multiplyScalar(i),c=s.dot(this.velocity)<0?e.braking*1.35:s.lengthSq()?e.acceleration:e.braking;this.velocity.add(s.sub(this.velocity).clampLength(0,t*c))}let d=this.position;for(let e of[`x`,`z`]){let n=e===`x`?`z`:`x`;d[e]+=this.velocity[e]*t;for(let t of this.practice?wp.body:wp.arenaBody)d[n]<=t.min[n]||d[n]>=t.max[n]||d[e]<=t.min[e]||d[e]>=t.max[e]||(d[e]=this.velocity[e]>0?t.min[e]:t.max[e],this.velocity[e]=0,this.slideLeft=0)}let f=1-Math.exp(-t*20),p=this.prone?e.proneEye:this.slideLeft>0?e.slideEye:o?e.lowEye:e.eye,m=this.slideLeft?e.stanceSpeed*1.25:e.stanceSpeed,h=Math.exp(-m*t),g=d.y-p,_=this.stanceVelocity+m*g;d.y=p+(g+_*t)*h,this.stanceVelocity=(this.stanceVelocity-m*_*t)*h;let v=this.pop*this.pop*(3-2*this.pop),y=l?(this.peak-d.y)*(1-(this.jumpLeft/u-1)**2):(e.eye-d.y)*v;this.lean+=(a(`KeyE`)-a(`KeyQ`)-this.lean)*f,this.side.set(s,0,-c).multiplyScalar(Math.sign(this.lean)),this.eye.copy(d),this.eye.y+=y;let b=Rp(this.eye,this.side,Math.abs(this.lean)*e.lean,this.practice?wp.view:wp.arenaView).distance;if(this.eye.addScaledVector(this.side,b),this.overHold>0||i&&this.overCover>.15){let n=this.overCoverBarrier();n?(this.overTargetLift=Math.min(.42,Math.max(.16,n.max.y+e.overCoverClearance-this.eye.y)),i&&(this.overHold=Math.max(this.overHold,.42)),this.overHold=Math.max(0,this.overHold-t)):this.overHold=this.overTargetLift=0}let x=this.overHold>0,S=1-Math.exp(-t*(x?32:9));this.overCover+=(+!!x-this.overCover)*S,this.overLift+=((x?this.overTargetLift:0)-this.overLift)*S;let C=n.has(`KeyF`)||n.has(`Mouse4`);this.aim=Math.max(0,Math.min(1,this.aim+(C?t:-t)/r))}},Bp=[[0,-1],[.56,-.94],[.84,-.68],[1,.38],[.91,.78],[.64,.95],[0,1]];function Vp(e,t){let n=new Br,r=new Br,i=1449253,a=1711395,o=1580838,s=2699063,c=t?932690:3874582,l=t?7137535:16751943,u=15660799,d=[];function f(e,t,n,r,i,a,o,s,c){let l=new zr;return d.push({node:l,color:new W(t),role:c}),l.scale.set(a,o,s),l.position.set(n,r,i),e.add(l),l}n.add(r),f(r,a,0,1.463,0,.096,.101,.099),f(r,e,0,1.286,.007,.218,.165,.132,`jersey`),f(r,a,0,1.394,0,.16,.06,.105);for(let t of[-1,1])f(r,e,t*.128,1.374,.002,.112,.061,.104,`jersey`).rotation.z=-t*.31;f(r,e,0,1.135,0,.186,.182,.122,`jersey`),f(r,i,0,.916,0,.195,.124,.129),f(r,o,0,.995,0,.209,.054,.145),f(r,s,0,1.01,.135,.054,.034,.014,`pad`),f(r,e,0,1.42,0,.119,.022,.105,`trim`);for(let t of[-1,1])f(r,a,t*.172,1.176,0,.028,.155,.078).rotation.z=-t*.16,f(r,o,t*.13,.987,.121,.041,.07,.034).rotation.y=t*.48,f(r,e,t*.13,1.014,.149,.033,.012,.01,`trim`).rotation.y=t*.48,f(r,o,t*.115,1.318,.112,.019,.115,.017).rotation.z=-t*.18,f(r,o,t*.112,1.262,-.113,.016,.174,.014).rotation.z=-t*.18,f(r,s,t*.117,1.354,.131,.024,.023,.009),f(r,u,t*.045,1.267,.173,.025,.018,.005).rotation.z=-.32,f(r,e,t*.063,1.225,.17,.047,.01,.006,`trim`);f(r,o,0,1.251,.128,.146,.094,.046),f(r,i,0,1.223,-.144,.136,.188,.078);for(let t of[-1,0,1])f(r,s,t*.082,1.155,.131,.039,.051,.026,`pad`),f(r,e,t*.082,1.107,.133,.035,.012,.021,`trim`);let p=new Br;r.add(p),p.position.set(0,1.59,.035),p.scale.set(.786,.818,.798),f(p,3680288,0,.012,-.019,.118,.142,.134),f(p,a,0,.121,-.02,.125,.069,.141),f(p,a,0,.085,-.02,.136,.025,.151,`headband`),f(p,i,0,.019,-.022,.132,.021,.15);let m=f(p,i,0,-.068,.072,.103,.079,.104,`mask`);m.rotation.x=-.17,f(p,o,0,.003,.063,.146,.071,.115,`mask`),f(p,c,0,.011,.078,.139,.066,.114,`visor`),f(p,i,0,-.057,.171,.021,.031,.011,`mask`),f(p,l,0,.064,.095,.132,.006,.076,`trim`),f(p,u,.038,.033,.183,.047,.006,.006).rotation.z=.09;for(let t of[-1,1]){f(p,s,t*.123,-.008,-.005,.023,.064,.055,`pad`),f(p,e,t*.143,0,0,.008,.021,.022,`trim`),f(p,s,t*.047,.019,-.163,.018,.025,.011),f(p,e,t*.081,-.065,.117,.009,.005,.058,`trim`).rotation.y=-t*.52;for(let e=0;e<3;e++){let n=f(p,462098,t*(.016+.022*e),-.085,.171-.006*e,.005,.029,.006);n.rotation.z=-t*.48}}let h=[-1,1].map(t=>{let n=new Br,o=new Br,c=new Br;return n.position.set(t*.202,1.355,0),r.add(n,o,c),f(n,e,0,-.105,0,.067,.18,.072,`jersey`),f(n,u,0,-.15,0,.081,.005,.085).rotation.z=t*.18,f(n,e,0,-.189,0,.071,.029,.075,`trim`),f(o,a,0,-.11,0,.048,.164,.053),f(o,s,t*.046,-.113,0,.017,.101,.047,`pad`),f(c,i,-t*.041,.012,.028,.022,.036,.024,`glove`),f(o,s,0,0,0,.067,.085,.073,`pad`),f(o,e,0,-.19,0,.063,.017,.069,`trim`),f(o,i,0,-.244,0,.055,.035,.06,`glove`),f(c,i,0,0,0,.05,.057,.051,`glove`),f(c,s,t*.035,0,0,.023,.042,.045,`pad`),{shoulder:n,elbow:o,palm:c,fingers:f(c,i,0,-.054,0,.044,.038,.024,`glove`),side:t}}),g=new Br;r.add(g),f(g,i,0,.005,.02,.024,.032,.14),f(g,s,0,.052,.01,.022,.02,.035),f(g,o,0,-.018,-.16,.022,.022,.09).rotation.x=.24,f(g,i,0,-.055,-.25,.024,.06,.02),f(g,i,0,-.085,-.03,.022,.065,.026),f(g,s,0,-.095,.09,.022,.075,.032),f(g,a,0,.01,.24,.014,.014,.12,`trim`);for(let e of[-1,1])f(g,s,e*.018,-.012,.203,.005,.008,.09);f(g,i,0,.01,.39,.019,.019,.065),f(g,e,0,.01,.33,.02,.02,.006,`trim`);let _=[-1,1].map(e=>{let t=new Br,r=new Br;t.position.set(e*.13,.92,0),f(t,a,0,-.203,0,.104,.253,.113),f(t,i,e*.093,-.133,.013,.033,.021,.083).rotation.x=e*.12,f(t,s,e*.095,-.18,.01,.032,.081,.085),r.position.y=-.425,t.add(r),f(r,a,0,-.145,-.013,.085,.219,.092),f(r,a,0,-.307,-.008,.077,.048,.078).rotation.x=.19;let c=new Br;r.add(c),f(c,a,0,0,0,.09,.087,.092),f(c,s,0,0,.076,.074,.102,.043,`pad`),f(c,o,0,.038,.114,.055,.009,.009),f(r,o,0,-.108,0,.082,.024,.096),f(r,i,0,-.365,0,.05,.081,.051);let l=new Br;return l.position.y=-.425,r.add(l),f(l,i,0,.008,.038,.084,.056,.135),f(l,u,0,-.036,.046,.088,.022,.142),f(l,u,e*.071,.017,.052,.011,.009,.063).rotation.x=.26,n.add(t),{leg:t,knee:r,shoe:l,guard:c}});for(let{node:e}of d)h.some(t=>t.fingers===e)||(e.updateMatrix(),e.matrixAutoUpdate=!1);return{root:n,body:r,head:p,arms:h,replica:g,legs:_,parts:d}}var Hp=new Hn,Up=new U(0,-1,0),Wp=new U,Gp=new U;function Kp(e,t,n){Wp.subVectors(t.position,e.position),e.scale.y=Wp.length()/n,e.quaternion.setFromUnitVectors(Up,Wp.normalize())}function qp(e,t,n){let{root:r,body:i,head:a,arms:o,replica:s,legs:c}=e,l=n!==void 0;r.position.set(t.position.x,0,t.position.z),r.rotation.y=t.yaw;let u=l?V.smoothstep(n,0,.32):0,d=V.clamp((1.62-t.eye.y)/.86,0,1),f=l?0:d*(t.slideMix??Number(!!t.sliding)),p=Math.sin(t.breath??0),m=t.shotAge===void 0?0:Math.exp(-t.shotAge*18)*Math.sin(t.shotAge*36),h=t.lean??0,g=V.smoothstep(.67-t.eye.y,0,.29),_=(t.gait??Number(t.moving))*(1-.45*d)*(1-f)*(1-g),v=t.strafe??0,y=t.forward??1,b=(t.eye.x-t.position.x)*Math.cos(t.yaw)-(t.eye.z-t.position.z)*Math.sin(t.yaw),x=l?0:_,S=!!t.pistol,C=t.pump?.056*Math.sin(Math.PI*V.smoothstep(t.shotAge??1,.065,.41)):0,w=l?1:t.reloadProgress??1,T=V.smoothstep(w,.01,.16)-V.smoothstep(w,.75,.96),E=V.smoothstep(w,.18,.36)-V.smoothstep(w,.51,.71),D=l?0:(1-(t.ready??1-x))*(1-g),O=l?0:t.turnLoad??0,k=l?0:t.brake??0,A=Math.sin(t.stride)*_,j=Math.sin(t.stride-.56)*x,ee=Math.sin(2*t.stride-.36)*x,M=(1-u)*(1-g)*(1-f),te=Math.sin((t.breath??0)*.54)*(1-_)*(1-u),N=Math.cos(2*t.stride)*_*(l?.017:.03);i.rotation.x=V.lerp(.42*(d-f)-.34*f+.22*x*y+.09*k+.055*(1-u),1.3,g),i.rotation.y=.145*M+.15*j-.19*O+.17*v*x,i.rotation.z=.025*A-h*.13+.22*f-.1*v*x-Math.asin(V.clamp(b/.7,-.8,.8)),a.rotation.set(-i.rotation.x*.87+.042*M+.016*ee,-i.rotation.y+.075*te+.105*O,-i.rotation.z*.5-.045*M),i.position.copy(a.position).applyQuaternion(i.quaternion).negate(),i.position.add(Wp.set(b+.025*A+h*.105,t.eye.y+N+p*.006*(1-_),0)),Gp.set(0,.89,0).applyQuaternion(i.quaternion).add(i.position),Gp.y=Math.max(.16,Gp.y),s.position.set(-.29*u+h*.045-.083*M-.017*j,1.433-.518*u+.014*ee+.12*d*M+.13*g+.018*m+.006*p*(1-_),.316-.159*u-.032*m-.21*g+.011*j),s.rotation.set(.78*u+.035*x*Math.sin(2*t.stride)-.24*m-i.rotation.x*.86,-i.rotation.y,.18*f+h*.12-.065*M+.04*j),s.position.y+=.038*M-.13*D+.015*j*D,s.position.z-=.064*D,s.rotation.x+=.46*D+(t.aimPitch??0)*(1-D)*(1-u),s.rotation.y+=.31*D-.12*O,s.rotation.z-=.36*D+.08*k,S&&(s.position.z+=.13*M,s.position.x+=.047*M),s.position.z-=.085*T,s.rotation.z-=.65*T,s.rotation.x-=.23*T,Hp.copy(i.quaternion).invert();for(let{shoulder:e,elbow:r,palm:a,fingers:c,side:l}of o){let o=l>0?u:0,f=S?-.018:t.pump?.218-C:.16;a.position.set(l*.025,l>0&&!S?-.032:-.059,l>0?f:-.035),l>0&&T&&(t.angled?Wp.set(.038,-.19-E*.04,-.12-E*.095):Wp.set(.038,-(S?.115:.085)-E*.12,S?-.036:.107),a.position.lerp(Wp,T)),a.position.applyQuaternion(s.quaternion).add(s.position).lerp(Wp.set(.33+.048*Math.sin((n??0)*6)*u,1.921,.046),o),r.position.set(l*(.235+.024*x-.026*D+.015*d)-.023*M,1.156+.028*l+.029*j*l+.17*g+.068*d*M,.148+(S?.08:.084*l)+.025*ee-.072*D+.048*l*j).lerp(Wp.set(l*.307,l>0?1.64:1.096,l>0?.046:.067+.072*A),u);for(let e of[r,a])Wp.copy(e.position).applyQuaternion(i.quaternion).add(i.position),Wp.y<.09&&(Wp.y=.09,e.position.copy(Wp.sub(i.position)).applyQuaternion(Hp));Kp(e,r,.285),Kp(r,a,.273),a.rotation.set(.4*(1-u)+o*Math.PI,s.rotation.y*(1-o),s.rotation.z*(1-o)-.23*o),c.scale.y=.024+.038*o}c.forEach(({leg:e,knee:n,shoe:r,guard:i},a)=>{let o=t.stride+a*Math.PI,s=Math.sin(o)*_*(l?.255:.36),c=V.lerp((a?.085:-.085)*M*(1-_)+s*y+(a?-.16:.52)*f,-.82,g),u=(a?1:-1)*(.068+.089*d)+s*v*.54,p=Math.max(0,Math.cos(o))**2*_*(l?.08:.145)+(a?.06:.02)*f,m=Math.max(.04,Gp.y-.07-p),h=Math.hypot(m,u),b=Math.hypot(h,c),x=Math.acos(Math.min(1,b/.85));e.scale.y=Math.max(1,b/.85);let S=-Math.atan2(c,h);e.position.copy(Gp),e.position.x+=a?.103:-.103,e.rotation.set(S-x,0,Math.atan2(u,m),`ZXY`),n.rotation.x=2*x,i.rotation.x=-x,r.rotation.set(-S-x+p*(1.3-2.2*Math.sin(o))+.95*g,(a?.12:-.12)*M,-e.rotation.z,`XYZ`)}),r.updateMatrixWorld()}var Jp=[];for(let e=1;e<Bp.length;e++){let[t,n]=Bp[e-1],[r,i]=Bp[e],a=(r-t)/(i-n),o=Math.cos(Math.PI/10);for(let e=0;e<10;e++){let r=(e+.5)*2*Math.PI/10;Jp.push(Object.assign(new U(Math.sin(r),-a*o,Math.cos(r)),{limit:(t-a*n)*o}))}}var Yp=new fr,Xp=new U,Zp=new U;function Qp(e,t,n){Yp.copy(t).invert(),Xp.copy(e.origin).applyMatrix4(Yp);let r=Yp.elements,{x:i,y:a,z:o}=e.direction;Zp.set(r[0]*i+r[4]*a+r[8]*o,r[1]*i+r[5]*a+r[9]*o,r[2]*i+r[6]*a+r[10]*o);let s=0,c=n;for(let e of Jp){let t=e.limit-Xp.dot(e),n=Zp.dot(e);if(n>0)c=Math.min(c,t/n);else if(n<0)s=Math.max(s,t/n);else if(t<0)return 1/0;if(s>c)return 1/0}return s}var $p=Math.max(...Bp.map(([e,t])=>Math.hypot(e,t))),em=Vp(0,!1),tm=em.parts.filter(e=>e.node.parent!==em.replica),nm=new U,rm=new U;function im(e,t,n){qp(em,e);let r=1/0;for(let{node:e}of tm){let i=e.matrixWorld;nm.setFromMatrixPosition(i);let a=$p*i.getMaxScaleOnAxis(),o=Math.min(n,r,Math.max(0,rm.subVectors(nm,t.origin).dot(t.direction)));if(!(t.at(o,rm).distanceToSquared(nm)>a*a)&&(r=Math.min(r,Qp(t,i,Math.min(n,r))),r===0))break}return r}function am(e){let t=e<3?-1:1;return{x:[0,-3.5,3.5][e%3],z:t*11.75,yaw:t<0?Math.PI:0}}function om(e){return{position:new U(e[0],0,e[1]),eye:new U(e[2],e[3],e[4]),yaw:e[5]+Math.PI,stride:e[6],moving:!!e[7],sliding:!!e[8],forward:e[9],strafe:e[10]}}var sm=(e,t)=>Array.isArray(e)&&e.length===t&&e.every(Number.isFinite),cm=class{board;constructor(e=10){this.board={seats:[,,,,,,].fill(null),score:[0,0],limit:e,restart:0}}join(){let e=this.board.seats,t=e.slice(0,3).filter(Boolean).length,n=e.slice(3).filter(Boolean).length,r=e.indexOf(null,n<=t?3:0);return r>=0&&(e[r]={pose:null,out:0,life:0}),r}move(e,t,n){let r=this.board.seats[e];if(!(!r||r.life!==t||r.out||this.board.restart)){if(n===null){r.pose=null;return}!sm(n,11)||Math.abs(n[0])>10||Math.abs(n[1])>14||n[3]<.2||n[3]>3||Math.hypot(n[0]-n[2],n[1]-n[4])>.55||Math.abs(n[9])>1.01||Math.abs(n[10])>1.01||(r.pose=n)}}tick(e){this.board.restart&&(this.board.restart=Math.max(0,this.board.restart-e),this.board.restart||(this.board.score=[0,0]));for(let t of this.board.seats)t?.out&&(t.out=Math.max(0,t.out-e),t.out||t.life++)}fire(e,t,n){let{seats:r,score:i,limit:a}=this.board,o=r[e];if(!o?.pose||o.life!==t||o.out||this.board.restart||!sm(n?.from,3)||!sm(n?.dir,3))return;let s=new $i(new U().fromArray(n.from),new U().fromArray(n.dir));if(s.origin.distanceTo(om(o.pose).eye)>.55||Math.abs(s.direction.length()-1)>.001)return;s.direction.normalize();let{distance:c}=Rp(s.origin,s.direction,40,kp),l=-1;for(let[t,n]of r.entries()){if(!n?.pose||n.out||t<3==e<3)continue;let r=im(om(n.pose),s,c);r<c&&(l=t,c=r)}if(l>=0){let t=r[l];if(t.pose=null,t.out=3,++i[e<3?0:1]>=a){this.board.restart=4;for(let e of r)e&&(e.pose=null,e.out=4)}}return{slot:e,from:n.from,end:s.at(c,new U).toArray(),victim:l}}},lm=new U;function um(e,t,n,r,i){let a=new U(e,.5,t),o=!1;for(let n=0;n<16&&!o;n++)for(let r=0;r<=n*8;r++){let s=r*Math.PI/Math.max(1,n*4);if(a.set(e+.32*n*Math.cos(s),.5,t+.32*n*Math.sin(s)),!(Math.abs(a.x)>9||Math.abs(a.z)>10)&&!Tp.some(e=>a.x>e.min.x-.55&&a.x<e.max.x+.55&&a.z>e.min.z-.55&&a.z<e.max.z+.55)&&!i.some(e=>e.goal.distanceToSquared(a)<1)){o=!0;break}}let s=a.clone().setY(n?.92:1.43),c=new ui().setFromCenterAndSize(s,new U(.42,.42,.075));i.push({goal:a,eye:s,box:c,button:n,friendly:r,lit:!0})}var dm=class{stations=[];plates;buttons;totals=[0,0];points=[0,0];partner=-1;size=3;flipped=!1;version=0;notice=``;noticeTime=0;constructor(){for(let e of[-1,0,1])for(let t of[1,-1])if(um(e===0?t*2:e*7.4,t*7,!1,t<0,this.stations),e===0)um(t*.85,0,!0,t>0,this.stations);else for(let n of[-3,3])um(6*e+t*.65,n,!0,t>0,this.stations);this.plates=this.stations.filter(e=>!e.button),this.buttons=this.stations.filter(e=>e.button)}get tagValue(){return 30/this.size}get buttonValue(){return 2*this.tagValue}start(e){this.size=Math.max(1,3-Math.floor((e-1)/2));let t=e%2==0;for(let e of this.stations)e.lit=!0,this.flipped!==t&&(e.friendly=!e.friendly);this.flipped=t,this.points.fill(0),this.noticeTime=0,this.version++}award(e,t){let n=t===`BUTTON`?this.buttonValue:this.tagValue,r=+!e;this.totals[r]+=n,this.points[r]+=n,this.notice=(e?`TEAL`:`ORANGE`)+` +`+n+` `+t,this.noticeTime=.85}claim(e){return e.lit?(e.lit=!1,this.version++,this.award(e.friendly,e.button?`BUTTON`:`TARGET`),!0):!1}touch(e,t){for(let n of this.buttons){if(!n.lit||n.friendly!==t)continue;let r=n.eye.x-e.x,i=n.eye.z-e.z;if(r*r+i*i<1.1**2&&!Lp(e,n.eye,Tp))return n}}hit(e,t){let n,r=t*t;for(let t of this.plates){if(!t.lit||!e.intersectBox(t.box,lm))continue;let i=lm.distanceToSquared(e.origin);i<r&&(n=t,r=i)}return n&&this.claim(n)}goal(e,t,n){let r=1/0,i;for(let a of this.buttons){if(!a.lit||a.friendly!==t)continue;let o=e.distanceToSquared(a.goal)+.7*(a.goal.x-n*6)**2;o<r&&(r=o,i=a.goal)}return i}aim(e,t){let n=1/0,r;for(let i of this.plates){if(!i.lit||i.friendly!==t)continue;let a=e.distanceToSquared(i.eye);a<n&&!Lp(e,i.eye,Tp)&&(r=i,n=a)}return r}},fm={fade:`Six 60s rounds • 3v3 → 2v2 → 1v1. Shoot teal squares. Hold G near teal buttons. Tags and objectives add up. One life per round.`,match:`Tag all three orange opponents. Your two teammates wear your jersey colors. One hit puts you out.`,flag:`Touch the yellow flag and cross the orange end line, or tag all opponents. Tags drop the flag.`,hill:`Hold the yellow circle for 6 seconds total. Contested time pauses. Respawn in 3 seconds.`},pm={easy:{reaction:.62,error:1.5,speed:.84,interval:.32},normal:{reaction:.39,error:1,speed:1,interval:.22},hard:{reaction:.24,error:.72,speed:1.12,interval:.15}},mm=1.65,hm=11.5,gm=[],_m=new U,vm=new $i,ym=new U;function bm(e,t,n=Tp){return!Lp(e,t,n)}var xm=[],Sm=[],Cm=Array.from({length:4},()=>({goal:new U(NaN,0,0),exits:[],finish:new Float64Array})),wm=0,Tm;function Em(){if(Tm!==Tp){Tm=Tp,gm=Tp.map(e=>e.clone().expandByScalar(.28)),xm.length=0;for(let{min:e,max:t}of Ep){let n=[e.x-.55,t.x+.55];t.x-e.x>1.8?n.push(e.x+.45,t.x-.45):n.push((e.x+t.x)/2);for(let r of[e.z-.55,t.z+.55])for(let e of n){let t=new U(e,.5,r);gm.some(e=>e.containsPoint(t))||xm.push(t)}}for(let e of Cm)e.goal.x=NaN,e.finish=new Float64Array(xm.length);Sm=xm.map(e=>xm.map(t=>bm(e,t,gm)?e.distanceTo(t):1/0));for(let e=0;e<xm.length;e++)for(let t of Sm)if(Number.isFinite(t[e]))for(let n=0;n<xm.length;n++)t[n]=Math.min(t[n],t[e]+Sm[e][n])}}function Dm(e,t){if(bm(e,t,gm))return t;let n=Cm.find(e=>e.goal.equals(t));if(!n){n=Cm[wm++%Cm.length],n.goal.copy(t),n.exits.length=0;for(let e=0;e<xm.length;e++)n.finish[e]=xm[e].distanceTo(t),bm(xm[e],t,gm)&&n.exits.push(e)}let{finish:r,exits:i}=n,a=1/0,o=e;for(let t=0;t<xm.length;t++){let n=xm[t],s=n.distanceTo(e);if(!(s<.01||s+r[t]>a||!bm(e,n,gm)))for(let e of i){let i=s+r[e]+Sm[t][e];i<a&&(a=i,o=n)}}return o}var Om=class{position;eye;yaw;stride=0;moving=!1;age=0;goal;pistol=!1;next;constructor(e,t,n,r,i){this.position=e.clone().setY(.5),this.eye=e.clone().setY(t),this.yaw=n,this.goal=Np(r,i),this.next=Dm(this.position,this.goal)}step(t){if(this.age+=t,this.eye.y=V.damp(this.eye.y,e.eye,10,t),this.age<.32)return;let n=this.position.distanceTo(this.next);this.moving=n>.001;let r=(this.moving?Math.atan2(this.next.x-this.position.x,this.next.z-this.position.z):Math.atan2(-this.position.x,-this.position.z))-this.yaw;if(this.yaw+=V.clamp(Math.atan2(Math.sin(r),Math.cos(r)),-6*t,6*t),!this.moving)return;let i=Math.min(n,2.45*t*V.smoothstep(this.age,.32,.74));this.position.lerp(this.next,i/n),this.eye.x=this.position.x,this.eye.z=this.position.z,this.stride+=i*3.65,n-i<=.001&&this.next!==this.goal&&(this.next=Dm(this.position,this.goal))}};function km(e){let{x:t,y:n,z:r}=e.eye,i=n<.68?2:1.22;e.bounds.min.set(t-i,0,r-i),e.bounds.max.set(t+i,n+.32,r+i)}var Am=class{position=new U;eye=new U;bounds=new ui;alive=!0;yaw=0;stride=0;moving=!1;gait=0;ready=0;turnLoad=0;aimPitch=0;brake=0;slideMix=0;forward=1;strafe=0;sliding=!1;shotAge=1;breath=0;lean=0;friendly;lane;breakout;destination=new U;lastSeen=new U;aim=new U;focus;plate;scanAt=0;peek=new U;sight=new WeakMap;sees(e){let t=this.sight.get(e);return t||(t={from:new U(NaN,0,0),to:new U,field:Tp,visible:!1},this.sight.set(e,t)),(t.field!==Tp||!t.from.equals(this.eye)||!t.to.equals(e.eye))&&(t.field=Tp,t.visible=bm(t.from.copy(this.eye),t.to.copy(e.eye))),t.visible}exposed=0;wait=0;cooldown;hide=0;burst=0;unseen=0;pressured=!1;slide=0;canSlide=!1;running=!1;carrying=!1;reroute=0;build;gun;clock=0;get angled(){return this.build.weapon.mag===`angled`}get pistol(){return!!this.gun.profile.jumpShot}get pump(){return!!this.gun.profile.pellets&&!this.gun.profile.aeg}get reloadProgress(){return this.gun.reloadProgress(this.clock)}equip(e){let t=e.replica!==this.build.replica||e.weapon.mag!==this.build.weapon.mag;this.build=e,t&&(this.gun=new Pp(e.replica.profile),this.gun.setMagazine(e.weapon.mag))}constructor(t,n,r,i=!1){this.build=r??Ce.find(e=>e.lane===t&&e.friendly===n)??Ce[0],this.gun=new Pp(this.build.replica.profile),this.gun.setMagazine(this.build.weapon.mag),this.friendly=n,this.lane=t,this.breath=(t+1)*1.4,this.cooldown=2.15+(t+1)*.34;let a=n===i?-1:1;this.yaw=a>0?Math.PI:0,wp===Cp.arena?this.position.set(t*(n?3:4),.5,a*(n?10:12)):this.position.set(t*3.5,.5,a*11),wp===Cp.cup&&t===1?this.breakout=new U(7.5,.5,a*5.65):wp===Cp.cqb&&t===1&&(this.breakout=new U(7.6,.5,a*6.4)),this.destination.copy(this.position),this.lastSeen.set(0,e.eye,-a*11),this.eye.copy(this.position).y=e.eye,km(this)}choose(t,n,r){(r||this.pressured||this.breakout&&this.position.distanceTo(this.breakout)<.05)&&(this.breakout=void 0),this.running=!!r;let i=r??this.breakout;if(i)this.destination.copy(Dm(this.position,i)),this.wait=.06;else{let r=-1/0,i=this.peek,a=this.pressured||this.burst>0;for(let o of xm){let s=o.distanceToSquared(this.position);if(s<.7*.7||s>121)continue;let c=!1;for(let e of t)if(e!==this&&e.friendly===this.friendly&&e.alive&&o.distanceToSquared(e.destination)<1.9*1.9){c=!0;break}if(c||!bm(this.position,o,gm))continue;let l=Math.sqrt(s);i.copy(o).y=e.eye;let u=bm(i,this.lastSeen);i.y=.94;let d=!bm(i,this.lastSeen),f=o.distanceTo(this.lastSeen),p=(o.x*this.lane>0?2:0)+(u===a?0:4)+(d?1.6:0)-Math.abs(f-(this.lane<0?5:9))*.68-l*.14+n()*(this.unseen>3?9:3);p>r&&(r=p,this.destination.copy(o))}this.wait=.35+n()*.65}this.canSlide=this.destination.distanceTo(this.position)>3,this.pressured=!1,this.burst=0}nearMiss(){if(this.moving||this.hide>0||this.pressured)return;this.pressured=!0,this.wait=Math.min(this.wait,.18);let e=this.peek.copy(this.eye);e.y=.94,bm(e,this.lastSeen)||(this.hide=.4)}step(t,n,r,i,a,o,s,c){let l=typeof i==`string`?pm[i]:i;this.clock+=t,this.gun.update(this.clock),this.cooldown-=t,this.hide-=t,this.slide-=t,this.wait-=t,this.shotAge+=t,this.breath+=t*2.1;let u=this.carrying!==(this===s);this.carrying=this===s,this.reroute-=t;let d=o&&s&&!this.carrying&&this.reroute<=0;(u||d||this.running!==!!o||!this.moving&&this.hide<=0&&this.wait<=0&&(!o||this.position.distanceTo(o)>.05))&&(this.choose(r,a,o),this.reroute=.4);let f=this.destination.distanceTo(this.position);this.moving=f>.001;let p=Math.cos(this.yaw),m=Math.sin(this.yaw);if(this.moving){let e=this.running?this.carrying?5.2:5.65:this.lane<0?6.1:5,n=Math.min(f,t*e*l.speed);f<=2.2&&this.canSlide&&!this.running&&(this.slide=.48,this.canSlide=!1);let r=(this.destination.x-this.position.x)/f,i=(this.destination.z-this.position.z)/f;this.forward=V.damp(this.forward,r*m+i*p,18,t),this.strafe=V.damp(this.strafe,r*p-i*m,18,t),this.position.lerp(this.destination,n/f),this.stride+=n*(3.38+.45*Math.abs(this.strafe))}let{x:h,z:g}=this.position;this.sliding=this.slide>0,this.slideMix=V.damp(this.slideMix,Number(this.sliding),18,t),this.gait=V.damp(this.gait,Number(this.moving&&!this.sliding),16,t),this.brake=V.damp(this.brake,Number(this.moving&&f<1.4),this.moving?16:7,t);let _=this.slide>0?.76:this.hide>0?.94:e.eye-.11*this.gait-.065*this.brake;this.eye.set(h,V.damp(this.eye.y,_,17,t),g),km(this);let v,y=1/0,b=1/0;for(let e of n){if(!e.alive||e.friendly===this.friendly)continue;let t=this.eye.distanceToSquared(e.eye),n=e.eye.x-h,r=e.eye.z-g,i=n*m+r*p;if(t>9&&i<0&&i*i*16>n*n+r*r)continue;let a=Math.sqrt(t),o=a-(e===s?12:0)-(e===this.focus?3:0);o<y&&this.sees(e)&&(v=e,b=a,y=o)}c&&!v&&(this.clock>=this.scanAt&&(this.scanAt=this.clock+.2,this.plate=c.aim(this.eye,this.friendly)),this.plate?.lit&&(v=this.plate,b=this.eye.distanceTo(v.eye))),this.unseen=v?0:this.unseen+t,v&&this.lastSeen.copy(v.eye),this.focus!==v&&(this.focus=v,this.exposed=0);let x=Math.atan2(this.lastSeen.x-h,this.lastSeen.z-g)+V.smoothstep(this.unseen,2,3)*Math.sin(this.unseen*1.6)*2.15,S=Math.atan2(Math.sin(x-this.yaw),Math.cos(x-this.yaw));this.turnLoad=V.damp(this.turnLoad,V.clamp(S*2,-1,1),12,t),this.ready=V.damp(this.ready,Number(!!v&&this.hide<=0||this.shotAge<.23),v?24:7,t);let C=v?Math.asin(V.clamp((this.eye.y-v.eye.y)/Math.max(.8,b),-.48,.48)):0;this.aimPitch=V.damp(this.aimPitch,C,19,t),this.yaw+=V.clamp(S,-t*7,t*7);let w=!this.moving&&this.hide<=0&&v?(this.lane<0?-1:1)*(.39+.09*Math.sin(this.breath)):0;if(this.lean=V.damp(this.lean,w,8,t),!v||this.hide>0||Math.abs(S)>.25){this.exposed=0;return}this.exposed||this.aim.copy(v.eye),this.aim.lerp(v.eye,1-Math.exp(-t*3.5/l.reaction)),this.exposed+=t;let T=this.gun.profile;if(this.exposed<l.reaction+T.aimTime*.45||this.cooldown>0||this.gun.reloading)return;let E=this.gun.press(0,this.clock);if(this.gun.held.delete(0),!E)return;this.gun.ammo||this.gun.reload(this.clock),this.cooldown=l.interval*(this.pistol?1.12:T.aeg?.82:1)*(1+a()*.45),this.shotAge=0;let D=this.aim.clone(),O=v===this.plate?l.error*.17:l.error*(.47+D.distanceTo(this.eye)*.046)*(this.moving?1.5:1)/Math.min(1.35,.8+this.exposed*.36),k=(a()*2-1)*O;return D.x+=Math.cos(this.yaw)*k,D.z-=Math.sin(this.yaw)*k,D.y+=(a()*2-1)*O*.67-.09,(++this.burst>=(this.pump?1:this.pistol?2:T.aeg?5:3)||this.gun.reloading)&&(this.cooldown=.63,this.wait=0,this.burst=0,this.pressured=!0,!this.moving&&!bm(this.peek.set(h,.94,g),v.eye)&&(this.hide=.38+a()*.32)),D}};function jm(e=!1){return Em(),Ce.map(({lane:t,friendly:n})=>new Am(t,n,void 0,e))}var Mm=class{bots=jm();team=[];setTeam(e){this.team=e;for(let t of this.bots){if(!t.friendly)continue;let n=e.find(e=>e.friendly&&e.lane===t.lane);n&&t.equip(n)}}human={position:new U(0,0,11),yaw:Math.PI,stride:0,moving:!1,sliding:!1,eye:new U(0,e.eye,11),bounds:new ui,alive:!0,friendly:!0};exits=new Map;get playerExit(){return this.exits.get(this.bots.length)}get showingExit(){return!!this.playerExit&&(this.playerExit.age<1.15||!this.spectator)}playerFeet=new U;playerYaw=0;actors=[...this.bots,this.human];shots=[];playerWhiz;botImpacts=[];tagEvents=[];mode;allies;enemies;targetWins;you=0;rivals=0;round=1;timer=2;phase=`ready`;message=``;flag=Ap.clone();carrier;fade;streak=0;control=[0,0];contested=!1;respawns=new Map;get respawn(){return this.respawns.get(this.human)??0}constructor(e=`match`,t=`normal`,n=`normal`,r=3){this.mode=e,e===`fade`&&(this.fade=new dm),this.allies=t,this.enemies=n,this.targetWins=r}get remaining(){return this.bots.reduce((e,t)=>e+Number(!t.friendly&&t.alive),0)}get teamLeft(){return this.actors.reduce((e,t)=>e+Number(t.friendly&&t.alive),0)}get spectator(){return this.human.alive?void 0:this.bots.find(e=>e.friendly&&e.alive)}result(e,t=``){if(this.fade){let[e,t]=this.fade.points;this.you=this.fade.totals[0],this.rivals=this.fade.totals[1],this.message=`ROUND `+this.round+`  •  TEAL +`+e+`  /  ORANGE +`+t,this.timer=2,this.phase=`result`,this.shots.length=0;return}e===`win`&&this.you++,e===`loss`&&this.rivals++,this.message=(e===`win`?`ROUND WON`:e===`loss`?`ROUND LOST`:`TIME • DRAW`)+t,this.timer=2,this.phase=`result`,this.shots.length=0}segment(e,t,n,r,i=!1){if(this.phase!==`live`||n<=0)return!1;vm.set(e,t);let a,o=n;for(let t of this.actors){if(!t.alive||t.friendly===r||!t.bounds.containsPoint(e)&&(!vm.intersectBox(t.bounds,ym)||ym.distanceToSquared(e)>o*o))continue;let n=im(t,vm,o);n<=o&&(a=t,o=n)}if(this.fade?.hit(vm,o))return!0;if(!a){for(let i of this.bots){if(!i.alive||i.friendly===r)continue;let a=V.clamp(_m.subVectors(i.eye,e).dot(t),0,n),o=_m.copy(e).addScaledVector(t,a);o.distanceToSquared(i.eye)<.81&&bm(ym.copy(o),i.eye)&&i.nearMiss()}return!1}let s=this.actors.indexOf(a),c=a instanceof Am?a:void 0,l=new Om(c?.position??this.playerFeet,a.eye.y,c?.yaw??this.playerYaw,a.friendly!==!!this.fade?.flipped,s%3-1);return l.pistol=!!c?.pistol,this.exits.set(s,l),this.tagEvents.push({byPlayer:i,taggedFriendly:a.friendly,slot:s}),a.alive=!1,i&&this.streak++,a===this.human&&(this.streak=0),this.fade?.award(r,`TAG`),a===this.carrier&&(this.carrier=void 0),this.mode===`hill`?this.respawns.set(a,3):(!this.remaining||!this.teamLeft)&&this.result(r?`win`:`loss`),!0}playerShot(e,t,n){return this.segment(e,t,n,!0,!0)}objective(e){if(this.mode===`hill`){let t=0;for(let e of this.actors){if(!e.alive)continue;let n=e.eye.x-Ap.x,r=e.eye.z-Ap.z;n*n+r*r<=1.65*1.65&&(t|=e.friendly?1:2)}if(this.contested=t===3,t&&!this.contested){let n=t===1?0:1;this.control[n]+=e,this.control[n]>=6&&this.result(n===0?`win`:`loss`,` • HILL`)}}else if(this.mode===`flag`){if(!this.carrier){let e=.9*.9;for(let t of this.actors){if(!t.alive)continue;let n=t.eye.x-this.flag.x,r=t.eye.z-this.flag.z,i=n*n+r*r;i<e&&bm(t.eye,this.flag)&&(this.carrier=t,e=i)}}if(this.carrier){let{eye:e,friendly:t}=this.carrier;this.flag.set(e.x,.5,e.z),(t?-e.z:e.z)>=11.5&&this.result(t?`win`:`loss`,` • FLAG`)}}}objectiveGoal=new U;segmentStart=new U;runners=new Map;runner(e){if(this.mode===`match`||this.fade||this.carrier?.friendly===e)return;let t=this.runners.get(e);if(t?.alive)return t;let n=this.mode===`hill`?Ap:this.flag,r,i=1/0;for(let t of this.bots){if(!t.alive||t.friendly!==e)continue;let a=t.position.distanceToSquared(n);a<i&&(i=a,r=t)}return r&&this.runners.set(e,r),r}step(t,n,r=Math.random,i=n,a=0,o=!1){if(this.playerWhiz=void 0,this.botImpacts.length=this.tagEvents.length=0,this.phase===`finished`)return;if(this.exits.size)for(let e of this.exits.values())e.step(t);if(this.timer-=t,this.fade&&(this.fade.noticeTime-=t),this.phase===`result`){if(this.timer>0)return;if(this.fade?this.round>=6&&this.you!==this.rivals:Math.max(this.you,this.rivals)>=this.targetWins){this.phase=`finished`;return}if(this.round++,this.exits.clear(),this.respawns.clear(),this.runners.clear(),this.fade?.start(this.round),this.bots=jm(this.fade?.flipped),this.fade)for(let e of this.bots)this.fade.size===2&&(e.alive=e.friendly?e.lane===this.fade.partner:e.lane!==1),this.fade.size===1&&(e.alive=e.lane===0);this.setTeam(this.team),this.human.alive=!0,this.actors=[...this.bots,this.human],this.carrier=void 0,this.flag.copy(Ap),this.streak=0,this.control.fill(0),this.contested=!1,this.phase=`ready`,this.timer=2;return}if(this.phase===`ready`){this.timer<=0&&(this.phase=`live`,this.timer=60);return}if(this.timer<=0)return this.result(`draw`);if(this.respawns.size)for(let[n,r]of this.respawns){if(r>t){this.respawns.set(n,r-t);continue}if(this.exits.delete(this.actors.indexOf(n)),this.respawns.delete(n),n instanceof Am){let e=new Am(n.lane,n.friendly,n.build);this.bots[this.bots.indexOf(n)]=e,this.actors[this.actors.indexOf(n)]=e}else{this.human.alive=!0,this.human.eye.set(0,e.eye,11),km(this.human);return}}let s=Math.hypot(i.x-this.playerFeet.x,i.z-this.playerFeet.z);if(this.human.moving=s>1e-4&&s<.3&&!o,this.human.moving&&(this.human.stride+=s*2.25),this.human.position.copy(i),this.human.yaw=Math.PI+a,this.human.sliding=o,this.playerFeet.copy(i),this.playerYaw=Math.PI+a,this.human.eye.copy(n),km(this.human),this.objective(t),this.phase!==`live`)return;let c=this.runner(!0),l=this.runner(!1);for(let n of this.bots){if(!n.alive)continue;let i;if(n===this.carrier?i=this.objectiveGoal.set(n.position.x,.5,n.friendly?-12:12):(n===c||n===l)&&(i=this.mode===`hill`?this.objectiveGoal.set(n.friendly?-.72:.72,.5,Ap.z+(n.friendly?.42:-.42)):this.flag),i===this.flag&&!this.carrier&&this.flag.equals(Ap)&&(i=this.objectiveGoal.set(n.friendly?-.64:.64,.5,Ap.z)),this.fade){let e=this.fade.touch(n.eye,n.friendly);e&&this.fade.claim(e),i=this.fade.goal(n.position,n.friendly,n.lane)}let a=n.step(t,this.actors,this.bots,n.friendly?this.allies:this.enemies,r,i,this.carrier,this.fade);if(!a)continue;let o=n.eye.clone(),s=a.sub(o).normalize();for(let t of n.gun.pattern(s,r)){let{distance:r,hit:i}=Rp(o,t,35,Tp),a=t!==s;this.shots.push({start:o,direction:t,end:o.clone().addScaledVector(t,r),age:0,duration:r/e.velocity,friendly:n.friendly,hit:i,replicaName:n.build.replica.name,empty:!n.gun.ammo,soundProfile:n.gun.profile,silent:a,whizzed:a})}}for(let n=this.shots.length-1;n>=0;n--){let r=this.shots[n],i=r.age;if(r.age+=t,i<r.duration){let a=this.segmentStart.copy(r.start).lerp(r.end,i/r.duration),o=r.direction??=r.end.clone().sub(r.start).normalize(),s=Math.min(t,r.duration-i)*e.velocity;if(this.segment(a,o,s,r.friendly)){if(this.shots.splice(n,1),this.phase!==`live`)return;continue}if(!r.friendly&&!r.whizzed&&this.human.alive){let e=V.clamp(_m.subVectors(this.human.eye,a).dot(o),0,s),t=_m.copy(a).addScaledVector(o,e);t.distanceToSquared(this.human.eye)<2.1&&bm(ym.copy(t),this.human.eye)&&(r.whizzed=!0,this.playerWhiz=t.clone())}}r.age>=r.duration&&r.hit&&!r.marked&&(r.marked=!0,this.botImpacts.push({silent:r.silent,end:r.end,hit:r.hit,dir:r.direction??r.end.clone().sub(r.start).normalize(),friendly:r.friendly})),r.age>r.duration+.036&&this.shots.splice(n,1)}}};function Nm(e){return[e.body,e.head,...e.legs.flatMap(e=>[e.leg,e.knee,e.guard,e.shoe]),...e.arms.flatMap(e=>[e.shoulder,e.elbow,e.palm]),e.replica]}function Pm(e,t){let n=If(!0),r=Fm(e,t,n),i=Ce.map((r,i)=>Fm(e,[t[i]],n,r)),a=Ce.slice();return{setTeam(r){for(let o of r){let r=Ce.findIndex(e=>e.friendly&&e.lane===o.lane);if(r<0||a[r]===o)continue;let s=Fm(e,[t[r]],n,o);i[r].dispose(),i[r]=s,a[r]=o}},begin(){r.begin();for(let e of i)e.begin()},add(e,t,n,a=!1){n&&i[e]?i[e].add(0,t,a):r.add(e,t,!1)},finish(){r.finish();for(let e of i)e.finish()}}}function Fm(e,t,r,i){r.setKit(i?.friendly?i.kit:{...i?.kit??oe,jersey:`#333146`,trim:`#ffffff`});let a=i?.replica??n[0],o=Uf(a,i?.weapon??{shell:`#222638`,grip:`#111521`,accent:`#ffffff`}),s=`jumpShot`in a.profile;o.group.rotation.y=Math.PI,o.group.position.set(0,s?.085:.09,s?-.35:-.266),r.group.add(o.group),r.joints.set(o.group,{index:16,inverse:new fr}),r.group.updateMatrixWorld(!0);for(let[e,t]of[o.slide,o.feed].entries())r.joints.set(t,{index:17+e,inverse:o.group.matrixWorld.clone().invert()});let c=[],l=[],u=[],d=[],f=[],p=[],m=document.createElement(`canvas`);m.width=m.height=512;let h=m.getContext(`2d`);h.fillStyle=`#fff`,h.fillRect(0,0,512,512),h.scale(.5,.5);let g=new Map,_=new U,v=new fr,y=new Gn,b=0,x=-1;r.group.traverseVisible(e=>{if(e===o.group&&(b=p.length),!(e instanceof G)||Array.isArray(e.material))return;let t=e.material;if(t.opacity===0)return;let n=e;for(;n&&!r.joints.has(n);)n=n.parent;let a=n?r.joints.get(n):void 0;v.copy(e.matrixWorld),a&&v.premultiply(a.inverse),y.getNormalMatrix(v);let s=a?.index??0,m=t.map?.image,S=t.name===`Jersey_Mesh`||t.name===`JerseyPrint`,C=i?.friendly||s>=16?0:t.name===`Accent_Mesh`?2:+!!S,w=-1;if(t.map&&m instanceof HTMLCanvasElement&&m.width>=128){let n=t.map;if(!g.has(n)){let e=g.size;g.set(n,e),h.drawImage(m,e%4*256+3,256*Math.floor(e/4)+3,250,250)}w=g.get(n),e.name===`Emblem_Slot`&&(x=w)}let T=e.geometry,{position:E,normal:D,uv:O}=T.attributes,k=c.length/3;for(let e=0;e<E.count;e++){_.fromBufferAttribute(E,e).applyMatrix4(v),c.push(_.x,_.y,_.z),_.fromBufferAttribute(D,e).applyNormalMatrix(y),l.push(_.x,_.y,_.z);let n=O?.getX(e)??0,r=O?.getY(e)??0;w<0?d.push(.96,.04):d.push((w%4*256+4+248*n)/1024,1-(256*Math.floor(w/4)+4+248*(1-r))/1024);let a=t.color;if(!i?.friendly&&t.name===`Jersey_Mesh`){let e=r<.38?.075:.74;u.push(e,e,e)}else u.push(a.r,a.g,a.b);f.push(s,C,t.roughness??.85,t.metalness??0)}for(let e=0;e<(T.index?.count??E.count);e++)p.push(k+(T.index?.getX(e)??e))}),r.group.remove(o.group),o.group.clear(),o.slide.clear(),o.feed.clear();for(let e of[o.group,o.slide,o.feed])r.joints.delete(e);let S=new Ui;for(let[e,t,n]of[[`position`,c,3],[`normal`,l,3],[`color`,u,3],[`uv`,d,2],[`kit`,f,4]])S.setAttribute(e,new ji(t,n));S.setIndex(p);let C=new Pa(m);C.colorSpace=Kt;let w;if(x>=0&&i?.friendly&&i.kit.teamLogo.startsWith(`data:image/`)){let e=w=new Image;e.onload=()=>{let t=x%4*256+3,n=256*Math.floor(x/4)+3;h.clearRect(t,n,250,250),h.drawImage(e,t,n,250,250),C.needsUpdate=!0},e.src=i.kit.teamLogo}let T=t.map(Nm),E=(T[0].length+2)*16,D=new Float32Array(E*t.length),O=new ma(D,E/4,t.length,Je,ze),k=i?[new W(i.kit.trim)]:[16716392,16763648,16724804,1141759,2686975,9847551].map(e=>new W(e)),A=new ha(new Float32Array(t.length*3),3);S.setAttribute(`trimColor`,A);let j=new xs({map:C,vertexColors:!0,alphaTest:.4});j.onBeforeCompile=e=>{e.uniforms.jointTable={value:O},e.vertexShader=`uniform highp sampler2D jointTable; attribute vec4 kit; attribute vec3 trimColor; varying vec2 coating;
`+e.vertexShader.replace(`#include <beginnormal_vertex>`,`
        #include <beginnormal_vertex>
        int j=int(kit.x)*4;
        mat4 pose=mat4(texelFetch(jointTable,ivec2(j,gl_InstanceID),0),
          texelFetch(jointTable,ivec2(j+1,gl_InstanceID),0),
          texelFetch(jointTable,ivec2(j+2,gl_InstanceID),0),
          texelFetch(jointTable,ivec2(j+3,gl_InstanceID),0));
        coating=kit.zw;
        #define instanceMatrix pose
      `).replace(`#include <color_vertex>`,`
        vColor=vec4(color.rgb*(kit.y>1.5?trimColor:mix(vec3(1.),instanceColor,kit.y)),1.);
      `),e.fragmentShader=`varying vec2 coating;
`+e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=coating.x;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor=coating.y;`)};let ee=new Ca(S,j,t.length);ee.name=i?.kit.jerseyName??`Circuit field operators`;let M=new fr,te=new fr().makeScale(0,0,0),N=new fr,P=new fr,ne=new U;function re(e,n,r){let a=n.reloadProgress??1,s=n.shotAge??1;o.animate(s),o.slide.updateMatrix();let c=M.multiplyMatrices(t[e].replica.matrixWorld,o.group.matrix);N.multiplyMatrices(c,o.slide.matrix);let l=V.smoothstep(a,.18,.36)-V.smoothstep(a,.51,.71);i?.weapon.mag===`angled`?ne.set(0,-.045*l,.095*l):ne.set(0,-.155*l,0),P.makeTranslation(ne).premultiply(c),N.toArray(D,r*E+272),(a>.36&&a<.46?te:P).toArray(D,r*E+288)}ee.frustumCulled=!1,ee.receiveShadow=!0,ee.visible=!1;let F=t.map(()=>new W(-1,-1,-1)),ie=new Int8Array(t.length).fill(-1),I=!1,ae=t.map(e=>e.parts.find(e=>e.role===`jersey`).color);return e.add(ee),{dispose(){w&&(w.onload=null),e.remove(ee),ee.dispose(),S.dispose(),j.dispose(),C.dispose(),O.dispose()},begin(){ee.count=0},add(e,t,n){S.setDrawRange(n?b:0,1/0);let r=ee.count++,i=T[e];for(let e=n?16:0;e<i.length;e++)i[e].matrixWorld.toArray(D,r*E+e*16);if(re(e,t,r),ie[r]!==e||!F[r].equals(ae[e])){ie[r]=e,F[r].copy(ae[e]),I=!0,ee.setColorAt(r,ae[e]);let t=k[e];A.setXYZ(r,t.r,t.g,t.b)}},finish(){ee.visible=ee.count>0,ee.visible&&(O.needsUpdate=!0,I&&=(A.needsUpdate=!0,ee.instanceColor.needsUpdate=!0,!1))}}}function Im(e){let t=new Ca(new Ra,new ea,64),n=new Ca(new Ba(.5,.5,1,16),new ea,80);for(let r of[t,n])r.visible=!1,r.frustumCulled=!1,e.add(r);let r=new fr,i=new W;function a(e,t,n,a,o,s,c,l){e.setMatrixAt(e.count,r.makeScale(o,s,c).setPosition(t,n,a)),e.setColorAt(e.count++,i.setHex(l))}let o,s=-1;return e=>{if(t.visible=n.visible=!!e,!(!e||o===e&&s===e.version)){o=e,s=e.version,t.count=n.count=0;for(let r of e.stations){let{x:i,y:o,z:s}=r.eye,c=r.lit?r.friendly?3211214:16738085:3555659;if(a(t,i,o/2,s,.055,o,.055,2106928),a(n,i,.016,s,r.button?1:.4,.03,r.button?1:.4,c),a(n,i,.037,s,r.button?.88:.34,.02,r.button?.88:.34,1383461),r.button)a(n,i,o-.08,s,.42,.15,.42,1186080),a(n,i,o,s,.34,r.lit?.105:.03,.34,c),r.lit&&a(n,i,o+.055,s,.16,.008,.16,16777215);else if(r.lit){let n=r.friendly===e.flipped?-1:1;a(t,i,o,s,.42,.42,.075,2106928),a(t,i,o,s+.039*n,.42,.42,.005,c),a(t,i,o,s+.043*n,.31,.31,.005,791584),a(t,i,o,s+.047*n,.21,.21,.005,c),a(t,i,o,s+.051*n,.09,.09,.005,16777215)}}for(let e of[t,n])e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0}}}function Lm(t,n,r=!1,i=!1,a=!1,o=!1){let s=new Float32Array(Math.ceil(t*(i?.45:.26))),c=2*Math.PI;function l(e,n,r,i,a=0){let o=Math.round(e*t);for(let e=0;e<r*7*t&&e+o<s.length;e++){let l=e/t,u=n*l+a*r*(1-Math.exp(-l/r));s[o+e]+=i*Math.sin(c*u)*Math.exp(-l/r)}}function u(e,n,r,i){let a=Math.round(e*t),o=0,l=0;for(let e=0;e<r*7*t&&e+a<s.length;e++){let u=e/t,d=Math.random()*2-1,f=n*(.33+.67*Math.exp(-u/r));l+=(d-l)*(1-Math.exp(-c*f/t)),o+=(d-o)*(1-Math.exp(-c*f*.15/t)),s[a+e]+=i*(l-o)*Math.exp(-u/r)*Math.min(1,u/45e-5)}}function d(e,t,n){u(e,8500,.0016,n),l(e,t,.0027,n*.52),l(e,t*2.34,.0031,n*.31),l(e,t*3.72,.0019,n*.21)}if(a){let e=i?.024:.013;for(let n=0;n<t*(e+.012);n++){let r=n/t,i=c*(620*r+21e3*r*r);s[n]+=.085*(Math.sin(i)+.48*Math.sin(i*2.03))*Math.min(1,r/.002)*Math.exp(-Math.max(0,r-e)/.003)}u(0,3900,.012,.21),d(e,820,.54),u(e,4750,i?.013:.007,.88),l(e,i?165:290,.006,.52,410),u(e+.002,1450,.011,.41)}else if(i)l(0,152,.009,.5,350),u(0,5300,.009,1.05),u(.002,1820,.016,.88),d(.001,585,.42),u(.096,3350,.018,.26),d(.118,510,.31),u(.298,1840,.024,.31),d(.345,745,.47),l(.346,310,.005,.16);else if(n){if(d(0,o?2060:1320,.57),u(5e-4,7200,.005,1.04),u(.001,2480,.008,.69),l(.001,o?520:340,.004,.35,440),d(o?.006:.009,o?1530:810,o?.22:.34),!r){let t=o?.037:e.slideReturn;l(t,o?1050:640,.0025,.083),u(t,3700,.002,.065)}}else d(0,1820,.24),u(7e-4,5900,.004,.91),u(.001,1850,.008,.84),l(.001,220,.005,.47,395),l(.001,610,.0028,.21,520),u(.008,910,.009,.35),d(.014,870,.105);for(let e=0;e<s.length;e++)s[e]=Math.tanh(s[e]*1.35)*.84;return s}function Rm(e,t,n,r=!1){let i=e.slice();for(let[a,o]of n?[[16,.21],[29,-.12],[51,.067],[76,.035]]:[[22,.094],[47,-.048],[68,.022]]){let n=Math.round(t*(r?a*1.097:a)/1e3),s=0;for(let t=n;t<i.length;t++)s+=(e[t-n]-s)*.36,i[t]+=o*s}let a=new Float32Array(e.length);for(let n of[31.7,37.1,43.9,53.3]){let o=Math.round(t*(n+(r?2.3:0))/1e3),s=0;for(let t=o;t<i.length;t++)s+=.27*(e[t-o]+a[t-o]*.18-s),a[t]+=s}for(let e=0;e<i.length;e++)i[e]+=a[e]*(n?.09:.031);for(let e=0;e<i.length;e++)i[e]=Math.min(.97,Math.max(-.97,i[e]));return i}var zm=[`air`,`slide`,`lock`,`pump`,`motor`,`bolt`,`boltLock`,`electricShotgun`],Bm={SSG1:1,ESG:.88,"Hi-Capa":1,G17:.89,"AAP-01":1,"AAP-01C":1.11,"ARP-9":1.1,ARP556:1,MP5:.9,"Rush-6":1,SCQB:1.09,AA12:1};function Vm(e,t,n=!1){let r=e.startsWith(`AAP-`);return{voice:t.aeg?t.pellets?`electricShotgun`:`motor`:t.pellets?`pump`:r?n?`boltLock`:`bolt`:t.jumpShot?n?`lock`:`slide`:`air`,rate:Bm[e]??1}}function Hm(e,t){let n=t===`bolt`||t===`boltLock`,r=t===`electricShotgun`;return Lm(e,n||t===`slide`||t===`lock`,t===`lock`||t===`boltLock`,r||t===`pump`,r||t===`motor`,n)}function Um(e,t){let n=new Float32Array(Math.ceil(e*.23)),r=0,i=0;for(let a=0;a<n.length;a++){let o=a/e,s=Math.random()*2-1;r+=(s-r)*.045,i+=(s-i)*(t?.52:.23);let c=Math.max(0,o-.042),l=Math.exp(-o/.024)*Math.min(1,o*700),u=Math.exp(-c/.035)*Math.min(1,c*160),d=Math.exp(-c/.05)*Math.min(1,c*55);n[a]=(.21*Math.sin(2*Math.PI*(t?135:91)*o)+r*1.12)*(l+.56*u)+(i-r)*((t?.33:.15)*l+(t?.13:.27)*d)}return n}var Wm=new Map,Gm=[],Km=()=>wp.style===`solid`,qm,Jm,Ym,Xm=.42,Zm=!1;function Qm(){if(window.AudioContext){if(!qm){let e=new AudioContext;qm=e,Ym=e.createGain(),Ym.gain.value=Zm?0:Xm,Ym.connect(e.destination);let t=Math.min(44100,e.sampleRate);for(let n of[!1,!0]){let r=Um(t,n),i=e.createBuffer(1,r.length,t);i.getChannelData(0).set(r),Gm.push(i)}for(let n of zm){let r=Hm(t,n);for(let i of[!1,!0]){let a=e.createBuffer(2,r.length,t);a.getChannelData(0).set(Rm(r,t,i)),a.getChannelData(1).set(Rm(r,t,i,!0)),Wm.set(n+i,a)}}Jm=e.createBuffer(1,e.sampleRate,e.sampleRate);let n=Jm.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1}qm.resume()}}function $m(e,t,n,r=0,i=1,a=0){let o=qm;if(!o||!Ym.gain.value||o.state!==`running`)return;let s=o.createBufferSource();s.buffer=Jm;let c=o.createBiquadFilter();c.type=`bandpass`,c.frequency.value=e,c.Q.value=i;let l=o.createGain(),u=o.currentTime+r;if(l.gain.setValueAtTime(0,u),l.gain.linearRampToValueAtTime(n,u+.003),l.gain.exponentialRampToValueAtTime(n*.003,u+t),s.connect(c).connect(l),a&&o.createStereoPanner){let e=o.createStereoPanner();e.pan.value=a,l.connect(e).connect(Ym)}else l.connect(Ym);s.start(u,Math.random()*.32,t)}function eh(e,t,n,r=0,i=0,a=!1){let o=qm;if(!o||!e||o.state!==`running`||!Ym.gain.value||n<.006)return;let s=o.createBufferSource();s.buffer=e,s.playbackRate.value=t;let c=s;if(a||i>4){let e=o.createBiquadFilter();e.type=`lowpass`,e.frequency.value=a?1250:12500/(1+.095*i),e.Q.value=-3,c=c.connect(e)}if(n!==1||a){let e=o.createGain();e.gain.value=n*(a?.54:1),c=c.connect(e)}if(r&&o.createStereoPanner){let e=o.createStereoPanner();e.pan.value=Math.max(-1,Math.min(1,r)),c=c.connect(e)}c.connect(Ym),s.start(o.currentTime+i/343)}function th(e,t,n,r,i,a,o){let{voice:s,rate:c}=Vm(e,t,n);eh(Wm.get(s+Km()),c*(.973+Math.random()*.054),o?1:.52/(1+r*.09),i,r,a)}var nh={toggle(){return Zm=!Zm,qm&&(Ym.gain.value=Zm?0:Xm),!Zm},setVolume(e){Xm=Math.max(0,Math.min(1,e))*.42,qm&&!Zm&&(Ym.gain.value=Xm)},step(e,t){eh(Gm[Number(Km())],.91+Math.random()*.18,.56*e,t*.15)},nearbyStep(e,t,n){eh(Gm[Number(Km())],.86+Math.random()*.23,.41*(1-e/11),t,e,n)},crawl(e,t){let n=.9+Math.random()*.2;$m(115*n,.18,.68*e,0,.85,t*.18),$m(540*n,.16,.14*e,.018,.7,t*.24),$m(1450*n,.11,.055*e,.032,1.1,t*.2)},rustle(e=.5){let t=.9+Math.random()*.2;$m(680*t,.11,.24*e,0,.9),$m(2100*t,.07,.075*e,.01,1.1)},whiz(e,t){let n=.9+Math.random()*.2;$m(3800*n,.045,.42*t,0,2.4,e),$m(1450*n,.06,.28*t,.004,1.4,e)},plant(e){$m(165,.14,e),$m(720,.17,.21*e,.012)},slide(){$m(165,.19,1.25),$m(Km()?1230:590,.64,.36,.012),$m(1950,.38,.11,.02,.8),$m(410,.36,.16,.16)},shot(e,t,n){th(e,t,n,0,0,!1,!0)},opponent(e,t,n={},r=``,i=!1,a=!1){th(r,n,i,e,t,a,!1)},impact(e,t,n){let r=.32/(1+t*.11),i=t/343;if(e===`cover`){let e=wp.style===`vinyl`;$m(e?240:610,e?.125:.066,r*1.65,i,1,n),$m(e?1020:3190,.033,r*.72,i+.003,1.4,n)}else e===`plate`?($m(1500,.062,r,i,1,n),$m(2060,.18,r*1.5,i+.002,19,n)):$m(2450,.033,r*.68,i,1,n)},beep(e=!1){let t=qm;if(!t||!Ym.gain.value||t.state!==`running`)return;let n=t.createOscillator(),r=t.createGain();n.type=e?`sawtooth`:`sine`,n.frequency.value=e?1320:880;let i=e?.28:.085,a=t.currentTime;r.gain.setValueAtTime(0,a),r.gain.linearRampToValueAtTime(e?.22:.13,a+.005),r.gain.exponentialRampToValueAtTime(.001,a+i),n.connect(r).connect(Ym),n.start(a),n.stop(a+i)},tag(e=1){let t=qm;if(!t||!Ym.gain.value||t.state!==`running`)return;$m(2200,.042,.48,0,2.2),$m(820,.055,.32,.003,1.1);let n=t.createOscillator(),r=t.createGain();n.type=`triangle`,n.frequency.setValueAtTime(620+Math.min(4,e)*140,t.currentTime),n.frequency.exponentialRampToValueAtTime(980+Math.min(4,e)*180,t.currentTime+.055),r.gain.setValueAtTime(.001,t.currentTime),r.gain.linearRampToValueAtTime(.13,t.currentTime+.008),r.gain.exponentialRampToValueAtTime(.001,t.currentTime+.095),n.connect(r).connect(Ym),n.start(t.currentTime),n.stop(t.currentTime+.095)},reload(e,t,n,r){e<.174&&t>=.174&&$m(2600,.032,.25),e<.21&&t>=.21&&($m(950,.11,.19,0,.7,-.15),$m(360,.095,.29,.009,1.6,-.12),$m(3100,.054,.12,.035,1.4,-.24)),e<.59&&t>=.59&&$m(1550,.075,.16),e<.703&&t>=.703&&($m(n===`pistol`?820:580,.062,.36),$m(265,.081,.37,.006,1.45,-.09),$m(2450,.036,.26,.014)),n===`pistol`&&r&&e<.805&&t>=.805&&($m(3300,.026,.32),$m(1050,.041,.44,.009,2)),n===`rush`&&(e<.87&&t>=.87&&$m(775,.095,.25),e<.96&&t>=.96&&$m(1760,.066,.31))},click(){$m(1900,.07,.4)}};function rh(e){let t=[Vp(16732706,!1),Vp(16748068,!1),Vp(16738601,!1),Vp(2748366,!0),Vp(2748366,!0),Vp(2748366,!0)],n=new ea({color:16768056,side:2}),r=new G(new ls(mm-.11,mm,64),n);r.rotation.x=-Math.PI/2,r.position.set(Ap.x,.014,Ap.z);let i=new Br,a=new G(new Ba(.022,.022,1.6),n);a.position.y=.8;let o=new G(new Ra(.53,.34,.045),n);o.position.set(.24,1.4,0),i.add(a,o);let s=[-1,1].map(e=>{let t=new G(new Ra(19.6,.014,.22),new ea({color:e<0?16738849:2748366}));return t.position.set(0,.01,e*hm),t});for(let t of[r,i,...s])t.visible=!1,e.add(t);let c,l=new WeakMap,u=new WeakSet,d=new Ba(.009,.009,1,6).rotateX(Math.PI/2),f=new W(5504988),p=new W(16748864),m=new ss(Bp.map(([e,t])=>new H(e,t)),10),h=m.index,g=[],_=Bp.length;for(let e=0;e<h.count;e+=3){let t=h.getX(e),n=h.getX(e+1),r=h.getX(e+2);Number(!Bp[t%_][0])+Number(!Bp[n%_][0])+Number(!Bp[r%_][0])<2&&g.push(t,n,r)}m.setIndex(g);let v=t.length*t[0].parts.length,y=new ha(new Float32Array(v*3),3);for(let e=0;e<v;e++){let n=t[0].parts[e%t[0].parts.length];n.role===`visor`?y.setXYZ(e,.105,.72,0):n.role===`mask`||n.node.parent===t[0].replica?y.setXYZ(e,.39,.22,0):n.role===`jersey`?y.setXYZ(e,.78,.02,1):n.role===`pad`?y.setXYZ(e,.56,.09,.25):y.setXYZ(e,.84,.015,.88)}m.setAttribute(`kitFinish`,y);let b=new xs({map:_f(4,2)});b.onBeforeCompile=e=>{e.vertexShader=`attribute vec3 kitFinish; varying vec3 finish;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
finish = kitFinish;`),e.fragmentShader=`varying vec3 finish;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
        float weave=texture2D(map,vMapUv).r;
        diffuseColor.rgb *= mix(1.,weave,finish.z);
        // Racing stripes follow the local sleeve and shirt coordinates.
        if(finish.z>.95){
          float band=fract(vMapUv.y*.5+.105*cos(vMapUv.x*1.5708));
          diffuseColor.rgb *= .47+.53*smoothstep(.34,.36,band);
          diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.86),.62*(1.-smoothstep(.009,.025,abs(band-.42))));
        }
      `).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = finish.x;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = finish.y;`)};let x=new Ca(m,b,v);x.receiveShadow=!0,x.frustumCulled=!1,x.visible=!1,x.instanceMatrix.setUsage(Qt),e.add(x);let S=typeof document>`u`?void 0:Pm(e,t),C=!1,w=Ce.map(({kit:e})=>({jersey:new W(e.jersey),visor:new W(be[e.lensTint]),mask:new W(e.maskColor),trim:new W(e.trim)})),T=new fr().makeScale(0,0,0),E=new Uint8Array(t.length),D=new Ca(new cs(1,1).rotateX(-Math.PI/2),new ys({transparent:!0,depthWrite:!1,vertexShader:`varying vec2 v;
        void main(){
          v=uv;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`varying vec2 v;
        void main(){
          vec2 p=vec2(v.x-.5,v.y);
          float d=length(vec2(p.x,(p.y-clamp(p.y,.22,.73))*1.45));
          float contact=length(vec2(p.x,(p.y-.22)*1.65));
          float shade=.26*(1.-smoothstep(.08,.40,d))+.36*(1.-smoothstep(.04,.36,contact));
          gl_FragColor=vec4(.02,.025,.04,shade);
        }`}),t.length);D.visible=!1,D.frustumCulled=!1,D.instanceMatrix.setUsage(Qt),e.add(D);let O=new zr;O.rotation.y=-Math.atan2(5,6);let k=new ja,A=new fr,j=new Fi,ee=new ea,M=new zr,te=new U(0,0,1),N=new U;function P(e){let t=new Ca(d,ee,e);return t.instanceMatrix.setUsage($t),t.frustumCulled=!1,t.visible=!1,t}let ne=P(32),re=[];function F(n,a,o=0,d,m){n?.fade&&(c??=Im(e)),c?.(n?.fade),D.count=0,m&&(m.updateMatrixWorld(),k.setFromProjectionMatrix(A.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse))),r.position.z=Ap.z,r.visible=n?.mode===`hill`;for(let e of s)e.visible=n?.mode===`flag`;i.visible=n?.mode===`flag`&&n.carrier!==n.human&&(!n.carrier||n.showingExit||n.carrier!==n.spectator),i.visible&&n&&(i.position.set(n.flag.x,n.carrier?n.carrier.eye.y+.17:0,n.flag.z),i.rotation.y=o,i.scale.y=n.carrier?.42:1);let h=0,g=!1;S?.begin(),t.forEach((e,r)=>{let i=n?.exits.get(r),s=d?.avatars[r]??i??n?.bots[r];if(n?.fade&&!i&&n.bots[r]&&!n.bots[r].alive||!s||!n?.showingExit&&s===n?.spectator)return;let{x:c,y:u,z:f}=s.eye;if(a&&n&&s===n.bots[r]&&n.phase===`live`){let e=Math.floor(s.stride/Math.PI+.5),t=l.get(s);if(t!==e&&(l.set(s,e),t!==void 0&&e>t&&s.moving&&!n.bots[r].sliding)){let e=s.eye.distanceTo(a);if(e<10){let t=(c-a.x)*Math.cos(o)-(f-a.z)*Math.sin(o);nh.nearbyStep(e,t/Math.max(.01,e),Lp(a,s.eye,Tp))}}}let p=Math.max(.45,u);if(O.position.set(c+p*.23,.012,f-p*.27),O.scale.set(1.05,1,.75+p*.77),O.updateMatrix(),D.setMatrixAt(D.count++,O.matrix),j.center.set(c,u*.5,f),j.radius=u<.68?2.2:1.55,m&&!k.intersectsSphere(j))return;if(qp(e,s,i?.age),S){let e=m?m.position.distanceToSquared(s.eye):0;E[r]=Number(e<(E[r]?225:169));let t=!!n&&!d&&r<n.bots.length;if((E[r]||t)&&S.add(r,s,t,!E[r]),E[r])return}let _=!!S&&!!n&&!d&&r<n.bots.length,v=C&&!!n&&!d&&r>=3&&r<n.bots.length,y=_||v?r+t.length:r,b=re[h]!==y;re[h]=y,g||=b;for(let{node:t,color:n,role:i}of e.parts){if(x.setMatrixAt(h,_&&t.parent===e.replica?T:t.matrixWorld),b){let e=(_||v)&&(i===`mask`||i===`trim`||i===`visor`||v&&i===`jersey`);x.setColorAt(h,e?w[r][i]:n)}h++}}),S?.finish(),D.visible=D.count>0,D.visible&&(D.instanceMatrix.needsUpdate=!0),x.visible=h>0,x.count=h,h&&(x.instanceMatrix.clearUpdateRanges(),x.instanceMatrix.addUpdateRange(0,h*16),x.instanceMatrix.needsUpdate=!0),g&&x.instanceColor&&(x.instanceColor.needsUpdate=!0);let _=d?.shots??n?.shots;if(!_?.length){ne.parent&&e.remove(ne),ne.visible=!1;return}_.length>ne.instanceMatrix.count&&(e.remove(ne),ne.dispose(),ne=P(V.ceilPowerOfTwo(_.length))),ne.parent||e.add(ne),ne.visible=!0,ne.count=0;for(let e of _){if(a&&!e.silent&&!u.has(e)){u.add(e);let t=e.start.distanceTo(a),n=(e.start.x-a.x)*Math.cos(o)-(e.start.z-a.z)*Math.sin(o);nh.opponent(t,n/Math.max(.01,t),e.soundProfile,e.replicaName,e.empty,Lp(a,e.start,Tp))}if(!e.duration||e.age>=e.duration+.036)continue;let t=Math.min(1,e.age/e.duration),n=Math.max(0,(e.age-.036)/e.duration);M.position.lerpVectors(e.start,e.end,(t+n)/2),N.subVectors(e.end,e.start);let r=N.length();r&&(M.quaternion.setFromUnitVectors(te,N.multiplyScalar(1/r)),M.scale.z=r*(t-n),M.updateMatrix(),ne.setMatrixAt(ne.count,M.matrix),ne.setColorAt(ne.count++,e.friendly?f:p))}if(ne.visible=ne.count>0,ne.visible)for(let e of[ne.instanceMatrix,ne.instanceColor])e.clearUpdateRanges(),e.addUpdateRange(0,ne.count*e.itemSize),e.needsUpdate=!0}return F.setTeam=e=>{re.length=0,S?.setTeam(e);for(let{kit:t,lane:n}of e){let e=Ce.findIndex(e=>e.friendly&&e.lane===n);if(e<0)continue;let r=w[e];r.jersey.set(t.jersey),r.trim.set(t.trim),r.mask.set(t.maskColor),r.visor.setHex(be[t.lensTint]),C=!0}},F.setKit=(e,n=!1)=>{re.length=0;let r=n?3:5,i=e.headwear===`band`?e.headband===`mint`?`#20b494`:e.headband===`crimson`?`#b82532`:e.headband===`camo`?`#36443a`:`#181f26`:`#191b21`,a=be[e.lensTint]??be.clear;for(let n=r;n<t.length;n++)for(let r of t[n].parts)r.role===`jersey`?r.color.set(e.jersey):r.role===`glove`?r.color.set(e.glove):r.role===`pad`?r.color.set(e.pad):r.role===`trim`?r.color.set(e.trim):r.role===`mask`?r.color.set(e.maskColor):r.role===`visor`?r.color.setHex(a):r.role===`headband`&&r.color.set(i);n?(f.set(e.tracer).lerp(new W(16777215),.2),s[1].material.color.set(e.trim)):(f.setHex(5504988),s[1].material.color.setHex(2748366))},F.setEnemyColor=e=>{re.length=0;let n=new W(e),r=n.clone().lerp(new W(16777215),.32);p.copy(n).lerp(new W(16777215),.26),s[0].material.color.copy(n);for(let e=0;e<3;e++)for(let i of t[e].parts)i.role===`jersey`?i.color.copy(n).offsetHSL(e*.018,0,(e-1)*.04):i.role===`trim`&&i.color.copy(r)},F}function ih(e,t,n,r,i){let a=e=>2*Math.atan(e/(1-i))*180/Math.PI;e.aspect=t.aspect=n,e.fov=a(Math.tan(r*Math.PI/360)/n),t.fov=a(Math.tan(65*Math.PI/360)),e.updateProjectionMatrix(),t.updateProjectionMatrix()}function ah(e){let t=new H,n=new H,r=new U(1,1,1),i={value:0},a=new Ma(1,1);a.minFilter=a.magFilter=Ae;let o=new ys({uniforms:{resolution:{value:t},sensor:i,frame:{value:a},radial:{value:n},grade:{value:r}},depthTest:!1,depthWrite:!1,vertexShader:`
      varying vec2 screen;
      void main() {
        screen=position.xy;
        gl_Position=vec4(screen,0.,1.);
      }`,fragmentShader:`
      varying vec2 screen;
      uniform sampler2D frame;
      uniform vec2 radial;
      uniform vec3 grade;
      uniform float sensor;
      uniform vec2 resolution;
      void main() {
        float edge=dot(screen,screen);
        // Fourth-power falloff keeps straight lines stable through the sight picture.
        vec2 squared=screen*screen;
        float scale=1.-dot(radial,1.-squared*squared);
        vec2 uv=.5+.5*screen*scale;
        // A small rolling shutter skew on fast turns, anchored at the reticle.
        uv.x+=sensor*screen.y*(1.-screen.x*screen.x);
        // Keep RGB registered. Bias bilinear weights toward texel centers
        // to retain detail through the warp without a separate sharpening pass.
        vec2 pixel=uv*resolution-.5;
        vec2 f=fract(pixel);
        vec2 weights=mix(f,f*f*(3.-2.*f),.75);
        vec2 sampleUV=(floor(pixel)+.5+weights)/resolution;
        vec3 rgb=texture2D(frame,sampleUV).rgb;
        // Recover local contrast after MSAA and interpolation, limiting edge halos.
        vec2 d=vec2(.85,0.)/resolution;
        vec3 around=.25*(texture2D(frame,sampleUV+d).rgb+texture2D(frame,sampleUV-d).rgb
                       +texture2D(frame,sampleUV+d.yx).rgb+texture2D(frame,sampleUV-d.yx).rgb);
        rgb=clamp(rgb+clamp(.65*(rgb-around),-.042,.042),0.,1.);
        float luma=dot(rgb,vec3(.2126,.7152,.0722));
        // Preserve saturated team markings while cooling neutral shadows.
        rgb=mix(vec3(luma),rgb,.81);
        rgb+=vec3(-.014,.003,.019)*(1.-luma)+vec3(.035,.019,-.01)*luma*luma;
        rgb+=.46*rgb*(1.-rgb)*(2.*rgb-1.);
        rgb=.019+rgb*.982;
        float vig=1.-.135*edge-.40*smoothstep(1.22,2.,edge);
        vec3 tinted=mix(vec3(1.),grade,smoothstep(.08,1.2,edge));
        gl_FragColor=vec4(rgb*vig*tinted,1.);
      }`}),s=new Ui;s.setAttribute(`position`,new ji([-1,-1,0,3,-1,0,-1,3,0],3));let c=new G(s,o);c.frustumCulled=!1;let l=new nc;return(o,s,u)=>{o<=0||(i.value=V.clamp(u*.085,-.011,.011),r.set(s[0],s[1],s[2]),e.getDrawingBufferSize(t),(t.x!==a.image.width||t.y!==a.image.height)&&(a.dispose(),a.image.width=t.x,a.image.height=t.y,a.needsUpdate=!0),n.copy(t).multiply(t).multiplyScalar(o/t.lengthSq()),e.copyFramebufferToTexture(a),e.render(c,l))}}var oh=class{value=0;velocity=0;step(e,t,n,r){let i=2*Math.PI*t;return this.velocity+=((e-this.value)*i*i-2*n*i*this.velocity)*r,this.value+=this.velocity*r,this.value}},sh=class{stride=0;slide=0;sprint=0;roll=0;bob=0;sway=0;dip=0;plant=0;crawl=0;crawlPhase=0;bank=0;handYaw=0;handPitch=0;handRoll=0;gait=0;breath=0;transfer=new oh;carry=new oh;wrist=new oh;shoulder=new oh;cant=new oh;tuck=new oh;lift=new oh;recoil=new oh;recoilYaw=new oh;recoilRoll=new oh;overhead=new oh;reload=new oh;reach=new oh;height=e.eye;lastJump=!1;lastProne=!1;lastPop=0;sliding=!1;moving=!1;speed=0;lateral=0;forward=0;turn=0;nod=0;air=0;exertion=0;fireHold=0;pumpTime=1;slideReturnLeft=0;shotSeq=0;proneMix=0;crawlWeight=0;overLift=0;leanAmount=0;reloadStyle=`rifle`;reloadPeak=0;reloadSeated=!1;shift=new oh;depth=new oh;suspension=new oh;bankAngle=new oh;yawLag=new oh;pitchLag=new oh;offset=new U;get overheadValue(){return V.clamp(this.overhead.value,0,1)}get proneWeight(){return this.proneMix}get crawlPull(){return this.crawlWeight*Math.sin(this.crawlPhase)}stopGrip=0;get gripAdjust(){let e=Math.max(0,Math.sin(this.air*.59+.39*Math.sin(this.air*.16))-.96)*25;return Math.min(1,e*e*(1-this.gait)+.65*this.stopGrip)*(1-V.clamp(this.lift.value,0,1))*(1-this.slide)*(1-V.smoothstep(this.fireHold,0,.15))}get sprintArm(){return this.sprint*Math.sin(this.stride)}look(e,t){this.turn=V.clamp(this.turn+e,-.24,.24),this.nod=V.clamp(this.nod+t,-.18,.18)}flinch(e,t=1){this.bankAngle.velocity+=e*.17*t,this.pitchLag.velocity+=.11*t,this.suspension.velocity-=.1*t}fire(t,n={}){this.shotSeq++;let r=Math.sin(this.shotSeq*2.39996),i=Math.cos(this.shotSeq*1.73205),a=n.button===2?-1:1,o=n.over?1.28:1;this.recoil.velocity+=t*(104+12*r)*o,this.cant.velocity+=t*(.38+.1*i)*a*o,this.recoilYaw.velocity+=t*(.14*r+.04*a),this.recoilRoll.velocity+=t*(.22*i+.06*a)*o,this.bankAngle.velocity-=t*(.085+.018*r),this.fireHold=.34,n.rush&&(this.pumpTime=0),n.pistol&&!n.empty&&(this.slideReturnLeft=e.slideReturn)}present(e,t,n,r,i,a,o){let s=a??(r?`pistol`:`rifle`),c=Math.max(0,this.overhead.value),l=V.clamp(c,0,1),u=this.lift.value*(1-l),d=Math.max(0,1-u-l),f=1-.78*Math.max(u,.5*l),p=this.reload.value,m=this.reach.value,h=this.recoil.value,g=Math.min(1,this.fireHold*3.2),_=this.sprint*(1-this.lift.value)*(1-g)*(1-l)*(1-p)*(1-this.proneMix),v=this.proneMix*f*(1-l)*(1-p),y=this.gait*Math.sin(this.stride-.35),b=this.transfer.value*f,x=this.carry.value*f,S=this.gait*(.78*Math.cos(2*this.stride-.6)+.22*Math.cos(4*this.stride-1.55)),C=this.gait*Math.sin(this.stride-1.05)*f*(1-p)*(1-l),w=this.crawlWeight*Math.sin(this.crawlPhase)*f*(1-l),T=this.crawlWeight*Math.cos(2*this.crawlPhase)*f*(1-l),E=this.crawlWeight*Math.abs(Math.sin(this.crawlPhase))*f*(1-l),D=s===`rush`?Math.sin(Math.PI*V.smoothstep(this.pumpTime,.065,.41)):0,O=this.slide*this.speed*.0012*Math.sin(this.air*32)*f*(1-l),k=.029*b+.112*d+.022*l+f*(this.sway+.003*this.breath+.012*y+.011*this.shoulder.value)+.018*this.leanAmount*d-.042*_-.022*v+.021*w,A=-.011*Math.abs(b)+.009*x+n*u-.035*d+(.31+.24*this.overLift)*c+-f*(this.dip+.003*this.breath+.008*S+.031*this.sprint*(1-l))+.006*this.tuck.value*(1-l)-.028*_-.02*v+.011*T-.007*E+.003*h+O-.009*D,j=.006*C+.031*x+(r?-.162:-.228)+.016*h+.026*this.slide+.016*this.tuck.value*(1-l)+.014*u-.026*l+.018*_+(.015-.014*this.forward)*v+.016*T+.014*D,ee=-.052*x+.031*h+f*(this.handPitch-.047*this.sprint-.023*this.slide-.008*S)-.01*l-.12*_-(.03+.035*this.forward)*v+.048*T-.052*D,M=-.008*C-.062*b+this.recoilYaw.value+f*(this.handYaw+.025*this.shoulder.value+.018*this.slide*this.bank)+.075*l+.29*_+.11*v+.072*w+.042*D,te=-.098*b+.05*d+this.recoilRoll.value+f*(this.handRoll-.66*this.roll+.043*y+.24*this.slide*this.bank+this.cant.value)+.27*l+.31*_+.29*v+.135*w+.105*D+O*14;p>.001&&(s===`rush`?(k-=.024*p,A-=.034*p,j+=.028*p,ee+=.14*p,M+=.19*p,te-=.36*p):s===`pistol`?(k-=.038*p,A-=.028*p,j+=.03*p,ee+=.05*p,M+=.21*p,te-=.64*p):(k-=.031*p,A-=.042*p,j+=.034*p,ee+=.08*p,M+=.28*p,te-=.51*p));let N=o?.x??0,P=o?.y??0,ne=o?.z??0;e.position.set(k+N*(1-.78*u),A+P*(1-.78*u),j+ne),e.rotation.set(ee,M,te);let re=r?Math.min(1,(_+this.slide*(1-this.lift.value)*(1-g))*(1-p)*(1-l)*(1-this.proneMix)):0,F=s===`pistol`?1.04:s===`rush`?.96:1;t.position.set(-.082*m*F-.095*re+.008*w,-.18*m*F-.13*re+.007*T,.116*m*F+i+.065*re+.014*w),t.rotation.set(.14*m-.08*re,-.18*m+.14*re+.08*this.wrist.value*f,-.31*m-.36*re+.09*w)}pose(e,t,n=!1){let r=Math.cos(t.yaw),i=Math.sin(t.yaw),a=this.shift.value,o=this.depth.value;this.offset.set(a*r+o*i,this.bob,o*r-a*i).clampLength(0,.04),e.position.copy(t.eye).add(this.offset);let s=n?(1-.8*t.aim)*(.22*this.roll+.35*this.bob+.003*this.breath):0;e.rotation.set(t.pitch,t.yaw,this.roll+s-t.lean*.095,`YXZ`)}step(t,n,r=0,i=`rifle`){let a=(e,t,r)=>V.damp(e,t,r,n),o=Math.min(1,t.velocity.length()/e.sprint),s=Math.cos(t.yaw),c=Math.sin(t.yaw),l=(t.velocity.x*s-t.velocity.z*c)/e.sprint,u=-(t.velocity.x*c+t.velocity.z*s)/e.sprint,d=this.lateral-l,f=u-this.forward,p=1-.78*t.aim;this.plant=0,this.crawl=0,o>.56&&(this.moving=!0),this.moving&&o<.19&&(!t.slideLeft&&!t.jumpLeft&&!t.prone&&this.slide<.25&&(this.plant=this.speed),this.moving=!1),!this.lastJump&&t.jumpLeft&&(this.suspension.velocity-=.38*p,this.pitchLag.velocity-=.25),this.lastJump&&!t.jumpLeft&&(this.plant=.86),this.lastJump=!!t.jumpLeft,!this.lastProne&&t.prone?(this.suspension.velocity-=.44*p,this.pitchLag.velocity+=.32,this.bankAngle.velocity+=.14*p):this.lastProne&&!t.prone&&(this.suspension.velocity-=.26*p,this.pitchLag.velocity-=.22),this.lastProne=t.prone;let m=t.pop;this.lastPop<.05&&m>=.05?(this.suspension.velocity-=.16*p,this.pitchLag.velocity+=.14):this.lastPop>.2&&m<.2&&(this.suspension.velocity-=.2*p),this.lastPop=m,this.height=a(this.height,t.eye.y,18),t.slideLeft&&!this.sliding&&(this.bank=l<-.1?-1:1,this.bankAngle.velocity-=.46*this.bank,this.suspension.velocity-=.23),!t.slideLeft&&this.sliding&&(this.bankAngle.velocity+=.29*this.bank,this.pitchLag.velocity-=.18),this.sliding=!!t.slideLeft,this.slide=a(this.slide,+!!t.slideLeft,18),this.sprint=a(this.sprint,t.slideLeft||t.jumpLeft?0:V.smoothstep(o,.64,1),16),this.speed=a(this.speed,o,12),this.lateral=a(this.lateral,l,14),this.forward=a(this.forward,u,14),this.turn=a(this.turn,0,19),this.nod=a(this.nod,0,19),this.stopGrip=Math.max(this.plant,this.stopGrip*Math.exp(-n*11)),this.fireHold=Math.max(0,this.fireHold-n),this.pumpTime=Math.min(1,this.pumpTime+n),this.leanAmount=a(this.leanAmount,t.lean,14),this.slideReturnLeft>0&&(this.slideReturnLeft-=n,this.slideReturnLeft<=0&&(this.slideReturnLeft=0,this.recoil.velocity-=18));let h=!t.slideLeft&&!t.jumpLeft;this.proneMix=a(this.proneMix,+!!t.prone,11),this.gait=a(this.gait,h&&!t.prone?o:0,20);let g=this.gait,_=e.walk*e.proneFactor/e.sprint,v=t.prone&&h?Math.min(1,o/_):0;this.crawlWeight=a(this.crawlWeight,v,14);let y=Math.floor(this.crawlPhase/Math.PI);if(t.prone&&h&&(this.crawlPhase+=n*o*17.5),Math.floor(this.crawlPhase/Math.PI)!==y&&t.prone&&h&&o>.12){let e=Math.sign(Math.cos(this.crawlPhase))||1;this.crawl=this.crawlWeight,this.suspension.velocity-=.14*this.crawlWeight*p,this.bankAngle.velocity+=e*.17*this.crawlWeight*p,this.pitchLag.velocity+=.09*this.crawlWeight*p}r>0?(this.reloadStyle=i,this.reloadPeak=Math.max(this.reloadPeak,r),!this.reloadSeated&&this.reloadPeak>.45&&r<=.3&&(this.reloadSeated=!0,this.recoil.velocity-=i===`rush`?26:19,this.cant.velocity+=i===`rush`?-.26:.21,this.suspension.velocity-=.09*p)):(this.reloadPeak=0,this.reloadSeated=!1),this.recoil.step(0,8,.68,n),this.recoilYaw.step(0,8,.68,n),this.recoilRoll.step(0,8,.68,n),this.lift.step(r>0?0:t.aim,10,.83,n);let b=this.reloadStyle===`rush`?.17:.21;this.reload.step(+(r>b),4.4,.83,n),this.reach.step(+(r>.37&&this.reload.value>.48),4.9,.78,n),this.tuck.step(V.clamp((e.eye-t.eye.y)/(e.eye-e.proneEye),0,1),4.8,.77,n),this.overLift=a(this.overLift,t.overLift,16),this.overhead.step(t.overCover,t.overCover>this.overhead.value?8.8:5.8,.76,n),this.transfer.step(d,5.6,.73,n),this.carry.step(f,5.2,.76,n),this.wrist.step(this.transfer.value-.45*this.carry.value,4.2,.78,n),this.shoulder.step(-.64*this.lateral-.56*t.lean+this.turn*1.9,4.5,.74,n),this.cant.step(-.1*t.lean+.07*this.tuck.value-.125*this.sprint+.05*f,4.8,.67,n);let x=Math.floor(this.stride/Math.PI);h&&!t.prone&&(this.stride+=n*o*(15.6-3.8*o+3*this.tuck.value));let S=Math.floor(this.stride/Math.PI)!==x&&h&&!t.prone&&!this.plant&&o>.2,C=.76*Math.cos(2*this.stride)+.24*Math.cos(4*this.stride),w=Math.sin(this.stride),T=this.crawlWeight*Math.sin(this.crawlPhase),E=this.crawlWeight*Math.cos(2*this.crawlPhase),D=V.clamp(t.eye.y-this.height,-.4,.4),O=this.sprint>.3||this.slide>.3||this.crawlWeight>.3;this.exertion=a(this.exertion,+!!O,O?1.8:.55),this.air+=n*(1.65+.95*this.speed+1.15*this.exertion);let k=(1+.65*this.exertion)*(1-Math.min(1,g+this.crawlWeight));if(this.breath=(Math.sin(this.air)+.16*Math.sin(2*this.air-.5))*k,S){let e=Math.sign(Math.cos(this.stride));this.suspension.velocity-=g*(.2+.03*e)*p,this.bankAngle.velocity+=e*g*.26*p}return this.suspension.velocity-=.63*this.plant*p,this.pitchLag.velocity-=.48*this.plant,this.shift.step(p*(.021*g*w+.03*T+.034*d-.027*this.turn)+.009*t.aim,4.8,.72,n),this.depth.step(p*(.032*f+.008*g*C+.02*E-.003*this.breath)+.016*Math.sin(t.pitch),4.6,.73,n),this.bob=this.suspension.step(p*(-.012*g*C-.013*E-.031*D+.008*this.nod),6,.61,n),this.roll=this.bankAngle.step(p*(-.048*this.lateral-.082*this.slide*this.bank-.14*this.turn+.02*g*w+.046*T+.027*d)-.032*t.aim,5,.69,n),this.sway=a(this.sway,d*.031-this.turn*.083,29),this.dip=a(this.dip,(this.speed-o)*.022-this.nod*.085+D*.05+this.plant*.016,32),this.handYaw=this.yawLag.step(.135*this.turn-.005*this.lateral+.005*g*Math.sin(this.stride-.48),6.4,.71,n),this.handPitch=this.pitchLag.step(.145*this.nod-.026*D+.005*g*C-.009*f,6.5,.72,n),this.handRoll=a(this.handRoll,.21*this.turn+.032*d+.009*g*Math.sin(this.stride+.7),18),S?g:0}},ch=class{target=0;progress=0;toggle(){this.target=1-this.target}advance(e,t=!1){if(t&&(this.progress===0||this.progress===1))return;let n=e/(t?.09:.24);this.progress+=V.clamp(this.target-this.progress,-n,n)}present(e,t){t&&this.advance(t);let n=1-2*V.smoothstep(this.progress,0,1),r=1-n*n;e.position.x*=n,e.position.y+=.055*r,e.position.z-=.046*r,e.rotation.y*=n,e.rotation.z=e.rotation.z*n+.22*n*r}},lh=class extends Yr{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new Ra;e.deleteAttribute(`uv`);let t=new xs({side:1}),n=new xs,r=new uc(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new G(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new Ca(e,n,6),o=new zr;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new G(e,uh(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new G(e,uh(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new G(e,uh(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new G(e,uh(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new G(e,uh(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new G(e,uh(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function uh(e){return new Ss({color:0,emissive:16777215,emissiveIntensity:e})}var dh=_f(2,1);function fh(e,t,n=oe){let r=e===!0||e===`Hi-Capa`?`Hi-Capa`:e===!1?`SSG1`:e,i=r===`Hi-Capa`||r===`G17`||r===`AAP-01`||r===`AAP-01C`,a=r===`Rush-6`||r===`SCQB`,o=r===`ESG`,s=r===`ARP-9`||r===`ARP556`,c=new Br,l=new Br;c.add(l);let u=dh,d=(e=!1)=>new xs({color:8421504,map:u,bumpMap:u,bumpScale:e?.0014:.0026,roughness:e?.44:.84,metalness:e?.18:.03}),f=new xs({color:8421504,map:t,bumpMap:t,bumpScale:.0032,roughness:.9,metalness:.02}),p=d(),m=d(!0),h=d(),g=d();p.name=`Grip_Mesh`,f.name=`Body_Mesh`,m.name=h.name=g.name=`Accent_Mesh`,c.name=`SLIPSTREAM // CQ`;let _=new ss([[0,-1],[.52,-.9],[.9,-.57],[1,0],[.92,.56],[.57,.91],[0,1]].map(([e,t])=>new H(e,t)),10),v=new Ba(.86,1,1.8,8).rotateZ(Math.PI/2),y=[],b=[],x=y;function S(e,t){x.push({points:e,r:t})}let C=[],w=new U(0,1,0),T=new U,E=new Hn;function D(e,t,n,r=0,i=0,a=0,o=0,s=0,c,l=0,u=0){R(s,c,l,u),E.copy(e.quaternion).invert();for(let{arm:s,anchor:c,length:l,side:u}of C){if(T.copy(c),T.x+=t*.055+u*(i*.075-r*.055+Math.abs(a)*.025),T.y+=n*.06+r*.28+i*.07,T.z+=i*-.04-r*.1+u*o*.04,a){let e=u*a;T.z+=e*.085,T.y+=Math.max(0,-e)*.04-Math.max(0,e)*.018}T.sub(e.position).applyQuaternion(E),T.sub(s.position);let d=T.length();s.scale.y=Math.max(.72,d/l),d>1e-5&&s.quaternion.setFromUnitVectors(w,T.multiplyScalar(1/d))}}function O(e,t){let n=t.clone().sub(e),r=n.length(),a=new Br;c.add(a),a.position.copy(e),a.quaternion.setFromUnitVectors(w,n.normalize());let o=t.clone().add(new U(.078,-.07,i?-.162:-.228));C.push({arm:a,wrist:e,anchor:o,length:r,side:t.x>0?1:-1});function s(e,t,n,r,i){let o=new G(new Ba(r,n,t-e,16,1,i===f),i);o.position.y=(e+t)/2,a.add(o)}s(-.024,.047,.035,.041,p),s(.012,.039,.041,.043,m),s(.034,.038,.043,.044,g),s(.04,.088,.043,.052,p);let l=.14;s(.07,l,.051,.059,f),s(l,r,.059,.082,f);for(let e of[.3,Math.PI+.3]){let t=new G(new Ba(.083,.06,r-l,6,1,!0,e,.44),m);t.position.y=(r+l)/2,a.add(t);let n=new G(new Ba(.083,.06,r-l,2,1,!0,e+.442,.041),g);n.position.y=t.position.y,a.add(n)}s(.049,.066,.049,.052,m),s(.066,.07,.052,.052,h),s(.082,.098,.053,.055,m),s(.103,.107,.055,.055,h),s(.112,.13,.056,.058,g)}let k=i?-.341:a?-.245:-.254,A=new U(.034,-.19,k+.062);O(A,new U(.32,-.38,-.01));for(let e=0;e<3;e++){let t=-.164-e*.018,n=k-.021+e*.009;S([[.046,t,n+.041],[.035,t,n],[.017,t,n-.015],[-.021,t,n-.012],[-.024,t,n+.016]],.0102-e*6e-4)}if(S([[.042,-.156,k],[.037,-.145,k-.028],[.026,-.143,k-.046],[.009,-.146,k-.046]],.0102),S([[.023,-.154,k+.049],[-.015,-.143,k+.035],[-.03,-.145,k+.008],[-.029,-.15,k-.021]],.0135),x=b,i){let e=k-.028;O(new U(-.044,-.196,e+.082),new U(-.42,-.365,-.02));for(let t=0;t<4;t++){let n=-.159-t*.018,r=e-.032+t*.005;S([[-.052,n,r+.04],[-.034,n,r+.009],[-.01,n,r-.004],[.018,n,r-.002],[.034,n,r+.014]],.0102-t*5e-4)}S([[-.056,-.18,e+.058],[-.049,-.158,e+.026],[-.037,-.15,e-.008],[-.029,-.136,e-.044]],.0135)}else if(a){let e=r===`SCQB`?-.472:-.496,t=-.132;O(new U(-.066,t-.026,e+.046),new U(-.42,-.365,-.02));for(let n=0;n<4;n++){let r=e-.036+n*.021;S([[-.044,t-.002,r],[-.028,t-.024,r],[0,t-.03,r],[.026,t-.022,r],[.032,t-.003,r]],.0102-n*5e-4)}S([[-.058,-.128,e+.056],[-.05,-.11000000000000001,e+.022],[-.039,-.10400000000000001,e-.01],[-.031,-.10600000000000001,e-.04]],.0135)}else{let e=r===`AA12`?-.551:r===`MP5`?-.506:o?-.485:s?-.472:-.488,t=r===`AA12`?-.133:o?-.094:-.112;O(new U(-.058,t-.028,e+.043),new U(-.42,-.365,-.02));for(let n=0;n<4;n++){let r=e-.036+n*.021;S([[-.042,t,r],[-.004,t-.018,r],[.022,t-.006,r],[.026,t+.018,r],[.015,t+.03,r]],.0102-n*5e-4)}S([[-.054,t+.004,e+.058],[-.046,t+.024,e+.025],[-.034,t+.031,e-.008],[-.015,t+.034,e-.038]],.0135)}y.unshift(y.splice(3,1)[0]);let j=C[1].wrist;function ee(e,t,n,r=!1){let a=[],o=[],s=[];function c(e,t,n,r=n,i=n,o=0){e.push((e===a?_:v).clone().scale(n,r,i).rotateY(o).translate(t.x,t.y,t.z))}let l=n<0&&!i,u=l?-.023:0,d=l?.024:.014;c(a,new U(u*.6-.01,d*.5,-.013),.035,.039,.036),c(a,new U(u,d,-.04),.032,.044,.052,l?.48:0),c(o,new U(u+.017,d,-.036),.014,.033,.041,l?.48:0);for(let e=0;e<3;e++){let t=new U(u+.031,d+.014*(e-1),-.036);c(o,t,.007,.005,.024,l?.48:.24),t.x+=.006,c(s,t,.003,.002,.011,l?.48:.24)}return e.forEach(({points:e,r:i},s)=>{let l=e.map(e=>{let r=new U(...e).sub(t);return r.x*=n,r});if(r){let e=.04-s*.019,t=[.125,.13,.122,.107][s];l.splice(0,l.length,...s===4?[new U(-.01,.03,-.013),new U(-.035,.059,-.038),new U(-.046,.065,-.07)]:[new U(.01,e,-.047),new U(.012,e,-.08),new U(-.004,e*1.26,-t)])}let u=new Za(l);a.push(new us(u,10,i,7)),c(a,u.getPoint(1),i),c(o,u.getPoint(.36),i*1.1)}),[a,o,s].map(e=>Yd(e))}let M=ee(y,A,1),te=ee(y,A,1,!0),N=ee(b,j,-1),P=[];for(let e=0;e<4;e++){let t=.038-e*.017;P.push({r:.0102-e*5e-4,points:[[.01,t,-.048],[-.009,t,-.084],[-.037,t,-.095],[-.06,t,-.08+e*.003]]})}P.push({r:.013,points:[[0,.026,-.018],[-.025,.038,-.025],[-.055,.041,-.028],[-.064,.037,-.044]]});let ne=ee(P,new U,1),re=ee([{r:.0102,points:[[.042,-.156,k],[.037,-.14,k-.033],[.031,-.134,k-.069]]},...y.slice(1)],A,1),F=new Br,ie=new Br;ie.scale.x=-1,c.add(F,ie),M.forEach((e,t)=>{for(let n of[`position`,`normal`])e.morphAttributes[n]=[te[t].attributes[n],N[t].attributes[n],ne[t].attributes[n],re[t].attributes[n]];let n=new G(e,[p,m,g][t]);F.add(n),ie.add(n.clone())});let I=new U,ae=new Hn,L=new Hn,se=new U(0,0,1),ce=V.smoothstep;function R(e,t,n=0,r=0){t?(I.lerpVectors(j,t.wrist,t.reach),I.x-=.055*4*t.reach*(1-t.reach),I.z+=t.pump):(I.copy(j).applyQuaternion(l.quaternion).add(l.position),I.x-=.009*n,I.z+=.017*n);let a=t||r>=.115?0:Math.sin(Math.PI*r/.115);I.y+=.003*a,I.x*=-1;for(let{arm:o,side:s}of C){let c=s>0?F:ie,u=s>0?e:1-e,d=ce(u,.48,.96),f=4*d*(1-d),p=ce(u,.71,.98),m=ce(u,.47,.67)-p;c.position.lerpVectors(A,I,d),c.position.x=s*(c.position.x+f*(i?.05:.073)),c.position.y-=f*(i?.039:.021),c.position.z+=f*(i?.045:.018),t?ae.identity().slerp(t.rotation,t.reach):ae.copy(l.quaternion),s>0&&(ae.y*=-1,ae.z*=-1),c.quaternion.identity().slerp(ae,d).multiply(L.setFromAxisAngle(se,s*(f*.64+d*(n*.14-.05*a)))),o.position.copy(c.position);let h=t?ce(t.reach,0,.84):.24*n,g=t?t.curl*h:0,_=t?t.reach:.22*ce(r,.02,.115);for(let e of c.children){let t=e.morphTargetInfluences;t[0]=m+p*(h-g),t[1]=p*(1-h),t[2]=p*g,t[3]=(1-m-p)*_}}}R(0);function le(e){p.color.set(e.glove),m.color.set(e.pad),g.color.set(e.trim),h.color.set(e.jerseyStyle===`stealth`?`#4f5a66`:`#dde7ec`);let n=new W(e.jersey);e.jerseyStyle===`stealth`?(f.color.copy(n).multiplyScalar(.65),f.map=u,f.bumpMap=u,f.roughness=.92):e.jerseyStyle===`mesh`?(f.color.copy(n).multiplyScalar(1.15),f.map=u,f.bumpMap=u,f.roughness=.76):e.jerseyStyle===`pro`||e.jerseyStyle===`fade`?(f.color.copy(n).multiplyScalar(e.jerseyStyle===`fade`?1.4:1.3),f.map=u,f.bumpMap=t,f.roughness=.58):e.jerseyStyle===`tiger`||e.jerseyStyle===`digicam`?(f.color.copy(n).lerp(new W(e.trim),.25),f.map=t,f.bumpMap=u,f.roughness=.82):(f.color.copy(n).multiplyScalar(1.42),f.map=t,f.bumpMap=t,f.roughness=.9),f.needsUpdate=!0}return le(n),c.traverse(e=>{e.layers.set(2),e instanceof G&&(e.name=e.material.name)}),{pair:c,right:F,left:ie,support:l,fitArms:D,setKit:le}}var ph=new Yr,mh=new oc(70,1,.03,70),hh=new Jd({alpha:!1,antialias:!0});hh.toneMapping=4,hh.toneMappingExposure=1.06,hh.shadowMap.enabled=!0,hh.shadowMap.type=1,document.body.append(hh.domElement),ph.fog=new Jr(8164774,.013),ph.background=new W(1779247);var gh=new lh,_h=new tl(hh),vh=_h.fromScene(gh,.025).texture;gh.dispose(),_h.dispose(),ph.environment=vh,ph.environmentIntensity=.58,ph.add(new Js(15661311,7373200,1.05));var yh=new pc(16774630,2.35);yh.position.set(-5,11,6),yh.castShadow=!0,yh.shadow.mapSize.set(1024,1024),yh.shadow.camera.left=-13,yh.shadow.camera.right=13,yh.shadow.camera.top=17,yh.shadow.camera.bottom=-17,yh.shadow.camera.near=2,yh.shadow.camera.far=26,yh.shadow.bias=-7e-4,yh.shadow.normalBias=.025,ph.add(yh);var bh=new pc(12377087,.65);bh.position.set(6,7,-8),ph.add(bh);var xh=new Ra,Sh=new Map,Ch=vf(2,2,.75);function wh(e,t,n,r,i,a,o,s){if(!Sh.has(t)||t===16732181){let e=t===2437950||t===4341049,n=t===16732181;Sh.set(t,new xs({color:t,roughness:e?.38:n?.36:.58,metalness:e?.68:n?.42:.12,...e||n?{}:{bumpMap:Ch,bumpScale:.004}}))}let c=new G(xh,Sh.get(t));return c.position.set(n,r,i),c.scale.set(a,o,s),c.receiveShadow=t!==16777214,e.add(c),c}var Th=new Vs,Eh=new Ks(Th);function Dh(e,t,n){let r=Eh.load(`./textures/`+e+`.webp`);return r.colorSpace=Kt,r.wrapS=r.wrapT=we,r.repeat.set(t,n),r.anisotropy=Math.min(4,hh.capabilities.getMaxAnisotropy()),r}var Oh=Dh(`clean_asphalt`,8,11.2);function kh(e,t){let n=Eh.load(`./textures/`+e+`_normal.png`);return n.wrapS=n.wrapT=we,n.repeat.copy(t.repeat),n}var Ah=kh(`clean_asphalt`,Oh),jh=yf(4),Mh=_f(3,2,!1),Nh=Dh(`concrete_floor_worn_001`,1,2),Ph=kh(`concrete_floor_worn_001`,Nh);function Fh(e,t){Sh.clear();let n=new Br,r=e===`realstrike`,i=r||e===`cup`||e===`cqb`||e===`tourney`,a=e===`yard`,{accent:o,code:s,label:c}=Sp[e],l=2437950,u=parseInt(o.slice(1),16),d=wp.style===`panel`,f=[!1,!0].map(e=>wp.style===`vinyl`?Of(e,o):kf(e,o,c,s)),p=new G(new cs(20,28),new xs({color:r?new W(.68,.82,.92):i?new W(.92,.9,.92):a?new W(1.42,1.22,1.06):new W(1.15,1.26,1.38),map:i?Ef():Oh,aoMap:bf(Tp),aoMapIntensity:.86,normalMap:i?null:Ah,normalScale:new H(3,3),roughness:i?.92:.76,metalness:i?.02:.08}));p.rotation.x=-Math.PI/2,p.renderOrder=2,p.receiveShadow=!0,n.add(p);let m=new xs({map:Sf(r?`REALSTRIKE  /  NATIONS CUP`:t?t.toUpperCase():Cp[e===`tourney`?`cup`:e].name.toUpperCase(),s,o),roughness:.45,metalness:.15}),h=new ea({map:Cf(o,a)});for(let e of[-1,1]){let t=new G(new cs(28,3.5),h);t.position.set(e*9.76,4.25,0),t.rotation.y=-e*Math.PI/2,n.add(t);let r=new G(new cs(10,1.25),m);r.position.set(0,3.8,e*13.78),r.rotation.y=e===1?Math.PI:0,n.add(r);for(let t=-12;t<=12;t+=4){let r=wh(n,l,e*9.74,2.95,t,.09,5.9,.16);r.castShadow=r.receiveShadow=!0,wh(n,u,e*9.685,2.55,t,.018,.58,.072)}}wh(n,l,0,6,0,20,.1,28);let g=new ea({color:a?16771793:14414847,transparent:!0,opacity:.026,depthWrite:!1,blending:2,side:2}),_=new Ba(.45,2.35,4.7,14,1,!0);for(let e=-12;e<=12;e+=4){for(let t of[5.36,5.88])wh(n,l,0,t,e,20,.09,.14);for(let t=0;t<20;t++)wh(n,l,t-9.5,5.62,e,1.12,.055,.075).rotation.z=(t%2?1:-1)*.48;for(let t of[-6,0,6]){wh(n,l,t,5.26,e,3.95,.13,.48);for(let r of[-.125,.125])wh(n,16777214,t,5.18,e+r,3.8,.05,.135).material.emissive.setHex(15399679);if(e===-8||e===0||e===8){let r=new G(_,g);r.position.set(t,2.82,e),n.add(r)}}}if(r)for(let e of[-1,1]){for(let t of[-11.8,11.8])wh(n,u,e*3.7,.006,t,2.4,.005,.12),wh(n,16777215,e*4.9,.006,t*.96,.09,.005,1.02);for(let t=-5;t<=5;t++)wh(n,u,e*9.25,.005,t*2,.26,.004,1.15)}if(i){for(let e of[-1,1]){wh(n,16777215,e*8.95,.003,0,.085,.004,26),wh(n,16777215,0,.003,e*13,18,.004,.085),wh(n,u,0,.003,e*10,8,.004,.12);for(let t=-6;t<=6;t++)wh(n,16777215,e*8.85,.003,t*2,.28,.004,.06)}wh(n,16777215,0,.003,0,18,.004,.075);let e=new G(new ls(1.78,1.85,48),new ea({color:16777215}));e.rotation.x=-Math.PI/2,e.position.y=.006,n.add(e)}else if(a)for(let e of[-8.9,8.9])for(let t=-13;t<=13;t++)wh(n,u,e,.003,t,.5,.004,.19).rotation.y=.55;else{for(let e of[-7,7])wh(n,u,e,.002,0,.07,.004,28);for(let e of[-9,9])wh(n,12899544,0,.002,e,14,.004,.07)}for(let e of Tp){let{x:t,z:r}=e.getCenter(new U),{x:o,y:s,z:c}=e.getSize(new U),p=s>4,m=wh(n,p?9016991:i?s>2?2643635:14740730:a?s>2?10699305:5534325:s>2?4215651:11911881,t,s/2,r,o,s,c);if(m.renderOrder=p?2:-1,m.castShadow=!p,m.receiveShadow=!0,p?(m.material.map=Nh,m.material.bumpMap=null,m.material.normalMap=Ph,m.material.normalScale.set(4,4),m.material.roughness=.86,m.material.metalness=.03):(m.material.color.setHex(16777215),m.material.map=f[Number(s>2)],m.material.roughness=d?.81:i?.33:.61,m.material.metalness=.04,m.material.bumpMap=d?null:Mh,m.material.bumpScale=.003,a&&(m.material.bumpMap=jh,m.material.bumpScale=.022,m.material.roughness=.45,m.material.metalness=.52)),p){m.geometry=xh.clone();let e=m.geometry.getAttribute(`uv`);for(let t=0;t<e.count;t++)e.setX(t,e.getX(t)*Math.max(o,c)/3);a?m.material.color.setRGB(1.45,1.25,1.12):m.material.color.setRGB(1.28,1.42,1.62)}else{m.geometry=ap(e);let t=m.geometry.getAttribute(`position`),n=m.geometry.getAttribute(`uv`),r=new Float32Array(t.count*3);for(let e=0;e<t.count;e++){let a=t.getY(e)/s+.5,l=Math.floor(6*e/t.count);d||!i?(l===2||l===3||(l<2?c:o)<(d?.3:1.25))&&n.setXY(e,.005,.5):i&&(l===2||l===3||s<2&&(l<2?c:o)<1.5)&&n.setX(e,.94);let u=d?.76+.22*a:.46+.65*a;r.fill(u,3*e,3*e+3)}m.geometry.setAttribute(`color`,new Oi(r,3)),m.material.vertexColors=!0,m.scale.setScalar(1)}if(!(!p&&d)){if(!p&&i){for(let e of[.27,s-.32]){let i=wh(n,s>2?u:2303530,t,e,r,1,1,1);i.geometry=new Mf(o+.014,.56,c+.014,2,.26),i.scale.y=.22}continue}if(!p&&a){for(let e=.22;e<o-.1;e+=.38)wh(n,4341049,t-o/2+e,s/2,r,.048,s-.34,c+.035);for(let e=.22;e<c-.1;e+=.38)wh(n,4341049,t,s/2,r-c/2+e,o+.035,s-.34,.048)}wh(n,l,t,.07,r,o+.01,.14,c+.01),wh(n,p?l:u,t,p?3.7:s-.12,r,o+.01,p?.6:.08,c+.01)}}for(let e of[-1,1]){let t=Np(e>0,0),r=e>0?2748366:16738601,i=document.createElement(`canvas`);i.width=512,i.height=96;let a=i.getContext(`2d`);a.fillStyle=`#101c27`,a.fillRect(0,0,512,96),a.fillStyle=`#`+r.toString(16),a.fillRect(0,88,512,8),a.font=`italic 900 56px Arial`,a.textAlign=`center`,a.fillText(e>0?`TEAL  /  PIT`:`ORANGE  /  PIT`,256,65);let o=new Pa(i);o.colorSpace=Kt;let s=new G(new cs(3.9,.73),new ea({map:o}));s.position.set(t.x,2.69,e*13.77),s.rotation.y=e>0?Math.PI:0,n.add(s),wh(n,l,t.x,.009,t.z,4.1,.012,1.64),wh(n,r,t.x,.018,e*12.04,4.1,.009,.09);for(let e of[-1,1])wh(n,r,t.x+e*2,.018,t.z,.09,.009,1.64)}let v=new Br;n.add(v);let y=new ea({color:16777215}),b=Dp.map(e=>{let{x:t,y:n,z:r}=e.getCenter(new U);wh(v,l,t,.6,r,.08,1.2,.08).castShadow=!0,wh(v,l,t,.035,r,.42,.07,.32).receiveShadow=!0,wh(v,l,t,n,r-.025,.85,.91,.15).castShadow=!0;let i=wh(v,16732181,t,n,r,.78,.84,.16);i.castShadow=i.receiveShadow=!0;let a=new G(new ls(.18,.23,32),y);return a.position.set(t,n,r+.081),v.add(a),i});return $d(n),n.updateMatrixWorld(!0),n.traverse(e=>{e.matrixAutoUpdate=e.matrixWorldAutoUpdate=!1}),{root:n,practiceTargets:v,plates:b}}var Ih=new Map,Lh,{practiceTargets:Rh,plates:zh}=Bh(`cup`);function Bh(e){jp(e),Lh&&ph.remove(Lh),Ih.has(e)||Ih.set(e,Fh(e));let t=Ih.get(e);return Lh=t.root,ph.add(t.root),t}function Vh(e){({practiceTargets:Rh,plates:zh}=Bh(e))}function Hh(e){Mp(e),Lh&&ph.remove(Lh);let t=`tourney:`+e;Ih.has(t)||Ih.set(t,Fh(`tourney`,`TOURNEY LV ${e}`));let n=Ih.get(t);Lh=n.root,ph.add(n.root),{practiceTargets:Rh,plates:zh}=n}yh.shadow.autoUpdate=!1;var Uh,Wh=!1;function Gh(e){(Lh!==Uh||Wh!==Rh.visible)&&(yh.shadow.needsUpdate=!0,Uh=Lh,Wh=Rh.visible),hh.render(ph,e)}var Kh=new cc(15661311,0,16,.34,.65,1.6);Kh.visible=!1,ph.add(Kh,Kh.target);var qh=new Yr;qh.environment=vh,qh.environmentIntensity=.94;var Jh=yh.clone();Jh.castShadow=!1,qh.add(new Js(16186367,7308440,1.65),Jh);var Yh=new Br;qh.add(Yh);var Xh=gf();Xh.mesh.layers.set(2),qh.add(Xh.mesh);function Zh(e,t=0){if(Xh.mesh.visible=!!e,!e)return;let{v0:n,v1:r,v2:i,v3:a}=Xh.curve,o=1-2*t;n.copy(e).applyQuaternion(Yh.quaternion).add(Yh.position),r.copy(n),r.z+=.076,r.y-=.044,i.set(.22*o,-.39,-.18),a.set(.24*o,-.31,.02),Xh.update()}var Qh=[],$h=new pc(13559551,1.6);$h.position.set(-2,2,-3),qh.add($h);var eg=Dh(`denim_fabric_06`,1.5,1.5),tg=[];function ng(e,t,r){let i=n[e];Qh[e]||(Qh[e]=Uf(i,t),$d(Qh[e].group),tg[e]=fh(i.name,eg,r),$d(tg[e].pair)),Yh.clear(),Yh.add(Qh[e].group,tg[e].pair),tg.forEach((t,n)=>{t.pair.visible=n===e}),Qh.forEach((t,n)=>{t.group.visible=n===e})}function rg(e,t){let r=Qh[e],i=r.group.visible;Yh.remove(r.group);let a=Uf(n[e],t);return a.group.visible=i,$d(a.group),Qh[e]=a,i&&Yh.add(a.group),a}function ig(e){Xh.mesh.material.color.set(e.hoseColor),tg.forEach(t=>t.setKit(e))}var ag=new oc(65,1,.01,2);hh.autoClear=!1,ag.layers.enable(2);var og=new Yr,sg=document.createElement(`canvas`);sg.width=sg.height=512;var cg=sg.getContext(`2d`),lg=cg.createRadialGradient(256,195,6,256,219,335);lg.addColorStop(0,`#7566ff`),lg.addColorStop(.63,`#3521a1`),lg.addColorStop(1,`#10082f`),cg.fillStyle=lg,cg.fillRect(0,0,512,512),cg.strokeStyle=`#a78bff88`,cg.lineWidth=1.5;for(let e=0;e<14;e++)cg.beginPath(),cg.ellipse(262,255,154+e*9,201+e*7,.56,0,2*Math.PI),cg.stroke();xf(cg,512,512,`#caff18`),og.background=new Pa(sg),og.background.colorSpace=Kt,og.environment=vh,og.environmentIntensity=.95;var ug=new pc(16774372,2.2);ug.position.set(-2.5,4,3.5);var dg=new pc(7137535,1.35);dg.position.set(3,2.5,-3);var fg=new pc(16747586,.8);fg.position.set(-3,1.4,-2.5),og.add(new Js(15923455,3491673,1.35),ug,dg,fg);var pg=If();og.add(pg.group);var mg=new oc(34,1,.05,20);mg.position.set(0,1.12,3.35),mg.lookAt(0,.92,0);var hg=[{name:`SLIPSTREAM // CQ`,tag:`SCQ`,color:10741301,hex:`#a3e635`,field:`cqb`,fieldLabel:`Project N1`,mode:`match`},{name:`VEXX CUSTOMS`,tag:`VXX`,color:16734751,hex:`#ff5a1f`,field:`cup`,fieldLabel:`Slipstream Turf Arena`,mode:`flag`},{name:`N1 OUTLAWS`,tag:`N1O`,color:9133302,hex:`#8b5cf6`,field:`yard`,fieldLabel:`Tac City Yard`,mode:`match`},{name:`TACT-X SQUAD`,tag:`TCX`,color:16096779,hex:`#f59e0b`,field:`proc`,fieldLabel:`Procedural CQB`,mode:`flag`},{name:`PRISM PRO`,tag:`PRM`,color:15485081,hex:`#ec4899`,field:`cqb`,fieldLabel:`Project N1`,mode:`fade`},{name:`TAC CITY ELITE`,tag:`TAC`,color:15680580,hex:`#ef4444`,field:`proc`,fieldLabel:`Procedural CQB`,mode:`match`}],gg=[`D5`,`D4`,`D3`,`D2`,`D1`,`PRO`];function _g(e){let t=[0,100,200,300,420,560],n=0;for(let r=0;r<t.length;r++)e>=t[r]&&(n=r);return{rank:gg[n],index:n,floor:t[n],next:t[Math.min(t.length-1,n+1)]}}function vg(e,t){let n=Math.min(14,e*2+Math.floor(t/2));return{reaction:Math.max(.14,pm.normal.reaction-n*.022),error:Math.max(.46,pm.normal.error-n*.05),speed:Math.min(1.24,1+n*.022),interval:Math.max(.12,pm.normal.interval-n*.01)}}function yg(e,t){let n=pm[e];return{reaction:Math.max(.14,n.reaction*(1-t.communication*.025)),error:Math.max(.42,n.error*(1-t.accuracy*.025)),speed:Math.min(1.28,n.speed*(1+t.speed*.014)),interval:Math.max(.11,n.interval*(1-t.handling*.018))}}var bg=`speedsoft.career.pro.v1`,xg=[{id:`welcome`,tag:`CIRCUIT`,title:`Welcome to the 98-Tier Speedsoft Circuit`,body:`Earn XP & Credits in every match, bot game, or range drill to unlock cosmetic drip. Career wins award Skill Points & Division RP.`,read:!1},{id:`fairplay`,tag:`PATCH`,title:`Cosmetic-Only Loadouts & 360° Operator Studio`,body:`Every jersey pattern, mask, headband, and finish is purely cosmetic. Customize your name, number, and custom team logo in Customize.`,read:!1}],Sg=class{tier=1;xp=0;credits=120;divisionXp=40;skillPoints=2;bout=1;unlocked=[];skills={speed:0,accuracy:0,handling:0,communication:0};stats={kills:0,deaths:0,wins:0,losses:0,gamesPlayed:0,streak:0,bestStreak:0,bestDrill:0};history=[];messages=xg.map(e=>({...e}));constructor(){this.syncStarterUnlocks(),this.load(),this.syncTierUnlocks(!1)}syncStarterUnlocks(){for(let e of ie)e.tier<=1&&!this.unlocked.includes(e.id)&&this.unlocked.push(e.id)}get division(){return _g(this.divisionXp)}get kd(){return this.stats.deaths?+(this.stats.kills/this.stats.deaths).toFixed(2):this.stats.kills}get winRate(){return this.stats.gamesPlayed?Math.round(this.stats.wins/this.stats.gamesPlayed*100):0}get handlingMultiplier(){return 1+this.skills.handling*.02}get playerSpeedMultiplier(){return 1+this.skills.speed*.012}get rivalSquad(){let e=hg[(this.bout+this.division.index-1)%hg.length];return e.field===`proc`?{...e,fieldLabel:`CQB Layout #`+String(this.bout+this.division.index).padStart(2,`0`)}:e}isUnlocked(e){let t=ie.find(t=>t.id===e);return t?t.tier<=this.tier||this.unlocked.includes(e):!0}unlockWithCredits(e){return this.isUnlocked(e.id)?!0:this.credits<e.cost?!1:(this.credits-=e.cost,this.unlocked.includes(e.id)||this.unlocked.push(e.id),this.pushMessage(`DRIP`,`Unlocked: ${e.label}`,`Equipped-ready in Customize (${e.cost} Credits spent).`),this.save(),!0)}allocateSkill(e,t){return t>0&&(this.skillPoints<=0||this.skills[e]>=10)||t<0&&this.skills[e]<=0?!1:(this.skills[e]+=t,this.skillPoints-=t,this.save(),!0)}respecSkills(){let e=this.skills.speed+this.skills.accuracy+this.skills.handling+this.skills.communication;this.skills={speed:0,accuracy:0,handling:0,communication:0},this.skillPoints+=e,this.save()}get nextMode(){return this.bout%3==0?`fade`:this.bout%2==0?`flag`:this.rivalSquad.mode}startCareerMatch(e=`normal`){let t=this.nextMode;return new Mm(t,yg(e,this.skills),vg(this.division.index,this.bout),2)}grantRangeDrill(e,t=7){let n=!this.stats.bestDrill||e<this.stats.bestDrill;return n&&(this.stats.bestDrill=e),this.credits+=45,this.addXp(75),this.save(),{isBest:n,gainedXp:75,gainedCredits:45,plates:t}}recordMatch(e){let t=this.division.rank,n=this.tier;this.stats.kills+=e.tags,this.stats.deaths+=e.deaths,this.stats.gamesPlayed++,e.won?(this.stats.wins++,this.stats.streak++,this.stats.bestStreak=Math.max(this.stats.bestStreak,this.stats.streak)):(this.stats.losses++,this.stats.streak=0);let r=(e.won?180:85)+e.tags*50+(e.rankedCareer?40:0),i=(e.won?90:45)+e.tags*20;this.credits+=i;let a=this.addXp(r),o=0;if(e.rankedCareer){this.bout++,e.won?(o=38+Math.min(20,e.tags*3),this.divisionXp+=o,this.skillPoints++):(o=-12,this.divisionXp=Math.max(0,this.divisionXp+o));let n=this.division.rank;gg.indexOf(n)>gg.indexOf(t)&&this.pushMessage(`DIVISION`,`Promoted to ${n} Division!`,`Strong performance bumped your squad into ${n}. Earned +1 Skill Point.`)}return a>0&&I[this.tier]&&this.pushMessage(`TIER`,`Reached Tier ${this.tier}`,`Milestone unlocked: ${I[this.tier]}.`),this.history.unshift({result:e.won?`W`:`L`,score:`${e.youScore}-${e.oppScore}`,mode:e.mode,arena:e.arena,tags:e.tags,deaths:e.deaths,xp:r}),this.history.length>8&&(this.history.length=8),this.save(),{gainedXp:r,gainedCredits:i,tiersGained:a,prevTier:n,divDelta:o}}addXp(e){let t=this.xp+e,n=0;for(;t>=100&&this.tier<98;)t-=100,this.tier++,n++;return this.xp=this.tier>=98?0:t,this.syncTierUnlocks(!0),n}syncTierUnlocks(e){for(let t of ie)t.tier<=this.tier&&!this.unlocked.includes(t.id)&&(this.unlocked.push(t.id),e&&this.pushMessage(`UNLOCK`,`New Look: ${t.label}`,`Unlocked at Tier ${t.tier} in the Customize studio.`))}pushMessage(e,t,n){this.messages.unshift({id:Date.now()+`:`+Math.random().toString(36).slice(2,6),tag:e,title:t,body:n,read:!1}),this.messages.length>15&&(this.messages.length=15)}markAllRead(){for(let e of this.messages)e.read=!0;this.save()}save(){try{localStorage.setItem(bg,JSON.stringify({tier:this.tier,xp:this.xp,credits:this.credits,divisionXp:this.divisionXp,skillPoints:this.skillPoints,bout:this.bout,unlocked:this.unlocked,skills:this.skills,stats:this.stats,history:this.history,messages:this.messages}))}catch{}}load(){try{let e=localStorage.getItem(bg);if(!e)return;let t=JSON.parse(e);if(typeof t.tier==`number`&&(this.tier=Math.max(1,Math.min(98,t.tier))),typeof t.xp==`number`&&t.xp>=0&&(this.xp=t.xp),typeof t.credits==`number`&&t.credits>=0&&(this.credits=t.credits),typeof t.divisionXp==`number`&&t.divisionXp>=0&&(this.divisionXp=t.divisionXp),typeof t.skillPoints==`number`&&t.skillPoints>=0&&(this.skillPoints=t.skillPoints),typeof t.bout==`number`&&t.bout>=1&&(this.bout=t.bout),Array.isArray(t.unlocked))for(let e of t.unlocked)this.unlocked.includes(e)||this.unlocked.push(e);t.skills&&(this.skills={...this.skills,...t.skills}),t.stats&&(this.stats={...this.stats,...t.stats}),Array.isArray(t.history)&&(this.history=t.history.slice(0,8)),Array.isArray(t.messages)&&(this.messages=t.messages.slice(0,15))}catch{}}},Cg=new U;function wg(e,t,n,r,i,a=10){e.copy(i).multiply(r.scale).applyQuaternion(r.quaternion).add(r.position);let o=-e.z,s=Math.min(o,a*.5),c=s/o*n.projectionMatrix.elements[5]/t.projectionMatrix.elements[5];return e.set(e.x*c,e.y*c,-s).applyQuaternion(t.quaternion).add(t.position)}function Tg(t,n,r,i,a,o,s,c){wg(Cg,a,o,s,c,a.position.distanceTo(n));let l=Math.min(1,r/i),u=Math.max(0,(r-e.tracerTime)/i);t.visible=l>u,t.visible&&(t.position.lerpVectors(Cg,n,(l+u)/2),t.lookAt(n),t.scale.set(.003,.003,Cg.distanceTo(n)*(l-u)))}function Eg(e){let t=new ea({color:6815608}),n=new ea({color:9824630,vertexColors:!0,transparent:!0,depthWrite:!1}),r=Array.from({length:3},()=>{let r=new Ca(new Ba(1,1,1,5,1,!0).rotateX(Math.PI/2),t,32),i=new ha(new Float32Array(128).fill(1),4);i.setUsage($t);let a=new os(.011,0);a.setAttribute(`color`,i);let o=new Ca(a,n,32);for(let t of[r,o])t.instanceMatrix.setUsage($t),t.frustumCulled=!1,t.visible=!1,t.count=0,e.add(t);return{trails:r,dots:o,fade:i}}),i=r.length-1,a=new zr,o=new fr,s=new W(13161178),c=new W,l=new U,u=new U(0,0,1),d=new ea({color:16777215,transparent:!0,opacity:.4,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),f=new Ca(new za(.01,7),d,160);f.frustumCulled=!1,f.visible=!1,f.count=0,f.instanceMatrix.setUsage(Qt),e.add(f);let p=0;function m(e,t,n=`#dce6ed`,r=Math.random){let i=1/0;l.set(0,0,1);for(let n of[`x`,`y`,`z`])for(let r of[-1,1]){let a=r<0?t.min:t.max,o=Math.abs(e[n]-a[n]);o<i&&(i=o,l.set(0,0,0),l[n]=r)}a.position.copy(e).addScaledVector(l,.004),a.quaternion.setFromUnitVectors(u,l),a.rotateZ(r()*Math.PI*2);let o=.75+r()*.55;a.scale.set(o,o,1),a.updateMatrix(),f.setMatrixAt(p,a.matrix),c.set(n).lerp(s,.72),f.setColorAt(p,c),f.instanceMatrix.addUpdateRange(p*16,16),f.instanceColor.addUpdateRange(p*3,3),p=(p+1)%160,f.count=Math.min(160,f.count+1),f.visible=!0,f.instanceMatrix.needsUpdate=!0,f.instanceColor&&(f.instanceColor.needsUpdate=!0)}function h(){p=0,f.count=0,f.visible=!1}function g(){let{trails:e,dots:t}=r[i];e.visible=t.visible=!1,e.count=t.count=0}function _(e,t,n,s,c,l,u){if(g(),!e.length&&!t.length)return;i=(i+1)%r.length;let{trails:d,dots:f,fade:p}=r[i];for(let t of e)if(Tg(a,t.end,n-t.start,t.duration,s,c,l,u),a.visible&&(a.updateMatrix(),d.setMatrixAt(d.count++,a.matrix),d.count===32))break;for(let e of t)if(p.setW(f.count,e.opacity),f.setMatrixAt(f.count++,o.makeTranslation(e.position)),f.count===32)break;for(let e of[d,f])e.visible=e.count>0,e.visible&&(e.instanceMatrix.clearUpdateRanges(),e.instanceMatrix.addUpdateRange(0,e.count*16),e.instanceMatrix.needsUpdate=!0);f.visible&&(p.clearUpdateRanges(),p.addUpdateRange(0,f.count*4),p.needsUpdate=!0)}function v(t,n){for(let{trails:e,dots:t}of r)for(let n of[e,t])n.visible=!0,n.count=1,n.setMatrixAt(0,o.makeScale(.001,.001,.001).setPosition(0,0,-1)),n.instanceMatrix.needsUpdate=!0;t.render(e,n);for(let{trails:e,dots:t}of r)e.visible=t.visible=!1,e.count=t.count=0}function y(e){t.color.set(e),n.color.set(e).lerp(new W(16777215),.25)}return{clear:g,draw:_,warmup:v,setColor:y,addMark:m,clearMarks:h}}var Dg=new U;function Og(e,t){let n=1/0,r=Dg;for(let i of[`x`,`y`,`z`])for(let a of[-1,1]){let o=a<0?t.min:t.max,s=Math.abs(e[i]-o[i]);s>=n||(n=s,r.set(0,0,0),r[i]=a)}return r}var kg=class{position=new U;velocity=new U;age=0;bounced=!1;get opacity(){return Math.max(0,1-(this.age/.95)**2)}direction=new U;constructor(e,t,n,r=Math.random){this.reset(e,t,n,r)}reset(e,t,n,r=Math.random){this.age=0,this.bounced=!1;let i=Og(e,t);this.position.copy(e).addScaledVector(i,.0181),this.velocity.copy(n).reflect(i).multiplyScalar(12+r()*10);let a=(r()-.5)*18,o=(r()-.5)*9;this.velocity.x+=i.y?a:i.z*a,this.velocity.z+=i.y?o:-i.x*a,i.y||(this.velocity.y+=o)}step(e,t=!0){this.age+=e;let n=Math.exp(-e*3.5);this.velocity.x*=n,this.velocity.z*=n,this.age<.18&&(this.velocity.y*=n),this.velocity.y-=9.81*e;let r=this.velocity.length(),i=this.direction.copy(this.velocity).multiplyScalar(r?1/r:0),{hit:a,distance:o}=Rp(this.position,i,r*e,t?wp.bounds:wp.matchBounds);if(this.position.addScaledVector(i,o),a){let e=Og(this.position,a);this.position.addScaledVector(e,1e-4),this.velocity.reflect(e).multiplyScalar(.27),e.y>0&&(this.bounced&&(this.velocity.y=0),this.bounced=!0)}return this.opacity}},Ag=`modulepreload`,jg=function(e,t){return new URL(e,t).href},Mg={},Ng=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=document.getElementsByTagName(`link`),i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}r=o(t.map(t=>{if(t=jg(t,n),t in Mg)return;Mg[t]=!0;let r=t.endsWith(`.css`),i=r?`[rel="stylesheet"]`:``;if(n)for(let n=e.length-1;n>=0;n--){let i=e[n];if(i.href===t&&(!r||i.rel===`stylesheet`))return}else if(document.querySelector(`link[href="${t}"]${i}`))return;let o=document.createElement(`link`);if(o.rel=r?`stylesheet`:Ag,r||(o.as=`script`),o.crossOrigin=``,o.href=t,a&&o.setAttribute(`nonce`,a),document.head.appendChild(o),r)return new Promise((e,n)=>{o.addEventListener(`load`,e),o.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${t}`)))})}))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},q=e=>document.getElementById(e),J=new Sg,Y=ve(),X=ge(),Pg=n.map(e=>he(e.name)),Z=new zp,Fg=rh(ph),Q,Ig=``,Lg=`career`,Rg=new sh,zg=new ch,Bg=n.map(({profile:e},t)=>{let n=new Pp(e);return n.setMagazine(Pg[t].mag),n}),Vg=0,$=Bg[0],Hg=new Set,Ug=new Set,Wg=!1,Gg=!1,Kg,qg=hh.domElement;qg.tabIndex=-1;var Jg=ah(hh),Yg=Eg(ph),Xg=[],Zg=[],Qg=``,$g=new U,e_=new U,t_=new U,n_=new $i,r_=new U,i_=new U,a_=0,o_=!1,s_=0,c_=0,l_=-1,u_=0,d_=0,f_=0,p_=!1,m_=0,h_=0,g_=``,__=new Set,v_=[],y_=[{id:`realstrike`,label:Cp.realstrike.name,tag:`NATIONS CUP · 3V3`,bars:Cp.realstrike.barricades,fieldId:`realstrike`},{id:`cup`,label:Cp.cup.name,tag:`SPEEDQB TURF`,bars:Cp.cup.barricades,fieldId:`cup`},{id:`cqb`,label:Cp.cqb.name,tag:`HARD PANELS`,bars:Cp.cqb.barricades,fieldId:`cqb`},{id:`yard`,label:Cp.yard.name,tag:`TAC CITY`,bars:Cp.yard.barricades,fieldId:`yard`},{id:`arena`,label:Cp.arena.name,tag:`TRAINING`,bars:Cp.arena.barricades,fieldId:`arena`},...[1,2,3].map(e=>({id:`proc:${e}`,label:`Tourney Seed #0${e}`,tag:`CIRCUIT PANELS`,bars:xp(e).map(([e,t,n,r,i])=>mp(e,t,n,r,i)),procSeed:e}))],b_=new URLSearchParams(location.hash.slice(1)),x_=b_.get(`room`)??``,S_=b_.get(`map`)??``;(!/^[a-zA-Z0-9_-]{8,80}$/.test(x_)||!y_.some(e=>e.id===S_))&&(x_=``);var C_,w_=!1,T_=``,E_=new URLSearchParams(location.search).get(`play`)===`fade`,D_=!x_&&new URLSearchParams(location.search).get(`play`)===`realstrike`,O_=x_?`room`:D_?`match`:E_?`fade`:`career`,k_=`cup`,A_=`play`,j_=`operator`,M_=`spin`,N_=!1,P_=.38,F_=.14,I_=!1,L_=0,R_=0,z_=-1/0,B_=-1/0,V_=!0;Th.onLoad=()=>{V_=!0};var H_=q(`menu`),U_=new oc(32,1,.01,5);U_.layers.enable(1);var W_=q(`allies`),G_=q(`enemies`),K_=q(`partner`),q_=q(`seriesLen`),J_=q(`graphics`),Y_=q(`optics`);try{let e=localStorage.getItem(`speedsoft.allies`);e&&(W_.value=e);let t=localStorage.getItem(`speedsoft.enemies`);t&&(G_.value=t);let n=localStorage.getItem(`speedsoft.map`);n&&y_.some(e=>e.id===n)&&(k_=n)}catch{}W_.onchange=()=>{try{localStorage.setItem(`speedsoft.allies`,W_.value)}catch{}},G_.onchange=()=>{try{localStorage.setItem(`speedsoft.enemies`,G_.value)}catch{}};var X_=q(`preview`);X_.onpointerdown=e=>{I_=!0,L_=e.clientX,R_=e.clientY,X_.setPointerCapture(e.pointerId)},X_.onpointermove=e=>{I_&&(P_-=(e.clientX-L_)*.011,F_=V.clamp(F_+(e.clientY-R_)*.008,-.42,.62),L_=e.clientX,R_=e.clientY,M_===`spin`&&(M_=`front`,Iv(``)),N_&&(N_=!1,q(`aimPreview`).setAttribute(`aria-pressed`,`false`)),V_=!0)},X_.onpointerup=X_.onpointercancel=()=>{I_=!1};var Z_=Array.from(q(`navTabs`).querySelectorAll(`button`)),Q_={home:`viewHome`,play:`viewPlay`,customize:`viewCustomize`,career:`viewCareer`,stats:`viewStats`,settings:`viewSettings`};function $_(e){H_.dataset.view=e,e===`customize`?X_.append(qg):e===`home`?q(`portrait`).append(qg):qg.parentElement!==document.body&&(document.body.append(qg),hh.setSize(innerWidth,innerHeight)),A_===`customize`&&e!==`customize`&&Av(),A_=e;for(let t of Z_)t.setAttribute(`aria-selected`,String(t.dataset.view===e));for(let[t,n]of Object.entries(Q_))q(n).hidden=t!==e;if(e===`career`&&Bv(),e===`stats`&&Vv(),e===`customize`?Fv(j_):Xf(),e===`home`){let e=q(`homeProgress`);e.max=100,e.value=J.xp,q(`homeRecord`).textContent=J.division.rank+`   /   `+X.jerseyName+`   ·   Level `+J.tier+`   ·   `+J.xp+` / 100 XP`,q(`homeStats`).textContent=J.kd+` K/D     `+J.winRate+`% wins     `+J.stats.gamesPlayed+` games`}V_=!0}q(`fieldSetup`).onclick=()=>$_(`play`),q(`locker`).onclick=()=>$_(`customize`);for(let e of Z_)e.onclick=()=>$_(e.dataset.view);function ev(){let e=J.division;q(`navDivision`).textContent=e.rank,q(`navTier`).textContent=`LV ${J.tier}`,q(`navXpFill`).style.width=`${Math.min(100,Math.round(J.xp/100*100))}%`,q(`navCredits`).textContent=`${J.credits} CR`;let t=J.messages.filter(e=>!e.read).length,n=q(`unreadBadge`);n.hidden=t===0,n.textContent=String(t)}function tv(e,t,n=`#cdff39`){let r=e.getContext(`2d`);if(!r)return;let i=e.width,a=e.height;r.fillStyle=`#101115`,r.fillRect(0,0,i,a);let o=e=>10+(e+14)/28*(i-20),s=e=>10+(e+10)/20*(a-20);r.strokeStyle=`rgba(255,255,255,.12)`,r.lineWidth=1,r.strokeRect(10,10,i-20,a-20),r.setLineDash([4,4]),r.beginPath(),r.moveTo(i/2,10),r.lineTo(i/2,a-10),r.stroke(),r.setLineDash([]),r.strokeStyle=`rgba(255,232,138,.35)`,r.beginPath(),r.arc(i/2,a/2,10,0,Math.PI*2),r.stroke(),r.fillStyle=`#ff7838`,r.fillRect(o(-12.2)-2,a*.28,4,a*.44),r.fillStyle=`#53ffcf`,r.fillRect(o(12.2)-2,a*.28,4,a*.44);for(let e of t){let t=o(e.min.z),i=o(e.max.z),a=s(e.min.x),c=s(e.max.x),l=e.max.y>1.85;r.fillStyle=l?`#777982`:n+`42`,r.fillRect(t,a,Math.max(3,i-t),Math.max(3,c-a)),r.strokeStyle=l?`#f1f1ec`:n,r.lineWidth=l?1.3:.9,r.strokeRect(t,a,Math.max(3,i-t),Math.max(3,c-a))}}var nv=q(`mapList`),rv=new Map;for(let e of y_){let t=document.createElement(`button`);t.type=`button`,t.className=`mapCard`,t.setAttribute(`role`,`option`);let n=document.createElement(`canvas`);n.width=180,n.height=76;let{accent:r}=Sp[e.fieldId??`tourney`];t.style.setProperty(`--venue`,r),tv(n,e.bars,r);let i=document.createElement(`strong`);i.textContent=e.label;let a=document.createElement(`span`);a.textContent=`${e.tag} · ${e.bars.length} BUNKERS`,t.append(n,i,a),t.onclick=()=>iv(e.id,!0),nv.append(t),rv.set(e.id,t)}function iv(e,t=!1){if(t&&(C_||w_||x_))return;let n=y_.find(t=>t.id===e)??y_[0];k_=n.id,n.fieldId?Vh(n.fieldId):n.procSeed&&Hh(n.procSeed);for(let[e,t]of rv)t.setAttribute(`aria-selected`,String(e===k_));if(tv(q(`mapCanvas`),Ep,Sp[n.fieldId??`tourney`].accent),q(`mapTitle`).textContent=n.label,q(`mapMeta`).textContent=`${n.tag} · ${Ep.length} BUNKERS`,document.title=`Speedsoft / ${n.label}`,t)try{localStorage.setItem(`speedsoft.map`,k_)}catch{}cv(),V_=!0}function av(){return O_===`career`?`career:${J.bout}:${J.division.index}`:`${O_}:${k_}:${q_.value}`}function ov(){let e=O_===`room`;q(`roomCard`).hidden=!e;let t=!!(C_||w_||x_);for(let e of rv.values())e.disabled=t;for(let e of q(`modeCards`).querySelectorAll(`button`))e.disabled=t&&e.dataset.mode!==`room`;let n=q(`play`);n.disabled=w_,e&&(q(`roomSetup`).hidden=t,q(`roomShare`).hidden=!C_?.ready,q(`leaveRoom`).hidden=!t,q(`leaveRoom`).textContent=x_?`Leave room`:`Close room`,q(`heading`).textContent=`Custom Room · `+q(`mapTitle`).textContent,q(`rules`).textContent=`Teal vs orange · 3s respawn · Host keeps the tab open. Share only with friends. Direct connections may expose your IP.`,q(`action`).textContent=w_?`Connecting…`:C_?.ready?`Enter field`:x_?`Join room`:`Create room`,q(`roomStatus`).textContent=T_||(C_?.ready?(C_.slot<3?`Orange`:`Teal`)+` · `+C_.count+`/6 connected · First to `+C_.board.limit:w_?`Opening peer connection…`:x_?`You have a room invite. Join to connect.`:`Choose a map, then create an invite link.`),C_?.ready&&(q(`inviteUrl`).value=C_.link))}q(`copyRoom`).onclick=async()=>{let e=q(`inviteUrl`);try{await navigator.clipboard.writeText(e.value),q(`copyRoom`).textContent=`Copied!`,setTimeout(()=>q(`copyRoom`).textContent=`Copy invite`,1800)}catch{e.select(),q(`roomStatus`).textContent=`Press Ctrl+C or Cmd+C to copy.`}},q(`leaveRoom`).onclick=()=>{C_?.close(),C_=void 0,w_=!1,T_=x_=Ig=``,history.replaceState(null,``,location.pathname+location.search),cv()};async function sv(){w_=!0,T_=``,ov();function e(e){o_&&ry(),w_=!1,C_=void 0,T_=e,Ig=``,ov()}try{let{Room:t}=await Ng(async()=>{let{Room:e}=await import(`./room-DA35HVbB.js`);return{Room:e}},[],import.meta.url);if(!w_)return;C_=new t(k_,x_,Number(q(`roomLimit`).value),()=>{C_?.ready&&(w_=!1,o_||ov())},e,()=>{u_=s_+.22,nh.click()})}catch{e(`Room service unavailable. Try again in a WebRTC browser.`)}}function cv(){let e=O_ in fm,t=O_===`career`,n=O_===`practice`,r=J.rivalSquad;if(t){let e=r.field===`proc`?`proc:${(J.bout+J.division.index-1)%3+1}`:r.field;if(k_!==e){let t=y_.find(t=>t.id===e);t?.fieldId?Vh(t.fieldId):Hh(J.bout+J.division.index),k_=e;for(let[e,t]of rv)t.setAttribute(`aria-selected`,String(e===k_));tv(q(`mapCanvas`),Ep,r.hex),q(`mapTitle`).textContent=r.fieldLabel,q(`mapMeta`).textContent=`CAREER MATCH #${J.bout} · ${Ep.length} BUNKERS`}Fg.setEnemyColor(r.color)}else Fg.setEnemyColor(16732706);for(let e of q(`modeCards`).querySelectorAll(`button`))e.setAttribute(`aria-pressed`,String(e.dataset.mode===O_));if(q(`careerMatchCard`).hidden=!t,t){q(`rivalBadge`).textContent=r.tag,q(`rivalBadge`).style.background=r.hex,q(`rivalName`).textContent=`VS ${r.name}`;let e=J.nextMode===`fade`?`FADE`:J.nextMode===`flag`?`Center Flag`:`Elimination`;q(`rivalMeta`).textContent=`${r.fieldLabel} · ${e} ${J.nextMode===`fade`?`(6 rounds)`:`(First to 2)`}`;let t=J.division,n=t.index===gg.length-1?`PRO MAX`:`${J.divisionXp} / ${t.next} RP`;q(`divSummary`).textContent=`${t.rank} · ${n}`}let i=O_===`fade`||t&&J.nextMode===`fade`;if(q(`partnerWrap`).hidden=!i,i)for(let e of Tv.builds()){let t=K_.options[e.lane<0?0:1];t.textContent=(e.lane<0?`Left`:`Right`)+` · `+e.kit.jerseyName}q(`seriesWrap`).hidden=!e||O_===`fade`,q(`difficulty`).hidden=n||O_===`room`;let a=G_.closest(`label`);a&&(a.hidden=t);let o=av(),s=Ig===o&&Q?.phase!==`finished`;if(q(`heading`).textContent=s?`Match In Progress`:t?`Ranked Circuit Match`:n?`Speedsoft Practice Range`:`Custom Bot Match`,q(`action`).textContent=(s?`Resume `:`Start `)+(n?`Practice Drill`:`Match`),i)q(`rules`).textContent=fm.fade.replace(`Hold G`,`Hold `+Uv(Y.keys.button??`KeyG`));else if(t)q(`rules`).textContent=`Ranked Career Series vs ${r.name}. Win for +RP, +1 Skill Point, and bonus Cosmetic XP/Credits.`;else if(e)q(`rules`).textContent=`${fm[O_]} First to ${q_.value} rounds wins.`;else{let e=J.stats.bestDrill?`Best 7-Plate Clear: ${J.stats.bestDrill.toFixed(2)}s`:`Hit all 7 plates in a timed sprint to earn XP & Credits.`;q(`rules`).textContent=e}ov(),Rh.visible=n,V_=!0}for(let e of q(`modeCards`).querySelectorAll(`button`))e.onclick=()=>{O_=e.dataset.mode,O_===`career`?cv():iv(k_)};q_.onchange=cv;var lv=n.map((e,t)=>{let n=document.createElement(`button`);return n.type=`button`,n.textContent=w[e.name].title,n.style.setProperty(`--accent`,`#`+e.color.toString(16).padStart(6,`0`)),n.onclick=()=>Rv(t),q(`replicas`).append(n),n}),uv=[`shell`,`accent`,`grip`,`barrelColor`],dv=`maskModel`,fv=r(n[Vg]);for(let e of[`Rifles`,`Pistols`,`Shotguns`]){let t=document.createElement(`button`);t.textContent=e,t.onclick=()=>{fv=e,_v(`replicas`)},q(`classes`).append(t)}var pv=q(`gearRail`),mv=q(`gearItems`),hv=[[`Black / Cyan`,`#13181f`,`#36cfe6`],[`Black / Red`,`#15161a`,`#e22336`],[`Black / Lime`,`#121519`,`#94df2b`],[`Black / Violet`,`#15141a`,`#a967ed`],[`White / Blue`,`#c3cad0`,`#2a5bbf`],[`Slate / Gold`,`#252732`,`#efb139`],[`Red / White`,`#a81525`,`#ede9de`],[`Navy / Ice`,`#111b32`,`#84beef`],[`Olive / Sand`,`#343d2c`,`#bba47e`],[`Graphite / Pink`,`#222128`,`#ff4582`],[`Black / Grey`,`#141519`,`#66696b`],[`Black / White`,`#101115`,`#e0e1e2`]],gv=[[`maskModel`,`Mask`,`M2 6Q12 2 22 6L21 14 15 21H9L3 14ZM4 8L5 12 10 14 12 12 14 14 19 12 20 8Z`],[`lensTint`,`Lenses`,`M1 6Q12 2 23 6L21 16 15 18 12 14 9 18 3 16ZM4 8L6 14 10 12 12 10 14 12 18 14 20 8Z`],[`headwear`,`Headwear`,`M3 15Q2 4 12 4T21 15V19H3ZM5 15H19V13H5Z`],[`jerseyStyle`,`Jersey`,`M8 3Q12 9 16 3L23 8 20 13 17 11V22H7V11L4 13 1 8Z`],[`chestRig`,`Chest rig`,`M4 2H8V8H16V2H20V8H22V22H2V8H4ZM5 12V19H8V12ZM11 12V19H13V12ZM16 12V19H19V12Z`],[`backpack`,`Pack`,`M8 4V2H16V4Q21 4 21 10V22H3V10Q3 4 8 4ZM6 12V14H18V12Z`],[`pants`,`Pants`,`M5 2H19L21 22H14L12 10 10 22H3ZM7 5H17V4H7Z`],[`shoes`,`Shoes`,`M2 8L9 6 14 12 21 14Q23 14 23 20H1ZM3 17V18H21V17Z`],[`colors`,`Colors`,`M12 1A11 11 0 1 0 12 23A11 11 0 1 0 12 1M12 4A8 8 0 0 1 12 20Z`],[`replicas`,`Replicas`,`M1 8H10V6H18L23 8V13L19 12 18 18H15L16 11H14L13 17 10 16 11 11H1Z`],[`edition`,`Builds`,`M2 6L12 1 22 6 12 11ZM2 10L12 15 22 10V14L12 19 2 14ZM2 17L12 22 22 17V19L12 24 2 19Z`],[`team`,`Team`,`M12 1L22 5 20 16 12 23 4 16 2 5ZM12 5L10 10H6L9 13 8 18 12 15 16 18 15 13 18 10H14Z`]];for(let[e,t,n]of gv){let r=document.createElement(`button`);r.dataset.gear=e,r.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="`+n+`"/></svg>`+t,r.onclick=()=>{dv=e,Fv(e===`team`?`team`:e===`replicas`||e===`edition`?`replica`:`operator`)},pv.append(r)}mv.onwheel=e=>{mv.scrollWidth>mv.clientWidth&&Math.abs(e.deltaY)>Math.abs(e.deltaX)&&(e.preventDefault(),mv.scrollLeft+=e.deltaY)};function _v(e){dv=e,Lv(`replica`),vv(),Nv()}function vv(){let e=Pg[Vg],t=w[n[Vg].name],r=[{key:`edition`,label:`Starting build`,item:t.variants.find(t=>t.id===e.edition)},...t.slots.map(t=>({key:t.key,label:t.label,item:t.options.find(n=>n.id===e[t.key])}))];q(`partSlots`).replaceChildren(...[...r,{key:`finish`,label:`Surface finish`,item:{name:e.finish}}].map(({key:e,label:t,item:n})=>{let r=document.createElement(`button`);r.setAttribute(`aria-pressed`,String(e===dv));let i=document.createElement(`small`);return i.textContent=t,r.append(i,n.name),r.onclick=()=>_v(e),r}));let i=[...new Set([t.note,...r.map(e=>e.item.note),`Fictional gear. Links show design references only.`])].filter(Boolean).join(` `);q(`fitNote`).textContent=i,q(`buildSheet`).replaceChildren(...r.map(({label:e,item:t})=>{let n=document.createElement(`p`);if(n.append(e+` · `),t.url){let e=document.createElement(`a`);e.href=t.url,e.target=`_blank`,e.rel=`noopener noreferrer`,e.textContent=t.name,n.append(e)}else n.append(t.name);return n})),q(`downloadBuild`).onclick=()=>{let n=r.map(({label:e,item:t})=>[e+` — `+t.name,t.url].filter(Boolean).join(`
`)),a=[t.title,...n,i,of[X.maskModel].title,of[X.maskModel].url,`In-game paint only — body `+e.shell+`, accent `+e.accent+`, grip `+e.grip+(e.barrelColor?`, barrel `+e.barrelColor:``)+`, `+e.finish].join(`

`),o=document.createElement(`a`);o.href=URL.createObjectURL(new Blob([a],{type:`text/plain;charset=utf-8`})),o.download=t.title+` parts.txt`,o.click(),setTimeout(()=>URL.revokeObjectURL(o.href),1e4)}}var yv=[`jersey`,`maskColor`,`glove`,`pad`,`trim`,`tracer`,`hoseColor`,`rigColor`,`packColor`,`pantsColor`,`shoeColor`],bv=new U,xv=new U;function Sv(e){let t=Pg[e];if(Qh[e].paint({...t,tracer:X.tracer}),lv[e].style.setProperty(`--accent`,t.accent),Vg!==e)return;q(`barrelSwatch`).hidden=!pe(n[e].name);for(let e of uv)q(e).value=t[e]??t.shell;$.setMagazine(t.mag);let r=$.profile;q(`stats`).textContent=`In game · `+[a(r),r.reload+`s reload`,Math.round(r.aimTime*1e3)+` ms aim`].join(`  ·  `),vv();let i=Qh[Vg].group,o=Qh[Vg].airPort;if(pg.setReplica(i,!!$.profile.jumpShot,o)){Yh.position.set(0,0,0),Yh.rotation.set(0,0,0),Yh.updateMatrixWorld();let e=new ui().setFromObject(i,!0);e.getCenter(bv),e.getSize(xv)}}Pg.forEach((e,t)=>lv[t].style.setProperty(`--accent`,e.accent));function Cv(){for(let e of yv)q(e).value=X[e];q(`teamName`).value=X.teamName,q(`jerseyName`).value=X.jerseyName,q(`jerseyNumber`).value=X.jerseyNumber;let e=q(`logoThumb`);X.teamLogo.startsWith(`data:image/`)?(e.src=X.teamLogo,e.hidden=!1):e.hidden=!0;for(let e of q(`logoPresets`).querySelectorAll(`button`))e.setAttribute(`aria-pressed`,String(e.dataset.logo===X.teamLogo))}function wv(e=!1){let t=Pg[Vg];if(z_=-1/0,e){let e=Qh[Vg].group;rg(Vg,t),$f(e)}Sv(Vg),z(n[Vg].name,t),Nv(),V_=!0}var Tv=hf(()=>X,Pg,e=>{e&&Lv(e===`head`&&!Ov?`front`:e),kv(),Nv(),V_=!0}),Ev=[],Dv,Ov=!1;function kv(){Dv??=ep(og,pg,()=>{V_=!0}),Dv.sync(Tv.builds())}function Av(){Dv?.hide(),Ov=!1}q(`teamFocus`).onclick=()=>{Ov=!Ov,Lv(`front`)};for(let[e,t]of[[`squadJersey`,`jersey`],[`squadTrim`,`trim`]]){let n=q(e);n.oninput=()=>{X[t]=n.value,jv()}}function jv(){ig(X),Fg.setKit(X),Yg.setColor(X.tracer),Qh[Vg].paint({...Pg[Vg],tracer:X.tracer}),pg.setKit(X,()=>{V_=!0}),j_===`team`&&kv(),_e(X),Cv(),Nv(),V_=!0}for(let e of uv){let t=q(e);t.oninput=()=>{Pg[Vg][e]=t.value,wv()}}for(let e of yv){let t=q(e);t.oninput=()=>{let n={hoseColor:`backpack`,packColor:`backpack`,rigColor:`chestRig`,pantsColor:`pants`,shoeColor:`shoes`}[e];n&&n!==dv&&(dv=n,Fv(`operator`)),e===`hoseColor`?(Lv(`front`),P_=.87):e===`maskColor`?Lv(`head`):!n&&e!==`tracer`&&M_!==`spin`&&Lv(`front`),X[e]=t.value,jv()}}q(`teamName`).oninput=e=>{Lv(`front`),X.teamName=e.target.value.toUpperCase().slice(0,18)||`APEX SPEED`,jv()},q(`jerseyName`).oninput=e=>{Lv(`back`),X.jerseyName=e.target.value.toUpperCase().slice(0,12)||`PLAYER`,jv()},q(`jerseyNumber`).oninput=e=>{Lv(`back`),X.jerseyNumber=e.target.value.toUpperCase().slice(0,2)||`00`,jv()};for(let e of[{id:`preset:bolt`,label:`Bolt`},{id:`preset:crown`,label:`Crown`},{id:`preset:skull`,label:`Mask`},{id:`preset:crosshair`,label:`Optic`},{id:`preset:wing`,label:`Wings`},{id:`preset:hex`,label:`Hex`}]){let t=document.createElement(`button`);t.type=`button`,t.dataset.logo=e.id;let n=document.createElement(`canvas`);n.width=48,n.height=48;let r=n.getContext(`2d`);r.scale(.3,.3),Pf(r,e.id,80,80,`#53ffcf`);let i=document.createElement(`span`);i.textContent=e.label,t.append(n,i),t.onclick=()=>{Lv(`front`),X.teamLogo=e.id,jv()},q(`logoPresets`).append(t)}q(`logoUpload`).onchange=e=>{let t=e.target.files?.[0];if(!t)return;let n=URL.createObjectURL(t),r=new Image;r.onload=()=>{let e=document.createElement(`canvas`);e.width=128,e.height=128;let t=e.getContext(`2d`),i=Math.min(128/r.width,128/r.height),a=r.width*i,o=r.height*i;t.drawImage(r,(128-a)/2,(128-o)/2,a,o),URL.revokeObjectURL(n),Lv(`front`),X.teamLogo=e.toDataURL(`image/png`),jv()},r.src=n},q(`logoReset`).onclick=()=>{Lv(`front`),X.teamLogo=`preset:bolt`,jv()};function Mv(e,t,n){let r=mv;for(let i of ie.filter(t=>t.category===e)){let a=J.isUnlocked(i.id),o=t===i.value,s=document.createElement(`button`);s.type=`button`,s.className=`dripChip`+(a?``:` locked`),s.setAttribute(`aria-pressed`,String(o));let c=document.createElement(`span`);c.textContent=i.label;let l=document.createElement(`span`);o?(l.className=`dripBadge active`,l.textContent=`ACTIVE`):a?(l.className=`dripBadge ready`,l.textContent=`EQUIP`):J.credits>=i.cost?(l.className=`dripBadge buy`,l.textContent=`${i.cost} CR`):(l.className=`dripBadge ready`,l.textContent=`LV ${i.tier} · ${i.cost}CR`);let u=e===`finish`?{...Pg[Vg],finish:i.value}:Pg[Vg];s.append(Qf(hh,og,pg,X,Vg,u,e,i.value),c,l),s.onclick=()=>{if(a){n(i.value),nh.click();return}if(J.unlockWithCredits(i)){ev(),n(i.value);try{Qm(),nh.beep(!0)}catch{}}else l.textContent=`NEED ${i.cost} CR`},r.append(s)}}function Nv(){if(A_!==`customize`)return;Xf();let e=Pg[Vg],t=n[Vg].name,i=w[t],a=i.slots.find(e=>e.key===dv);q(`previewReload`).hidden=j_!==`replica`,q(`cycle`).hidden=j_!==`replica`||!$.profile.jumpShot&&(!$.profile.pellets||!!$.profile.aeg);let o=a||dv===`finish`?`edition`:dv;q(`loadoutName`).textContent=j_===`replica`?(dv===`replicas`?`Equipped · `:``)+i.title:X.jerseyName+` / `+X.jerseyNumber;let s=of[X.maskModel];q(`maskName`).textContent=s.title,q(`maskDetail`).textContent=s.detail,q(`maskSource`).href=s.url,q(`maskInfo`).hidden=![`maskModel`,`lensTint`].includes(dv);for(let e of q(`classes`).querySelectorAll(`button`))e.setAttribute(`aria-pressed`,String(e.textContent===fv));lv.forEach((e,t)=>{e.hidden=r(n[t])!==fv}),q(`replicas`).hidden=dv===`replicas`,q(`partSlots`).hidden=q(`stats`).hidden=q(`buildNotes`).hidden=fv!==r(n[Vg]),q(`classHelp`).hidden=fv===r(n[Vg]);for(let e of pv.querySelectorAll(`button`))e.setAttribute(`aria-pressed`,String(e.dataset.gear===o));let c=mv.dataset.key===dv?mv.scrollLeft:0;mv.dataset.key=dv,mv.replaceChildren(),q(`gearTitle`).textContent=a?.label??{colors:`Jersey colors · free`,maskModel:`Mask frames`,replicas:fv,edition:`Starting builds · replaces parts and paint`,finish:`Surface finish`,lensTint:`Mask lenses`,jerseyStyle:`SLIPSTREAM // CQ · Jerseys`,team:`Team jerseys`}[dv];let l=j_===`team`&&Tv.active;if(q(`customReset`).textContent=l?`Reset teammate`:`Reset Current Look`,q(`teamFocus`).hidden=j_!==`team`,q(`aimPreview`).hidden=j_===`team`,q(`studioAngles`).querySelector(`[data-angle="replica"]`).hidden=j_===`team`,j_===`team`){q(`gearTitle`).textContent=`Your squad · `+X.teamName;let e=Tv.selected?.kit??X;q(`loadoutName`).textContent=e.jerseyName+` / `+e.jerseyNumber,Tv.render(mv,t),mv.scrollLeft=c;return}function u(e,t,n,r,i){let a=document.createElement(`button`);a.setAttribute(`aria-pressed`,String(t)),a.append(Qf(hh,og,pg,X,n,r,dv,e),e),a.onclick=i,mv.append(a)}if(q(`hoseInfo`).textContent=Qh[Vg].airPort?`Remote HPA · Line connected to `+re.backpack[X.backpack].toLowerCase():`HPA line appears on the SSG-X and HPA magazine adapters.`,F(dv)){let t=dv;q(`gearTitle`).textContent=`SLIPSTREAM // CQ · `+gv.find(e=>e[0]===t)[1];for(let[n,r]of Object.entries(re[t])){if(t===`headwear`&&n===`band`)continue;let i=document.createElement(`button`);i.setAttribute(`aria-pressed`,String(X[t]===n)),i.append(Qf(hh,og,pg,X,Vg,e,t,n),r),i.onclick=()=>{Object.assign(X,{[t]:n}),jv()},mv.append(i)}t===`headwear`&&Mv(`headband`,X.headwear===`band`?X.headband:``,e=>{X.headwear=`band`,X.headband=e,jv()})}else if(dv===`maskModel`)for(let t of Object.keys(of)){let n=document.createElement(`button`);n.setAttribute(`aria-pressed`,String(X.maskModel===t)),n.append(Qf(hh,og,pg,X,Vg,e,`maskModel`,t),of[t].title),n.onclick=()=>{X.maskModel=t,jv()},mv.append(n)}else if(dv===`colors`)for(let[t,n,r]of hv){let i=document.createElement(`button`);i.setAttribute(`aria-pressed`,String(X.jersey===n&&X.trim===r)),i.append(Qf(hh,og,pg,X,Vg,e,`jerseyStyle`,X.jerseyStyle,{jersey:n,trim:r}),t),i.onclick=()=>{Object.assign(X,{jersey:n,trim:r}),jv()},mv.append(i)}else if(dv===`replicas`)n.forEach((e,t)=>{r(e)===fv&&u(w[e.name].title,Vg===t,t,Pg[t],()=>{Rv(t),_v(`edition`)})});else if(dv===`edition`)for(let n of i.variants){let r=me(t,n.id);u(n.name,e.edition===n.id,Vg,r,()=>{Pg[Vg]=r,wv(!0)})}else if(a)for(let t of a.options){let n={...e,[a.key]:t.id};u(t.name,e[a.key]===t.id,Vg,n,()=>{e[a.key]!==t.id&&(Pg[Vg]=n,wv(!0))})}else if(dv===`finish`)Mv(`finish`,e.finish,t=>{e.finish=t,wv()});else{let e=dv===`lensTint`?`lensTint`:`jerseyStyle`;Mv(e,X[e],t=>{Object.assign(X,{[e]:t}),jv()})}mv.scrollLeft=c}q(`editSquad`).onclick=()=>Fv(`team`);var Pv=Array.from(q(`customTabs`).querySelectorAll(`button`));function Fv(e){e===`operator`&&!F(dv)&&![`maskModel`,`lensTint`,`jerseyStyle`,`colors`].includes(dv)&&(dv=`jerseyStyle`),e===`team`&&(dv=`team`),e===`replica`&&(F(dv)||[`team`,`maskModel`,`lensTint`,`jerseyStyle`,`colors`].includes(dv))&&(dv=`replicas`),e===`replica`&&dv!==`replicas`&&(fv=r(n[Vg])),e!==j_&&(q(`custTeam`).parentElement.scrollTop=0),e===`team`?kv():Av(),j_=e,vv();for(let t of Pv)t.setAttribute(`aria-selected`,String(t.dataset.tab===e));q(`custOperator`).hidden=e!==`operator`,q(`custReplica`).hidden=e!==`replica`,q(`custTeam`).hidden=e!==`team`,e!==`replica`&&N_&&(N_=!1,q(`aimPreview`).setAttribute(`aria-pressed`,`false`)),N_||Lv(e===`team`?`front`:e===`replica`?`replica`:dv===`backpack`?`back`:[`maskModel`,`lensTint`,`headwear`].includes(dv)?`head`:`front`),dv===`headwear`&&(P_=2.17),(dv===`shoes`||dv===`pants`)&&(P_=.61),Nv(),V_=!0}for(let e of Pv)e.onclick=()=>Fv(e.dataset.tab);function Iv(e){for(let t of q(`studioAngles`).querySelectorAll(`button`))t.setAttribute(`aria-pressed`,String(t.dataset.angle===e))}function Lv(e){j_===`team`&&(e===`head`&&(Ov=!0),q(`teamFocus`).textContent=Ov?`Whole squad`:`Inspect player`),M_=e,Iv(e),N_=!1,q(`aimPreview`).setAttribute(`aria-pressed`,`false`),e===`front`?(P_=0,F_=.1):e===`side`?(P_=Math.PI*.5,F_=.1):e===`back`?(P_=Math.PI,F_=.12):e===`head`?(P_=.48,F_=.06):e===`replica`?(P_=1.45,F_=.1):F_=.14,V_=!0}for(let e of q(`studioAngles`).querySelectorAll(`button`))e.onclick=()=>Lv(e.dataset.angle);q(`aimPreview`).onclick=()=>{N_=!N_,q(`aimPreview`).setAttribute(`aria-pressed`,String(N_)),N_?(Iv(``),Fv(`replica`)):Lv(`replica`),V_=!0},q(`customReset`).onclick=()=>{if(j_===`team`&&Tv.active){Tv.reset();return}if(j_===`replica`){let e=n[Vg].name;Pg[Vg]=me(e),wv(!0);return}X={...oe},jv()},q(`previewReload`).onclick=()=>{B_=-1/0,z_=performance.now(),N_||(N_=!0,Iv(``),q(`aimPreview`).setAttribute(`aria-pressed`,`true`)),V_=!0},q(`cycle`).onclick=()=>{z_=-1/0,B_=performance.now(),!N_&&M_!==`replica`&&(N_=!0,q(`aimPreview`).setAttribute(`aria-pressed`,`true`)),V_=!0};function Rv(e){e!==Vg&&j_===`replica`&&(dv=`edition`),fv=r(n[e]),Vg=e,$=Bg[e];let{name:t}=n[e];ng(e,Pg[e],X),Sv(e),z_=-1/0,B_=-1/0,q(`cycle`).textContent=$.profile.pellets?`Preview Cycle`:`Preview Slide`,lv.forEach((t,n)=>t.setAttribute(`aria-pressed`,String(n===e))),q(`current`).textContent=q(`equipped`).textContent=w[t].title,Nv();try{localStorage.setItem(`speedsoft.replica`,t)}catch{}}var zv=null;try{zv=localStorage.getItem(`speedsoft.replica`)}catch{}Rv(Math.max(0,n.findIndex(e=>e.name===zv))),Cv(),pg.setKit(X,()=>{V_=!0}),ig(X),Fg.setKit(X),Yg.setColor(X.tracer);function Bv(){let e=J.division,t=e.index===gg.length-1?e.floor:e.next,n=e.index===gg.length-1?100:Math.min(100,Math.round((J.divisionXp-e.floor)/Math.max(1,t-e.floor)*100));q(`divRpLabel`).textContent=`${e.rank} · ${J.divisionXp} RP`+(e.index<gg.length-1?` (Next: ${e.next} RP)`:` (MAX CIRCUIT)`),q(`divRpFill`).style.width=`${n}%`,q(`passTierLabel`).textContent=`Tier ${J.tier} / 98`,q(`passXpLabel`).textContent=`${J.xp} / 100 XP`,q(`passXpFill`).style.width=`${Math.min(100,Math.round(J.xp/100*100))}%`;let r=q(`divLadder`);r.innerHTML=``,gg.forEach((t,n)=>{let i=document.createElement(`div`);i.className=`divStep`+(n===e.index?` current`:n<e.index?` reached`:``),i.textContent=t,r.append(i)});let i=q(`passTrack`);i.innerHTML=``;let a;for(let e=1;e<=98;e++){let t=document.createElement(`div`);t.className=`tierTile`+(e<=J.tier?` unlocked`:``)+(e===J.tier?` current`:``);let n=document.createElement(`strong`);n.textContent=`TIER ${e}`;let r=document.createElement(`span`);r.textContent=I[e]??(e%5==0?`+75 Bonus Credits`:e%2==0?`+35 Bonus Credits`:`+25 Credits`),t.append(n,r),i.append(t),e===J.tier&&(a=t)}q(`passJump`).onclick=()=>a?.scrollIntoView({behavior:`smooth`,block:`center`}),q(`spCount`).textContent=`${J.skillPoints} SKILL POINT${J.skillPoints===1?``:`S`} AVAILABLE`;let o=[{key:`speed`,label:`Breakout Speed`,desc:`Sprint burst & lane reach`},{key:`accuracy`,label:`Lane Accuracy`,desc:`Tighter suppressive groupings`},{key:`handling`,label:`Replica Handling`,desc:`Faster reload speed (+2%/pt)`},{key:`communication`,label:`Team Comms`,desc:`Quicker squad reaction time`}],s=q(`skillRows`);s.innerHTML=``;for(let e of o){let t=J.skills[e.key],n=document.createElement(`div`);n.className=`skillRow`;let r=document.createElement(`div`);r.className=`skillHead`;let i=document.createElement(`div`);i.innerHTML=`<strong>${e.label}</strong> <small class="muted">· ${e.desc}</small>`;let a=document.createElement(`div`);a.className=`skillControls`;let o=document.createElement(`button`);o.type=`button`,o.textContent=`-`,o.onclick=()=>{J.allocateSkill(e.key,-1)&&Bv()};let c=document.createElement(`span`);c.textContent=`${t}/10`;let l=document.createElement(`button`);l.type=`button`,l.textContent=`+`,l.onclick=()=>{J.allocateSkill(e.key,1)&&Bv()},a.append(o,c,l),r.append(i,a);let u=document.createElement(`div`);u.className=`pipBar`;for(let e=0;e<10;e++){let n=document.createElement(`i`);e<t&&(n.className=`on`),u.append(n)}n.append(r,u),s.append(n)}}q(`respecSkills`).onclick=()=>{J.respecSkills(),Bv()};function Vv(){let e=J.stats,t=[{label:`K / D Ratio`,value:String(J.kd)},{label:`Eliminations`,value:String(e.kills)},{label:`Deaths`,value:String(e.deaths)},{label:`Wins / Losses`,value:`${e.wins} / ${e.losses}`},{label:`Win Rate`,value:`${J.winRate}%`},{label:`Games Played`,value:String(e.gamesPlayed)},{label:`Best Streak`,value:String(e.bestStreak)},{label:`Range Drill PB`,value:e.bestDrill?`${e.bestDrill.toFixed(2)}s`:`--`}],n=q(`statGrid`);n.innerHTML=``;for(let e of t){let t=document.createElement(`div`);t.className=`statBox`,t.innerHTML=`<span>${e.label}</span><strong>${e.value}</strong>`,n.append(t)}let r=q(`historyList`);r.innerHTML=J.history.length?``:`<p class="muted smallNote">Play Career or Bot matches to log results here.</p>`;for(let e of J.history){let t=document.createElement(`div`);t.className=`histRow`,t.innerHTML=`<span class="${e.result===`W`?`win`:`loss`}">${e.result} ${e.score}</span><span>${e.mode} · ${e.arena}</span><span>${e.tags}K / ${e.deaths}D · +${e.xp} XP</span>`,r.append(t)}let i=q(`messageList`);i.innerHTML=``;for(let e of J.messages){let t=document.createElement(`div`);t.className=`msgCard`+(e.read?``:` unread`),t.innerHTML=`<div class="msgTop"><span>${e.tag}</span><span>${e.read?`READ`:`NEW`}</span></div><strong>${e.title}</strong><p>${e.body}</p>`,i.append(t)}}q(`markRead`).onclick=()=>{J.markAllRead(),ev(),Vv()};var Hv={forward:`Move Forward`,back:`Move Back`,left:`Strafe Left`,right:`Strafe Right`,sprint:`Sprint`,crouch:`Crouch / Slide`,prone:`Prone`,leanL:`Lean Left`,leanR:`Lean Right`,aim:`Snap Aim`,jump:`Pot / Jump Shot`,reload:`Reload`,button:`Press FADE button`,switchHand:`Switch Hands / Mouse 5`};function Uv(e){return e.replace(/^Key/,``).replace(`ShiftLeft`,`L-Shift`).replace(`ControlLeft`,`L-Ctrl`)}function Wv(){let e=q(`keybindGrid`);e.innerHTML=``;for(let[t,n]of Object.entries(Hv)){let r=document.createElement(`button`);r.type=`button`,r.className=`keyBtn`+(Kg===t?` listening`:``),r.innerHTML=`<span>${n}</span><kbd>${Kg===t?`PRESS KEY...`:Uv(Y.keys[t]??L[t])}</kbd>`,r.onclick=()=>{Kg=Kg===t?void 0:t,Wv()},e.append(r)}}function Gv(){Y_.value=Y.optics,J_.value=Y.graphics,q(`toggleAim`).checked=Y.toggleAim,q(`holdSprint`).checked=Y.holdSprint,q(`vmX`).value=String(Y.vmX),q(`vmY`).value=String(Y.vmY),q(`vmZ`).value=String(Y.vmZ),q(`vmXVal`).textContent=Y.vmX.toFixed(3),q(`vmYVal`).textContent=Y.vmY.toFixed(3),q(`vmZVal`).textContent=Y.vmZ.toFixed(3),q(`volume`).value=String(Y.volume),q(`volumeVal`).textContent=Math.round(Y.volume*100)+`%`,q(`sens`).value=String(Y.sens),q(`sensVal`).textContent=Y.sens.toFixed(2)+`x`,nh.setVolume(Y.volume),Wv()}Y_.onchange=()=>{Y.optics=Y_.value,B(Y),window.dispatchEvent(new Event(`resize`))},J_.onchange=()=>{Y.graphics=J_.value,uy=tp(innerWidth,innerHeight,devicePixelRatio).ceiling,dy=py=fy=0,B(Y),my()},q(`toggleAim`).onchange=e=>{Y.toggleAim=e.target.checked,Wg=!1,B(Y)},q(`holdSprint`).onchange=e=>{Y.holdSprint=e.target.checked,Gg=!1,B(Y)};for(let e of[`vmX`,`vmY`,`vmZ`])q(e).oninput=t=>{Y[e]=Number(t.target.value),B(Y),Gv()};for(let e of q(`vmPresets`).querySelectorAll(`button`))e.onclick=()=>{let[t,n,r]=e.dataset.vm.split(`,`).map(Number);Y.vmX=t,Y.vmY=n,Y.vmZ=r,B(Y),Gv()};q(`volume`).oninput=e=>{Y.volume=Number(e.target.value),B(Y),Gv()},q(`muteBtn`).onclick=()=>{let e=nh.toggle();q(`muteBtn`).textContent=e?`Sound: Active`:`Sound: Muted`,q(`sound`).textContent=e?``:` · MUTED`},q(`sens`).oninput=e=>{Y.sens=Number(e.target.value),B(Y),Gv()},q(`resetKeys`).onclick=()=>{Y.keys={...L},Kg=void 0,B(Y),Wv()},Gv(),ev(),iv(x_?S_:D_?`realstrike`:k_);function Kv(e){!N_&&M_===`spin`&&!I_&&(P_=(P_+e*.48)%(Math.PI*2)),Qh[Vg].animate((performance.now()-B_)/($.profile.pellets?1800:9e3));let t=N_||M_===`replica`?Math.min(1,(performance.now()-z_)/($.profile.reload*1e3)):1;N_||Qh[Vg].reload(t),j_!==`team`&&pg.animate(performance.now()/1e3,0,j_!==`replica`&&dv!==`backpack`,M_===`back`&&dv!==`backpack`);let r=X_.clientWidth,i=X_.clientHeight;if(!(!r||!i))if((qg.width!==Math.floor(r*hh.getPixelRatio())||qg.height!==Math.floor(i*hh.getPixelRatio()))&&hh.setSize(r,i),Zf(),hh.setClearColor(592396),hh.clear(),j_===`team`&&Dv){let e=Dv.pose(performance.now()/1e3,Tv.index,Ov,P_,F_,r/i,M_===`head`,M_===`back`);hh.render(og,e)}else if(M_===`replica`&&!N_){U_.layers.disable(2),Yh.position.set(0,0,0),Yh.rotation.set(0,0,0);let e=Math.sin(Math.PI*t),n=xv,a=Math.max(n.y+.2*e,n.z/(r/i))*.61/Math.tan(U_.fov*Math.PI/360)+n.x;U_.aspect=r/i,U_.zoom=1,U_.position.setFromSphericalCoords(a,Math.PI/2-F_,P_).add(bv),U_.position.y-=.088*e,U_.lookAt(bv.x,bv.y-.088*e,bv.z),U_.updateProjectionMatrix();let o=qh.environmentIntensity;qh.environmentIntensity=1.65,hh.render(qh,U_),qh.environmentIntensity=o}else if(N_){U_.aspect=r/i,U_.layers.enable(2),Yh.rotation.set(0,0,0),Yh.position.set(0,0,0);let e=tg[Vg],a=!!$.profile.pellets;e.support.position.set(0,0,a?Qh[Vg].slide.position.z:0),e.support.rotation.set(0,0,0);let o=V.smoothstep(t,0,.16)-V.smoothstep(t,.81,1);t<1&&(Yh.rotation.set(.1*o,.26*o,-.44*o),Yh.position.set(.025*o,-.055*o,-.19*o));let s=Qh[Vg].reload(t,e.support,Yh);Zh(Qh[Vg].airPort),e.fitArms(Yh,0,0,0,0,0,0,0,s);let c=-n[Vg].aimHeight;U_.position.set(0,c,.06),U_.lookAt(0,c,-.65),U_.zoom=1.15-.68*o,U_.updateProjectionMatrix(),hh.render(qh,U_)}else{mg.aspect=r/i;let e=3.09,t=.89;M_===`front`&&j_!==`replica`?(e=1.92,t=1.22):M_===`head`?(e=.63,t=1.6):M_===`back`&&(e=1.72,t=1.24);let n=M_===`front`&&(dv===`pants`||dv===`shoes`);n&&(e=dv===`shoes`?1.07:2.1,t=dv===`shoes`?.135:.52),M_===`head`&&dv===`headwear`&&(e=.82,t=1.635),e=Math.max(e,(M_===`head`?.75:n?1.22:1.65)/mg.aspect),mg.position.set(Math.sin(P_)*Math.cos(F_)*e,t+Math.sin(F_)*e,Math.cos(P_)*Math.cos(F_)*e),mg.lookAt(0,t,0),mg.updateProjectionMatrix(),hh.render(og,mg)}}var qv={forward:`KeyW`,back:`KeyS`,left:`KeyA`,right:`KeyD`,sprint:`ShiftLeft`,crouch:`KeyC`,prone:`KeyZ`,leanL:`KeyQ`,leanR:`KeyE`,aim:`KeyF`,jump:`Space`,reload:`KeyR`,button:`KeyG`,switchHand:`KeyH`};function Jv(e){for(let[t,n]of Object.entries(Y.keys))if(n===e)return qv[t];let t=new Set;for(let[e,n]of Object.entries(Y.keys))n!==qv[e]&&t.add(qv[e]);if(e===`ShiftRight`&&!t.has(`ShiftLeft`))return`ShiftLeft`;if((e===`ControlLeft`||e===`ControlRight`)&&!t.has(`KeyC`))return`KeyC`;if(e===`Mouse4`&&!t.has(`KeyF`))return`KeyF`;if(Object.values(qv).includes(e)&&!t.has(e))return e}function Yv(){Ug.clear();for(let e of Hg){let t=Jv(e);t&&Ug.add(t)}Y.toggleAim&&Wg&&Ug.add(`KeyF`),!Y.holdSprint&&Gg&&Ug.add(`ShiftLeft`)}function Xv(e,t=!1){let n=document.createElement(`div`);for(n.className=`feedItem`+(t?` loss`:``),n.textContent=e,q(`feed`).prepend(n);q(`feed`).children.length>4;)q(`feed`).lastElementChild?.remove();setTimeout(()=>n.remove(),3500)}var Zv=()=>document.pointerLockElement===qg;function Qv(){q(`mode`).textContent=C_?`ROOM · `+(C_.slot<3?`ORANGE`:`TEAL`):Q?Lg===`career`?`CAREER · ${J.division.rank}`:Q.fade?`FADE`:`3v3 BOT MATCH`:Zv()?`PRACTICE RANGE`:`FREE MOUSE + ARROWS`}function $v(){if(Z=new zp,Z.practice=!Q&&!C_,Q?.fade?.flipped&&(Z.position.z=-11,Z.yaw=Math.PI),C_){let t=am(C_.slot);Z.position.set(t.x,e.eye,t.z),Z.yaw=t.yaw}Z.step(0,Ug),Rg=new sh,Wg=!1,Gg=!1;for(let e of Bg)e.ammo=e.profile.capacity,e.held.clear(),e.lastShot=-1/0,e.ready=e.reloading=0}function ey(){p_=!1,h_=0;for(let e of __)zh[e].material.color.setHex(16732181);__.clear()}function ty(){$v(),ey(),Yg.clear(),Yg.clearMarks(),a_=0,v_.length=Xg.length=0,u_=vy=0}function ny(){if(o_||w_)return;if(O_===`room`&&!C_?.ready){sv();return}D_=!1,q(`quickStart`).hidden=!0,A_!==`play`&&$_(`play`);let e=av();(Ig!==e||Q?.phase===`finished`)&&(Ig=e,c_=s_,l_=-1,Lg=O_,d_=0,f_=0,q(`feed`).innerHTML=``,g_=``,O_===`career`?(Q=J.startCareerMatch(W_.value),Fg.setEnemyColor(J.rivalSquad.color)):O_===`practice`||O_===`room`?(Q=void 0,Fg.setEnemyColor(16732706)):(Q=new Mm(O_,W_.value,G_.value,Number(q_.value)),Fg.setEnemyColor(16732706)),ty()),Q&&(Ev=Tv.builds().map((e,t)=>JSON.stringify(e)===JSON.stringify(Ev[t])?Ev[t]:e),Q.fade&&(Q.fade.partner=Number(K_.value)),Q.setTeam(Ev),Fg.setTeam(Ev)),Q&&Lg!==`career`&&(Q.allies=W_.value,Q.enemies=G_.value),q(`objective`).hidden=!0,q(`score`).hidden=!Q&&!C_,q(`drillBanner`).hidden=!!Q||!!C_,q(`round`).hidden=!0,o_=!0;try{Qm()}catch{}H_.hidden=!0,q(`hud`).classList.toggle(`bodycam`,Y.optics===`action`),q(`hud`).hidden=!1,qg.focus({preventScroll:!0}),Qv();try{qg.requestPointerLock()?.catch(Qv)}catch{Qv()}}function ry(){if(!o_)return;o_=!1,Qh[Vg].reload(1),C_?.pause(),V_=!0,Rg=new sh,Hg.clear(),Ug.clear(),Wg=!1,Gg=!1,$.held.clear(),Z.slideLeft=0,Z.cancelCoverAction(),Z.velocity.set(0,0,0),Kh.intensity=0,Yg.clear(),Fg();let e=``;if(Q?.phase===`finished`){let t=Q.you>Q.rivals,n=Lg===`career`?J.rivalSquad.name:`Opponents`,r=q(`mapTitle`).textContent||`Arena`,i=J.recordMatch({won:t,rankedCareer:Lg===`career`,youScore:Q.you,oppScore:Q.rivals,tags:d_,deaths:f_,mode:Lg===`career`?`Career Ranked`:Q.mode.toUpperCase(),arena:r});e=`${t?`VICTORY`:`DEFEAT`} (${Q.you}-${Q.rivals} vs ${n}) · +${i.gainedXp} XP · +${i.gainedCredits} CR`+(i.divDelta?` · ${i.divDelta>0?`+`:``}${i.divDelta} RP`:``),ev()}cv(),e&&(q(`heading`).textContent=Q&&Q.you>Q.rivals?`Series Victory`:`Series Complete`,q(`rules`).textContent=e,q(`action`).textContent=`Play Next Match`),q(`hud`).hidden=!0,H_.hidden=!1,q(`play`).focus(),Qv(),Zv()&&document.exitPointerLock()}function iy(){D_=!1,q(`quickStart`).hidden=!0,H_.hidden=!1,V_=!0}q(`openMenu`).onclick=iy,q(`enterField`).onclick=ny,q(`play`).onclick=ny,document.addEventListener(`pointerlockchange`,()=>{if(!Zv())return ry();if(!o_)return document.exitPointerLock();Qv()}),document.addEventListener(`pointerlockerror`,Qv),window.addEventListener(`blur`,ry),document.addEventListener(`visibilitychange`,()=>{document.hidden&&ry()}),window.onkeydown=e=>{if(e.repeat)return;if(Kg){e.preventDefault(),e.code!==`Escape`&&(Y.keys[Kg]=e.code,B(Y)),Kg=void 0,Wv();return}if(!o_){e.code===`Escape`&&D_?iy():e.code===`Escape`&&A_===`customize`&&N_?(N_=!1,q(`aimPreview`).setAttribute(`aria-pressed`,`false`),V_=!0):e.code===`Escape`&&A_!==`home`?$_(`home`):e.code===`Enter`&&A_===`play`&&(e.target===document.body||e.target===qg||e.target instanceof Element&&e.target.closest(`#modeCards [aria-pressed=true], #mapList [aria-selected=true]`))&&(e.preventDefault(),ny());return}if(e.code===`Escape`)return ry();if(Hg.add(e.code),e.code===`KeyM`){let e=nh.toggle();q(`sound`).textContent=e?``:` · MUTED`,q(`muteBtn`).textContent=e?`Sound: Active`:`Sound: Muted`}let t=Jv(e.code);if(t===`KeyH`&&(zg.toggle(),nh.rustle(.75)),t===`KeyF`&&Y.toggleAim&&(Wg=!Wg),t===`ShiftLeft`&&!Y.holdSprint&&(Gg=!Gg),Yv(),!(C_?.out||Q&&(Q.phase!==`live`||!Q.human.alive))&&t){let n=Z.slideLeft;if(Z.movementPress(t,Ug),!n&&Z.slideLeft&&nh.slide(),t===`Space`&&(e.preventDefault(),Z.beginJumpShot($,s_)),!Z.jumpLeft&&t===`KeyR`&&!$.reloading){let e=Lg===`career`?J.handlingMultiplier:1;$.reload(s_,e),$.reloading&&(Z.cancelOverCover(),Wg=!1)}}},window.onkeyup=e=>{Hg.delete(e.code),Yv()},window.onmousemove=t=>{if(!o_||!Zv()&&t.target!==qg)return;let n=e.sensitivity*Y.sens;Rg.look(t.movementX*n,t.movementY*n),Z.yaw-=t.movementX*n,Z.pitch=V.clamp(Z.pitch-t.movementY*n,-1.53,1.53)},window.oncontextmenu=e=>{(o_||e.target===qg)&&e.preventDefault()},window.onauxclick=e=>{o_&&e.preventDefault()};function ay(){let e=Q?.playerExit;if(e&&Q?.showingExit){i_.set(-Math.sin(e.yaw),.55,-Math.cos(e.yaw)).normalize(),Rp(e.eye,i_,3.7,Tp).distance<1.65&&i_.set(0,1,.16).normalize(),mh.position.copy(e.eye).addScaledVector(i_,Rp(e.eye,i_,3.7,Tp).distance-.12),mh.lookAt(e.position.x,1.24,e.position.z);return}let t=Q?.spectator;if(t){mh.position.copy(t.eye),mh.rotation.set(0,t.yaw+Math.PI,0,`YXZ`);return}Rg.pose(mh,Z,Y.optics===`action`),Q?.fade&&Q.phase===`ready`&&mh.rotation.set(0,Q.fade.flipped?0:Math.PI,0,`YXZ`)}var oy=()=>$.profile.pellets&&!$.profile.aeg?`rush`:$.profile.jumpShot?`pistol`:`rifle`;window.onmousedown=e=>{if(o_){if(e.preventDefault(),e.button===4){zg.toggle(),nh.rustle(.75);return}e.button===3&&(Hg.add(`Mouse4`),Y.toggleAim&&(Wg=!Wg),Yv()),!(C_?.out||Q&&(Q.phase!==`live`||!Q.human.alive))&&((e.button===0||e.button===2)&&!$.ammo&&!$.reloading&&!$.held.has(e.button)&&nh.click(),$.press(e.button,s_)&&sy(e.button))}};function sy(t=0){let r=!!$.profile.pellets,i=!!$.profile.aeg,a=!!$.profile.jumpShot,o=Z.overCover;ay();let s=mh.getWorldDirection(t_),c=Z.triggerOverCover(r?1.25:e.overCoverHold,n_.set(mh.position,s));c>0&&o<.2&&nh.rustle(.55),Rg.fire(r?1.45:a?.85:.44,{rush:r&&!i,pistol:a,empty:!$.ammo,over:c>0||Z.overCover>.25,button:t}),nh.shot(n[Vg].name,$.profile,!$.ammo),r_.copy(mh.position),c>0&&(r_.y+=c),$.pattern(s).forEach((e,t)=>cy(e,t,r_))}function cy(t,n,r=mh.position){C_?.fire(r,t);let i=Q||C_?kp:Op,{hit:a,distance:o}=Rp(r,t,e.velocity*e.lifetime,i),s=r.clone().addScaledVector(t,o);v_.push({direction:t,pellet:n,end:s,start:s_,duration:o/e.velocity,hit:a})}window.onmouseup=e=>{$.held.delete(e.button),e.button===3&&(Hg.delete(`Mouse4`),Yv()),o_&&e.preventDefault()};function ly(t){if(s_+=t,!Zv()){let e=(Number(Hg.has(`ArrowRight`))-Number(Hg.has(`ArrowLeft`)))*t*1.6*Y.sens,n=(Number(Hg.has(`ArrowDown`))-Number(Hg.has(`ArrowUp`)))*t*1.6*Y.sens;(e||n)&&Rg.look(e,n),Z.yaw-=e,Z.pitch=V.clamp(Z.pitch-n,-1.53,1.53)}let n=$.held.has(0)||$.held.has(2);if(!C_?.out&&(!Q||Q.phase===`live`&&Q.human.alive)&&Z.step(t,Ug,$.profile.aimTime,n),Q){let e=Q.fade,n=e?.version,r=Q.phase,i=Math.ceil(Q.timer),a=Q.round,o=Q.human.alive;if(Q.step(t,Z.eye,Math.random,Z.position,Z.yaw,Z.slideLeft>0),e&&Q.phase===`live`){if(Q.human.alive&&Ug.has(`KeyG`)){let t=e.touch(Z.eye,!0);t&&e.claim(t)}e.version!==n&&e.notice.endsWith(`BUTTON`)&&nh.beep()}r===`ready`&&Q.phase===`live`?nh.beep(!0):r===`ready`&&Math.ceil(Q.timer)!==i&&Math.ceil(Q.timer)>0&&nh.beep(!1);for(let e of Q.tagEvents)e.slot!==Q.bots.length&&(e.taggedFriendly?Xv(`ALLY HIT (#${e.slot+1})`,!0):Xv(`ALLY TAGGED RIVAL #${e.slot+1}`));for(let e of Q.botImpacts){if(!e.silent&&Q.human.alive&&e.end.distanceToSquared(Z.eye)<36){let t=e.end.distanceTo(Z.eye),n=(e.end.x-Z.eye.x)*Math.cos(Z.yaw)-(e.end.z-Z.eye.z)*Math.sin(Z.yaw);nh.impact(Ep.includes(e.hit)?`cover`:`hard`,t,n/Math.max(.01,t))}Yg.addMark(e.end,e.hit,e.friendly?X.tracer:`#ff8a4c`)}if(Q.round===a?!o&&Q.human.alive?$v():o&&!Q.human.alive&&(f_++,Hg.clear(),Ug.clear(),$.held.clear(),u_=0,nh.plant(1),Xv(`YOU WERE TAGGED OUT`,!0)):ty(),Q.phase===`finished`){ry();return}if(Q.phase!==`live`)return;if(Q.playerWhiz){let e=Q.playerWhiz,t=e.distanceTo(Z.eye),n=(e.x-Z.eye.x)*Math.cos(Z.yaw)-(e.z-Z.eye.z)*Math.sin(Z.yaw),r=Math.max(-1,Math.min(1,n/Math.max(.12,t))),i=Math.max(.22,1-t/1.45);nh.whiz(r,i),Rg.flinch(Math.sign(n)||1,i)}}else h_&&s_>=h_&&(ey(),nh.beep(!1));C_?.update(Z,Rg.stride,t,ty);let r=!C_?.out&&(!Q||Q.human.alive),i=$.reloadProgress(s_),a=r?Rg.step(Z,t,1-i,oy()):0;r&&$.reloading&&nh.reload($.reloadProgress(s_-t),i,oy(),!$.ammo),a&&nh.step(a,Math.cos(Rg.stride)),r&&Rg.crawl&&nh.crawl(Rg.crawl,Math.cos(Rg.crawlPhase)),r&&Rg.plant&&nh.plant(Rg.plant);for(let e of Bg)e.update(s_);if(a_+=t,a_>=1/60){for(let e=Xg.length-1;e>=0;e--)Xg[e].step(a_,!Q&&!C_)<=0&&(Zg.length<64&&Zg.push(Xg[e]),Xg[e]=Xg[Xg.length-1],Xg.pop());a_=0}for(let n=v_.length-1;n>=0;n--){let r=v_[n],{end:i,start:a,duration:o}=r,s=s_-a;if(Q&&s-t<o){let a=Math.min(o,Math.max(0,o-s+t)),c=e_.copy(i).addScaledVector(r.direction,-a*e.velocity),l=Q.tagEvents.length;if(Q.playerShot(c,r.direction,Math.min(t,a)*e.velocity)){if(Q.tagEvents.length===l){nh.impact(`plate`,0,0),v_.splice(n,1);continue}let e=Q.tagEvents[Q.tagEvents.length-1];d_++,nh.tag(Q.streak),u_=s_+.38;let t=Q.bots[e.slot].build.kit.jerseyName;Xv(`YOU TAGGED `+t+(Q.streak>1?` · `+Q.streak+` STREAK`:``)),v_.splice(n,1);continue}}if(s>=o&&r.hit){let e=Dp.indexOf(r.hit);if(e>=0){if(u_=s_+.14,!Q&&(!p_&&!h_&&(p_=!0,m_=s_,g_=``,nh.beep(!0)),p_&&!__.has(e)&&(__.add(e),zh[e].material.color.setHex(3753550),__.size===zh.length))){let e=s_-m_;p_=!1,h_=s_+1.65;let t=J.grantRangeDrill(e,zh.length);ev(),g_=`${t.isBest?`NEW PB! `:``}CLEARED ${e.toFixed(2)}s · +${t.gainedXp} XP · +${t.gainedCredits} CR`,nh.tag(4)}}else Yg.addMark(i,r.hit,X.tracer);if(!r.pellet){let t=e>=0?`plate`:Ep.includes(r.hit)?`cover`:`hard`,n=i.distanceTo(Z.eye),a=(i.x-Z.eye.x)*Math.cos(Z.yaw)-(i.z-Z.eye.z)*Math.sin(Z.yaw);nh.impact(t,n,.85*a/Math.max(.01,n))}let t=Zg.pop();t&&t.reset(i,r.hit,r.direction),Xg.push(t??new kg(i,r.hit,r.direction)),r.hit=void 0}s<o+e.tracerTime||v_.splice(n,1)}}var uy=tp(innerWidth,innerHeight,devicePixelRatio).ceiling,dy=0,fy=0,py=0;function my(){let e=Y.graphics,t=e===`native`?devicePixelRatio:Math.min(devicePixelRatio,Math.sqrt((e===`fast`?41e4:e===`sharp`?2073600:uy)/(innerWidth*innerHeight)));hh.getPixelRatio()!==t&&hh.setPixelRatio(t),q(`renderSize`).textContent=Math.floor(innerWidth*t)+` × `+Math.floor(innerHeight*t)+` rendered`,V_=!0}function hy(e){if(Y.graphics!==`auto`||e<=0||e>150||document.hidden||(fy+=Math.min(e,150),py++,fy<850))return;let t=fy/py;py=fy=0,dy=t<16.95?dy+1:0;let{floor:n,ceiling:r}=tp(innerWidth,innerHeight,devicePixelRatio),i=Math.max(n,Math.min(uy,r));t>19.5?i=Math.max(n,i*(t>27?.7:.85)):dy>=10&&(i=Math.min(r,i*1.1),dy=0),i!==uy&&(uy=i,my())}window.onresize=()=>{uy=tp(innerWidth,innerHeight,devicePixelRatio).ceiling,my(),V_=!0,hh.setSize(innerWidth,innerHeight);let t=Y.optics===`action`?e.lensBend:0;ih(mh,ag,innerWidth/innerHeight,e.horizontalFov,t)},window.addEventListener(`scroll`,()=>{V_=!0},!0),Yg.warmup(hh,mh),window.dispatchEvent(new Event(`resize`)),Z.step(0,Ug);var gy=-1/0,_y=performance.now(),vy=0,yy=1/120;function by(e,t){e.hidden!==t&&(e.hidden=t)}function xy(t){let r=Math.max(0,Math.min(.1,(t-_y)/1e3));if(o_&&hy(t-_y),o_&&(vy+=r),_y=t,!o_){if(A_===`home`){if(V_||!document.hidden&&t-gy>=50){gy=t;let e=q(`portrait`).clientWidth,n=q(`portrait`).clientHeight;e&&n&&(V_&&hh.setSize(e,n),mg.aspect=e/n,mg.position.set(.35,1.25,Math.max(2.03,1.22/mg.aspect)),mg.lookAt(0,1.21,0),mg.updateProjectionMatrix(),pg.animate(t*.001,0,!1),hh.clear(),hh.render(og,mg),V_=!1)}requestAnimationFrame(xy);return}if(A_===`customize`){let e=t-gy;if(!V_&&!I_&&e<(j_===`team`&&!Ov&&M_!==`spin`?55:32))return requestAnimationFrame(xy);V_=!1,gy=t,Kv(Math.min(.1,e/1e3)),requestAnimationFrame(xy);return}if(!D_||!V_&&t-gy<85)return requestAnimationFrame(xy);gy=t,hh.setScissorTest(!1),hh.setViewport(0,0,innerWidth,innerHeight),mh.position.copy(Z.eye),mh.rotation.set(0,0,0),Gh(mh),V_=!1,requestAnimationFrame(xy);return}for(;vy>=yy&&o_;)vy-=yy,ly(yy);if(!o_)return requestAnimationFrame(xy);ay();let i=!!C_?.out||!!Q&&!Q.human.alive;if(by(q(`dot`),i),by(q(`ammo`).parentElement,i),C_){Qg=``,Fg(void 0,mh.position,mh.rotation.y,C_,mh);let{score:e,limit:t,restart:n}=C_.board,r=`TEAL `+e[1]+`   /   `+t+`   /   `+e[0]+` ORANGE`;q(`score`).textContent!==r&&(q(`score`).textContent=r);let i=n?(e[1]>=t?`TEAL`:`ORANGE`)+` WINS · `+Math.ceil(n):C_.out?`TAGGED · `+Math.ceil(C_.out):u_>s_?`TAG`:``;by(q(`round`),!i),q(`round`).textContent!==i&&(q(`round`).textContent=i);let a=C_.board.seats.filter(e=>e?.pose).length<2&&!C_.out;by(q(`objective`),!a);let o=`WAITING FOR PLAYERS · ESC TO COPY INVITE`;a&&q(`objective`).textContent!==o&&(q(`objective`).textContent=o)}else if(Q){Fg(Q,mh.position,mh.rotation.y,void 0,mh);let e=Q.phase===`live`?Math.ceil(Q.timer)+`s`:`R`+Q.round,t=Q.fade,n=`<span>US ${t?.totals[0]??Q.you}</span>   ${e}   <em>${t?.totals[1]??Q.rivals} ORANGE</em>   ${Q.teamLeft}v${Q.remaining}`;Qg!==n&&(q(`score`).innerHTML=n,Qg=n);let r=``;if(t){let e=Q.round>6?`OT`:`R`+Q.round+`/6`,n=!i&&Q.phase===`live`&&t.touch(Z.eye,!0);r=e+` · `+(n?`HOLD `+Uv(Y.keys.button??`KeyG`)+`  /  BUTTON +`+t.buttonValue:`TEAL SQUARE +`+t.tagValue+`   /   TAG +`+t.tagValue+`   /   BUTTON +`+t.buttonValue)}else Q.mode===`hill`?r=(Q.contested?`CONTESTED`:`HILL`)+`   `+Q.control.map(e=>Math.min(6,e).toFixed(1)).join(` / `)+`s`:Q.mode===`flag`&&(r=Q.carrier===Q.human?`YOU HAVE THE FLAG · CROSS ORANGE LINE`:Q.carrier?(Q.carrier.friendly?`YOUR TEAM`:`ORANGE`)+` HAS THE FLAG`:`PICK UP THE YELLOW FLAG`);i&&(r=(Q.spectator&&!Q.showingExit?`SPECTATING TEAMMATE`:`TAGGED OUT`)+(Q.respawn?` · RESPAWN `+Math.ceil(Q.respawn):``)+(r?`   /   `+r:``)),by(q(`objective`),!r),q(`objective`).textContent!==r&&(q(`objective`).textContent=r);let a=Q.phase===`ready`?`ROUND `+Q.round+`  ·  `+Math.ceil(Q.timer):Q.phase===`result`?Q.message:t&&t.noticeTime>0?t.notice:u_>s_?Q.streak>1?Q.streak+` TAG STREAK`:`TAG`:``;by(q(`round`),!a),q(`round`).textContent!==a&&(q(`round`).textContent=a)}else{let e=J.stats.bestDrill?` · PB ${J.stats.bestDrill.toFixed(2)}s`:``,t=g_||(p_?`RANGE DRILL · ${__.size}/${zh.length} · ${(s_-m_).toFixed(2)}s${e}`:`RANGE DRILL · SHOOT ANY PLATE (${zh.length} TARGETS)${e}`);q(`drillBanner`).textContent!==t&&(q(`drillBanner`).textContent=t)}let a=s_+vy-$.lastShot;Qh[Vg].animate(a,!$.ammo);let o=!!$.profile.jumpShot,s=!!$.profile.pellets,c=tg[Vg],l=Lg===`career`?J.handlingMultiplier:1,u={x:Y.vmX,y:Y.vmY,z:Y.vmZ};if(!i){Rg.present(Yh,c.support,n[Vg].aimHeight,o,s?Qh[Vg].slide.position.z:0,oy(),u);let e=$.reloadProgress(s_+vy);zg.advance(r,e<1);let t=Qh[Vg].reload(e,c.support,Yh,zg.progress>.5?-1:1);zg.present(Yh,0),Zh(Qh[Vg].airPort,zg.progress),c.fitArms(Yh,Z.lean,Rg.slide,Rg.overheadValue,Rg.proneWeight,Rg.crawlPull,Rg.sprintArm,zg.progress,t,t?0:Rg.gripAdjust,a)}if(Kh.visible=Pg[Vg].under===`light`,!i&&Kh.visible){wg($g,mh,ag,Yh,Qh[Vg].origin,8);let e=mh.getWorldDirection(t_);Kh.position.copy($g),Kh.target.position.copy($g).addScaledVector(e,10),Kh.target.updateMatrixWorld(),Kh.intensity=2.4}else Kh.intensity=0;Yg.draw(v_,Xg,s_,mh,ag,Yh,Qh[Vg].origin);let d=i?void 0:Z.coverAction($,s_)?.label,f=q(`jumpHint`);by(f,!d);let p=d===`POT SHOT`?`HOLD SPACE / POT SHOT`:`SPACE / JUMP SHOT`;d&&f.textContent!==p&&(f.textContent=p);let m=String($.ammo).padStart(2,`0`),h=$.reloading?`RELOADING${l>1?` FAST`:``}`:$.ammo?s?$.profile.pellets+` BB`:$.profile.aeg?`AEG`:`SEMI`:Uv(Y.keys.reload??L.reload)+` · RELOAD`,g=q(`ammo`).parentElement;if(g.classList.toggle(`low`,!$.reloading&&$.ammo<=Math.ceil($.profile.capacity*.15)),$.reloading?g.style.setProperty(`--loaded`,String($.reloadProgress(s_+vy))):g.style.length&&g.style.removeProperty(`--loaded`),q(`ammo`).textContent!==m&&(q(`ammo`).textContent=m),q(`state`).textContent!==h&&(q(`state`).textContent=h),q(`dot`).classList.toggle(`hit`,u_>s_),hh.setScissorTest(!1),hh.setViewport(0,0,innerWidth,innerHeight),Gh(mh),hh.clearDepth(),i||hh.render(qh,ag),Y.optics===`action`){Jg(e.lensBend,ye[X.lensTint],i?0:Rg.handYaw);let t=Math.floor(s_-c_);l_!==t&&(l_=t,q(`timecode`).textContent=[Math.floor(t/3600),Math.floor(t/60)%60,t%60].map(e=>String(e).padStart(2,`0`)).join(`:`))}requestAnimationFrame(xy)}!D_&&!x_&&!E_&&$_(`home`),H_.hidden=D_,q(`quickStart`).hidden=!D_,q(`boot`).hidden=!0,requestAnimationFrame(xy);export{e as i,om as n,U as r,cm as t};