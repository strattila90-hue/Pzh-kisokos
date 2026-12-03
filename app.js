/* ===== közös ===== */
function $(id){return document.getElementById(id);}
function fmt(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g," ");}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
var SVGNS="http://www.w3.org/2000/svg";
function el(tag,attrs,parent,txt){var e=document.createElementNS(SVGNS,tag);for(var k in attrs)e.setAttribute(k,attrs[k]);if(txt!=null)e.textContent=txt;if(parent)parent.appendChild(e);return e;}
var KEY="pzh-milliomos-v1";
function load(){try{var s=localStorage.getItem(KEY),o=s?JSON.parse(s):{};return o&&typeof o==="object"&&!Array.isArray(o)?o:{};}catch(e){return {};}}
function save(o){try{localStorage.setItem(KEY,JSON.stringify(o));}catch(e){}}
var store=load(); if(!store.topics||typeof store.topics!=="object") store.topics={};
var APP_VERSION="1.47.2",APP_DATE="2026-12-03";
var ASSETS=["app.css","data.js","app.js"].map(function(f){return f+"?v="+APP_VERSION;});
var CHANGELOG=[["1.47.2", "Hibatűrés: sérült vagy szám/szöveg típusú mentett eredmény mellett is elindul a kvíz és a témakör-statisztika"], ["1.47.1", "Akadálymentesség: a zárt ranglista-fiók gombjai nem kapnak Tab-fókuszt, a ranglista-táblázat billentyűzettel is görgethető"], ["1.47.0", "Téma-választó (Automatikus / Sötét / Világos); a vissza gomb előbb az ablakot zárja, aztán a főmenübe visz; kvíz végén témakörönkénti bontás és a leggyengébb témakör gyakorlása; gyorsabb indulás: a stílus, a kérdésbank és a program külön fájlba került; stíluslap-takarítás; automatikus teszt"], ["1.46.0", "Kerekített felület: pirula alakú gombok és fülek, lágyabb kártyák, egységes beviteli mezők és legördülők, nagyobb érintőfelület, lenyomás-visszajelzés; javítások: Esc bezárja a felugró ablakokat, olvasható üzenet a QR-kód helyén hálózat nélkül, a főoldali adatcsempék nagy betűméretnél sem lógnak ki"], ["1.45.0", "Új háttérzene: akciódús, katonás téma (d-moll, 92 BPM) – mély vonós ostinato, taiko, halk indulódob, kürtdallam; visszafogott hangerő, magas, sistergő hangok nélkül"], ["1.44.0", "Kisokos 2: nézetek (Gyűjtemény, Játék, Interaktív, Szótár, Számok, Idővonal, Térkép, Hallgatás, Zsebkönyv); rossz kvízválasz után „Bővebben a Kisokosban”; Igaz vagy hamis? és gyorsteszt; csúszkás ballisztikai kártyák; koppintható rövidítések; kedvencek; A6 nyomtatás; szabálykártyák a tananyagból; heti kártya és kártyajavaslat a parancsnoktól; CSS-javítások (vízjel-téglalap, felső sáv, csúszkák)"], ["1.43.0", "Új: Napi tudtad-e? – minden napra egy érdekesség, tüzér-évfordulókkal, felolvasással, offline is; Kisokos bővült: PzH-történet és Naptár (90+ új kártya)"], ["1.42.3", "Tűzfeladat: a kérdés és a válaszok görgetés nélkül kiférnek minden kijelzőn"], ["1.42.2", "Tűzfeladat: nincs villogás, a kamera csak mérsékelten közelít; a motortér a páncéltest vonalát követi; kezelők páncélos fejvédőben; hosszabb, keskenyebb többkamrás csőszájfék"], ["1.42.1", "Tűzfeladat: a gránátok a csőfar alatti forgó dobban, körben állnak; a töltettárolóban csak töltetek vannak"], ["1.42.0", "Tűzfeladat: a főoldali animált PzH 2000 az etalon – ugyanaz a külső, a belső szerkezet röntgenszerűen látszik, valós arányokkal"], ["1.41.1", "Tűzfeladat: nincs villogás (nyugodt kiemelés, egyenletes kameramozgás), valósághűbb PzH 2000 arányok (alacsonyabb torony, nagyobb futógörgők), gyorsabb futás telefonon"], ["1.41.0", "Tűzfeladat: valósághű belső elrendezés (két sorban álló gránátok a teknő-tárolóban, motor-erőforrás elöl, toronygyűrű) és élethűbb lövés: 700 mm-es hátrasiklás, lökéshullám, oldalra fújó csőszájfék, berugózó futómű"], ["1.40.1", "Tűzfeladat: élethűbb PzH 2000 – valós arányú torony és teknő, lánckerék, feszítőkerék, gumikötény, PERI irányzék, MG3, ködgránát-vetők, útizár, kúpos cső csőszájfékkel"], ["1.40.0", "Új főmenü: gyors indítás, kompakt csempék, alsó navigációs sáv telefonon; tűzfeladat: élethű löveg-grafika, nagyobb kép, közelítő kamera, röntgen-kapcsoló"], ["1.39.0", "Jutalompontok: napi játék-sorozat (100 p × napok, max 1000/nap) és mérföldkövek, napi kihívás bónusz; a kvíz a rég nem látott kérdéseket hozza előre, véletlen sorrendben"], ["1.38.0", "Megosztás: QR-kód és link ugyanarra a címre, telepítő varázslóval"], ["1.37.0", "Telepítés: iPhone-on a „Megnyitás webappként” kapcsoló jelzése, teljes képernyős app indítás javítva"], ["1.36.1", "Telepítő varázsló: ha az app már telepítve van (Android), nem kéri újra; meghívó linkek nem töltik a tárhelyet; javítások"], ["1.36.0", "Telepítő varázsló: QR-kód vagy meghívó link után lépésről lépésre telepítés Androidra és iPhone-ra, utána az app oda nyílik, ahová a link mutat; megosztásnál választható cél és üteg-meghívó"], ["1.35.0", "Kvíz: „Üzenek az adminnak” gomb – hibás vagy rossz kérdés jelzése előre megadott okokkal, rövid megjegyzéssel"], ["1.34.2", "Pontozás: kilépéskor a kvíz és a raktár pontjai megmaradnak; a játék végén látszik, felkerült-e az eredmény a ranglistára; kapcsolatkor automatikus újrafeltöltés"], ["1.34.1", "Lőszerraktár: lefelé görgetve az igénylés szövege egy lebegő sávban követi a görgetést"], ["1.34.0", "Lőszerraktár: a hiba csak a teljes töltés után derül ki – ellenőrzés, hibalista, aztán robbanás; főmenü: kompakt csempék, 2–3 egymás mellett"], ["1.33.0", "Kisokos: 400 kártya (duplázva), új témakörök: Tájékozódás, Egészség – offline is; főmenü: Tudtad? hírsáv véletlen érdekességekkel"], ["1.32.1", "Készítői tanúsítvány és logó-vízjel – készítette: Strasszer szkv., 2026"], ["1.32.0", "Tanulóközpont: Hibáim gyakorló, Miért? gomb, vizsga mód, témakör-statisztika, kártyás ismétlő, napi kihívás, rendfokozatok és jelvények, üteg-ranglista, adatpárosító; tűzfeladat: szerepek, lépésgyakorló, éjszaka/eső/köd, tűzparancs felolvasása; raktár: súgó ki-be; külön zene- és hanghatás-hangerő; új vízjel-logó"], ["1.31.4", "Illeszkedés minden kijelzőn: menükártyák, adatkártyák, ranglista-gomb telefonon a sarokban, játék közben elrejtve"], ["1.31.3", "Telefonos javítások: sötét rendszer-sávok, egyenletes görgetés a menüben, a tűzfeladat pontosan kitölti a képernyőt"], ["1.31.2", "Főképernyő: becsapódáskor nincs zuhanó hang, hangosabb robbanás"], ["1.31.1", "Tűzfeladat: tompább, élethűbb fémes hangok (zár, töltés, retesz)"], ["1.31.0", "Főképernyő: realisztikus lövés (csőszájfék-lángok, lökéshullám, porfelverés, füst), géppuskás a toronyban, aki a támadó drónokat lövi; figyelmeztetés foglalt becenévnél"], ["1.30.4", "Ranglista: ugyanaz a becenév több készülékről egy sorban, a legjobb eredménnyel"], ["1.30.3", "Kisebb javítások"], ["1.30.2", "Kisebb javítások"], ["1.30.1", "Összes kérdés: javítások, gyorsabb betöltés"], ["1.30.0", "Kvíz: új Összes kérdés lista a helyes válaszokkal, magyarázattal, kereséssel és témakör-szűrővel"], ["1.29.0", "Lőszerraktár a lőtéren: lőtérfigyelő torony (az erkélyen a PK basszusgitározik), célterület, álcaháló; új lőszer-ismertető: felcímkézett metszet, NATO színkód, lőtávolság-skála a feladat céltávolságával, rendszeresítési jelzés"], ["1.28.0", "Dinamikus főmenü: becsapódó gránátok (fütty, tűzgolyó, földszökőkút, füst, kráter), visszatüzelő PzH torkolattűzzel és hátrarúgással, sodródó csatafüst, beúszó menü"], ["1.27.0", "Megbízható, automatikus frissítés (indításkor és visszatéréskor magától frissít); új, lekerekített katonai filmes kinézet: filmszemcse, szépia, sablonbetű, vörös HUD-célkereszt"], ["1.26.0", "Lőszerraktár: rock és metál szakaszok a zenében; rossz lőszernél a PzH szúrólánggal kigyullad, a katonák drámaian elesnek (a vér a Beállításokban kapcsolható)"], ["1.25.0", "Új, tüzéres díszegyenruha-kinézet (sárgaréz, tüzérpiros, keresztbe tett ágyúk); a PK basszusgitározik, saját zenével a lőszerraktárban"], ["1.24.0", "Lőszerraktár: nemzetközi 155 mm-es lőszerek (DM121, M795, SMArt, Excalibur, BONUS, Vulcano, PGK, M232) és poéntételek; új magasztos, hősies menüzene"], ["1.23.0", "Teljesen új, taktikai dizájn; az eredeti PzH 2000 modell kidolgozva (álcafestés, árnyékolás, kötény, forgó görgők) minden képernyőn; Wisent mentő"], ["1.22.0", "Lőszerpont városi környezetben, részletes PzH, LELE pk, ellenséges becsapódások a szurkolók között; közelebbi forgózsámoly info gombbal; terep: lánctalp-animáció és Wisent műszaki mentő"], ["1.21.0", "Tűzfeladat: vékony vízszintes adatsáv felül; lőszerraktár: nagyobb szurkoló tömeg közelről, új beszólások, árnyékok, por; modern felület minden eszközre"], ["1.20.0", "Megosztás és frissítés gomb a főoldalon; dinamikus link és QR; tűzfeladat Kezdés képernyő"], ["1.14.0", "Modern megjelenés: üveghatású kártyák, lekerekített menü, új betűtípusok, tapadó felső sáv, iOS-stílusú kapcsolók"], ["1.13.0", "Kvíz: teljesen véletlen sorrend, vegyes nehézség; új: Harcászattechnikai adatok gyakorló (kézzel beírós, időzítő nélkül); oltórendszer- és EÜ-kérdések; ranglista ki/be a Beállításokban, élő mód nélkül"], ["1.12.2", "Belépés a laktanyai tábla QR-kódjával; a Megosztás menü kikerült"], ["1.12.1", "Biztonság: a ranglistát és az online jelzést csak belépett tagok látják; kapcsolható online-láthatóság; álnév-figyelmeztetés"], ["1.12.0", "Jelszavas védelem: frissítés után egyszer meg kell adni a jelszót (az ütegnél kapod). Az eredményeid megmaradnak."], ["1.11.1", "Tűzfeladat: stopper másodperccel és tized másodperccel, legjobb idő mentése"], ["1.11.0", "Kvíz: 60 mp-es időzítő, milliomos-stílus feszült zenével, véletlen sorrend; ranglista-fül minden képernyőn, ki játszik most; állított, részletes lőszerképek adatlappal; szurkoló bajtársak a raktárban; Kisokos 198 kártya"], ["1.10.0", "Gyorstűz valós sebességű mechanikával; MRSI-kérdések idézetekkel és MRSI tűzfeladat (5 gránát egyidejű becsapódással)"], ["1.9.1", "Lőszerraktár: forgózsámolyos kiválasztás; rossz tételnél a kezelő szól, aztán robban; a halálkiáltás kikerült"], ["1.9.0", "Távolság méterben; katonák a becsapódásoknál; lobogó magyar zászló és az üteg címere; értesítés frissítésről"], ["1.8.1", "Valósághű hangok: 155 mm-es lövés visszhanggal, fémes betöltés és ékzárzárás, pneumatika és kompresszor"], ["1.8.0", "Tűzfeladat: javítás az első lövés után + 3 gránát hatásra időre; teljes képszélesség, fekvő mód, iOS safe-area, rezgés, képernyő ébren tartása"], ["1.7.0", "Tűzfeladat görgetés nélkül: kérdés és válaszok a kép alatt (telefonon) / mellett (gépen); OLDAL–MAG.–TŰZ jobbra fent"], ["1.6.2", "Tűzfeladat: az FKE zöld kijelzője a kép tetejére került"], ["1.6.1", "Tűzfeladat: a Tovább gomb a helyes válaszban jelenik meg, nem kell görgetni"], ["1.6.0", "Nagyobb, jobban olvasható betűk mindenhol; betűméret-választó a Beállításokban"], ["1.5.0", "Tűzfeladat röntgennézetben harctéri háttérrel; új lépések: Löveg töltve, Tűzkész, Tűz!"], ["1.4.0", "Verziószám, Frissítés keresése gomb, kapcsolható offline mód, offline jelző"], ["1.3.0", "Kvízkérdések szakmai és nyelvi javítása"], ["1.2.0", "Új menü, Beállítások, Megosztás, 99 kisokos-kártya, élő ranglista kategóriákkal"], ["1.1.0", "Lőszerraktár, Kisokos, ranglista"]];
var CFG=(function(){var d={music:true,sfx:true,vol:0.9,mvol:1,svol:1,blasts:true,gore:true,notif:false,offline:false,fz:1.2,online:true,rank:true,theme:"auto",_prev:null};
  try{var o=JSON.parse(localStorage.getItem(KEY+"-cfg")||"null");if(o){for(var k in d)if(k in o)d[k]=o[k];}else if(localStorage.getItem(KEY+"-snd")==="0"){d.music=false;d.sfx=false;}}catch(e){}return d;})();
function saveCfg(){try{localStorage.setItem(KEY+"-cfg",JSON.stringify(CFG));}catch(e){}}
function isOff(){return CFG.offline||!navigator.onLine;}
function buzz(p){try{if(CFG.sfx&&navigator.vibrate)navigator.vibrate(p);}catch(e){}}
var WL=null;async function wakeOn(){try{if("wakeLock" in navigator&&!WL){WL=await navigator.wakeLock.request("screen");WL.addEventListener("release",function(){WL=null;});}}catch(e){}}
function wakeOff(){try{if(WL)WL.release();}catch(e){}WL=null;}
document.addEventListener("visibilitychange",function(){if(!document.hidden&&!$("sim").classList.contains("hide"))wakeOn();});
function applyFz(){document.documentElement.style.setProperty("--fz",String(CFG.fz||1.2));}
applyFz();
/* v1.47: kézi téma – "auto" a rendszer beállítását követi, "dark"/"light" felülírja (a CSS a data-theme attribútumot figyeli) */
function applyTheme(){var t=CFG.theme==="dark"||CFG.theme==="light"?CFG.theme:"",r=document.documentElement;if(t)r.setAttribute("data-theme",t);else r.removeAttribute("data-theme");try{syncBars();}catch(e){}}
function thSync(){var s=$("thSeg");if(!s)return;var cur=CFG.theme==="dark"||CFG.theme==="light"?CFG.theme:"auto";Array.prototype.forEach.call(s.children,function(b){b.setAttribute("aria-pressed",String(b.dataset.th===cur));});}

var SECTIONS=["home","start","game","end","simStart","sim","simEnd","dd","ter","terEnd","hangar","hangarEnd","htd","htdEnd","kis","rank","set","share","qall","stats","cards","match","pkstat","reports"];
var GAMES=["game","sim","dd","ter","hangar","htd"];
function curSec(){for(var i=0;i<SECTIONS.length;i++)if(!$(SECTIONS[i]).classList.contains("hide"))return SECTIONS[i];return "home";}
var TABOF={home:"home",start:"start",game:"start",end:"start",simStart:"sim",sim:"sim",simEnd:"sim",dd:"dd",ter:"ter",terEnd:"ter",hangar:"hangar",hangarEnd:"hangar",kis:"kis",rank:"rank"};
function show(id){if(id==="sim")setTimeout(fitSim,30);if(id==="home"){var hm=$("home");if(hm){hm.classList.remove("enter");void hm.offsetWidth;hm.classList.add("enter");}}if(window.factInto){if(id==="hangarEnd")factInto("factHg");if(id==="simEnd")factInto("factSim");if(id==="end")factInto("factQuiz");if(id==="terEnd")factInto("factTer");}
SECTIONS.forEach(function(s){$(s).classList.toggle("hide",s!==id);});if(id!=="sim"){wakeOff();if(window.clkStop&&id!=="simEnd"&&CLK.iv){clearInterval(CLK.iv);CLK.iv=null;}}
  if(id!=="game"&&window.qtStop){qtStop();}
  if(window.SND&&SND.mode){if(id==="hangar"||id==="hangarEnd")SND.mode("bass");else if(id!=="game")SND.mode("normal");}
  var lt=document.getElementById("lbTab");if(lt)lt.classList.toggle("hide",id==="rank"||(innerWidth<900&&["sim","game","hangar","dd","ter","htd","qall","simStart"].indexOf(id)>=0));
  var xb=$("tbExit");xb.classList.toggle("hide",id==="home");xb.textContent=GAMES.indexOf(id)>=0?"✕ Kilépés":"‹ Főmenü";
  histFix();window.scrollTo(0,0);}
/* v1.47: vissza gomb (Android, böngésző) – a főmenün kívül és nyitott ablaknál egy előzmény-bejegyzést tartunk;
   visszalépéskor előbb az ablak záródik, aztán a főmenü jön, és csak a főmenüből lép ki az alkalmazás */
var HIST={skip:0,ids:["exitModal","hgModal","repModal","k2Modal","cardModal","dayModal"]};
try{if(history.state&&history.state.pzh)history.replaceState(null,"",location.href);}catch(e){}
function histOpen(){for(var i=0;i<HIST.ids.length;i++){var m=$(HIST.ids[i]);if(m&&!m.classList.contains("hide"))return HIST.ids[i];}var d=$("lbDrawer");return d&&d.classList.contains("open")?"lbDrawer":"";}
function histFix(){try{var want=curSec()!=="home"||!!histOpen(),has=!!(history.state&&history.state.pzh);
  if(want&&!has){if(!HIST.skip)history.pushState({pzh:1},"");}else if(!want&&has&&!HIST.skip){HIST.skip=1;history.back();}}catch(e){}}
window.addEventListener("popstate",function(){
  if(HIST.skip){HIST.skip=0;histFix();return;}
  var o=histOpen();
  if(o==="exitModal")closeExit();else if(o==="repModal")repClose();else if(o==="k2Modal")k2Close();else if(o==="cardModal")closeCard();else if(o==="dayModal")dayClose();else if(o==="lbDrawer")drawer(false);
  else if(!o&&curSec()!=="home")go("home");
  histFix();});
window.addEventListener("load",function(){try{var mo=new MutationObserver(function(){histFix();});HIST.ids.concat(["lbDrawer"]).forEach(function(i){var m=$(i);if(m)mo.observe(m,{attributes:true,attributeFilter:["class"]});});}catch(e){}});
function busy(){var c=curSec();return (c==="game"&&!!S)||c==="sim"||c==="dd"||c==="ter"||c==="hangar"||(c==="htd"&&HT&&HT.i>0);}
function go(target){
  if(busy()){pendingGo=target;openExit();return;}
  route(target);
}
var pendingGo=null;
function route(t){ if(t==="htd") startHtd(15); else if(t==="sim") show("simStart"); else if(t==="dd") startDD(); else if(t==="ter") startTer(); else if(t==="hangar") startHangar(); else if(t==="kis"){show("kis");renderKis();} else if(t==="rank"){show("rank");LB.push();LB.render();} else if(t==="set"){show("set");renderSet();} else if(t==="share"){show("share");} else {show(t); renderStats();} }
Array.prototype.forEach.call(document.querySelectorAll("[data-go]"),function(b){b.addEventListener("click",function(){go(b.dataset.go);});});
$("brand").addEventListener("click",function(){go("home");});
$("tbExit").addEventListener("click",function(){go("home");});

/* ===== PzH rajz (oldalnézeti metszet) ===== */
/* koordináták: 1000×470, előre jobbra; tornyot hátul, motor elöl – a tananyag 4. oldali elhelyezési vázlata szerint */
var PIV={x:470,y:205};
function shellShape(g,x,y,rot,scale){ /* 155 mm gránát oldalnézetben, csúccsal +x irányba, (x,y) a fenék közepe */
  var s=el("g",{transform:"translate("+x+","+y+") rotate("+(rot||0)+") scale("+(scale||1)+")"},g);
  el("path",{d:"M0,-7 L4,-8 L36,-8 C46,-8 54,-4 60,-1.6 L60,1.6 C54,4 46,8 36,8 L4,8 L0,7 Z",fill:"var(--shell)",stroke:"var(--shell2)","stroke-width":1},s);
  el("rect",{x:5,y:-8.4,width:3,height:16.8,fill:"var(--copper)"},s);
  el("rect",{x:28,y:-8,width:4,height:16,fill:"var(--band)"},s);
  el("path",{d:"M60,-1.6 L67,-0.6 L67,0.6 L60,1.6 Z",fill:"#2a2a26"},s);
  return s;
}
function chargeShape(g,x,y,w,h){ /* moduláris hajtótöltet (DM72/DM92) oldalnézetben */
  var c=el("g",{transform:"translate("+x+","+y+")"},g);
  el("rect",{x:0,y:0,width:w,height:h,rx:3,fill:"var(--chg)",stroke:"var(--chg2)","stroke-width":1},c);
  el("rect",{x:0,y:h*0.42,width:w,height:h*0.16,fill:"var(--chg2)",opacity:.7},c);
  el("rect",{x:w*0.35,y:-2,width:w*0.3,height:3,rx:1,fill:"var(--chg2)"},c);
  return c;
}
function drawPzH(root,o){
  o=o||{};
  var hull=el("g",{},root);
  /* lánc, görgők */
  /* lánc: felső ág a támgörgőkön, elöl magasan a lánckerék, hátul a feszítőkerék, alsó ág a talajon */
  el("path",{d:"M70 382 L694 384 A30 30 0 0 1 716 430 L656 456 L106 456 L58 428 A24 24 0 0 1 70 382 Z",fill:"var(--sil)",id:o.p+"track"},hull);
  for(var i=0;i<7;i++) el("circle",{cx:120+i*86,cy:427,r:28,fill:"var(--bg)",stroke:"var(--sil)","stroke-width":4},hull);
  el("circle",{cx:80,cy:404,r:17,fill:"var(--bg)"},hull); el("circle",{cx:694,cy:404,r:19,fill:"var(--bg)"},hull);
  /* alváz */
  el("polygon",{points:"40,396 38,314 58,290 566,290 706,322 728,350 722,372 704,396",fill:"var(--sil)"},hull);
  /* torony */
  /* nagy, hátra kinyúló torony: ferde hátsó és első tetőél, ferde homlokpáncél */
  el("polygon",{points:"24,290 20,216 34,188 62,175 300,168 410,170 452,182 482,204 488,252 472,290",fill:"var(--sil)"},hull);
  el("rect",{x:196,y:160,width:58,height:12,rx:5,fill:"var(--sil)"},hull);   /* töltőkezelő búvónyílás-gyűrű */
  el("rect",{x:318,y:154,width:40,height:18,rx:3,fill:"var(--sil)"},hull);   /* parancsnoki kupola */
  el("rect",{x:330,y:136,width:22,height:20,rx:3,fill:"var(--sil)"},hull);   /* PERI panoráma-irányzék feje */
  if(o.interior){
    /* metszet belső terek */
    el("polygon",{points:"36,282 34,210 56,184 356,178 440,192 466,214 466,282",fill:"var(--cut)",id:o.p+"turretIn"},hull);
    el("polygon",{points:"52,386 52,300 568,300 694,334 704,360 694,386",fill:"var(--cut)"},hull);
    el("line",{x1:52,y1:290,x2:478,y2:290,stroke:"var(--sil)","stroke-width":8},hull); /* toronypadozat */
    /* motortér */
    var eng=el("g",{id:o.p+"engine"},hull);
    el("rect",{x:572,y:306,width:110,height:68,rx:6,fill:"var(--cut2)",stroke:"var(--line)","stroke-width":2,id:o.p+"engBox"},eng);
    for(var j=0;j<4;j++) el("rect",{x:584+j*24,y:316,width:16,height:26,rx:3,fill:"var(--sil)"},eng);
    if(!o.nolabel)el("text",{x:627,y:364,"text-anchor":"middle","class":"lblk"},eng,"MOTOR");
    /* harcjárművezető */
    el("circle",{cx:548,cy:318,r:9,fill:"var(--muted)",opacity:.6},hull);
    el("path",{d:"M536 360 l6 -32 h14 l4 32 Z",fill:"var(--muted)",opacity:.45},hull);
    /* lőszertároló a teknőben, álló gránátokkal */
    var mag=el("g",{id:o.p+"mag"},hull);
    el("rect",{x:150,y:302,width:360,height:82,rx:4,fill:"var(--cut2)",stroke:"var(--line)","stroke-width":2,id:o.p+"magBox"},mag);
    for(var r=0;r<13;r++){ var x=168+r*26-(r===6?0:0); el("line",{x1:x-13,y1:304,x2:x-13,y2:382,stroke:"var(--line)","stroke-width":1},mag);
      if(!(o.gap&&r===6)) shellShape(mag,x,378,-90,1.02).setAttribute("class",o.p+"magShell"); }
    /* PTM – lőszeradogató: alap, emelőrúd és fogó */
    var ptm=el("g",{id:o.p+"ptm"},hull);
    el("rect",{x:300,y:292,width:48,height:10,rx:3,fill:"var(--muted)",id:o.p+"ptmBox"},ptm);
    var arm=el("g",{id:o.p+"ptmArm"},ptm);
    el("rect",{x:320,y:262,width:8,height:36,fill:"var(--muted)"},arm);
    el("path",{d:"M308 296 h32 v10 h-6 v-5 h-20 v5 h-6 Z",fill:"var(--muted)"},arm);
    /* PTR – szállítósín a toronypadozat alatt, kocsival */
    el("rect",{x:250,y:291,width:200,height:7,rx:3,fill:"var(--gold)",opacity:.75,id:o.p+"ptr"},hull);
    el("rect",{x:266,y:286,width:70,height:5,rx:2,fill:"var(--muted)",id:o.p+"car"},hull);
    el("rect",{x:436,y:276,width:22,height:16,rx:3,fill:"var(--muted)",id:o.p+"prog"},hull);
    /* töltettároló a torony hátsó részén */
    var tt=el("g",{id:o.p+"chg"},hull);
    el("rect",{x:44,y:194,width:116,height:86,rx:4,fill:"var(--cut2)",stroke:"var(--line)","stroke-width":2,id:o.p+"chgBox"},tt);
    for(var cy=0;cy<3;cy++)for(var cx=0;cx<4;cx++) chargeShape(tt,52+cx*26,202+cy*26,22,22).setAttribute("class",o.p+"cmod");
    /* kezelők a toronyban */
    el("circle",{cx:250,cy:196,r:9,fill:"var(--muted)",opacity:.55},hull);
    el("path",{d:"M238 284 l4 -76 h18 l6 76 Z",fill:"var(--muted)",opacity:.35},hull);
    /* búvónyílás fedél */
    el("rect",{x:196,y:170,width:56,height:6,fill:"var(--sil)",id:o.p+"hatchLid","class":"mv",style:"transform-origin:196px 173px;transform:rotate(-70deg)"},hull);
    /* töltőkar (PTA) */
    var pta=el("g",{id:o.p+"pta","class":"mv",style:"transform-origin:"+PIV.x+"px "+PIV.y+"px"},root);
    el("rect",{x:300,y:250,width:140,height:12,rx:4,fill:"var(--gold)",opacity:.85,id:o.p+"ptaBar"},pta);
    el("rect",{x:426,y:240,width:10,height:26,rx:2,fill:"var(--gold)",opacity:.85},pta);
  }
  /* cső + bölcső + csőfar – a forgáspont körül emelkedik */
  var gun=el("g",{id:o.p+"gun","class":"mvs",style:"transform-origin:"+PIV.x+"px "+PIV.y+"px"},root);
  var rec=el("g",{id:o.p+"recoil",style:"transition:transform .12s ease-out"},gun);
  el("path",{d:"M470 195.5 L906 199 L906 211 L470 214.5 Z",fill:"var(--sil)"},rec);
  el("rect",{x:660,y:193,width:56,height:24,rx:6,fill:"var(--sil)"},rec); /* füstelszívó */
  el("rect",{x:906,y:195,width:70,height:20,rx:3,fill:"var(--sil)"},rec); /* többkamrás csőszájfék: hosszú, alig szélesebb a csőnél */
  if(o.interior){
    var br=el("g",{id:o.p+"breechG"},rec);
    el("rect",{x:378,y:184,width:92,height:44,rx:5,fill:"var(--cut2)",stroke:"var(--sil)","stroke-width":3,id:o.p+"breech"},br);
    el("rect",{x:384,y:228,width:24,height:30,rx:3,fill:"var(--muted)",id:o.p+"wedge","class":"mv",style:"transform:translateY(0)"},br);
    if(!o.nolabel)el("text",{x:424,y:212,"text-anchor":"middle","class":"lblk",style:"font-size:10px"},br,"CSŐFAR");
  }
  el("rect",{x:452,y:182,width:56,height:48,rx:6,fill:"var(--sil)"},gun); /* bölcső/pajzs */
  el("rect",{x:486,y:173,width:22,height:10,rx:2,fill:o.interior?"var(--gold)":"var(--sil)",opacity:o.interior?.8:1,id:o.p+"sigma"},gun);
  var fl=el("g",{id:o.p+"muzzle",opacity:0},gun);
  el("circle",{cx:990,cy:205,r:26,fill:"#ffcf5a"},fl);el("circle",{cx:1010,cy:205,r:16,fill:"#fff2b8"},fl);
  return root;
}

/* kezdőlap ábra + skála */
(function(){ /* erdős harctér: távoli gerinc, közép- és közeli erdősáv fenyőkkel */
  var seed=7;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647;}
  function trees(base,hMin,hMax,wMin,wMax){var d="M0 490 L0 "+base(0).toFixed(1),x=0;
    while(x<1200){var w=wMin+rnd()*(wMax-wMin),h=hMin+rnd()*(hMax-hMin),y=base(x+w/2);
      d+=" L"+x.toFixed(1)+" "+base(x).toFixed(1)+" L"+(x+w*0.5).toFixed(1)+" "+(y-h).toFixed(1)+" L"+(x+w).toFixed(1)+" "+base(x+w).toFixed(1);x+=w*0.75;}
    return d+" L1200 490 Z";}
  function far(x){var y=268-14*Math.sin(x/150)-8*Math.sin(x/53);if(x>800)y-=Math.min(1,(x-800)/360)*112;return y;}
  $("farHill").setAttribute("d",trees(far,6,16,10,18));
  $("midForest").setAttribute("d",trees(function(x){return 352-10*Math.sin(x/90+1)-6*Math.sin(x/37);},22,52,14,26));
  $("nearForest").setAttribute("d",trees(function(x){return 412-6*Math.sin(x/70);},18,40,16,30));
})();

/* lobogó magyar zászló (SVG, hullámzó csíkok + árnyékolás) */
var FLAGS=[];
function makeFlag(parent,x,y,w,h,opt){opt=opt||{};var g=el("g",{"class":"hflag"},parent),dir=opt.dir||1,N=16;
  if(opt.pole){el("line",{x1:x,y1:y-3,x2:x,y2:y+opt.pole,stroke:opt.poleCol||"#bfae7e","stroke-width":opt.pw||3,"stroke-linecap":"round"},g);el("circle",{cx:x,cy:y-4,r:(opt.pw||3)*1.15,fill:"#e3c25c"},g);}
  var st=["#CE2939","#FFFFFF","#477050"].map(function(c){return el("path",{fill:c},g);}),sh=[];for(var i=0;i<N;i++)sh.push(el("path",{fill:"#000",opacity:0},g));
  var ol=el("path",{fill:"none",stroke:"rgba(0,0,0,.25)","stroke-width":.6},g);
  function edge(yb,t){var p=[];for(var i=0;i<=N;i++){var u=i/N;p.push([x+dir*u*w,yb+h*0.085*u*Math.sin(u*7.2-t*4.4)+u*h*0.06]);}return p;}
  function P(p){return p[0].toFixed(1)+" "+p[1].toFixed(1);}
  function frame(t){var e=[0,1,2,3].map(function(k){return edge(y+k*h/3,t);});
    for(var s2=0;s2<3;s2++)st[s2].setAttribute("d","M"+e[s2].map(P).join(" L")+" L"+e[s2+1].slice().reverse().map(P).join(" L")+"Z");
    for(var i=0;i<N;i++){var a0=e[0][i],a1=e[0][i+1],b0=e[3][i],b1=e[3][i+1],sl=(a1[1]-a0[1])/Math.max(.1,Math.abs(a1[0]-a0[0]));
      sh[i].setAttribute("d","M"+P(a0)+" L"+P(a1)+" L"+P(b1)+" L"+P(b0)+"Z");sh[i].setAttribute("opacity",Math.max(0,Math.min(.32,sl*1.4)).toFixed(3));}
    ol.setAttribute("d","M"+e[0].map(P).join(" L")+" L"+e[3].slice().reverse().map(P).join(" L")+"Z");}
  var F={frame:frame,sec:opt.sec};FLAGS.push(F);frame(0);return g;}
(function flagLoop(ts){var c=curSec();FLAGS.forEach(function(F){if(!F.sec||F.sec===c)F.frame(ts/1000);});requestAnimationFrame(flagLoop);})(0);


/* ===== KVÍZ ===== */
var TOTAL=50,LIVES=3,S=null;
function worth(lv){var c=S&&S.qs&&S.qs[lv];var d=c?c.q.d:1;return d===1?1000:(d===2?2000:3000);}
function diffOf(lv){return lv<16?1:(lv<33?2:3);}
function pickQuestions(list,total,keep){
  var all=list?(keep?list.slice():shuffle(list.slice())):qFresh(shuffle(BANK.map(function(q,i){return i;}))),out=[];
  for(var k=0;k<total&&k<all.length;k++){var q=BANK[all[k]];out.push({q:q,i:all[k],order:shuffle(q.o.map(function(_,j){return j;}))});}
  return out;
}
var QMODE={normal:"Milliomos",exam:"Vizsga",miss:"Hibáim",topic:"Témakör",daily:"Napi kihívás"};
function newGame(o){if(o&&o.type)o=null;o=o||{};var mode=o.mode||"normal",total=o.total||(o.list?o.list.length:TOTAL);
  var qs=pickQuestions(o.list||null,total,o.keep);if(!qs.length){toast("Nincs ilyen kérdés.");return;}
  S={mode:mode,total:qs.length,label:o.label||QMODE[mode],lv:0,qs:qs,locked:false,gone:[],life:{l50:true,lAud:true,lTel:true},score:0,lives:mode==="normal"?LIVES:Infinity,okN:0,badN:0,missed:[],after:null,t0:Date.now(),scored:o.scored!==false};
  store.qGame=(store.qGame||0)+1;
  show("game");$("game").classList.toggle("nolife",mode!=="normal");["l50","lAud","lTel"].forEach(function(id){$(id).disabled=mode!=="normal";});showQuestion();}
function qkey(i){return qid(QORIG[i].q);}
/* friss kérdések előre: véletlen sorrend, de amit rég (vagy még soha) nem kaptál, az jön előbb */
function qFresh(a){var L=store.qLast||{},g=store.qGame||0;var t=a.map(function(i,ix){var k=qkey(i),last=L[k];var age=last==null?1e6:g-last;return {i:i,w:Math.min(age,40)+Math.random()*12};});
  t.sort(function(x,y){return y.w-x.w;});return t.map(function(x){return x.i;});}
function wkStr(){var d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()+3-(d.getDay()+6)%7);var w1=new Date(d.getFullYear(),0,4);return d.getFullYear()+"-W"+String(1+Math.round(((d-w1)/864e5-3+(w1.getDay()+6)%7)/7)).padStart(2,"0");}
function markQ(i,right){if(i==null)return;var k=qkey(i);var wk=wkStr();if(store.wk!==wk){store.wk=wk;store.wkN=0;}store.wkN=(store.wkN||0)+1;store.seen=store.seen||{};store.miss=store.miss||{};store.seen[k]=1;store.qLast=store.qLast||{};store.qLast[k]=store.qGame||0;
  if(!right){store.miss[k]=0;}else if(store.miss[k]!=null){store.miss[k]++;if(store.miss[k]>=3){delete store.miss[k];store.missCleared=(store.missCleared||0)+1;}}
  qstatHit(i,right);}
function missIdx(){var m=store.miss||{},out=[];BANK.forEach(function(q,i){if(m[qkey(i)]!=null)out.push(i);});return out;}
function renderHud(){var h="";for(var i=0;i<LIVES;i++){h+=i<S.lives?"♥":'<span class="lost">♥</span>';}
  if(!isFinite(S.lives))h='<span class="modetag"></span>';$("hearts").innerHTML=h;if(!isFinite(S.lives))$("hearts").firstChild.textContent=S.label;
  $("lvl").textContent=(S.lv+1)+" / "+S.total;$("score").textContent=S.mode==="normal"?fmt(S.score):(S.okN+" jó");$("progBar").style.width=(S.lv/S.total*100)+"%";}
function showQuestion(){var cur=S.qs[S.lv],q=cur.q;S.locked=false;S.gone=[];S.after=null;if(window.REP){var _rb=$("repBtn");if(_rb)_rb.classList.toggle("sent",!!REP.sent[qid((QORIG[cur.i]||q).q)]);}
  $("tag").textContent=q.t+" · "+["","könnyű","közepes","nehéz"][q.d||1]+" · +"+fmt(worth(S.lv))+" pont";$("qtext").textContent=q.q;
  ["note","verdict","nextBtn","expl","whyBtn"].forEach(function(id){$(id).classList.add("hide");});
  $("stopBtn").classList.toggle("hide",S.lv===0);$("stopBtn").textContent=S.mode==="normal"?"Megállok, viszem a pontokat":"Befejezem";$("nextBtn").textContent="Következő kérdés";
  var box=$("answers");box.innerHTML="";
  cur.order.forEach(function(oi,pos){var b=document.createElement("button");b.className="ans";b.type="button";
    b.innerHTML='<span class="in"><span class="l"></span><span class="t"></span><span class="p"></span></span>';
    b.querySelector(".l").textContent="ABC"[pos];b.querySelector(".t").textContent=q.o[oi];
    b.addEventListener("click",function(){answer(pos);});box.appendChild(b);});
  renderHud();renderOnline();qtStart();}
/* 60 mp-es időzítő */
var QT={t:null,end:0,last:0,C:2*Math.PI*19};
function qtStart(){qtStop();QT.end=performance.now()+60000;QT.last=61;$("qTimer").classList.remove("warn","crit","done");QT.t=setInterval(qtTick,100);qtTick();SND.mode("tense");}
function qtStop(){if(QT.t){clearInterval(QT.t);QT.t=null;}}
function qtTick(){var left=Math.max(0,(QT.end-performance.now())/1000),n=Math.ceil(left);
  $("qTimerN").textContent=n;$("qTimerArc").style.strokeDashoffset=String(QT.C*(1-left/60));
  var q=$("qTimer");q.classList.toggle("warn",n<=20&&n>10);q.classList.toggle("crit",n<=10);
  if(n!==QT.last){QT.last=n;if(n<=10&&n>0){SND.tock(n<=5);if(n<=5)buzz(30);}}
  if(left<=0){qtStop();q.classList.add("done");timeUp();}}
function timeUp(){if(!S||S.locked||$("game").classList.contains("hide"))return;S.locked=true;var st=S;
  var bs=btns();bs.forEach(function(b){b.disabled=true;});var cp=correctPos(),cur=S.qs[S.lv],q=cur.q,last=S.lv===S.total-1;markQ(cur.i,false);
  bs[cp].classList.add("ok","flash");SND.wrong();buzz([80,60,80]);
  var t=store.topics[q.t]||(store.topics[q.t]={ok:0,bad:0});t.bad++;save(store);
  S.badN++;S.lives--;S.missed.push({t:q.q,y:"– (lejárt az idő)",r:q.o[q.a],w:q.e,f:q.r});
  var v=$("verdict");v.classList.remove("hide","ok","bad");v.classList.add("bad");v.textContent="Lejárt az idő! "+(S.lives>0?S.lives+" életed maradt.":"Elfogyott az életed.");
  var ex=$("expl");ex.className="expl";ex.innerHTML="<b>Magyarázat</b><div></div><div class='ref'></div>";
  ex.children[1].textContent="Helyes: "+"ABC"[cp]+") "+q.o[q.a]+". "+(q.e||"");ex.children[2].textContent="Tananyag: "+(q.r||q.t);if(window.k2Link)k2Link(ex,q);
  $("stopBtn").classList.add("hide");S.after=S.lives<=0?"lose":(last?"done":null);
  $("nextBtn").textContent=S.after?"Eredmény":"Következő kérdés";$("nextBtn").classList.remove("hide");$("nextBtn").focus({preventScroll:true});renderHud();reveal();}
function btns(){return Array.prototype.slice.call($("answers").children);}
function correctPos(){var c=S.qs[S.lv];return c.order.indexOf(c.q.a);}
function reveal(){var r=$("fbBox").getBoundingClientRect();if(r.bottom>window.innerHeight)$("fbBox").scrollIntoView({behavior:"smooth",block:"end"});}
function answer(pos){if(!S||S.locked||S.gone.indexOf(pos)>-1)return;S.locked=true;var st=S;qtStop();SND.mode("normal");
  var bs=btns();bs.forEach(function(b){b.disabled=true;});bs[pos].classList.add("sel");SND.lock();
  setTimeout(function(){if(S!==st||$("game").classList.contains("hide"))return;
    var cp=correctPos(),right=pos===cp,cur=S.qs[S.lv],q=cur.q;
    bs[pos].classList.remove("sel");bs[cp].classList.add("ok","flash");if(!right)bs[pos].classList.add("bad");
    var t=store.topics[q.t]||(store.topics[q.t]={ok:0,bad:0});if(right)t.ok++;else t.bad++;var gt=S.byT||(S.byT={}),g1=gt[q.t]||(gt[q.t]={ok:0,bad:0});if(right)g1.ok++;else g1.bad++;markQ(cur.i,right);save(store);
    var v=$("verdict");v.classList.remove("hide","ok","bad");var last=S.lv===S.total-1;
    if(right){SND.right();S.okN++;S.score+=worth(S.lv);v.classList.add("ok");v.textContent=S.mode==="normal"?"Helyes válasz! +"+fmt(worth(S.lv))+" pont":"Helyes válasz!";renderHud();
      if(q.e){var ex0=$("expl");ex0.className="expl good hide";ex0.innerHTML="<b>Miért?</b><div></div><div class='ref'></div>";ex0.children[1].textContent=q.e;ex0.children[2].textContent="Tananyag: "+(q.r||q.t);if(window.k2Link)k2Link(ex0,q);$("whyBtn").classList.remove("hide");}
      if(last){S.after=S.mode==="normal"?"win":"done";if(S.mode==="normal"&&!q.e){setTimeout(function(){if(S===st)finish("win");},1300);}else{$("nextBtn").textContent="Eredmény";$("nextBtn").classList.remove("hide");}}else{$("nextBtn").classList.remove("hide");$("nextBtn").focus({preventScroll:true});}}
    else{SND.wrong();S.badN++;S.lives--;S.missed.push({t:q.q,y:q.o[cur.order[pos]],r:q.o[q.a],w:q.e,f:q.r});
      v.classList.add("bad");v.textContent=S.lives>0?"Nem ez a jó válasz. "+S.lives+" életed maradt.":"Nem ez a jó válasz. Elfogyott az életed.";
      var ex=$("expl");ex.className="expl";ex.innerHTML="<b>Magyarázat</b><div></div><div class='ref'></div>";
      ex.children[1].textContent="Helyes: "+"ABC"[cp]+") "+q.o[q.a]+". "+(q.e||"");ex.children[2].textContent="Tananyag: "+(q.r||q.t);if(window.k2Link)k2Link(ex,q);
      $("stopBtn").classList.add("hide");S.after=S.lives<=0?"lose":(last?"done":null);
      $("nextBtn").textContent=S.after?"Eredmény":"Következő kérdés";$("nextBtn").classList.remove("hide");$("nextBtn").focus({preventScroll:true});renderHud();}
    reveal();
  },1600);}
$("nextBtn").addEventListener("click",function(){if(!S||!S.locked)return;if(S.after){finish(S.after);return;}S.lv++;showQuestion();});
$("whyBtn").addEventListener("click",function(){$("expl").classList.remove("hide");this.classList.add("hide");reveal();});
$("stopBtn").addEventListener("click",function(){if(S.locked)return;qtStop();finish("stop");});
$("l50").addEventListener("click",function(){if(S.locked||!S.life.l50)return;S.life.l50=false;SND.chime();$("l50").disabled=true;
  var cp=correctPos(),wrong=[0,1,2].filter(function(p){return p!==cp&&S.gone.indexOf(p)<0;});var rm=wrong[Math.floor(Math.random()*wrong.length)];S.gone.push(rm);
  var b=btns()[rm];b.classList.add("gone");b.disabled=true;});
$("lAud").addEventListener("click",function(){if(S.locked||!S.life.lAud)return;S.life.lAud=false;SND.chime();$("lAud").disabled=true;
  var d=S.qs[S.lv].q.d,cp=correctPos(),strength=d===1?0.72:(d===2?0.58:0.46);
  var alive=[0,1,2].filter(function(p){return S.gone.indexOf(p)<0;});var pct={},left=100,main=Math.round(strength*100+(Math.random()*14-7));
  if(alive.length===2)main=Math.min(92,Math.max(45,main+12));main=Math.max(30,Math.min(94,main));
  var fool=Math.random()<(d===3?0.18:(d===2?0.08:0.03));var star=fool?alive.filter(function(p){return p!==cp;})[0]:cp;
  pct[star]=main;left-=main;var others=alive.filter(function(p){return p!==star;});
  if(others.length===1)pct[others[0]]=left;else{var x=Math.round(left*(0.3+Math.random()*0.4));pct[others[0]]=x;pct[others[1]]=left-x;}
  btns().forEach(function(b,i){b.querySelector(".p").textContent=pct[i]!=null?pct[i]+"%":"";});});
$("lTel").addEventListener("click",function(){if(S.locked||!S.life.lTel)return;S.life.lTel=false;SND.chime();$("lTel").disabled=true;
  var d=S.qs[S.lv].q.d,cp=correctPos(),alive=[0,1,2].filter(function(p){return S.gone.indexOf(p)<0;});
  var sure=Math.random()<(d===1?0.92:(d===2?0.78:0.6));var pick=sure?cp:alive.filter(function(p){return p!==cp;})[0];
  var conf=sure?(d===3?"Nem vagyok száz százalékig biztos, de szerintem":"Teljesen biztos vagyok benne:"):"Hú, ez nehéz. Én erre tippelnék:";
  var n=$("note");n.classList.remove("hide");n.textContent="Telefonon a lövegparancsnok: „"+conf+" a(z) "+"ABC"[pick]+" válasz.”";});
function finish(how){if(S&&S.mode!=="normal")return finishMode(how);qtStop();SND.mode("normal");var score=S.score,answered=S.okN+S.badN;show("end");
  var t={win:["Gratulálunk!","PzH-milliomos!","Mind az 50 kérdésen végigmentél, "+S.lives+" élettel."],
         done:["Végigértél","Szép munka!","Mind az 50 kérdés megvan: "+S.okN+" helyes, "+S.badN+" hiba."],
         stop:["Megálltál","Szép játék!",answered+" kérdésre válaszoltál ("+S.okN+" helyes), viszed a pontjaidat."],
         lose:["Vége a játéknak","Elfogyott az életed",answered+" kérdésig jutottál: "+S.okN+" helyes válasz, 3 hiba."]}[how];
  window.__again=null;$("endBadge").textContent=t[0];$("endTitle").textContent=t[1];$("endSub").textContent=t[2];$("endScore").textContent=fmt(score)+" pont";
  renderReview($("review"),S.missed);endTopics(S);
  var prevQ=store.best||0;if(score>prevQ)store.best=score;store.games=(store.games||0)+1;save(store);S=null;lbNote("endLb",score,prevQ,"kvíz");}
/* v1.47: kvíz végi témakör-bontás + a menet leggyengébb témakörének gyakorlása */
function endTopics(st){var box=$("endTopics");if(!box)return;box.innerHTML="";var bt=(st&&st.byT)||{},ks=Object.keys(bt);
  if(!ks.length){box.classList.add("hide");return;}box.classList.remove("hide");
  function rate(k){return bt[k].ok/(bt[k].ok+bt[k].bad);}
  ks.sort(function(x,y){return rate(x)-rate(y)||(bt[y].ok+bt[y].bad)-(bt[x].ok+bt[x].bad)||x.localeCompare(y,"hu");});
  var h=document.createElement("div");h.className="k";h.textContent="Témakörök ebben a menetben";box.appendChild(h);
  ks.forEach(function(k){var t=bt[k],n=t.ok+t.bad,r=document.createElement("div");r.className="etrow"+(t.bad?"":" full");
    var b=document.createElement("b");b.textContent=k;var s=document.createElement("span");s.textContent=t.ok+" / "+n;
    var bar=document.createElement("i"),f=document.createElement("u");f.style.width=Math.round(t.ok/n*100)+"%";bar.appendChild(f);
    r.appendChild(b);r.appendChild(s);r.appendChild(bar);box.appendChild(r);});
  var worst=ks.filter(function(k){return bt[k].bad>0;})[0];
  if(!worst){var ok=document.createElement("p");ok.className="etok";ok.textContent="Ebben a menetben nem volt hibád.";box.appendChild(ok);}
  else if(!(st.mode==="topic"&&ks.length===1)){var go1=document.createElement("button");go1.type="button";go1.className="btn ghost small etgo";go1.textContent="Gyakorlás: "+worst;
    go1.addEventListener("click",function(){startTopic(worst);});box.appendChild(go1);}}
function lbNote(id,cur,prev,what){var n=$(id);if(!n)return;n.className="lbnote";
  var head=cur>prev?"Új csúcs!":(cur===prev&&cur>0?"Beállítottad a csúcsodat.":"Nem új csúcs: a ranglistán a legjobb "+what+"-eredményed ("+fmt(prev)+" p) számít, a játékok nem adódnak össze.");
  function put(st){var t={ok:"✓ Feltöltve a ranglistára. Összesen: "+fmt(LB.total())+" p.",same:"✓ A ranglistán már ez szerepel. Összesen: "+fmt(LB.total())+" p.",pending:"Feltöltés…",
    nonick:"Nincs beceneved, ezért nem kerülsz fel a ranglistára. Add meg a Beállításokban – a mostani eredményed is felkerül.",offline:"Offline mód: az eredmény a készüléken van, visszakapcsoláskor feltöltődik.",
    rankoff:"A ranglista ki van kapcsolva a Beállításokban – az eredmény csak a készüléken van.",nodb:"Most nincs kapcsolat a ranglistával – az eredmény a készüléken van, kapcsolatkor automatikusan feltöltődik.",
    err:"A feltöltés nem sikerült – kapcsolatkor újrapróbálom. Az eredmény a készüléken megvan."}[st]||"";
    n.textContent=head+" "+t;n.classList.toggle("warn",/nonick|nodb|err|rankoff|offline/.test(st));}
  put("pending");var p=LB.push();if(p&&p.then)p.then(function(st){st=st||"same";if(st==="ok"&&cur<=prev)st="same";put(st);});else put("same");}
function renderReview(rv,items){if(!items.length){rv.classList.add("hide");return;}rv.classList.remove("hide");rv.innerHTML="";
  var h=document.createElement("div");h.className="rq";h.textContent="Átismételni ("+items.length+"):";rv.appendChild(h);
  items.forEach(function(m){var it=document.createElement("div");it.className="item";
    [["rq",m.t],["rb","A te válaszod: "+m.y],["rg","Helyes: "+m.r],["",m.w||""],["rf","Tananyag: "+(m.f||"")]].forEach(function(x){var d=document.createElement("div");d.className=x[0];d.textContent=x[1];it.appendChild(d);});
    rv.appendChild(it);});}
function weakest(){var w=null,wr=0;Object.keys(store.topics).forEach(function(k){var t=store.topics[k],n=t.ok+t.bad;if(n>=2&&t.bad>0){var r=t.bad/n;if(r>wr){wr=r;w=k;}}});return w;}
function renderStats(){var parts=[];
  if(store.best)parts.push("Legjobb kvíz: <strong>"+fmt(store.best)+" pont</strong>");
  var w=weakest();if(w)parts.push("Leggyengébb téma: <strong>"+w+"</strong>");
  if(store.simBest!=null)parts.push("Legjobb tűzfeladat: <strong>"+store.simBest+" hiba</strong>"+(store.simTime?" · legjobb idő <strong>"+clkFmt(store.simTime)+"</strong>":""));
  if(store.hgBest!=null)parts.push("Raktár: <strong>"+fmt(store.hgBest)+" pont</strong>");
  if(store.terBest!=null)parts.push("Terepjárás: <strong>"+store.terBest+" / 8</strong>");
  if(store.ddBest!=null)parts.push("Lőszertároló: <strong>"+store.ddBest+" hiba</strong>");
  $("bestStats").innerHTML=parts.length?parts.join("<br>"):"Még nincs mentett eredményed.";
  var B={start:store.best?fmt(store.best)+" p":"",sim:store.simBest!=null?store.simBest+" hiba":"",hangar:store.hgBest!=null?fmt(store.hgBest)+" p":"",
    ter:store.terBest!=null?store.terBest+" / 8":"",dd:store.ddBest!=null?store.ddBest+" hiba":"",htd:store.htdBest!=null?store.htdBest+"%":"",kis:window.KIS?Object.keys(store.kisRead||{}).length+" / "+KIS.length:"",rank:LB&&LB.total()?fmt(LB.total())+" p":"",set:"",share:"",daily:store.dstreak&&store.dlast&&(store.dlast===dayStr(0)||store.dlast===dayStr(-1))?store.dstreak+" napos sorozat":"",stats:rankOf(LB.total()).n+((store.pDay===dayStr(0)||store.pDay===dayStr(-1))&&store.pStreak>1?" · "+store.pStreak+" napos sorozat":""),cards:""};
  Array.prototype.forEach.call(document.querySelectorAll(".mbest"),function(n){var v=B[n.dataset.best]||"";n.textContent=v&&(n.dataset.best==="kis"?"Olvasva "+v:n.dataset.best==="rank"?"Össz. "+v:/^(daily|stats|cards)$/.test(n.dataset.best)?v:"Legjobb "+v);});}
$("startBtn").addEventListener("click",function(){newGame();});$("againBtn").addEventListener("click",function(){var a=window.__again;if(a)a();else newGame();});

/* kilépés */
function openExit(){var c=curSec();$("exitText").textContent=c==="sim"?"A tűzfeladat állása elvész.":c==="game"?(S&&S.mode==="normal"&&S.score>0?"Az eddigi "+fmt(S.score)+" pontod megmarad, mintha megálltál volna.":"Az eddigi állásod elvész."):c==="hangar"&&HG.score>0?"A már kiadott igénylések "+fmt(HG.score)+" pontja megmarad.":"A játék állása elvész, és visszajutsz a főmenübe.";$("exitModal").classList.remove("hide");$("exitNo").focus();}
function closeExit(){$("exitModal").classList.add("hide");pendingGo=null;}
$("exitNo").addEventListener("click",closeExit);
$("exitYes").addEventListener("click",function(){var t=pendingGo||"home",c=curSec(),ch=false;
  if(c==="game"&&S&&S.mode==="normal"&&S.score>0){if(S.score>(store.best||0))store.best=S.score;store.games=(store.games||0)+1;ch=true;}
  if(c==="hangar"&&HG.score>0&&(store.hgBest==null||HG.score>store.hgBest)){store.hgBest=HG.score;ch=true;}
  if(ch){save(store);LB.push();}$("exitModal").classList.add("hide");pendingGo=null;S=null;SIM.run++;TER.run++;HG.run++;$("sim").classList.add("hide");route(t);});
$("exitModal").addEventListener("click",function(e){if(e.target===this)closeExit();});
document.addEventListener("keydown",function(e){
  if(!$("exitModal").classList.contains("hide")){if(e.key==="Escape")closeExit();return;}
  if($("game").classList.contains("hide")||!S)return;
  var k=e.key.toLowerCase(),pos={a:0,b:1,c:2,"1":0,"2":1,"3":2}[k];
  if(pos!==undefined)answer(pos);
  else if((k==="enter"||k===" ")&&!$("nextBtn").classList.contains("hide")&&document.activeElement!==$("nextBtn")){e.preventDefault();$("nextBtn").click();}
});

/* ===== TŰZFELADAT ===== */
/* röntgen-kezelők: ülő és álló emberalak, átlátszó fehér körvonallal */
var CREST_SRC="data:image/webp;base64,UklGRppLAABXRUJQVlA4WAoAAAAQAAAAxwAA7AAAQUxQSHYIAAABP8egkSRFV/3kXzODgYjI4W1+2OyZchcm72fHJOfydfacEozcto3kxpp95v8P7t7THCP6PwFKox3D4veK1d7rmBFDwj40xhkMcEGwjisC2twgoMVNAmrukIDMVrUmQUqfGltEUjNs3dZ27M22jut+grrDdl+rzWfbtq1t/QLbxqb52jbqNk3tNiiS1Gme3Nex0eDJg+v+PCJiAhg+sxmrIlU/b0ak0qG3m8lLjh8HCLIJREY0iLGa2g1UcsKSJlfEumFpWRXRmiVlVchNB7cMrli97+aOoO4TDBvkYQRm7BrOHsHVw+JXL841hnxOW2uuSsD8Fmr1Qre05/EDV07Jt284QFVKw43okVwp0fbnFzRRxUOVCuMSkWIJIPbPgNO7Nw0JcHZu7bGrroujc9PurQacnduVj2GUGo1GI036cVdOFQe5QhoXI3AEgqLJGGXfhekTGevFvmFK/RvOZIamI2vLAofB3eeHG71Gw2s6jjrzmFS5WrcFRiMJPCYxVvdGgHBhXW8GiE27mgzK954KgTCCmPyzrqOBhh2RxmSPIA8TGPPAmQBWXNfT9I3nopE+sbezi7T1CB4hMMob7302wwYvfc9EUtsezmbw2k9ORYCYs9BOrVGX4vNWMnyei4RXaGlFw5RKJB1T14DA4TnTCAlHLC0DCHHJm5sjaV++RMyZT+qHS0zbDJR4+XDzmnKSXkwoGaBM8t+w0gFQ6pnZkyiEYuIKUBHw5OsxoNQDIkLkyWdWzMzl5umg1Ft9DfLSNlI/xBltRFqnJh/OpgIxTz/IKYqhMOSoCAjmTIhFAGhbSkFsLhUFVAxCnHt9MSC2LgEVARiC3IUAaCkVhdVzYygG85ojxXCIoqjC8D8eYzEQzGgqBIjnLJl9LUEFYELz7JUUwtxxqBgIVAz+f8ksFAOz+3ghsOkoBpeqMLgwFEiFotC5DReDU7uxCwEZRdGF4d9UXRiyYiBRLgYx620vBubUoWIAKhUFXBj+b8mgorC1sxAY9vWGIgAEjAvBpU2FoWswKwgbexSLQXmIgigVhf+u6sJQKgjZ+d2EImB62ymKKgz/olRR6NqGCoF692AXAVQi9T2cSX6x+RCGmHoO/bf2ZTGw9VSWdtDxJAYOnCOmnS97HmDOdKKkk6bNQXI4uDXtzO4v/YPcEM+apPMzf+0TGNrPyAmHBhDDbthNwsVw/hkwENV5Szk41czAb++RGTZuPE2y59l9vxhgeCElm0snBgZKI5ieXemmp4+ZUR7cbScanB1iZKPzwknmMLQfaQTkh3uUan17Y2C0Tz6lmGQh/0OrGaU18ORg5gSzOrai0SAe3KSYYMTbGAOcuRw5uWK2Y7/E6Ev51NMhuYw2tzBmX2gnvXVhAyEfi851Obliadc5xizRKyVWLJ2+UcrHQsjv7ZbTCt3XJ3lMhCfuJa0deh8jG2Lsym/qwUml9tOKVFJr7xZJveZNRCpbvvmoYjpFvagFVYitHaRT1JlXU2lz4RA4laS7pqAKEYZuP1hKpVzbfmVRaevJbx0JTiIH7ukYD8KNPy+TRjq+2YHKG929Tk4ienYwHhD4zFE5fTJf+/nJUeP0/q5ICl+3EDGu4vmPhZg89rLVeJwQbziYOXHkiS+YwPiLLx9QTBqL1hmuApru+M2AnDDGGFVDSQ/tVUyYGK6cRqAaMw9eJGXtNxFVFSGf/d22mKVLeMtVUVSp3vQCK1XkVW/MTJWGOP8tzVaiOKyebVULZtUsElV+4QupZrNkuZNE+YSXTUdVpDBtuVGK6IYFFlUdc0XSMzBxVRDVLZjTaqUGpRBdbZR45StJzTjvCmpQan3h9BiSIuqGeVHVR2DWs6WUMM9/Ea4FxNKZxITIs3fOomavXGIlQ551PduqETFpYZOVCFH6YaBWCJ7Vpqg0IP/9t6OoWTOvlSwJXP7zN3upbU3BCeDmFSVqW+KGRajxsfJZ1LrjxGk0fOVzX5RZNYZs57HB4dc9x6LmJaZMQA0tLvrc1BhqD3nhGuQGZlY8R6YeWjObsBqWNaNkqS5gO+JGZdwWqJsCYTckodWzY10BpIYUX/pe6qkBEdyAgr/0LlRHQEhYjUfhyqmmvhoZNxznLqM6A9hENxS5Za4Q9VaAKDUU4svaCNRfA90X1UACc9/RElWHQOzcGXDDENdcE6nTZpDGadxC/Rb4Im4MLJyC6hcRdh2gESpOW9Na14DzPQG53slNL5sdA/W9RLhIiPWOq18dqPeOdG4oU9+NZrTkqneXdl+4CK5bBog0yNh+iKA6FQP7T2Y0SHPh+L6yYj2yNLi1/bwaBWR0dJaox4H963cSaJwGde4nuL7YDLRvO0ODNX17+qNdT6I4tG4Him4sWOzdilw3jAa3tJ8B03hF/4V+Qp1wxsENO8loyIaBTX0o1gE7DG1pP4PcmCDAQC/YNeYYOPCx6WSBxh3Ejo39hJpyzChv2gFBNPijG3dGu2YcA4PrN+wgiEYvDW3Y51AzUr7h5vtOkYQOnNt2mOAasAPrb77/MJmTAMPJ9s05xCpzDJzY8uBhgknGGNj99GGEq8gxo/zE3V0IJwSG3h2PdaHoKnEMDK5/ascgRJOWCjS/6NeHu0JVGMLhf3x8MQQSVJmY/ZG/DwmPV0Ty0x9bDFkgTZXBgjt7kD0ekUznN/3uMQiBdJXo3LZxELti0SUdu/2W9WUURNJK7FnbQxZdEceM7rv/1gESyWtxvP2BU2SugB3O3vKPdgiYJA6sX9deluLojIjr/nwjZJhEtrj4+I0bEB7BlsjX33TfYTJyElqia21HJyFaYBPY9POPLwKJ1JbYc8fWAULEIdDz4CtaQCLBjeKee9eWmyCufWrdoxBEqovu+x95V9i89tEDkIl0NxknVujIORQidR9WUDgg/kIAAFCoAJ0BKsgA7QA+QRqJQ6KhoRqs/nQoBAS0AGeTN24PrR3R+n/v37g+1Jan7t+K/yf+anbP1f5gfN/+5+8X5zf6b1Q/rH/o+4F+uX7Aeu76qv3d9Qn7Of9v/Me8X/0vV3/YvUA/pX+V/9HYj/5T/v+wV+2fpyfuL8Jn9p/4/7Y/Al+yH/v9gD//+oB/9tXB35fhvyN8yfHT8J/hP3R9/j7fwX9af/R6D/zj8gftPuI+Zv853i/Mr/e9QL2t/uvzJ9xH5nsK9h/0n7Q+wL7W/Xf+T/lf3h9DDUO8UewB/Qv7N/t/zm/xvyx/1v+j4n35n/qewD/Uv8b/y/85+7nyv/4f/y/3vnT+sv/X/tfyo+wX+ef2//jftF/7v81///rw9pH7uf+z3ef2bEnBCw+zQKyB4na9/HCi1UsRMwFkZIn2ZSQYZGXiIzmN4157fN40ad03MNvUMKF1ygM4jY3BpCno5wxj0Bt5tLvk6LTKmkKLbvK1/9s4OfiqHC99oJW5ABqZGYLLTcJ2aPEHD9NCDOrO9SaY//nGCt5sK/BxvNdaR2phCrUKqlrbGcK31yU7e2jBleb2esha1Sybg/8AB5XlDA8vf4b4EfrmUuI5ZhNQY5KQpNeKsYjpRumyc1wTbFXGPFq532WFE6zFtqTYhL2vjRDioSUAJ0fDz3O5ODHgsxfS4id431nVfrjsU+wKRdFrUeiXqD7umtCtNLvBTsl+iex4PLbp7kcvP1tQ97PdIPKkXGdG8/JBNJUQk4RqKoeO1AQzat4f7NjAPFU4Fz4DCye/Nveuj/ZwUCT31lRWKjn3hAG2UH/bszI2/JtjIYWDhZS++9rtOM+7MO+FH2ZkrTrCkN7Bx/+r7oCO6UuOrSF72p1sSbycIOVaadu4rEu6LwHLPcdO0UB7pIbCf0oeUFASob9qQeHCQGiqYU47UEr0xOATQeiNS284o0UQ5sVv54nE1i18YemAQwLxLV1lhsKwTbDNH2a/TdFW6j2LqQ8+sDSWCkPL10mEdiGpLmKqhz7azLSL+f5IG8nf3iIwprfPsvgU+RBIZze/zSfOAeFVTT285vs24pPgfG+otDJatYCUNOnXTobbEGLpam/64XvlqaLUG92GLTXWA/nYpc8UXesQljK7J7usnT7Vw8rh+JG5TeVTh5gL2LVN+Ngw7VzqOUObSH2FxVh65WA1w4pePKsZT9gvDK6fG3uafzNIaLWOHnSg/kAN+86gxCc/5qL843WPQg5YRMKy4tUC2Qlld6xS3Bc66bLcjOr5LOpwlsRzpeYAlo5darTNgY1Sf55230NR3moF2jggvfJE6qizy9mMe/nv2+PY56UesJmnMEbc14A7u5hunBD5pyBtiTftnwcOImctTrL8Ku45sNUROeYAu5vN0FuVaheEdaC4llN3OXoTHb6XYXvi5zyHCIl76Q5o84wp5ttdtFl3pbOUyzy6/b0na7cuAb8eXy6P7ku/VP9e+sSGmHhAiSzybL97iXZCN0DAlBy663lyKMS53NDWAxETXDbM82SH/uxVFM7Cp9XKYrllIr8V6BKHYovzzSFabIhO5a6B6T5eGZhVLK2Uf1UUIt++HmdOPRqhpcOiD0TD9C9njBqT6PuPr2pHX4loIIvdwvK2PETMn7nvsgVMvYVTG0NyZZEEYURYttIvmyZL//NzlKOC2kOoprShBNxsSR0hZ1Ly9qRUFVHA9R+lKwbvKBXXvCFIIK8yB1s1BkHZfB2qcSTgAwqgSx3Aemfe3fRGuxhS42/BlAKrs0unDl2Z40G3/zPdXi+jOX/6gl4p0hAAAP71aH6Qmv66EDWQTdkU1lNK73Qt9SN1cQZQyJgSLa0bX7SKFt5sjWj9v739eetKRwzCDOGz2wgrrrVncZOjCZq+ZwHIMFYefI8uyXTQYko/gNP6Q5fvjfAqfx6WzzB+BwExO9kN13adXauICFBGG7q2M7NkKlupIYxNmjdmt7nF+IJliDTYET7xONfnGQ3IqQHs/eocOEnjnAdP/cp2Rgy0UEjyU2CkdV0ercewvxZNohrLI2BvHQXOPv1TiLllXdu8Hq7nxCVXPyr/F2hI07kMHChr2cnBGTSqOO3ri4Q+77qLTxMWO6NFl1pLop2tquV4h+o/Fqyrdq1QGCdGwHEw5jeEuYEKbisY/6tR2k5laosJ63XeLSci9UA1wJPB7M1/TS7JgGbx1HB+9s8x0vMHqoKrrkJgqNaTOMUfnDxSXVIIZnP6z1W4n3o/a5/Zu8oawUuszbcK2dCplzuuQOmzfwZ5IIB+Z95Irpi3N8N7UWC+u6RezWkFu3rpgPuq4qrHz2UrAXyrxnO8BHiKHmAvHWQSkaHSRITGvyUYMuiLvP2SEgJu0Xb5ayN/daUwuJC8A40TqF+9xdplJDAdrdmfjgQwQhJDZ39u45XwwVlE+503hJOgcXvOS40jUK53JS7SXsNjkP9Uof/ayBErfiafZBAHr+Y2WLXAMBFTRLiKUy96HNpQcvtk6REdkACgAEAzqKYggHwFtDTroJRnsYtq2vRwSR4jaZJJtaOQa19wpUjzWM++K2S5FFs0TbDKTcGQNWO4L076sSlUsUyfBVw16aQelzKwR8dv4XwbmIwP3CJnUfwzYBcU1tPhfXW+pSJaAvN3g0INwq8tzXMDFSazODu4RB+7KYx5MkNzrP7aVvLvrpUd33n4sP77OSMU7KkOXYFX7laX8r1a8m7ZNWnH0VBYauAZBgCM/H6byLD+6pLBBgIjwHDJcfA3zr2hfuqTKH8E/WSb+yOrK8uJ4Mj76txxV1iPP5H7MSco7mCKGnpz9bsHTSJmU+7+V2hIsAjth71LvMbxCLRHkFcYUw7W8pAlfIrE6oipva9mS3QK3f9TYLUarTBFLzOw+6RIB8Mc1XopMria+xjEr30PRuLElUFwvKPdqu1xLATTMSnq/dDE3qE037i1YwvHuyvCByDjIpSssGSr+fjhYdukkkMDgxfgrjiERm7dSKNdHmxOEnzV2G5rj+v694kXmb3yMfxOqgNtJZJrW6OadYt+RXq9FkkAVJtwQjoeF7hn2c+1NKXeb7ykBDUqpfYNcbzA1bO91+PEratZTeOskIYyOEIaRaMcyJxkkc0fiKeiHCPtQdaS8yGAPNKl/TNC2gZ8Yb5XVHeXXQvrT8IKcDC2d22CsUVIMRkdxKCUb7CuieWiOiTTw+GJVHYOPxeWPy/TRPxzFUhdmNKMVONlnAlhmygk6LM/2TwhOVlg+0CkBnXHVFgrfdLAWnPaKAfigYw7XtPBEo91Ta1/GOmP67L4Xj+mDTMG2ZaKtdk0dJac1JcFEKeN1/khKnAGIsPnp//JqAn97UdE4hDf/vFk5z8f/dtN/OsH9K/xiLtrTl+xXoBk9AHo1zwkrfO9bHE0t2tk8Od2LxgxyLB9lLEbwqyaQ5cM+rs27Juzgjz333ePWJOF1EFqjOO7Udrmv4nk/x2skioF02CMXBfmEPahyOamuQruvBYHGLkjI8X/b0uZsGBkdJ+Cl6G8RkBim56/PvfUu3h11yDUAxUHl0KJdoiiPefivEOhSj6on03EC/VAfQI+t5+TmBwCbB2TdjBGl2wWNaq2P9/j77EeCla0q4Kky04uU9y6ZVEYU144QTt9PHckXkIbNe166bJ1LdHAii6vU7A3ECrsAvpXbb4inOxOQiW4Iti2eza+H0lUWcc5lMjlIkiIQURM0u00DjLlUOAEIBLh+OFEJUwlqXuvQA6MGMfHoJljBhesPg8jbz8KCWfT1MeOrqLHqTitrfgJmKeLLW3mnN4xALwQmBbaDIzsj7SQgXCdwKsX0QAPjsAJdTHRWB9nieHSiolw4worwF+hUaZ5y4QtQQzSv4HYQ3UW/nSYKsoexc+SR2GTLtLgU3T01hvo9mfbcVJ04ieq7/GT9e0TqMDDfs0e8RJlq3rzvz1VOfyhjE+gTPUIhc5ZjvoY0DAtTD2U5vD5bZbQP3iLLYbyquzj3vlcdvVtGNNn2B07iDaaTOvFThKKC8ashEjfn9+FbIVNZsXMFV7CZuOfpveNsh30NE37xevhFADs/kcPydI63KIeD+GQ60wqI1u8gqSDvV3+jEwspzOSB4qxxgZePBW8hlAiuO0cjyz4djvhuxPYD7xOzn1tyHoypxQzuRtdQXiLCK5gKTGw/Hx6FrnBFNmqesRBpMTQIlzVLTLcJyn3s38nu4MTYa30xZYHqR/std6YCFxr4nd37jYegZBf/ShjcYinkDXg2vrrFMs4Gu49EAyYyIB1KMNAjFJmS7mpJg3f41Kch8FNQJdo85vaB4D70+b0b8VgnpnhbYjWaP/qqkUgL4NC6HJ9c40dpWhCn706MTVIBNJSBN0mXZmlTqXnLi3IAGbVxxlOxKJ5YG6hqatrasd4QSmAIEcmllNJWQdGkQSxS3KdXvIFDbP/yplMeRBxCGGUY7dlJ0GqVcnVLzkiVv8eYAr6JxPQ6VjwsLGL9mOUqIrwDPgb2WeVF95MhCcZBOGJIvGjKpll/zMKpeU3HPzwLkoMWPXUZGayz68bwsME0c9yoJ8ynmDKDWivlGqlTQ6oTmTSqnlS5nglwnKRRq2pzmE695xsSkEYPOSV9t9fKwt/8PzujKSY90IBLGrs4jB3eHS8IObVHdQ8xt61cDNm3ZmCUw8ju/qrBfAdspDG1EJbMrUrNWRG0Lpjh8xVi4D6hF/lNBsVFvb36FPciLKFbkDFVnHbD5I31FO1kaCdGjCoRhQXQGSFw2hR7ZuQoLU3nc6PtyXMjDbNvPFhTvcg/N1YWvPCh/PSTm16pVi3zFrcDtJHgpMJ1tMa95zjNG3RO/F5I/4M2+s/raQq2L+qRGbuV2UPlV61B6kGgJ/xK6z225DKloZJdF68tCTMbXRBjgh/Zv6ss6/h+OeXOuiknwa6ZctBMPS3RLK5YSEupcq+fCAN+5FolirClrANoRi1oori8kzJAEOzsSvOTS0XSsyUvKefv4fmuPBKHc1YSBnzJReyylgpIcYS0q9RQ+noBg6SzWFsFXr413aftewrVT7/FkrGruExJw7hXag7YEqyH6jR465OHUTofXOMZkECQaotlj5WsnumGstxuy6glJMNX71KEeUav0/zsg0jPnFR0yGbWmmmXFd6WBrXJsxuvD92mOLxU4HIVXAlRY9hcph3/8dLke0UIk3nm42BmH598sQ5Kd76QjKyhW4wk16gR00RF0oVx/i068ojeaJH/uXVZ/ZKwuQFdJbeiyTsjFpqiJjV0oWY2AlaN49zkvIO0tgTFD1FpfwIZcZRtias5FtNKgbhADegx7v46TXoKnWU/P1n5GBMVJVc1g0Om9t4tGecOcUrubnVBAdvogMJtBY/c5CcWgi9rkPtdD7nAoovq1hP6XjBXw7TVE+Z2OylBpuVfZ0JrcWtdgzef/IlXt8Xa/DV2XwzJ23y7Pr/5OQlsVl2/J3A+5dgduhxwwm+hsDklRJ3I6C2H0m90Agdq+tkTBKOO0N+D2kaivZQZFGC+HAd49GDZ9pHbfOm8p7xBbNR2ue5qZR/c8puH7BP/hln1xbf+eIQL79rb9Jmz055f10G6qAyil6XZntj207nYdESxuY0s2BldLbCrlUVmAn9pjlhEi5znHqODHVqhW3+wjieFMQIxBeSj2siCHM6EvXjbgFiYb3HRR+/fQlmhgP+EO+cAFNEPXpBnDFEQX1TH5KF5rSB59+9uwaV0vHkzF+yn6RvyPgAN0jh+mFgbVgio0N2SOpT5UCkNkOvTY6b3iKPiaxDWcTGSvoAQ/D//SQGUyPehFuP6SaJgVzeTYzp5Ie6AULk6z4mlLbabFC550HVwUlQSlCfXn5a/BLE7z8mjQRq6gwBv9E6WT6bIZUZVvwwb0lATGaEFM75mbe9Z4zGT666j64LiWfM6M7+32jSadNlMt7R07Ju+uvVsuzIBl7RwcRmeMh4J7/Y2mUgjsOuJUwZR1B9R2ehwVqgRLie9rMyc+w350A8+AZeZluBnlGTO3apXlNEp9JfN2Sf3wNcG0xL+jfv0p901LVOgo86tlbP9X6lWOHs1i412xTEdH3wZO1eYI4SbisP0wCxR8T+W0E1j05a/hqPN1uXHQCdz6bvsQxIHao3BiMI3515rPB8RyEi0QOL53lyz/n+UUsdoDD0ayIxrLesggVMZoNKKgBLiP3NtX9FwB2Y6arBkuVV1OnU69uqFLdQ6pmYCGh+BoegisXbcp+rMeHAlqVW7M54EM9T50sC1o90I3+8w+/gCQuq2SOkVTVSNYVQgH55kOGWEuqtJ7nHfC1jP/Y/kifO1cLGZmpXYugCgPK4dhR5LpZDrd0dJzReElXf3ElT+L4FnkUAhN2sK2jLkIfrHoFJYJXMxX7BBbTYOIzT6OPI+8hMCrFlsf8FUK1f1NUJ7WXJ8y8Cy6PQsQ/uYzRR8NmVn9cBLPWEcbmP3esOxgFFc+ylgCmdUgo7XV98gcwD45RW63UKzwqZgV1qtenF3wASxcuqO5L8S6aV4cUQCwyhJ7/R3EpSyD23PotBMwyEBokLXvpeGbLxYVZtisG8LikzNv9ocnQyOvaP0a+MyGH4yN6SU769xwE+R3LZ8P/ssiiYkMfqQEtLg+v99/suMuKAfIO/5U8yliJZyZCzyK/UjGpX74CUBxRYuzwGuXoVR0EvXxp+fBxgP5Ls19LM+qoQYonW4Oz0T1gB09pUKg9SETngCAepZyAgWk5H6Hg0zI46/U70C7kFVT5ePCoMiKy4WsdQpZ1V/yO+n0UV8sMyxrL8weVGi/gm1KYJ7Dutk8PIwbStL4db+8wdk3KJOlQsx2yUc5ETyecP5k933aAa4GRv+eIz5RaHHlgfBbw2+lCTJX8QWT3gOZWDo3LHd4oCXwB7UI1qWOTE3FQJlRCjQDvoC6Q/KfXVR7tqWR6G5z23cRQERZmb5kn9e+6k1GmjodzrSAjW+gfqZ/YAIGqhpSXl7uo5QRBM2Q5w2RfHJoOH1uJvHcvfRQ+a/DCPzP9tCSFfeKKQvqVSRI1y6mM+ofjQMK1dCaSQWPO8+MdyFJIm4cLLyDOXJReR/mipl5lM+i/BaXraASAOn+LLbOS/zVnZG70XuS8eBRbOmllQHuQSBPg6FPZbCGTMZ3eZhOb56htEY1oVsMkxHHUvhomLPigeZ7gnvbU8DBT/026WNx6FPXb1jN8Cf98iA2xgn2AKwGGiSGXYL0OIDyYvw082cpSKIPcj2NKiSPmyarq1ma54wf1eWTkTdFz0OhN2CU2CdnBT5TJHjZZnSv9DRZgwdGarVV8Jpo57GTnDxDNZEOouetRHbdbTeAiiOZ8MuEEYwU49FxdNVc/pQatQ75vUMapAPIY3B+Y4vbTKTXt/g48qaGEwAD0vzkq+7bXU+rBv+C7oMMq8/6gg48mr2G2Q7eDiMRAX0UNLXex07oUyVfyL7N7cRd37kleCpUbrUfCMoI1WMsH2gi51zrU20lJGmzhEGOmQqk62CMiuNVpj6ka5UPr7bAPaAuY0JCdfcwUPzedYiJeHNJOfc9ABW6zmyoOFoS4T7cKsLuler4S/4TROqv5eKAoq9WYltjyUhuOy59tRKbCvhV6DXHsyJFDbXgW4Lx9ZCVCZ4tPVrK2kArk/fZnuBYRDOUVXtdi5SChTynr/8YO37kFAuC9SPCkIQExh3auuylQc0xV/VFhVBqpw39xhM0G+KVE0lpgvdntpRn8+8yDqftcGWUCkqCUrbFBLInFMhPsqTepnGegyfTpnrNNYP/vO/nW3f59sLM/N4tJWjDavKPaE66LQN97BGQSxH3X5p6C5ZWY3aKVQM24v4sDtRnEMunug+BykT2z/OJlRUCZhG4EJ8C0IPGoBJmENfJenVZ/QCwqYC5Aa2WVs+N1isuhX/0+mBV0W01pZmJ5UUWu5AvIN6xBfJ401InYrJHsuQPIPlNqai9jbMLeWbTgYkYwP3bP8n4+i2seLFGldoEcXW97usciGO5/P+f6RGQIJbRyXCixfrHdcfTcA3Db5WteNXt9zBEa9nX7tqNHYSziWW9uEaFPJ/MpOtmcq1TBrgZBE5j+K3yigFaSefnDZZ50A/s821RdJnkIcPO3xVHXgjLxtGp6QIvbYx9z8JhFXzLm2rxvxUMTuVNmuBwvUI47TgQVFAuCZGFT/3Q1JRPyc8TYMd3DCRokusgmL3/Vt81MEsJDk7ast/F03WxznHD6nGrv6/K7J8AyDlgzZgD3Q8+Ecr+jj8JJI9xEzkfogbGeXXHLQTxWGVJBIXGggVn1jB/fxjm3fablulquxOUYHSDzfyd0WybVwTmkb6jpu2jjqV56J5UWnWq2qhF9hp9xRTKAsg0U2Kr/a0l8VPwJy4fFdRPXbdrOOuYtYk/1IhblrcR5Ic0rwO2YL5NsF84EAZreYIVgwWNS2yqS6CQP8WgnQHC3GfUYIh2cgwxBvON5iei+6imo/FRN3wdLgHRECh6/zklzDHZJbXrbBlKMU4rOFQ5F2ja71t+21zW9PMHlIuXfSTVXBblFdSoVbcpbEnIuEuolI7vj4IgWGbzs43J6HVDMb71IIqB++R3YaooUr2i7ZGr+FZVpTFRbXM7cK556ztx8LwYOH+ZWeaZ30I8QOmku1sDPBNUE/9ojE1fQPpk/2WoeaUAUQ1s3/UzOm/nnOhfPVTzn3Xx5JM8cqZCv2a8oRr+mVN4SOeGoZ4yZyah+5ZmVDJmHjBbGjdLseI1aweK1FXSpOcBH0uDRTUoZPs2Tut0/HrDWlWjhiW1m8E3en9hPGDMuEfXxk5kkuuvUbaXM1Nni58wZhZY1tVdp9uAA0km53WH8xjtRWgLhiuGwazwfBu5yYLh5mBRLjbGTf2k45TYz262DytVQE1dI0Z3K6907j8ZB4BXApmVt+gMjUvdNL1evgrxh/LgKEp+3LTTpOUGLeUnlpW90FQeIF0XaRw0nfMFP//wZfz4TXFYtfXoj2Tsmi4TNpQZwksSUZp3UCuHIsVDmuyUMeuZRHazltwWVMGo4wisoBNKQGPwzfIlTMh/FQggVFtv0kQU227fqDJOnry7pta/BvwSf9JUl0v0LE3fM62wWaQHzSigW6D060qidU9f1zMfar0dZVPmrBJDMsJRVbZFGmNyPm0+RaB/zjQGQXF5Fw1QnvgwKGgx4tgeDLG666xWB+17qD8ANjhg/C+LbMjz9j+IHbMJX4UdyRi0Q1WcUuPrmy2IKul/pA0fBN3U4t734U2k/IDiuENBRC25nui/rGQNh/3+lrqTjrALZ/Wud4/TYs3XynWRjsWojQ4iUyxFn7GmfBGPW6IhrLvRU4fkXyjSUsi/rLXXoGro//ZuQH4/ifqd1pWPfgCoDf5OYRuNUooiYo7m2JYHzcQw87e2rDT+DBk8uYo/vhPPdRr9wNOVwcIDNCr/rXYy5D1+k+aXBERAs6sDCCVGHpUR3lmXM0nPK3hwYaWKOvivTWFX8robvMvHTrIkwP3lX/liRrnKY7E4g78EcZ6gPRPzgrnpliEINYRSH7C7wgVm+K4stfga8BuBYIyPJGh+GirR3V2UWHXM3oXjlDu6RBFpaUVdbetslxX0xfu0RIBMr1gVQgwBhvys8hhlNc/PsNtG1ziKHfzbg1qFD4iBBjcf3SfUioWU92V/KsWk31pIdXhXMqkONh4cXlMiaZGwPopEhXLK7/Gd3gcr/OYSAGYQdCiFt3fCs5fOrPMnpig2YswOyB/86DfsvPbetCDMt67/IU1cvhvD9X7DlX0ZOOzd4oSKyjF/tdOMm3Ojcpbq8lczd6gOBM0hbxXeABPwRI5iu+QLzv4MKqF1Cy+pozmLWpslyvWeQbPtaeT/jlyT89cPe7C2DK7culhRs2RQ2o7w05U3ek3iV1ZJ4ysfBcHz7ZQGky6N6AA5P0LjiTrOTHz6uqTe50/DJAyqKIHY2wwmvGAaC/MA/RJVfc+qj20ZXM194a5k2HWovocX+6pP0RBo5TscckdEmk9vO44aBTa20Bn4gDNdWvldROLnfY4S7rVp/uCHdQZErcedwjGtGGkupjr//O6MdovrgiPJWHDxz5v08z/CVX4+kVlH0VxBByFjjdKMvf9cBmteXqsv0xTuH1pTe0D0/nC3k73C+umBb3T0aUfjhkrs2AjGhyOq8gTjojMGjjsfrqpmDjcqWUpzCesX4+0n0lbg3YrXQSNrLyl9cKTut9Kd4jmSxAzviLn2ULxXt0wVHFNS9IeOXG22LaLAMKE6WwjkeSW3xejmYkvqVRY5z8Fm7SPwGeX3DQy4swcaKiwSmAeJ55izzzwOcJ6BB52elZjLKxuNjn0+0MEvtTb9CYxh5nuKyu67OS12QIWD5if6ZocSSIsd4Cd0P/bAAC3/OwVvifpSBcYlbzXRQcvIfXGtYNmRmhhxZ+6yczrGApbkKDVvJeUeOYwCYtFrz/qYvGhKRUKzgXXqcJXRQMwVk+U7bCAfcRKVKu7+k2MsF9puQGLJUYN5PopMSK6iNIdyk8XxlgWMHeTPnVvWsi5prujPn7FwztYa15PNwQG6G+qnkxMfMd4ZnssklwhveFVVJP733flXcY/U51LO8+WLsSOaMLgQuZE14XKplqEzCho7CYAWugKvtjKyAeugCTxlB6lzw0DELoadE6ebmfApJ5cb/H5sXQJkT00fIM7hOZASmgwoOXBh6/LAGUPlyzuwh4/2HwAAfrJuRF4uVLgW9e0Egbin8QhlQd1aOGPKsoiNe4Bsnsi3TukccrjqbAqgh16vciNU4zcMlSx6iaVZLvvt2PHkIGRzhPX+c6PBVlJsA0a6vp1WZF3QmJ9H+t5g3rcM82Evin1B9yE5sBfpMbTuB7GnV95gH8tnq/7fAY/S2oHYIcbGJ+v0FdEvbeNZIifVXdy7bqawvmBvxM8qBCVeebz2peeGtnyyvaubPrlXC40JLDKoBx54I0eQWQR5oNVPCnoVOrHgGfHs//91Z3ccv8URSHt36ZNovAthvtpFOoM/AJyfLpCixI4wWKLuGyqacARyQcDoJUJ40mg47sb1AyS83YiXsbY4yCcZpIOh1IZmQMCk2iW2dVpl4hOE3y2onehCFHZ0WZRETi0XPHvRSFMppakBr0PAjJq7BZtCp4a/sCVup3lOCY9VyhKCmV5uO65H6z/PMnDfPCe4yS3+PfrgCYWLiOu/qqkXiyPO2keOchRC4fo5Dze1GluIKbQJn0slNpeS/PsqoZBimSUUkxil0kUl3uWibOWs4kUvjS9Iagrt6dDYoI3Rdd6c6+CldnrO7MgObSo8B7Y5tYzRHpvqRFckunkkhkRSg04WFlJwfRgeTpMNeZP+fFmgRINwWeClbM9VDY6AguiNrHr/HkhcX90pScJ9fVw4Ym4r3D5IYVe12ifGerJjYX17CNrJnCZHuSJLNnC4R/Cq2x3FeAf2f4CCm2ljcep6A1tbnT9qTs0g3AR38/vTRZAmL9ruvZ1SOc3xYm/7CaGsxftMLilcJmqmCZc6vFJuVsEf3z24fMceK1wtxdFJx0gPPsV/Q5LPipy/7j9nDJSSyyeez3S45uR+8IhbwkHy9Yenm/WxQ8O5Vn8aoG2+6n5Pomt/1oF45pOTqABGRjS86VgXV7z0LPcRbKk0ySBiYpYebSDJhGfEZvSyy0knRgnKZU99RWu8/JILbIIFLnVymdFy3mxCwZGjOD0Bbvlo/kVdo9q0WXl69K0uzT6Rgvjqhvt+4lynR68G0spoY24UaVEC79G71tjIpAaZo8+5RekI0/l3jg9EmT1+ZeslP1HJp+iM86UIGB5b/h0GjGnDng7qG+IKD2rvZLD4s7Hq1lR6jzorsVeIpOuLSdE/GBMl+t0qhyFB4SsG08yCtdhNRhke7RBg2LTEsFabApbw6ct+WSPWR30lOo6fPP24KFarmsDnwSHe9SSo1Oa9EgGL1ed8SQklEsnm8fB8yjArUgqDoK6TXfWJ8E9vJkmDmOi124rxoe3Mh2DSuTc5/vcHEE/sFfronclaes+ACfAa/n/VcE022fvjBIxtlHZl07NjbjoQEEotanxhRaLnC9pU18ikxw4/yrXPdWVlpdX7IBFNm2Vv5lYmcDs6PsxEhOQvQXmwdtBjJSDmLvyHy7ML7leXjirynIBzBEAUzmGDiJZCgOvrZcyxwWrSkIWlOuy+iC5wbQYSf+MDGaLhALWxxGlDo0cNNVUNQsKpmkGzJXdrifGo53q93KvNKh/e3q8axDx6zQRfFXEBMvMsooW15zzyn/CE8KZWXIpaRufgpoxCUCuxxWve4MmXrRjngAA7A2qksvRztlPyHQS4S3mKpN5Br2yFtVcQO+U+sPFGWXMZKa1cIKw7ik0VF3o0XyWdVKTRXIINU6Q3wMGh//f62FHgQf6nOKHgPHAEtljUefpsGSqMLHkIshELAiwO2DaLgsdUPnB3+MHvJcxZNvj9GR6ih7g1k6CyxyTkxRqXKTslM50FumIJsgLYqR6lS+WMMBVuQZNWiNc/w9lDYyXrO2eYEbgont2wzmdswldFTu1cGoXxACV7RyLkfNHPtgFoOKJkObaljqaozzZ5U/jynmHfB0t5Ekr8ebz4L2BXLGny1LpmG020R/VR2e06no4wbwrqqavR1cQV8PATk1Z11pCRG6ATkdBPAMUCICOdPfS8GGL6SOIQkCWRWHDDCrEAj9QVYaEZn6OryaiFmAPmhGPyIquJ63TbSvL78lsD3u23HhDWAPdo8kfUrYhLE+MFY/zaCpn8EsmynnRO42hOJzeCOs6ir0Ixm4e0IOTBp/DYHIc0BxZyai3rDsTpw1AypA0OfDs3DFx8VhrR7EaqW5W/liKTk4jhx5KLa75f1YKXZ6/NoL1PwH/ICLjdiuohiK6NLlUmG69MTtRLhvSEWElH7RWa+IEfOr3Up0O2UPbRAgrc5wmDxrWK9C2GbttmEa1rDnjdfYF2sTuaIILwAyVoMMW7InkPJEIYFyrfkp43S0DxVU7qQKlTZxL9lrw9WCKd63nY9Ei0AAh8iIsOqWdnqzqJ544m7vwAt7zAP89UQg9mSFXujr9P36BFIg2uIjiWWE/nobfEzRbJGR1h0f4cqkwtfGgvcUNMzOO0vfZM6pKItDS8M2rdGI5FptS1vZ7Wdqu4mYaEbreDig+Y+JvN4fMz13+IeejRk5t/0sliimC0PsOn0MY/oq2jLmpY26s5PW0Wy31kBEGM9U1FpPsrIdJyJ+9ebtxHHfqRVXLcAtoCFCPrBLOfBGR2QXgNV71lSk43Tup2578JF7mwpK9LwserKcBnQE/1Vlh49FfjBhMtQzWXu+UkBG9zAr/NontXT7r1zzqxN7iLDivVt9Gw7MEmBczCSzpCqDw5FBjOdiKoONxFeCEZAojFdyAFdvctMdVVtjEFtg1fLdgNpEu4V3Zt1h7gWf9LFm0HGUng7hX9TBdldaOcP/A2bEiY6E0NeGTasapMhuNT/1aQzmS/Pc6NSa4CqNnhaKEpfmrCCVzpPXm2KEEfUmDdhrIap/Eo21FWQ6atR5JZJXFT5lCXbPLGG6IWAjfv9fBU5w/sHACorRatufaY8KKCFi/oY4XfX5NW7BJl0R2BVZ0aFLrdE6C+orJp4j05LUvdkgICybZ4Zzubas2YT4tXTEnjC3JPz6yvL2c/xmb2TZP/xoYVIHTKQgyVbB0Cs+CFfS+ECLNjDTt7GJwwlfWOAj8+1fJNehmJVJbFn7fCIO8lSHjsw/Pq1oAqoXQEP3Mbh29ephyeFhJJzSnWqE2149P4EaDfjf/nqZN/lU869Gp54DcMiCb+sydeRPWs8TOPhWqw/TSE8K9dmUALKqUhoi2csfXwh5lhmQ3cxJDGwkTciBzZENMVM+e2tEZYPh6T+4TdQTWFeeb9ugs1ItZEx9oUjgnLwmLPNfAGIx011Q5/sFsBQBCINczvmwfzYFJ1d0+AXX24RY5XGIVPtDAZ8iF1+Nb9HcxkFcPiBiruttYvdN1VsIM8qzHW3XX3Te3paeYbjKLPal9Znr5/FXbpCZBsYXOHIoayAFfH7DeaVBOd1MAxjEQ+zbIJ06Q5YoJLe0xZ5hrHvovfjrUo/kPTldSmKKzblGYt+n8t/+qqx72CGIuuycyPjhEfcuf1gWKxiLhy+DqrlrkKGD13jiO5xEh+6GfodgLUEUDT9NQqhF0VvIYtxnB1dIkVg3n5XU2t9lafzuMGGmtMcmpH32ie7JXCh4yuUEJ28vJoNhYacyomLjmQdneWk379YYObEPyQA+KxFEkhKm5TVFVQf5mpnXYrWfj3v+oII8V7U04Gz67mv+P+e7gaiKspodYB3VEcBEL0TZU8ztdgxsjv/kdGv3yQc6IGGqAm8mv88vBDq4q0Eesim94NBYBr3niSI11Ly3FZasimmSOtIZHWFBGrcBZT+OxtUXUIpyfJZSwkH2m/RX/yPr++0yElBkrAgsnnvaoNd+kthR7z6uns7eOHeUzexkrYK5IpNxcdk4PoXuesttv9ppymarXaXttOtZZUmLUZPNKWCsalKE6RUdvGoz092UVe4tq3FMgAIUkooLXeBFUGOsbtnLB4Tq6vzg3AGjs636Cjj3cCuogR8Ym1H0X5UhMd//vLUdXKnbO9rI84cDOSLgLcIY7Z4EZHB6TnIQpNLMIA1O3oJHcariocp4RYSDi6n0gPxrWDchfD2mS6J5ewRatTuW5FInrjArhjCMBIo1dFM7Brgs6fRdg/Q1YAjKISeMcxgPYS9mVT8iYpslfzYNwwMryfriSArFwwTlmNqy2em4QjS9pP6+8sLkmUkunT/EU2sSBpUik0tON8rRos4BqI/uhWRtVQI4udzM2zT8pcQRbio2aGMrfze2/2xdRJXdE3MD9v8P4sfPgSWncT//j3meZ8AXjse8QuC7XCfytC9T0oXldA33f3P5WY+pg7QbSHDs6I1Vq0oqcjG3QOLV0FBpi4IkfOJZMCvRlXIjR8QNVKCAnhEoQx/F8DswErqXB0RPbNHObMLqJlQqVX8yxegHdcneEX+grBAGIMPrvRUzKXMSTC4GjblQU0v6w5l/cr57M2MLpU0EKvxY+QjUZfHkc4jq8WPFacmUOqjIW9AOo4nKVTPqpWJ5QmiK2vUJDixtS/+rXN/mtQkDAYv1yoAlU/6JfHhQpfZhy0rilzLGn2mXpYWGLJdtd1wPqbhVGXNueSc0pJ8BsH1sniIdoUgb3/2Rwl5LTOQwiMFwr8tiHli544C5giwg/f4WK+0Pk7LkTcTiHRoDtU8v9KQyS4AlqrnS7XeGoLEXsdFtADk2AbL0Zr529rn8IqrqXXWejvOry4wvDiF0Zb86VXz5Pq4rdfpupF+HWrmzIcmpfZ6df4oGyav7V/JchUBnpwvriA2oEqKt0tAXeHuw31nmHcts54MirK7gBeLJjdfAJQ5SDFA68kOra22mpXvVMxHXXC3i7zVC8gqi1/r1GfKDTsGEzJt6lpWzyB5GUb/H4uoDknGGoYINAakaj6bBSMAzggtMJwIAKl9A/VvWu2uw5djcPM7fHDa1dUphBaSdvotVZtu6atujD6oWHZHTgwi14pWk+0q0AjPf+BSpvDEnhjU2iqE0d+hbOpIAvQczJgaDeg6DBXX9FqWS5ACdKAwtLrrRHbMTlQsz8ZiOCJALNXPIhGKkhu3kxxVzSM9Blzn6Pz05KC7b17bxLgLiEOvW12z3WfngQSaugeGhJ0bBgn1GRDZDXUtw8TO/Irmq2ddOlo94e0zDIVgjBDwl5ZgY2dE7uBTN+9BEn7n7+0tS+dGYTO+TqpfJjZnJGJGLWYpcxejJf4qR0S2UJ7LwsXl2WMI0vj7eJPuWlssVb391ZLPyPguHyDvsHgaO+3W/nVBshIp5CFeavP/tjtI0B6O85XPJE7Yd+qrsgU49MUT2yXAQE7CIM0QzvAsSVzpa0W9ECsjISXGiJNN4RyzWSHpzmQBxEGjOkKt3PFhCf9ABJQ3IGeZ6fF5DlE5YC7CUWGWu2jhHC5nGw+bCuRWqj547WFWPcSBnSjZ4edF/WoRo/WpAHoAGqJgthGO6Mv+95cQQfx0WJlMS4SCqhk7rpfhY/4zblO3JUEnuD0y7W2dKL0BGOfK5z2Xy4QosMi//FHcaqefxW7bVNlmhXYXJ1t28TrZUP+EOHeVXSzKDI1UeoGADaQmqpQdi28TUl4rfYJuhEmVayq7kSRvm8xUJdm8e9S2bsC41MdXtNK7wc7+kw3n6MuYOv0bktE3GAEBFBFOSbQLcVSTCVC2qA/Z0W/uJyaSyF9egX2xS/vMr0F2FKKcVwQVr7uZv6+SrK/Be2sPrn77ziZu4Qj0AES437qzIQa9hoaWu/TjBQnEVwUeee/K8JMF+YRH7GcW85WE4w3Es7Yb/tyq69GW36KoT+XrMpC7TaOcl0J9/tdN1VsEuI4+jVRYVw1z53iUELHWx9vvRt4QC9XJ3UIpS+8kwAgAOr8ffk+XWUEdTBrb/IL0hv+DtArYYPxaogsjTIv1YDI0IfbE6mwV7jXf8UUiNygQ73HorNZZPDTrR58+RXTq2syG/pogHDBQ4aFutXKYkh/1WWNgfzyWV/GbMgTB86AUCV2hUME7d2Plhfa6sspFPlXAoXAytZJPKd35+Wkcn47rjaqjAiSD8I4pGFBB3sEH/gF8PA+MMB2dtY34NhVB7P3DVKwdhUb0MZgttxJ5KUUKpfyHjt3TnoAQZ8zdG5QSYWn44yKZvdtVC9YiISXrayFs6LTMebVTJ2PjDXMpP42J9/cT9wGXwi8RdqlAj76yNGC7UuvrbUbN04/4wVXRdyfoBR6h0hh95rpxCt57A3SPEmW8Z9Ctvi5S/kkM+Jj74wE6ROJ/u3ljhn/sxnN53+KkA9rLQyePkkCeIr+2yZi3Ic9134fNnL7OCLmKFT+07JZhZV0mV6qH71gwcHRQN6PPlL09+1cgBPMg/irwvXyGFPG0bYXCtzAf8ioPeLMXvC+ZzcJnFtn9tNv/OQF6GNrwY8PVvcwIb7z6fpWJXZayJpRECzUuf9F3ZEePAOCPaZ+ePcyHlhbACDICX2MLZVdjQ3GD/Pdp5S1GYNF6M/2JPOlNMCjmAeFZdPduAEnYICF8vN+45cTCKLacwjQ81Cx7LIMRCXRRaUUNV0wM9/j4360774WoXwnZMMzH5fzQ7dMfox4h12zj75DooATHl9L5+G5mJ6EPFMWAOExBRA6casSie9t1goFf4P+jOQ/t0NGSQj1mJdQqTvWOr/N8/l1wGcsmp/x0dsDmU3MApHH6D73xsBM6hyxspvYtbExE1XW8Ruz+9sBO6fgdB9ZhhOlFZn43SmGlvTzL//MYgoeQtqzDT6rBUWtFUudY/WSsQDISimxAVBiJMMejUFB+SPx/KUrTTaByJeG1mv97wdChqb1tUgpp5j6pooTjHuNZWGPSnXIDeaMUdXFOirsSXESwLgcwZy8qWfHSBzo4JHxHGHNU8JFLzxbLIdViF9E95jhAuzW6lKjZAbtewWXKrUMD2Yd3umJ7/a5/1/ZTFYdzel3M/yNA+Sf0rgjKzKj8XMSW0dtbJXRujIWtvhfe+J0YIkxVbuAK30S9ZohqDNVRkRkZMOeaNs654jXZfanEJxqaT9xxZUICxI5OshgGjLFDgencAmpL9vNzGJcqf12yIvMnDpmkyyiU/vaVhyKLzBupNkdYdZj+ehlWnDiWDo1rqpMRKkSwb3uznsHyguMMSsAWgr3HVlJeqBB/bIJ64BRNN/n9U4A+46/yUXt2lTVQ3GoAUcvaJOZoDxcQv8K795dg/tmhUXR4PIU8httQtbTH8MZ714Wt4VIgivifDInlXgmMjJJS2/el2TotQ27f6BJiQ29N0zHgZFc/6esGw0IuVHRyAk4G/lVBjdx9sPg0AAE0Rc7TxQnQh4o4FCpakfHHdDL33VXd+ll26HzRMHLNzidvm/IYLo5BTONscAPinOnkP0v7wmp3faXl+ezNPOP39+jK0AQuglJKXzmhgg9m/rlYWKaePxlc4nF1/gXe6EayY3DnPu+vMDxTXSjuR+UVVO2Jlemu44sqNobLkTbi3a0wp1RZDRTgs11jsT1jGM00ORwcGh7vKiZ3zTKMYWnZ65YmAmdWcIB4+T6ZioqhLFRbVDia5O3F3SqbZq3dGe0Z4r5Z/TFTYwzkiwOIq+YOtb9lpG19ZbV7Hh21v9EV3rosVqhSxAKJ8Fwrs7CnR72m0eD9raKruE1OZkLnYwqdz84qzgfAazvB81tK5enOxGdU5j/jVXyTevWiBXhgA4ZVX1cwSsQ/vJBHYJNEMJ6C/yaSkbk5iLnSwmbfu3HTN4c0d8CrPB8bZ4uj6rvrw5EmFWB+1z/bmDw0iL3MPTcAup6HR9r9lyKlifLiABXhHv+AaV/T99NPlqUyClp5PpJXaye0lxnDgsvTLaqENdehoux56H3D9esUOPcviAfBO1yCif99D6AaBcQgfSk//E4Hv/qbLk6SRILZrrMm33KFWdxqjcrBTsf/CwBGeWWVydtUihXx/HhXqtFUKwYz1k4vvv2NOI4jhuZxQv6fK8VXU7pbVQeRbS+0LPzhOSLa7VsDvutDG87STy90eudmCt/f21WoZpJPgiPcJUGas5LJPOGdnJ3aduTeQJU7cV1NVdD/QdR2pRDIiUXSUc/mBoW3hNKuE8nNU1a/ufhBoBdPrRlhcju/h/KINZTGOPir4e9lWwr2sA3YSeO77/rZO7g20Ebl2PSzvziJ6dgEXt1OXtbLxUbgBGli1LLkz9pXkSUlZZSf5b0+dDeBL4g1ErGVNgYA/uAgmKZxPaYsSxFvaTQ2rh5jfff7NeUEWWWY/0olC6kj7snaX6BlQ/WBaoySC+PTEzNd06vvZMUdXc6KRyQnQmsIkWz8gpN0VCdx1W/P7AMqN06JnHAQ51HrYJKKeyHc1vnE3lOotGtXIWwBPsujr8KRpA8bHdltEZyWpV6l/nmUgGHxGrltuYUEBRCuZUGIzVX9KAGOjzvqSCBF3aAl+6y1K6MXXxJdF88o2YrRyFun0aJT0wgqblhfohQB7g/YBwNmmOTcLGBzQ3Dhr1b10ifOjwVneVSxMFdmiiOl47OR+IZtUIPIJ2wTWd0h2hDlFisnT91rQJdvdTOodxZsDAbbwvS2LlhJDwTHi1ba7fqKxAd5IGyH2g5b6PnSk85odQ7MRl7eJVqda/c2M/TOgNwPVHmoBMyEyX8en/A8fYwBVojwWWV4S77qp6bg/Pwo1YRIFbQL5nSkcUpx7TfeOtzlxYlGiWrImWDtYXWqwnzcJ9lMMN30OvrAVOcm1ghkG9zlHv2+AgMrvIyYybxBVkh9hfhi0I2l1k0bXiv2n78M3px8zEYPySpw5IU9MojwTVouqfoFp0lD1GqS0sG545IPb6zhi9FEvNMZqrqzYjfT+01bps4hA0ZrzokrgNNxaEWTSMgRdFJ1hicbPraNM7DriNbIfVhRsYRM8D5tBVtHSPOy6dMJHiiovQLAuSDNanTZFTHl8/+PalpHsiyjmuz4K/eu1xl/ixUhmdIUjSJa+PLlDT4s/YXRHYiXptotu4JXBnkj9PVHtCyI98tLyt0F02hcEq3Ce9P46zFjxYtWZUXy2iv2IXu9EP0gViZdCqSGPjUrBOjQnCPrf4iA2cEZkVGe6qggLL3k/0W3Qa/0sFak36qpIFPWoFAXyW1bXJtbcYSctHrKMbLVWsyv0Ofhs+FR01Ik5pI3sHgRCTk2CMpKc4an4UlJbQ7XBBU2e0b2zL23+IZhTNukfh1nKVzGN2qniiR4ZzREJZQ9mSr1ZNT66DovXxp/il+8j/2G0N9Lzp0+ZP2oVrxtrJHrz//i1GRivHAbVL9iPvR7TYr/DV/w1p1J1Jccf9+riboagRkc11EWU5BcttWutAUX+8mylp7Lf0GIUyuF1YiCL8TCJpRJCNMw3w9MMFntB++/0TH8+oqk7foM/q4dSMOUp2bza+i5F3S2EM3UIRYsNofpMMmnGvJNKUXNaRasoCLF65yDYcbdjwttmftvvxsebOfefuEs/S1oJQbPS3uEpawHodsgxVuwZlFE9pkLLspw4292tyHaQfe5KbVeCFFpmeCUNlgvifYr+DRqljjLEFMCLqw5l5tW+7tS8439/vNxxph8CgQRn1G+9jsAMveD5ksBxT7dkHQdOq1ZgdGAdUFKjweg8pNgVRzLRtc6Nl9SsVsig9JONXOr7UjEC9wgcqM3BYjqNd+xJHXLxBId35zWAORZeykKwHlahGpwZbFHKjkMlYkXN7DsrM3ENQ90RWUgTb9QIU1VQEUXaTc87l0uWxk2TNPWGkzyJS1CMDQEu08x/TzXD4JIBuxqU0SBDCrl7HJHYEk2c18KxI4lb1zkEI+pD3mjDR8KtlghYm+fJxS0vw5J17JUusGJQMe/JZH7NuohVzzfRIiNVa23w4dueNnOZzGST7hi8jB9WlHuOM6wMnIELjHK56K0O+4iac6ouPL/wUJo6yB7mnm33TtDhFwoDjfAJbpWgYnRukPmBQeRJEkLxrkl8eOuplWP2O7SqxOkv4N4X28RYT9OE/f52j7d1hLpoCpa8Hn/8lEb4WfScvsMOcOjzFXqj5szxE4jguvs8sQCxEGdzbUl8NcHDRJQQBd6If75RpuGTqWF2OhKvzQanLsZTiK7GGquHYqiQS7ejqgFadSbW8GK4DQZjBBo90WUW6EN02c4FOLZwjS6El5lpeSQ3zgbLCiGisDfFNcD5vbwHeDoLedEnHPGUeflDzV4CxsmMk62WeW0YN5V6cXHJoPMkxwxJ7StL9MMzFiXgtT7o/oRmIk3gQxVeQrFy6sKKFtbx86dFTsOk9cGAO669XBZ2ZCUsm2MWAtPXaoOmvbbnDvN40G4ng28pD5cMYw0vqM/4cuc1wCumnfb1LD6oTPa7aqNsFe718Qpmima5O/gQ5rz95a71E+tH2iRUW46IF7HPXB87vTYWM+LBBr0ODcQ9WJBwqMK8hlaQe+f7RyXQkPUnP8av7uXVN6pTAb7HaXuKFy/62WlZmpq9yuckfdfqeHs/vXOq4a1Olf/3n9AZAACwYZaxfUjR71kTIDQM4u4WCGVdZvPv6SdDR+XA7ca9Ro8WksP2AXtnQdPpaLF4bdjT9zmKCv5bw2K4NDLnAJQubXgDw0xJlVU5CCAguTc0pytnLeN6yg3FUTCa2uTpBMbSHc6VhGEHZoqn5ojmf6Zzk13LCllzMCrIoFOV4c1/qcF18pIvCMp4JSk10KjC1bDg3m7JcHwIMbkCu4FbGoDqajJwWjwX4/e71OXnC1vy8rUI628pq/T9A6w/GOayjscdktsQ++ia7jCRLZ2xkxaMR5WXvSnlCqZMJ3Ub22bYq6DG077ROEPAfOX6iCcgstrSjpc3Mvx8QwfwTkU+23KSbi5sHwbGPz8Wd0x5wxcRqPzlf8qG5ZVcSzqtTiVf7NiHNByLAq8LHofgN3MfKx+vczTr35FB4xIveVlsCJzN3o+glWiSHmh9DabWlQiF9TJkJ96aU4dR4arQJTfeBiiJa2AUGL5GW/07xXeXDaqMLmw+OIR9uZjr9eD+QzlY8x+7GRARb6at0JnqmEBxGyRdNbE19/N4NsEbbidiOCqC8s/tyz8AumK0UMw0OuZzKMZlX1VS2pRFY1LOp4aDlkCveKXbosfAXknDElsTY+EgoH/TRymfyAxFVwk/jAFE+fUsTWhyPfWlHVevOeucidgUnAIc4LI9T6omb3sfj5Qh2MTeKHH926Hi22obkkrjpYecaLxb798rGjcsF+EKUrFGs1+Y+RU6sToypov4OAkSfJ0+jh/GdYvukVVTkdiETf2S+TNhDuHalPiwmYQsb9vvQrBfPxFN5Rs/J/Kt8+EGBPfdn9wC0057AhmWwAABdFBvF6EKwbJVyhCMIXHRiBUssLIn0uIkjh1W9Itpw3ZKeuiEtJLucF52YMWmsc4OQapv0mJBfrzx2NU6z/Yacj2L743cNu206Z+GAzYf53/ixTdst4JCHYRnT/QwQdQdoxZFMvin4eJPdwq7vKmciST25FCM5/45bOrTNkqW2/OvCsy8hUbgKRi+xKFspLuJ/s1gQms9+9InKbJAoDJOk0Tae2wYLr4aBh/VidfdI1oHcx0EWnnfW43QhUlZBITMcIUdAMoJ0/LNxlaBZL7eOaQ9sP4R/+XicwocjW1EzLs5tF7IXReeim3bb45gbZASuFN13RryoxGN888t5RmttuFobmSp3uAd7H9ClyblB1pIkADaErMNCBNMb4UvHDgrqo5yuTTEjNOUzV18alawSyYNUxgDbO6Cpl5r1j+fgj7JHpGDQDHApUQ8aTyaOuqX0G4P9zP9HgljZr68AP6fKg0y5+KA0XN97vFBBXTExC0FG2Gw8xqy7ICEte30rtBHJLTwOUlJtByRsIbLhhkQe8Cwae78D1+4CbSP0QxxIBcAZV/kfwjXnEbxx553vlEHE7uaBPYGek9bd9Jv80Goe+Qyx2aWreu72MlZbrogZMHwDPJumL5Gp0Zrv+V+/2QYKzJ50qwAAAAAmExwvdqRHjroLaUBck0iKwkoWZgXHizcABT/THOSP/QdqUmIlewAzU4bmWyeHyXUXXGdvHRsZ2oGBSsQOp7KgTjKOs6Y3dkYsl0BefF23QPiuEaZfQQGk+opfRaGqF4H9l2Hv8WJ4B1S5/qI61p7hq8jZBx2MLJ9WJT2MhkLK9CfBYgzQ65gbhlmU3iy/XfzYs7++BEVxE9U9mvQcS5a0CtJLUX7ERlfIgWChvbaYzKjaPS79i4As/pjdm/msp49OYuSjXRl2M24KnbD8z2jQmh4gfE3SDkgAHN5al+kpPqZ+m7hvWAAAAAA";
function ghostSeat(g,x,y,face){var f=face||1,k=el("g",{"class":"ghost-g"},g);
  el("circle",{cx:x,cy:y-64,r:8.5,"class":"ghost"},k);
  el("path",{d:"M"+(x-10)+" "+(y-52)+" Q"+x+" "+(y-58)+" "+(x+10)+" "+(y-52)+" L"+(x+11)+" "+(y-24)+" L"+(x-11)+" "+(y-24)+" Z","class":"ghost"},k);
  el("path",{d:"M"+(x+7*f)+" "+(y-48)+" L"+(x+20*f)+" "+(y-36)+" L"+(x+28*f)+" "+(y-40)+" L"+(x+29*f)+" "+(y-36)+" L"+(x+19*f)+" "+(y-31)+" L"+(x+4*f)+" "+(y-42)+" Z","class":"ghost"},k);
  el("path",{d:"M"+(x-11)+" "+(y-26)+" L"+(x+22*f)+" "+(y-26)+" L"+(x+22*f)+" "+(y-15)+" L"+(x-11)+" "+(y-15)+" Z","class":"ghost"},k);
  el("path",{d:"M"+(x+15*f)+" "+(y-17)+" L"+(x+23*f)+" "+(y-17)+" L"+(x+25*f)+" "+y+" L"+(x+14*f)+" "+y+" Z","class":"ghost"},k);
  el("rect",{x:x-15,y:y-30,width:30,height:6,rx:2,"class":"xd"},k);return k;}
function ghostStand(g,x,y){var k=el("g",{},g);
  el("circle",{cx:x,cy:y-86,r:9,"class":"ghost"},k);
  el("path",{d:"M"+(x-11)+" "+(y-74)+" Q"+x+" "+(y-80)+" "+(x+11)+" "+(y-74)+" L"+(x+10)+" "+(y-38)+" L"+(x-10)+" "+(y-38)+" Z","class":"ghost"},k);
  el("path",{d:"M"+(x+9)+" "+(y-70)+" L"+(x+22)+" "+(y-52)+" L"+(x+18)+" "+(y-49)+" L"+(x+6)+" "+(y-62)+" Z","class":"ghost"},k);
  el("path",{d:"M"+(x-9)+" "+(y-70)+" L"+(x-16)+" "+(y-50)+" L"+(x-12)+" "+(y-48)+" L"+(x-6)+" "+(y-62)+" Z","class":"ghost"},k);
  el("path",{d:"M"+(x-9)+" "+(y-39)+" L"+(x-1)+" "+(y-39)+" L"+(x-2)+" "+y+" L"+(x-10)+" "+y+" Z","class":"ghost"},k);
  el("path",{d:"M"+(x+1)+" "+(y-39)+" L"+(x+9)+" "+(y-39)+" L"+(x+10)+" "+y+" L"+(x+2)+" "+y+" Z","class":"ghost"},k);return k;}
drawPzH($("simPzh"),{p:"s",interior:true,gap:true,nolabel:true});
/* röntgen részletek: panelvonalak, lánctagok, kerékküllők, toronyládák, antennák, kezelők */
(function(){var R=$("simPzh"),d=el("g",{},R);R.insertBefore(d,R.children[1]||null);
  el("rect",{x:56,y:396,width:652,height:54,rx:27,"class":"xd",style:"stroke-dasharray:5 4;stroke-width:3px;stroke:rgba(225,238,248,.35)"},d);
  for(var i=0;i<7;i++){var cx=120+i*86;el("circle",{cx:cx,cy:424,r:13,"class":"xd"},d);el("circle",{cx:cx,cy:424,r:4,"class":"xd"},d);
    for(var a=0;a<6;a++){var t=a*Math.PI/3;el("line",{x1:cx+5*Math.cos(t),y1:424+5*Math.sin(t),x2:cx+12*Math.cos(t),y2:424+12*Math.sin(t),"class":"xd"},d);}}
  for(var r=0;r<4;r++)el("circle",{cx:170+r*150,cy:394,r:6,"class":"xd"},d);
  el("polyline",{points:"44,332 712,332","class":"xd"},d);el("polyline",{points:"575,290 712,330","class":"xd"},d);
  for(var p=0;p<11;p++)el("line",{x1:80+p*60,y1:332,x2:80+p*60,y2:392,"class":"xd",style:"stroke-dasharray:2 4"},d);
  for(var b=0;b<5;b++)el("rect",{x:60+b*78,y:232,width:66,height:40,rx:3,"class":"xd"},d);
  el("polyline",{points:"30,206 478,206","class":"xd"},d);el("polyline",{points:"360,160 360,206","class":"xd"},d);
  el("line",{x1:44,y1:178,x2:30,y2:40,"class":"xd",style:"stroke-width:1.6px"},d);el("line",{x1:70,y1:172,x2:62,y2:52,"class":"xd",style:"stroke-width:1.6px"},d);
  el("rect",{x:206,y:138,width:34,height:8,rx:3,"class":"xd"},d);
  makeFlag(R,62,54,74,46,{sec:"sim"});
  var cr=el("image",{href:CREST_SRC,x:166,y:166,width:34,height:40,opacity:.92},R);
  var crew=el("g",{},R);
  ghostSeat(crew,548,380,1);   /* harcjárművezető */
  ghostSeat(crew,214,284,1);   /* lövegparancsnok */
  ghostSeat(crew,338,284,1);   /* irányzó */
  ghostSeat(crew,112,284,1);   /* 1-es töltőkezelő */
  Array.prototype.forEach.call(R.querySelectorAll('[opacity="0.55"],[opacity="0.35"],[opacity="0.6"],[opacity="0.45"]'),function(n){if(n.getAttribute("fill")==="var(--muted)")n.remove();});
  /* torkolatfék rései */
  var rec=$("srecoil");for(var s2=0;s2<4;s2++)el("line",{x1:936+s2*9,y1:192,x2:936+s2*9,y2:218,"class":"xd"},rec);
  el("line",{x1:480,y1:205,x2:930,y2:205,"class":"xd",style:"stroke-dasharray:14 8"},rec);
})();
/* harctér: égbolt, romos város, füstoszlopok, talaj kráterekkel */
(function(){var g=$("simBg"),seed=11;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647;}
  el("rect",{x:-60,y:-900,width:1120,height:760,fill:"url(#pzSky)"},g);el("rect",{x:-60,y:-150,width:1120,height:655,fill:"url(#bfSky)"},g);
  el("ellipse",{cx:860,cy:400,rx:320,ry:110,fill:"url(#bfGlow)"},g);el("ellipse",{cx:120,cy:410,rx:220,ry:70,fill:"url(#bfGlow)",opacity:.6},g);
  var x=-20;while(x<1020){var w=40+rnd()*70,h=50+rnd()*120,top=440-h,c=el("g",{},g);
    var pts=[[x,440],[x,top+rnd()*20]];var n=2+Math.floor(rnd()*4);for(var i=1;i<=n;i++)pts.push([x+w*i/(n+1),top+rnd()*40]);pts.push([x+w,top+rnd()*25],[x+w,440]);
    el("polygon",{points:pts.map(function(p){return p[0].toFixed(1)+","+p[1].toFixed(1);}).join(" "),fill:rnd()<.5?"#262a2b":"#2e3130"},c);
    for(var wy=top+18;wy<430;wy+=18)for(var wx=x+8;wx<x+w-10;wx+=16){var lit=rnd();if(lit<.55)el("rect",{x:wx,y:wy,width:7,height:9,fill:lit<.06?"#ff8a2a":"#15181a","class":lit<.06?"fire":null},c);}
    x+=w+rnd()*30;}
  [[180,410,"6s",-30],[640,400,"7.5s",40],[930,420,"5.5s",-20]].forEach(function(sm,k){for(var j=0;j<5;j++){var e=el("ellipse",{cx:sm[0],cy:sm[1],rx:26,ry:20,fill:k===1?"#4a4640":"#3a3936",filter:"url(#bfBlur)","class":"smk",style:"--d:"+sm[2]+";--dx:"+sm[3]+"px;animation-delay:-"+(j*1.2)+"s"},g);}
    el("ellipse",{cx:sm[0],cy:sm[1]+16,rx:14,ry:6,fill:"#ff8a2a","class":"fire"},g);});
  el("path",{d:"M-20 448 Q 200 438 420 446 T 1020 444 L1020 505 L-20 505 Z",fill:"url(#bfGround)"},g);
  [[60,470,46],[800,476,58],[960,462,30],[300,488,36]].forEach(function(c){el("ellipse",{cx:c[0],cy:c[1],rx:c[2],ry:c[2]*0.18,fill:"#1d1a15"},g);el("ellipse",{cx:c[0],cy:c[1]-2,rx:c[2]*0.8,ry:c[2]*0.12,fill:"#2c271f"},g);});
  var tg=el("g",{id:"tgt",opacity:0},g);el("path",{d:"M930 404 l12 12 l-12 12 l-12 -12 Z",fill:"none",stroke:"#ff5a4a","stroke-width":2.5},tg);
  el("text",{x:930,y:396,"text-anchor":"middle",style:"font:600 14px var(--f-mono);fill:#ff8a7a;letter-spacing:.1em"},tg,"CÉL");
  for(var r=0;r<40;r++)el("rect",{x:-20+rnd()*1040,y:450+rnd()*50,width:3+rnd()*8,height:2+rnd()*4,fill:rnd()<.5?"#5a5143":"#1f1c17",transform:"rotate("+(rnd()*60-30)+")",style:"transform-box:fill-box;transform-origin:center"},g);
})();
/* háttér-becsapódások és nyomjelzők */
var BFX=$("simBgFx");
/* ellenséges katonák a háttérben – a közeli becsapódás eltalálja őket */
var TROOPS=[],TRG=el("g",{id:"simTroops"},$("simSvg"));$("simSvg").insertBefore(TRG,BFX);
function soldierShape(g){var c="#2b2f25";g.setAttribute("stroke","rgba(255,226,190,.55)");g.setAttribute("stroke-width","0.9");
  el("path",{d:"M-7 -24 Q0 -33 7 -24 Z",fill:"#2c3324"},g);el("circle",{cx:0,cy:-21,r:4.6,fill:c},g);
  el("path",{d:"M-6 -16 L6 -16 L7 3 L-6 3 Z",fill:c},g);el("path",{d:"M-6 -12 L-14 -2 L-12 0 L-4 -8 Z",fill:c},g);
  el("line",{x1:-16,y1:-6,x2:12,y2:-14,stroke:"#14170f","stroke-width":2.2},g);
  el("path",{d:"M-6 2 L-2 2 L-3 22 L-8 22 Z",fill:c,"class":"lg1"},g);el("path",{d:"M1 2 L6 2 L8 22 L3 22 Z",fill:c,"class":"lg2"},g);}
function spawnTroop(x){var S={x:x!=null?x:(745+Math.random()*260),dir:Math.random()<.5?-1:1,sp:6+Math.random()*10,dead:false,ph:Math.random()*6,sc:1.25+Math.random()*.25};
  S.g=el("g",{},TRG);soldierShape(S.g);TROOPS.push(S);return S;}
for(var ti=0;ti<4;ti++)spawnTroop();
var TLAST=0;(function troopLoop(ts){var dt=Math.min(.1,(ts-TLAST)/1000||0);TLAST=ts;
  if(curSec()==="sim")TROOPS.forEach(function(S){if(S.dead)return;S.x+=S.dir*S.sp*dt;if(S.x<740||S.x>1010){S.dir*=-1;S.x=Math.max(740,Math.min(1010,S.x));}
    if(Math.random()<.004)S.dir*=-1;S.ph+=dt*6;var bob=Math.abs(Math.sin(S.ph))*1.5;
    S.g.setAttribute("transform","translate("+S.x.toFixed(1)+","+(424-bob).toFixed(1)+") scale("+(S.dir*S.sc).toFixed(2)+","+S.sc.toFixed(2)+")");});
  requestAnimationFrame(troopLoop);})(0);
function killTroop(S,bx,sc){if(S.dead)return;S.dead=true;var d=S.x>=bx?1:-1,x=S.x,y=424,g=S.g,k=S.sc,sp=40+60*sc,up=70+70*sc;
  g.removeAttribute("transform");g.style.transformBox="view-box";g.style.transformOrigin="0 0";
  g.animate([{transform:"translate("+x+"px,"+y+"px) rotate(0deg) scale("+k+")"},{transform:"translate("+(x+d*sp*.55)+"px,"+(y-up)+"px) rotate("+(d*280)+"deg) scale("+k+")",offset:.45},
    {transform:"translate("+(x+d*sp)+"px,"+(y+14)+"px) rotate("+(d*450)+"deg) scale("+k+")"}],{duration:1150,easing:"cubic-bezier(.2,.6,.45,1)",fill:"forwards"});
  if(CFG.gore){
    for(var i=0;i<16;i++){var a=-Math.PI*(0.1+0.8*Math.random()),v=25+Math.random()*70,p=el("circle",{cx:x,cy:y-6,r:1.2+Math.random()*2.6,fill:i%3?"#a3101a":"#6e070d"},TRG);
      p.animate([{transform:"translate(0,0)",opacity:1},{transform:"translate("+(Math.cos(a)*v+d*20)+"px,"+(Math.sin(a)*v)+"px)",offset:.45,opacity:1},{transform:"translate("+(Math.cos(a)*v*1.4+d*30)+"px,"+(24+Math.random()*6)+"px)",opacity:.85}],{duration:900+Math.random()*300,easing:"ease-out",fill:"forwards"});
      (function(n){setTimeout(function(){n.animate([{opacity:.85},{opacity:0}],{duration:1500,fill:"forwards"});setTimeout(function(){n.remove();},1600);},4200);})(p);}
    var pool=el("ellipse",{cx:x+d*sp,cy:y+24,rx:1,ry:.5,fill:"#5c070c",opacity:.9},TRG);
    pool.animate([{transform:"scale(1)"},{transform:"scale(1)",offset:.3},{transform:"scale(1)"}],{duration:10});
    setTimeout(function(){pool.setAttribute("rx",10);pool.setAttribute("ry",2.6);},1100);
    setTimeout(function(){pool.animate([{opacity:.9},{opacity:0}],{duration:1500,fill:"forwards"});setTimeout(function(){pool.remove();},1600);},5200);}
  setTimeout(function(){g.animate([{opacity:1},{opacity:0}],{duration:1200,fill:"forwards"});},4600);
  setTimeout(function(){g.remove();TROOPS=TROOPS.filter(function(t){return t!==S;});spawnTroop(Math.random()<.5?1012:742);},6000);}
function bfBlast(x,y,sc,loud){
  if(y>418)TROOPS.forEach(function(S){if(!S.dead&&Math.abs(S.x-x)<26+44*sc)killTroop(S,x,sc);});
  var g=el("g",{transform:"translate("+x+","+y+") scale("+sc+")"},BFX);
  var f=el("circle",{r:46,fill:"url(#bfBlast)"},g);f.animate([{transform:"scale(.2)",opacity:1},{transform:"scale(1.15)",opacity:.95,offset:.25},{transform:"scale(1.3)",opacity:0}],{duration:900,easing:"ease-out",fill:"forwards"});
  for(var i=0;i<9;i++){var a=-Math.PI*(0.15+0.7*Math.random()),v=60+Math.random()*90,p=el("rect",{x:-2,y:-2,width:4,height:4,fill:"#2a241b"},g);
    p.animate([{transform:"translate(0,0)"},{transform:"translate("+(Math.cos(a)*v)+"px,"+(Math.sin(a)*v)+"px)",offset:.55},{transform:"translate("+(Math.cos(a)*v*1.3)+"px,"+(Math.sin(a)*v*0.6+40)+"px)",opacity:0}],{duration:1200,easing:"ease-out",fill:"forwards"});}
  for(var j=0;j<5;j++){var s=el("circle",{cx:(j-2)*12,cy:-10-j*8,r:18,fill:j%2?"#3d3a35":"#57524a",opacity:0},g);s.style.transformBox="fill-box";s.style.transformOrigin="center";
    s.animate([{opacity:0,transform:"scale(.4)"},{opacity:.8,offset:.15},{opacity:0,transform:"translate("+((j-2)*10)+"px,-70px) scale(2.6)"}],{duration:3200,delay:120+j*60,easing:"ease-out",fill:"forwards"});}
  if(loud!==false)SND.boom(0.08+0.22*sc,sc>0.8?900:420);
  setTimeout(function(){g.remove();},3600);}
function bfIncoming(x,y,sc){var sx=x+(Math.random()<.5?-1:1)*(120+Math.random()*120),l=el("line",{x1:sx,y1:-150,x2:sx,y2:-150,stroke:"#ffe7a6","stroke-width":2,"stroke-linecap":"round",opacity:.9},BFX);
  var t0=performance.now(),D=420;(function st(){var k=Math.min(1,(performance.now()-t0)/D),cx=sx+(x-sx)*k,cy=-150+(y+150)*k*k,tx=sx+(x-sx)*Math.max(0,k-.12),ty=-150+(y+150)*Math.pow(Math.max(0,k-.12),2);
    l.setAttribute("x1",tx);l.setAttribute("y1",ty);l.setAttribute("x2",cx);l.setAttribute("y2",cy);if(k<1)requestAnimationFrame(st);else{l.remove();bfBlast(x,y,sc);}})();}
function bfTracers(){var y=180+Math.random()*170,dir=Math.random()<.5?1:-1,n=3+Math.floor(Math.random()*4);
  for(var i=0;i<n;i++){var l=el("line",{x1:0,y1:0,x2:26*dir,y2:-2*dir,stroke:i%3===2?"#ff6a4a":"#ffd27a","stroke-width":2,"stroke-linecap":"round"},BFX);
    l.animate([{transform:"translate("+(dir>0?-40:1060)+"px,"+y+"px)"},{transform:"translate("+(dir>0?1060:-40)+"px,"+(y-60-Math.random()*40)+"px)"}],{duration:900,delay:i*110,easing:"linear",fill:"forwards"});
    (function(n2){setTimeout(function(){n2.remove();},1100+i*110);})(l);}}
(function loop(){var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(curSec()==="sim"&&!document.hidden){var r=Math.random();
    var live=TROOPS.filter(function(t){return !t.dead;});
    if(r<.3&&live.length){var T=live[Math.floor(Math.random()*live.length)];bfIncoming(T.x+(Math.random()*30-15),438,0.95);}
    else if(r<.68){var y=372+Math.random()*72,sc=0.35+(y-372)/72*0.7,x=-10+Math.random()*1020;bfIncoming(x,y,sc);}else bfTracers();}
  setTimeout(loop,(reduce?6000:1500)+Math.random()*(reduce?4000:2600));})();
/* WT-stílusú kis HUD: felülnézet, torony iránya, személyzet, töltött lőszer */
(function(){var g=el("g",{id:"wt"},$("simSvg"));var cx=60,cy=-38;
  el("circle",{cx:cx,cy:cy,r:60,fill:"rgba(40,70,120,.42)",stroke:"rgba(200,220,240,.45)","stroke-width":1.5},g);
  el("circle",{cx:cx,cy:cy,r:44,fill:"none",stroke:"rgba(200,220,240,.25)"},g);
  el("text",{x:cx,y:cy-44,"text-anchor":"middle",style:"font:600 14px var(--f-mono);fill:#dfe8ef;letter-spacing:.1em"},g,"STAB");
  el("rect",{x:cx-14,y:cy-26,width:28,height:56,rx:3,fill:"rgba(30,60,140,.75)",stroke:"rgba(225,238,248,.8)"},g);
  el("rect",{x:cx-14,y:cy-26,width:28,height:16,fill:"rgba(225,238,248,.18)"},g);
  var t=el("g",{id:"wtTur",style:"transform-origin:"+cx+"px "+(cy+8)+"px"},g);
  el("rect",{x:cx-10,y:cy-4,width:20,height:24,rx:3,fill:"rgba(225,238,248,.30)",stroke:"rgba(240,248,255,.9)"},t);
  el("rect",{x:cx-2,y:cy-46,width:4,height:44,fill:"rgba(240,248,255,.85)"},t);
  el("text",{x:cx-58,y:cy+58,style:"font:600 13px var(--f-mono);fill:#dfe8ef"},g,"5");
  el("text",{x:cx-48,y:cy+58,style:"font:500 9px var(--f-mono);fill:#9fb0bd"},g,"FŐ");
  var am=el("g",{id:"wtAmmo",opacity:.35},g);el("rect",{x:cx+38,y:cy+40,width:7,height:18,rx:2,fill:"#d9d3b0"},am);el("path",{d:"M"+(cx+38)+" "+(cy+40)+" l3.5 -7 l3.5 7 Z",fill:"#d9d3b0"},am);
  el("text",{x:cx+50,y:cy+58,id:"wtAmmoN",style:"font:600 13px var(--f-mono);fill:#dfe8ef"},am,"0");
  var rd=el("text",{x:140,y:-62,id:"wtReady",opacity:0,style:"font:400 38px var(--f-display);fill:#ffd84a;letter-spacing:.06em"},$("simSvg"),"TŰZKÉSZ");})();
function wtAmmo(n){$("wtAmmo").setAttribute("opacity",n?1:.35);$("wtAmmoN").textContent=String(n);}
function wtReady(on){$("wtReady").setAttribute("opacity",on?1:0);$("wtReady").style.animation=on?"":"none";}
function callout(who,txt){var c=$("callout");$("calloutWho").textContent=who;$("calloutTxt").textContent=txt;c.classList.remove("hide","go");void c.offsetWidth;c.classList.add("go");}
function act(ids,on){(ids||[]).forEach(function(id){var n=typeof id==="string"?$(id):id;if(n)n.classList.toggle("act",on);});}
function withAct(fn,ids){return async function(run){act(ids,true);try{await fn(run);}finally{act(ids,false);}};}
var SV=$("simSvg");
var ATS=1; /* animációs időskála: 1 = normál, kisebb = gyorsabb (sorozatlövésnél) */
function wait(ms){return new Promise(function(r){setTimeout(r,ms*ATS);});}
function servo(d,v){SND.servo(Math.max(.15,d*ATS),v);}
function frames2(){return new Promise(function(r){requestAnimationFrame(function(){requestAnimationFrame(r);});});}
function alive(run){return SIM.run===run;}
function rotP(x,y,deg){var a=-deg*Math.PI/180,dx=x-PIV.x,dy=y-PIV.y;return {x:PIV.x+dx*Math.cos(a)-dy*Math.sin(a),y:PIV.y+dx*Math.sin(a)+dy*Math.cos(a)};}
function setT(id,t,dur,ease){var n=typeof id==="string"?$(id):id;if(dur!=null)n.style.transition="transform "+(dur*ATS)+"ms "+(ease||"cubic-bezier(.45,0,.25,1)");n.style.transform=t;}
/* mozgó elemek: gránát, töltetmodulok, 2-es töltőkezelő */
var tokShell=el("g",{opacity:0},SV);var tokInner=shellShape(tokShell,-34,0,0,1.02);
var tokChg=el("g",{opacity:0},SV);for(var ci=0;ci<3;ci++)chargeShape(tokChg,-36+ci*24,-11,22,22);
var loader=el("g",{},SV);
ghostStand(loader,0,0);
var loaderTag=el("text",{x:0,y:-104,"text-anchor":"middle","class":"lblk",style:"font-size:17px"},loader,"2-ES TÖLTŐ");
var fx=el("g",{},SV);
function tokS(x,y,rot,op,dur){setT(tokShell,"translate("+x+"px,"+y+"px) rotate("+(rot||0)+"deg)",dur==null?800:dur);if(op!=null)tokShell.setAttribute("opacity",op);}
function tokC(x,y,op,dur){setT(tokChg,"translate("+x+"px,"+y+"px)",dur==null?900:dur);if(op!=null)tokChg.setAttribute("opacity",op);}
function loaderTo(x,dur){setT(loader,"translate("+x+"px,284px)",dur==null?1200:dur,"ease-in-out");}
/* jelölők + jelmagyarázat */
(function(){var g=el("g",{},SV);
  var L=[[118,234,"Töltettároló"],[300,256,"Töltőkar (PTA)"],[262,294,"Szállítósín (PTR)"],[324,318,"PTM"],[470,346,"Lőszertároló"],[690,346,"Motor"]];
  L.forEach(function(l,i){el("circle",{cx:l[0],cy:l[1],r:13,fill:"#ffd84a",stroke:"#15191c","stroke-width":2},g);
    el("text",{x:l[0],y:l[1]+5,"text-anchor":"middle",style:"font:700 15px var(--f-mono);fill:#1a1304"},g,String(i+1));
    var li=document.createElement("li");li.innerHTML="<i></i><span></span>";li.firstChild.textContent=String(i+1);li.lastChild.textContent=l[2];$("simLeg").appendChild(li);});})();
(function(){var g=$("dialTicks");for(var i=0;i<16;i++){var a=i*Math.PI/8;el("line",{x1:Math.sin(a)*30,y1:-Math.cos(a)*30,x2:Math.sin(a)*(i%4?33:26),y2:-Math.cos(a)*(i%4?33:26),stroke:"var(--muted)","stroke-width":i%4?1:2},g);}})();

function lamp(id,c){$(id).className=c||"";}
function fke(lines){$("fkeText").textContent=lines.join("\n");}
var hlNodes=[];
function hl(ids){hlNodes.forEach(function(n){n.classList.remove("hl");n.classList.remove("hlbox");});hlNodes=[];
  (ids||[]).forEach(function(id){var n=typeof id==="string"?$(id):id;if(!n)return;n.classList.add(n instanceof SVGElement?"hl":"hlbox");hlNodes.push(n);});}


/* ===== v1.40 TŰZFELADAT: élethű kidolgozás, közelítő kamera, röntgen-kapcsoló ===== */
function pzDetails(R,P){if(!R)return;var hull=R.children[0];if(!hull)return;
  /* árnyék a jármű alatt */
  var sh=el("ellipse",{cx:390,cy:455,rx:380,ry:12,fill:"rgba(0,0,0,.45)","class":"pzx"});R.insertBefore(sh,R.firstChild);
  /* lánc: talpak mintázata */
  var tr=$(P+"track");if(tr)tr.setAttribute("data-r","track");
  /* álcafestés a teknőn és a tornyon */
  Array.prototype.forEach.call(hull.querySelectorAll(':scope > polygon[fill="var(--sil)"]'),function(p){var c=p.cloneNode();c.setAttribute("fill","url(#pzCamo)");c.setAttribute("class","pzcamo");c.removeAttribute("id");p.parentNode.insertBefore(c,p.nextSibling);});
  var D=el("g",{"class":"pzdet"},hull);hull.insertBefore(D,hull.querySelector('[fill="var(--cut)"]')||null);
  /* futómű: lánckerék fogakkal, feszítőkerék küllőkkel, futógörgő-agyak, támgörgők */
  for(var t=0;t<14;t++){var a=t*Math.PI/7;el("rect",{x:691,y:381,width:6,height:8,rx:1,"class":"pztooth",transform:"rotate("+(a*180/Math.PI)+" 694 404)"},D);}
  el("circle",{cx:694,cy:404,r:9,"class":"pzhub"},D);el("circle",{cx:80,cy:404,r:8,"class":"pzhub"},D);
  for(var sp=0;sp<5;sp++){var aa=sp*Math.PI*2/5;el("line",{x1:80+3*Math.cos(aa),y1:404+3*Math.sin(aa),x2:80+13*Math.cos(aa),y2:404+13*Math.sin(aa),"class":"pzspoke"},D);}
  for(var w=0;w<7;w++){var cx=120+w*86;el("circle",{cx:cx,cy:427,r:19,"class":"pzrim"},D);el("circle",{cx:cx,cy:427,r:7,"class":"pzhub"},D);
    for(var bo=0;bo<6;bo++){var ab=bo*Math.PI/3;el("circle",{cx:cx+12*Math.cos(ab),cy:427+12*Math.sin(ab),r:1.5,"class":"pzbolt"},D);}}
  for(var r=0;r<4;r++)el("circle",{cx:170+r*150,cy:388,r:6,"class":"pzhub"},D);
  /* gumi oldalkötény szegmensekkel a felső láncág előtt */
  for(var i=0;i<8;i++){var x=60+i*79;el("rect",{x:x,y:378,width:77,height:22,rx:2,"class":"pzskirt"},D);el("rect",{x:x,y:396,width:77,height:5,"class":"pzflap"},D);for(var b2=0;b2<3;b2++)el("circle",{cx:x+12+b2*26,cy:384,r:1.6,"class":"pzbolt"},D);}
  /* homlok: fényszórók védőkerettel, vonószemek, sárvédő, harcjárművezető periszkópjai */
  el("rect",{x:706,y:332,width:13,height:9,rx:2,"class":"pzlamp"},D);el("path",{d:"M703 330 h19 v13 h-19 z",fill:"none","class":"pzguard"},D);
  el("circle",{cx:722,cy:362,r:4.5,fill:"none","class":"pzhook"},D);el("circle",{cx:714,cy:382,r:4.5,fill:"none","class":"pzhook"},D);
  el("path",{d:"M690 372 q24 -6 40 6",fill:"none","class":"pzguard"},D);
  for(var pe=0;pe<3;pe++)el("rect",{x:586+pe*14,y:284,width:10,height:7,rx:1.5,"class":"pzperi"},D);
  /* menetrögzítő (útizár) a teknő elején a cső alatt */
  el("path",{d:"M640 300 L700 318",fill:"none","class":"pzlock"},D);el("rect",{x:696,y:312,width:10,height:9,rx:2,"class":"pzhub"},D);
  /* torony teteje: parancsnoki kupola + PERI irányzék ablaka, irányzói irányzék, töltőkezelő MG3, antennák, hátsó kosár */
  el("rect",{x:333,y:140,width:16,height:7,rx:1,"class":"pzglass"},D);el("rect",{x:316,y:152,width:44,height:4,rx:2,"class":"pzedge2"},D);
  el("rect",{x:394,y:160,width:26,height:12,rx:2,"class":"pzperi"},D);el("rect",{x:412,y:163,width:8,height:5,"class":"pzglass"},D);
  el("rect",{x:200,y:148,width:6,height:12,"class":"pzmg"},D);el("path",{d:"M203 148 L262 142 L262 146 L203 152 Z","class":"pzmg"},D);el("rect",{x:214,y:146,width:16,height:7,rx:1,"class":"pzmg"},D);el("rect",{x:224,y:153,width:5,height:9,"class":"pzmg"},D);
  el("line",{x1:46,y1:180,x2:34,y2:38,"class":"pzant"},D);el("line",{x1:72,y1:176,x2:66,y2:56,"class":"pzant"},D);el("rect",{x:40,y:176,width:12,height:6,rx:2,"class":"pzhub"},D);el("rect",{x:66,y:172,width:12,height:6,rx:2,"class":"pzhub"},D);
  el("path",{d:"M22 210 h-8 v62 h8 M14 226 h8 M14 244 h8 M14 260 h8",fill:"none","class":"pzrail"},D);
  /* ködgránát-vetők: két 4-es köteg a torony homlokán */
  var SM=el("g",{"class":"pzdet"},R);[[404,160],[424,164]].forEach(function(p){for(var k=0;k<4;k++)el("rect",{x:p[0]+k*4,y:p[1]-k*5,width:18,height:5,rx:2.4,"class":"pzsmoke",transform:"rotate(-28 "+(p[0]+k*4)+" "+(p[1]-k*5)+")"},SM);});
  /* tetőél és teknőél fénye */
  el("path",{d:"M34 188 L62 175 L300 168 L410 170 L452 182",fill:"none","class":"pzedge"},D);el("path",{d:"M58 291 L566 291 L706 323",fill:"none","class":"pzedge"},D);
  /* cső: bölcső gumi-harmonikája, hőtakaró gyűrűk, füstelszívó, többkamrás csőszájfék */
  var rec2=$(P+"recoil");if(rec2){[560,620,760,840].forEach(function(x){el("rect",{x:x,y:196,width:4,height:18,"class":"pzband"},rec2);});
    el("rect",{x:470,y:194,width:16,height:22,rx:3,"class":"pzboot"},rec2);
    for(var mb=0;mb<7;mb++){el("rect",{x:911+mb*9,y:198,width:5,height:4,rx:1.5,"class":"pzslot"},rec2);el("rect",{x:911+mb*9,y:208,width:5,height:4,rx:1.5,"class":"pzslot"},rec2);}
    el("rect",{x:906,y:203,width:70,height:4,"class":"pzband"},rec2);}
}
pzDetails($("simPzh"),"s");

/* ===== v1.41 valósághű belső elrendezés: 60 gránátos teknő-tároló, motor-erőforrás elöl, toronygyűrű ===== */
(function(){if(!$("simPzh"))return;
  /* gránáttároló: hátsó sor (sötétebb, eltolva) – a tároló 60 lövedéke két sorban áll */
  var mag=$("smag"),box=$("smagBox");if(mag&&box){var back=el("g",{"class":"pzmagback"});mag.insertBefore(back,box.nextSibling);
    for(var r=0;r<13;r++){var x=181+r*26;if(x>500)break;shellShape(back,x,366,-90,0.92);}}
  /* motor-erőforrás a teknő elején: blokk, hengerfejek, turbó, hajtómű-ház, hűtőventilátorok */
  var eng=$("sengine");if(eng){var g=el("g",{"class":"pzeng"},eng);
    el("rect",{x:578,y:322,width:70,height:44,rx:5,"class":"pzengb"},g);
    for(var c=0;c<4;c++)el("rect",{x:582+c*16,y:312,width:13,height:12,rx:2,"class":"pzcyl"},g);
    el("circle",{cx:662,cy:350,r:15,"class":"pzgear"},g);el("circle",{cx:662,cy:350,r:6,"class":"pzhub2"},g);
    el("rect",{x:604,y:300,width:24,height:9,rx:4,"class":"pzturbo"},g);el("path",{d:"M628 304 q12 0 14 10",fill:"none","class":"pzpipe"},g);
    for(var f=0;f<2;f++){var fx2=592+f*30;el("circle",{cx:fx2,cy:356,r:8,"class":"pzfan"},g);el("path",{d:"M"+(fx2-6)+" 356 h12 M"+fx2+" 350 v12",fill:"none","class":"pzpipe"},g);}
    var lb=eng.querySelector(".lblk");if(lb)eng.appendChild(lb);}
  /* toronygyűrű és toronykosár a torony padlóján */
  var ti=$("sturretIn");if(ti){var ring=el("g",{"class":"pzring"});ti.parentNode.insertBefore(ring,ti.nextSibling);
    el("ellipse",{cx:300,cy:288,rx:168,ry:7,"class":"pzringo"},ring);el("ellipse",{cx:300,cy:288,rx:150,ry:5,"class":"pzringi"},ring);
    for(var t=0;t<18;t++)el("rect",{x:136+t*18.5,y:285,width:2,height:6,"class":"pzringt"},ring);}
})();
var CAM={vb:null,raf:0,full:null};
function simSvgOn(){var s=$("simSvg");return s&&s.getBoundingClientRect().width>0;}
function camAsp(){var r=$("simSvg").getBoundingClientRect();return r.width>0&&r.height>0?r.width/r.height:1040/655;}
function camFull(){var a=camAsp(),w=1040,h=w/a;if(h<330){h=330;w=h*a;}return [500-w/2,505-h,w,h];}
function camOn(){if(CFG.simCam!=null)return !!CFG.simCam;var r=$("simSvg").getBoundingClientRect();return r.width>0&&r.width<720;}
function svgBox(n){try{var svg=$("simSvg"),r=n.getBoundingClientRect();if(!r.width&&!r.height)return null;var m=svg.getScreenCTM().inverse(),p=svg.createSVGPoint();p.x=r.left;p.y=r.top;var a=p.matrixTransform(m);p.x=r.right;p.y=r.bottom;var b=p.matrixTransform(m);return [a.x,a.y,b.x,b.y];}catch(e){return null;}}
function camTarget(ids){var full=camFull();if(!camOn()||!ids||!ids.length)return full;var B=null;
  ids.forEach(function(id){var n=typeof id==="string"?$(id):id;if(!n||!(n instanceof SVGElement)||!$("simSvg").contains(n))return;var b=svgBox(n);if(!b)return;B=B?[Math.min(B[0],b[0]),Math.min(B[1],b[1]),Math.max(B[2],b[2]),Math.max(B[3],b[3])]:b;});
  if(!B)return full;var a=camAsp(),pad=80,w=Math.max(B[2]-B[0]+pad*2,full[2]*0.74),h=Math.max(B[3]-B[1]+pad*2,w/a);w=Math.max(w,h*a);h=w/a;
  if(w>=full[2]*0.86)return full;var cx=(B[0]+B[2])/2,cy=(B[1]+B[3])/2,x=Math.min(Math.max(cx-w/2,-20),1020-w),y=Math.min(Math.max(cy-h/2,-800),505-h);return [x,y,w,h];}
function camFrame(){var svg=$("simSvg"),F=camFull();CAM.F=F;svg.setAttribute("viewBox",F.map(function(n){return n.toFixed(1);}).join(" "));svg.setAttribute("preserveAspectRatio","xMidYMid meet");}
function camApply(t,inst){var svg=$("simSvg"),F=CAM.F||camFull(),w=svg.clientWidth||svg.getBoundingClientRect().width;if(!w)return;var k=w/F[2],sc=F[2]/t[2],tx=-(t[0]-F[0])*k*sc,ty=-(t[1]-F[1])*k*sc;
  var red=inst||matchMedia("(prefers-reduced-motion: reduce)").matches;svg.style.transformOrigin="0 0";svg.style.transition=red?"none":"transform .7s cubic-bezier(.4,0,.2,1)";
  svg.style.transform=(Math.abs(sc-1)<.01&&Math.abs(tx)<1&&Math.abs(ty)<1)?"none":"translate("+tx.toFixed(1)+"px,"+ty.toFixed(1)+"px) scale("+sc.toFixed(4)+")";CAM.vb=t;}
function camTo(ids,inst){if(!simSvgOn())return;var svg=$("simSvg"),tr=svg.style.transform,tn=svg.style.transition;
  if(!CAM.F)camFrame();svg.style.transition="none";svg.style.transform="none";var t=camTarget(ids);svg.style.transform=tr;void svg.offsetWidth;svg.style.transition=tn;
  var same=CAM.vb&&t.every(function(v,i){return Math.abs(v-CAM.vb[i])<2;});if(same&&!inst)return;camApply(t,inst);}
var _hl1=hl;hl=function(ids){_hl1(ids);CAM.ids=ids;setTimeout(function(){camTo(ids);},30);};
function camRefresh(inst){if(simSvgOn()){camFrame();CAM.vb=null;camTo(CAM.ids,inst);}}
var CAMW=0;window.addEventListener("resize",function(){var w=innerWidth;if(Math.abs(w-CAMW)<3)return;CAMW=w;setTimeout(function(){camRefresh(true);},80);});
function simToolsSync(){$("simZoom").setAttribute("aria-pressed",String(camOn()));$("simZoom").classList.toggle("on",camOn());var xr=$("simSvg").classList.contains("xray");$("simXr").setAttribute("aria-pressed",String(xr));$("simXr").classList.toggle("on",xr);}
$("simZoom").addEventListener("click",function(){CFG.simCam=!camOn();saveCfg();simToolsSync();camRefresh();});
$("simXr").addEventListener("click",function(){var x=!$("simSvg").classList.contains("xray");$("simSvg").classList.toggle("xray",x);$("simSvg").classList.toggle("real",!x);CFG.simXray=x;saveCfg();simToolsSync();});
$("simX").addEventListener("click",function(){go("home");});
if(CFG.simXray){$("simSvg").classList.add("xray");$("simSvg").classList.remove("real");}
var _show2=show;show=function(id){_show2(id);if(id==="sim")setTimeout(function(){simToolsSync();camRefresh(true);},80);};
/* tűzparancs-változatok: minden futásnál más feladat és más lőelemek */
var SCEN=[
 {name:"Repeszgránát, becsapódásra",fk:["GRÁNÁT: REPESZ","GYÚJTÁS: BECSAPÓDÁSRA"],ok:"DM131A1 repeszgránát + PD544 gyújtó „pillanat” beállításban",
  bad:["RH1901 ködképző gránát + DM52C1 időzíthető gyújtó","DM131A1 repeszgránát + DM84 közelségi beállítás (12 m)"],
  e:"A repeszgránát (DM131A1) az élőerő, technikai eszközök, épületek pusztítására való. A PD544 pillanat- és késleltetett gyújtó: az ütőszeg ütközéskor indítja a gyújtási kört, vagyis becsapódásra robban.",band:"var(--band)"},
 {name:"Repeszgránát, légrobbanás a talaj felett",fk:["GRÁNÁT: REPESZ","GYÚJTÁS: KÖZELSÉGI"],ok:"DM131A1 repeszgránát + DM84 multifunkciós gyújtó közelségi módban (6/12 m)",
  bad:["DM131A1 repeszgránát + PD544 gyújtó „pillanat” beállításban","RH1902 ködképző gránát + DM52C1 időzíthető gyújtó"],
  e:"A DM84 multifunkciós gyújtó közelségi módban a radar jeladóval figyeli a talajtól mért távolságot, és 6 vagy 12 m-en indítja a gyújtást. A PD544 csak becsapódásra (pillanat/késleltetett) működik.",band:"var(--band)"},
 {name:"Ködfüggöny a saját erők takarására",fk:["GRÁNÁT: KÖDKÉPZŐ","GYÚJTÁS: IDŐZÍTETT"],ok:"RH1901/RH1902 ködképző gránát + DM52C1 időzíthető gyújtó",
  bad:["DM131A1 repeszgránát + PD544 gyújtó „pillanat” beállításban","DM131A1 repeszgránát + DM84 közelségi beállítás (6 m)"],
  e:"A ködképző gránát elsődlegesen a saját erők takarására, a fedett mozgás biztosítására való. Időzíthető gyújtót (DM52C1) használ, a kivető szerkezet a röppálya kiszámolt pontján indítja a ködképző altölteteket.",band:"#c9d1c4"}
];
var TAV=0,SC=null,ELO=0,ELM=0,ANG=0,CORR={o:0,m:0},BURST_FIRE=null;
function pick(){SC=SCEN[Math.floor(Math.random()*SCEN.length)];ELO=Math.floor(Math.random()*6400);
  TAV=9000+Math.floor(Math.random()*381)*50;ELM=Math.round(180+(TAV-9000)/19000*420+(Math.random()*40-20));ANG=ELM*360/6400;
  var sg=Math.random()<.5?-1:1;CORR={o:(Math.random()<.5?-1:1)*(10+Math.floor(Math.random()*36)),m:sg*(6+Math.floor(Math.random()*19)),d:sg*(100+Math.floor(Math.random()*7)*50)};
  Array.prototype.forEach.call(tokInner.querySelectorAll("rect"),function(r,i){if(i===1)r.setAttribute("fill",SC.band);});}
function corrVals(){return {o:(ELO+CORR.o+6400)%6400,m:Math.max(180,Math.min(660,ELM+CORR.m)),t:TAV+CORR.d};}
function mtr(n){return fmt(n)+" m";}
function obsTxt(){return (CORR.o>0?"BALRA":"JOBBRA")+" · "+(CORR.m>0?"RÖVID":"TÚL");}
function sec1(x){return x.toFixed(1).replace(".",",");}
async function reload(run,ts){var old=ATS;ATS=ts;try{tokS(324,344,-90,0,0);tokC(96,236,0,0);await frames2();
    var seq=[aPTM,aPTR,aProg,aPTA,aRam,aCharge,aClose];for(var i=0;i<seq.length;i++){await seq[i](run);if(!alive(run))return;}
    lamp("lpLoad","g");lamp("lpBreech","g");}finally{ATS=old;}}
async function aCorrect(run){SND.compressor(2.2);var c=corrVals();ELO=c.o;ELM=c.m;TAV=c.t;ANG=ELM*360/6400;
  var old=ATS;ATS=0.55;try{await aAim(run);}finally{ATS=old;}if(!alive(run))return;
  await reload(run,0.3);if(!alive(run))return;
  callout("2-es töltőkezelő","LÖVEG TÖLTVE!");$("fireBtn").classList.add("armed");wtReady(true);$("modeCap").textContent="Tűzkész";
  fke(["JAVÍTOTT LŐELEMEN ✓","LÖVEG TÖLTVE · TŰZKÉSZ","KÖVETKEZIK: 3 GRÁNÁT, HATÁSRA"]);}
/* valós sebességű ismétlő töltés (~3,5 mp): a PTM a lövés alatt már előkészíti a következő gránátot a szállítósínre,
   a 2-es töltőkezelő a csőfar mellett, a hátrasiklás útján kívül áll, és csak a töltet behelyezésére lép be. */
async function ptmStage(run){tokS(324,344,-90,0,0);await frames2();if(!alive(run))return;tokShell.setAttribute("opacity",1);
  setT("sptmArm","translateY(22px)",280);servo(.5,.5);await wait(300);if(!alive(run))return;SND.clunk();
  setT("sptmArm","translateY(-6px)",420);tokS(324,300,-90,null,420);await wait(440);if(!alive(run))return;
  tokS(300,284,0,null,300);setT("sptmArm","translateY(0)",300);await wait(320);if(!alive(run))return;
  setT("scar","translateX(100px)",420);tokS(400,284,0,null,420);await wait(440);SND.clunk();}
async function quickCycle(run){
  setT("scar","translateX(0)",380);tokS(370,242,0,null,380);SND.pneu(.4,.18);await wait(400);if(!alive(run))return;
  servo(.55,.8);setT("spta","rotate("+(-ANG)+"deg) translateY(-40px)",520);var p=rotP(370,202,ANG);tokS(p.x,p.y,-ANG,null,520);await wait(540);if(!alive(run))return;
  var q=rotP(470,205,ANG);SND.ram();tokS(q.x,q.y,-ANG,null,200);await wait(220);tokShell.setAttribute("opacity",0);lamp("lpLoad","a");wtAmmo(1);
  setT("spta","none",420);SND.pneu(.35,.15);await wait(440);if(!alive(run))return;
  var c=document.querySelectorAll(".scmod");for(var i=0;i<3;i++){var cc=c[(SIM.chg||0)+i];if(cc)cc.setAttribute("opacity",.12);}SIM.chg=(SIM.chg||0)+3;
  loaderTo(330,260);var a=rotP(400,212,ANG);tokC(a.x-30,a.y,1,0);await frames2();var b=rotP(440,205,ANG);tokC(b.x,b.y,null,320);await wait(330);if(!alive(run))return;
  tokChg.setAttribute("opacity",0);lamp("lpLoad","g");loaderTo(255,260);await wait(270);if(!alive(run))return;
  setT("swedge","translateY(-34px)",220);SND.breech();lamp("lpBreech","g");await wait(240);}
async function relay(run,m,dur){ELM=m;ANG=ELM*360/6400;var m0=AIM0.m;servo(dur/1000,.8);setT("sgun","rotate("+(-ANG)+"deg)",dur);
  var t0=performance.now();await new Promise(function(res){(function st(){if(!alive(run))return res();var k=Math.min(1,(performance.now()-t0)/dur);$("roM").textContent=v3(Math.round(m0+(ELM-m0)*k));if(k<1)requestAnimationFrame(st);else res();})();});
  AIM0.m=ELM;}
function buildBurst(st,body){var run=SIM.run,B={n:0,t0:0,ready:true,busy:false},tm=0;
  var w=document.createElement("div");w.className="burst";
  w.innerHTML="<div class='bstat'><span class='bn'>0 / 3</span><span class='bt'>0,0 mp</span><span class='br'></span></div><button type='button' class='bfire'>TŰZ</button><div class='bhint'>Nyomd, amint „TÖLTVE”. Az óra az első lövéssel indul.</div>";
  body.appendChild(w);var bn=w.querySelector(".bn"),bt=w.querySelector(".bt"),br=w.querySelector(".br"),bf=w.querySelector(".bfire");
  function tick(){if(!alive(run)||!B.t0||B.n>=3&&!B.busy)return;bt.textContent=sec1((performance.now()-B.t0)/1000)+" mp";tm=requestAnimationFrame(tick);}
  function setReady(r){B.ready=r;br.textContent=r?"TÖLTVE ✓":"TÖLT…";br.className="br"+(r?" ok":"");bf.classList.toggle("armed",r);$("fireBtn").classList.toggle("armed",r);}
  setReady(true);
  async function fire(){if(!alive(run)||B.n>=3)return;
    if(!B.ready||B.busy){bf.classList.remove("nope");void bf.offsetWidth;bf.classList.add("nope");buzz(25);return;}
    B.busy=true;if(!B.t0){B.t0=performance.now();tick();}
    B.n++;bn.textContent=B.n+" / 3";setReady(false);
    if(B.n===3){var sec=(performance.now()-B.t0)/1000;SIM.burst=sec;cancelAnimationFrame(tm);bt.textContent=sec1(sec)+" mp";}
    fke(["HATÁSRA: LÖVÉS "+B.n+" / 3",B.n<3?"ÚJRATÖLTÉS…":"SOROZAT VÉGE"]);
    if(B.n<3){await Promise.all([aFire(run,{dx:0,burst:true}),ptmStage(run)]);if(!alive(run))return;await quickCycle(run);if(!alive(run))return;setReady(true);B.busy=false;}
    else{await aFire(run,{dx:0,burst:true});if(!alive(run))return;}
    if(B.n<3)return;
    BURST_FIRE=null;br.textContent="KÉSZ";callout(SIM.burst<=10?"Kiváló – a névleges értéken belül":"Sorozat leadva","3 LÖVÉS · "+sec1(SIM.burst)+" MP");
      await wait(900);if(!alive(run))return;w.classList.add("fin");stepDone(SIM.tries===0,true,w);}
  bf.addEventListener("click",fire);BURST_FIRE=fire;}
/* MRSI: egy löveg 5 gránátot lő különböző csőemelkedéssel és töltettel úgy, hogy egyszerre csapódjanak be.
   A meredekebb röppályájú (hosszabb repülési idejű) lövés megy elsőnek; a késleltetés a repülési idők különbsége.
   Az értékek gyakorló példák, nem lőtáblázati adatok. */
var MRSI_PLAN=[{m:740,ch:6,tof:68},{m:650,ch:6,tof:63},{m:560,ch:5,tof:58},{m:470,ch:5,tof:53},{m:380,ch:4,tof:48}];
function buildMrsi(st,body){var run=SIM.run,P=MRSI_PLAN,T0=0,n=0,shots=[],busy=true,ready=false,tm=0,auto=null;
  var w=document.createElement("div");w.className="burst mrsi";
  var rows=P.map(function(r,i){return "<tr data-i='"+i+"'><td>"+(i+1)+".</td><td>"+r.m+" v</td><td>"+r.ch+"</td><td>"+r.tof+" mp</td><td>T+"+(P[0].tof-r.tof)+"</td><td class='mx'></td></tr>";}).join("");
  w.innerHTML="<table class='mplan'><thead><tr><th>#</th><th>Mag.</th><th>Tölt.</th><th>Repülés</th><th>Indítás</th><th></th></tr></thead><tbody>"+rows+"</tbody></table>"+
    "<div class='bstat'><span class='bn'>0 / 5</span><span class='bt'>—</span><span class='br'></span></div><button type='button' class='bfire'>TŰZ</button><div class='bhint'>Az 1. lövés indítja az órát (T+0). A többit pontosan a saját T+ időpontjában lődd ki – a löveg közben magától átirányoz és tölt.</div>";
  body.appendChild(w);var bn=w.querySelector(".bn"),bt=w.querySelector(".bt"),br=w.querySelector(".br"),bf=w.querySelector(".bfire");
  function rowSet(i,cls,txt){var tr=w.querySelector("tr[data-i='"+i+"']");if(!tr)return;tr.className=cls;if(txt!=null)tr.querySelector(".mx").textContent=txt;}
  function setReady(r,txt){ready=r;br.textContent=txt||(r?"TÖLTVE ✓":"IRÁNYZ/TÖLT…");br.className="br"+(r?" ok":"");bf.classList.toggle("armed",r);$("fireBtn").classList.toggle("armed",r);}
  function due(i){return P[0].tof-P[i].tof;}
  function tick(){if(!alive(run)||n>=5)return;var t=(performance.now()-T0)/1000,d=due(n)-t;
    bt.textContent=d>0.05?"T−"+sec1(d)+" mp":(d>-0.6?"MOST!":"KÉSÉS "+sec1(-d)+" mp");bt.classList.toggle("now",Math.abs(d)<0.6);
    if(ready&&d<-2.5&&!busy)fire(true);tm=requestAnimationFrame(tick);}
  async function prep(i){busy=true;setReady(false);rowSet(i,"cur");fke(["MRSI · LÖVÉS "+(i+1)+" / 5","MAGASSÁG "+P[i].m+" v · TÖLTET "+P[i].ch,"REPÜLÉSI IDŐ "+P[i].tof+" MP"]);
    var jobs=[relay(run,P[i].m,1100)];jobs.push(i>0?quickCycle(run):ptmStage(run).then(function(){return alive(run)?quickCycle(run):0;}));await Promise.all(jobs);if(!alive(run))return;busy=false;setReady(true);}
  async function fire(autoFired){if(!alive(run)||n>=5)return;
    if(!ready||busy){bf.classList.remove("nope");void bf.offsetWidth;bf.classList.add("nope");buzz(25);return;}
    var now=performance.now();if(n===0){T0=now;tick();}var t=(now-T0)/1000,err=t-due(n);
    if(n>0&&err<-1.2){bf.classList.remove("nope");void bf.offsetWidth;bf.classList.add("nope");buzz(25);br.textContent="KORAI! VÁRJ…";return;}
    shots.push({t:t,err:n===0?0:err});rowSet(n,"done",n===0?"T+0":(err>=0?"+":"−")+sec1(Math.abs(err))+" mp");
    var i=n;n++;bn.textContent=n+" / 5";setReady(false,n<5?"IRÁNYZ/TÖLT…":"KÉSZ");
    if(i<4){await Promise.all([aFire(run,{dx:0,burst:true,noImpact:true}),ptmStage(run)]);if(!alive(run))return;await prep(i+1);return;}
    await aFire(run,{dx:0,burst:true,noImpact:true});if(!alive(run))return;cancelAnimationFrame(tm);
    var imp=shots.map(function(s2,k){return s2.t+P[k].tof;}),spread=Math.max.apply(null,imp)-Math.min.apply(null,imp);SIM.mrsi=spread;
    bt.textContent="ablak: "+sec1(spread)+" mp";fke(["MRSI LEADVA · 5 GRÁNÁT ÚTON","BECSAPÓDÁSI ABLAK: "+sec1(spread)+" MP","(GYORSÍTOTT REPÜLÉSI IDŐ)"]);
    callout("Tűzvezetés","5 gránát úton – figyeld a célt!");await wait(2200);if(!alive(run))return;
    var base=Math.min.apply(null,imp);imp.forEach(function(v,k){setTimeout(function(){if(alive(run))bfBlast(930+(k-2)*13,436,1.25);},(v-base)*250);});
    await wait(500+spread*250);if(!alive(run))return;
    callout(spread<=2?"MRSI – egyszerre csapódtak be!":"MRSI – túl széthúzott becsapódás","5 GRÁNÁT · "+sec1(spread)+" MP ABLAK");
    await wait(1600);if(!alive(run))return;w.classList.add("fin");stepDone(SIM.tries===0,true,w);}
  bf.addEventListener("click",function(){fire(false);});BURST_FIRE=function(){fire(false);};
  loaderTo(255,700);prep(0);}
function v4(n){return ("000"+n).slice(-4);} function v3(n){return ("00"+n).slice(-3);}

function resetScene(){
  ["sgun","spta","swedge","shatchLid","needle","sptmArm","scar","sprog","srecoil",tokShell,tokChg,loader,"simPzh"].forEach(function(n){var x=typeof n==="string"?$(n):n;x.style.transition="none";});
  $("sgun").style.transform="rotate(0deg)";AIM0={o:0,m:0,t:0};ATS=1;BURST_FIRE=null;$("tgt").setAttribute("opacity",0);$("spta").style.transform="none";$("swedge").style.transform="translateY(0)";
  $("shatchLid").style.transform="rotate(-70deg)";$("needle").style.transform="rotate(0deg)";$("sptmArm").style.transform="translateY(0)";
  $("scar").style.transform="translateX(0)";$("sprog").style.transform="none";$("srecoil").style.transform="none";$("simPzh").style.transform="none";
  tokS(324,344,-90,0,0);tokC(96,236,0,0);loaderTo(185,0);loaderTag.textContent="2-ES TÖLTŐ";loader.setAttribute("opacity",1);
  fx.innerHTML="";$("roO").textContent="0000";$("roM").textContent="000";$("roT").textContent="—";
  Array.prototype.forEach.call(document.querySelectorAll(".scmod"),function(c){c.setAttribute("opacity",1);});
  ["lpSys","lpNav","lpHatch","lpSafe","lpLoad","lpBreech"].forEach(function(i){lamp(i,"");});lamp("lpHatch","a");lamp("lpSafe","g");
  $("fireBtn").classList.remove("armed");fke(["RENDSZER: KI"]);$("modeCap").textContent="Kikapcsolva";
  $("wtTur").style.transition="none";$("wtTur").style.transform="rotate(0deg)";wtAmmo(0);wtReady(false);$("callout").classList.add("hide");BFX.innerHTML="";
  setTimeout(function(){["sgun","spta","swedge","shatchLid","needle","sptmArm","scar","sprog","srecoil",tokShell,tokChg,loader,"simPzh"].forEach(function(n){var x=typeof n==="string"?$(n):n;x.style.transition="";});},40);
}

/* részanimációk */
var AIM0={o:0,m:0,t:0};
async function aAim(run){var D=2400;servo(D/1000);fke(["AUTOMATA IRÁNYZÁS","CÉL: TÁV "+mtr(TAV),"OLDAL "+v4(ELO)+" v · MAG. "+v3(ELM)+" v","MOZGÁS…"]);
  setT("sgun","rotate("+(-ANG)+"deg)",D);setT("needle","rotate("+(ELO*360/6400)+"deg)",D);setT("wtTur","rotate("+(ELO*360/6400)+"deg)",D);
  var o0=AIM0.o,m0=AIM0.m,t00=AIM0.t||TAV,DD=D*ATS,t0=performance.now();await new Promise(function(res){(function step(){if(!alive(run))return res();var k=Math.min(1,(performance.now()-t0)/DD),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
    $("roO").textContent=v4(Math.round(o0+(ELO-o0)*e));$("roM").textContent=v3(Math.round(m0+(ELM-m0)*e));$("roT").textContent=fmt(Math.round((t00+(TAV-t00)*e)/10)*10);if(k<1)requestAnimationFrame(step);else res();})();});
  AIM0={o:ELO,m:ELM,t:TAV};if(!alive(run))return;fke(["AUTOMATA IRÁNYZÁS","TÁV "+mtr(TAV),"OLDAL "+v4(ELO)+" v · MAGASSÁG "+v3(ELM)+" v","LŐELEMEN ✓"]);SND.clunk();}
async function aPTM(run){tokShell.setAttribute("opacity",1);servo(1.2,0.5);setT("sptmArm","translateY(22px)",500);await wait(550);if(!alive(run))return;SND.clunk();
  setT("sptmArm","translateY(-6px)",900);tokS(324,300,-90,null,900);await wait(950);if(!alive(run))return;
  tokS(300,284,0,null,700);setT("sptmArm","translateY(0)",500);await wait(750);SND.clunk();}
async function aPTR(run){servo(1,0.6);setT("scar","translateX(100px)",1000);tokS(400,284,0,null,1000);await wait(1050);SND.clunk();}
async function aProg(run){setT("sprog","translateX(-8px)",350);$("sprog").setAttribute("fill","var(--gold)");SND.chime();await wait(900);if(!alive(run))return;
  setT("sprog","none",300);$("sprog").setAttribute("fill","var(--muted)");fke(["GYÚJTÓ PROGRAMOZVA","LŐSZER: "+SC.fk[0].replace("GRÁNÁT: ","")]);await wait(300);}
async function aPTA(run){tokS(370,242,0,null,700);setT("scar","translateX(0)",900);await wait(750);if(!alive(run))return;servo(1.2,0.8);SND.pneu(0.6,0.2);
  setT("spta","rotate("+(-ANG)+"deg) translateY(-40px)",1100);var p=rotP(370,202,ANG);tokS(p.x,p.y,-ANG,null,1100);await wait(1150);SND.clunk();}
async function aRam(run){var p=rotP(470,205,ANG);SND.ram();tokS(p.x,p.y,-ANG,null,260);await wait(240);tokShell.setAttribute("opacity",0);lamp("lpLoad","a");wtAmmo(1);
  fke(["GRÁNÁT BETÖLTVE","SZÖG: "+v3(ELM)+" v · NYOMÁS A SÚLYFOK. SZERINT"]);}
async function aCharge(run){setT("spta","none",900);servo(0.9,0.7);SND.pneu(0.45,0.16);await wait(950);if(!alive(run))return;SND.clunk();
  var c=document.querySelectorAll(".scmod");for(var i=0;i<3;i++){var cc=c[(SIM.chg||0)+i];if(cc)cc.setAttribute("opacity",.12);}SIM.chg=(SIM.chg||0)+3;
  tokC(146,222,1,500);await wait(500);loaderTo(330,1500);tokC(350,212,null,1500);await wait(1550);if(!alive(run))return;
  var p=rotP(440,205,ANG);tokC(p.x,p.y,null,700);await wait(700);tokChg.setAttribute("opacity",0);lamp("lpLoad","g");
  fke(["TÖLTET BEHELYEZVE","PTA: KÉSZENLÉTI ✓"]);loaderTag.textContent="CSŐFAR MÖGÖTT!";}
async function aClose(run){setT("swedge","translateY(-34px)",350);SND.breech();lamp("lpBreech","g");await wait(400);loaderTag.textContent="2-ES TÖLTŐ";loaderTo(170,1100);await wait(1100);
  fke(["ÉKZÁR: LEZÁRVA ✓","CSŐFAR MÖGÖTT: SZABAD"]);}
async function aLoaded(run){callout("2-es töltőkezelő","LÖVEG TÖLTVE!");SND.chime();lamp("lpLoad","g");lamp("lpBreech","g");
  fke(["LÖVEG TÖLTVE","GRÁNÁT ✓  TÖLTET ✓","ÉKZÁR: LEZÁRVA ✓"]);await wait(1600);}
async function aReady(run){callout("Lövegparancsnok","TŰZKÉSZ!");SND.lock();$("fireBtn").classList.add("armed");wtReady(true);$("modeCap").textContent="Tűzkész";
  fke(["TŰZKÉSZ ✓","TÁV "+mtr(TAV)+" · "+v4(ELO)+" / "+v3(ELM)+" v","VÁRAKOZÁS: „TŰZ!” PARANCS"]);await wait(1600);}
function puff(x,y,r,col,dx,dy,dur,delay){var c=el("circle",{cx:x,cy:y,r:r,fill:col,opacity:0},fx);
  c.animate([{opacity:0,transform:"translate(0,0) scale(.3)"},{opacity:.85,offset:.12},{opacity:0,transform:"translate("+dx+"px,"+dy+"px) scale(2.2)"}],{duration:dur,delay:delay||0,easing:"ease-out",fill:"forwards"});
  c.style.transformBox="fill-box";c.style.transformOrigin="center";setTimeout(function(){c.remove();},dur+(delay||0)+50);}
async function aFire(run,o){o=o||{};buzz([45,30,90]);
  var m=rotP(985,205,ANG),dirx=Math.cos(ANG*Math.PI/180),diry=-Math.sin(ANG*Math.PI/180);
  SND.shot();$("fireBtn").classList.remove("armed");
  var sc=$("scene");sc.classList.remove("shake");void sc.offsetWidth;sc.classList.add("shake");
  var f=$("flashov");f.onanimationend=function(){f.classList.remove("go");};f.style.background="radial-gradient(circle at "+((m.x+20)/10.4)+"% "+((m.y+150)/6.55)+"%,#fff6c8,#ffb547 14%,transparent 40%)";f.classList.remove("go");void f.offsetWidth;f.classList.add("go");
  /* torkolattűz */
  var fl=el("g",{transform:"translate("+m.x+","+m.y+") rotate("+(-ANG)+")"},fx);
  el("ellipse",{cx:40,cy:0,rx:60,ry:22,fill:"#ffcf5a"},fl);el("ellipse",{cx:22,cy:0,rx:30,ry:14,fill:"#fff4c4"},fl);
  el("ellipse",{cx:-6,cy:-18,rx:18,ry:10,fill:"#ffb547"},fl);el("ellipse",{cx:-6,cy:18,rx:18,ry:10,fill:"#ffb547"},fl);
  fl.animate([{opacity:1},{opacity:0}],{duration:260,fill:"forwards"});setTimeout(function(){fl.remove();},300);
  /* lövedék kirepül */
  var pr=el("circle",{cx:m.x,cy:m.y,r:4,fill:"#3a3a30"},fx);pr.animate([{transform:"translate(0,0)"},{transform:"translate("+(dirx*420)+"px,"+(diry*420)+"px)"}],{duration:380,fill:"forwards"});setTimeout(function(){pr.remove();},400);
  /* hátrasiklás és visszatérés, jármű megbillen */
  $("srecoil").style.transition="transform 60ms cubic-bezier(.1,.9,.2,1)";$("srecoil").style.transform="translateX(-60px)";
  $("simPzh").style.transformOrigin="380px 456px";$("simPzh").animate([{transform:"translate(0,0) rotate(0)"},{transform:"translate(-5px,2px) rotate(-1.1deg)",offset:.12},{transform:"translate(-2px,0) rotate(.5deg)",offset:.38},{transform:"translate(-1px,0) rotate(-.25deg)",offset:.62},{transform:"translate(0,0) rotate(.08deg)",offset:.82},{transform:"translate(0,0) rotate(0)"}],{duration:1500,easing:"ease-out"});
  /* lökéshullám-gyűrű a torkolatnál */
  var sw=el("circle",{cx:m.x,cy:m.y,r:10,fill:"none",stroke:"rgba(255,240,200,.8)","stroke-width":3},fx);sw.style.transformBox="fill-box";sw.style.transformOrigin="center";
  sw.animate([{transform:"scale(1)",opacity:.9},{transform:"scale(14)",opacity:0}],{duration:520,easing:"ease-out",fill:"forwards"});setTimeout(function(){sw.remove();},560);
  /* a többkamrás csőszájfék oldalra és kissé hátra fújja a gázt: két csóva a cső két oldalán */
  [[1,-1],[1,1]].forEach(function(sg){for(var q=0;q<4;q++){var nx=-diry*sg[1],ny=dirx*sg[1];puff(m.x-dirx*12,m.y-diry*12,9+q*3,q%2?"#c9b98e":"#e7d8a8",nx*(60+q*28)-dirx*20,ny*(60+q*28)-diry*20-10,1500+q*250,q*25);}});
  /* torkolatfék oldalra fújt füstje, por a talajon */
  for(var i=0;i<7;i++){puff(m.x+dirx*(i*6),m.y+diry*(i*6),12+i*2,i%2?"#8d8875":"#a39d86",(Math.random()-.3)*90,-30-Math.random()*60,2600,i*40);}
  puff(m.x,m.y,10,"#9a937c",-dirx*30,-50,2200,120);puff(m.x,m.y,10,"#9a937c",40,40,2200,120);
  for(var j=0;j<6;j++){puff(640+j*55,452,16,"#7b6a4b",(j-2.5)*14,-26-Math.random()*20,2400,80+j*30);}
  await wait(80);$("srecoil").style.transition="transform 900ms cubic-bezier(.45,0,.25,1)";$("srecoil").style.transform="none";
  fke(["LÖVÉS LEADVA","HÁTRASIKLÁS: 700 mm","V0 MÉRÉS: OK"]);lamp("lpLoad","");wtAmmo(0);wtReady(false);$("modeCap").textContent="Lövés leadva";
  if(!o.noImpact)setTimeout(function(){if(!alive(run))return;bfBlast(930+(o.dx||0),436,1.25);if(o.txt)setTimeout(function(){if(alive(run))callout(o.txt[0],o.txt[1]);},500);},o.burst?900:1900);
  await wait(1300);if(!alive(run))return;setT("swedge","translateY(0)",250);SND.clang(0.45,null,260);SND.pneu(0.35,0.15);lamp("lpBreech","");
  fke(["LÖVÉS LEADVA","HÁTRASIKLÁS: 700 mm","V0 MÉRÉS: OK","ZÁR: NYITVA (ÖNMŰKÖDŐ)"]);$("srecoil").style.transition="";}

var STEPS=[
 {t:"Bekapcsolás előtt",who:"Lövegparancsnok",hl:["sgun","sptr"],
  sit:function(){return "A löveg tüzelőállásban áll, a torony kikapcsolva, a 2-es töltőkezelő a torony hátsó részében. Mi az első teendő?";},
  opts:[["Figyelmeztetem a személyzetet és a környéken tartózkodókat, és ellenőrzöm, hogy a torony, a cső és a lőszerszállító útjában nincs személy vagy tárgy.",1],
        ["Azonnal harci üzembe kapcsolom a tornyot, hogy időt nyerjünk.",0],
        ["Kinyitom a lőszertárolót, és beküldöm a töltőkezelőt ellenőrizni a gránátokat.",0]],
  e:"Bekapcsolás előtt a személyzetet és a környéken tartózkodókat figyelmeztetni kell. A lövegparancsnok felelős, hogy a torony forgásterében, a cső és lőszerszállító rendszerek útjában se személy, se tárgy ne legyen.",r:"2. Biztonsági rendszabályok (7. o.)",
  run:async function(){lamp("lpSys","a");fke(["PZH 2000 HU","FIGYELMEZTETÉS KIADVA","ÚTVONAL SZABAD"]);}},
 {t:"Rendszerindítás",who:"Lövegparancsnok",hl:["ssigma","fkeBox"],
  sit:function(){return "A terület szabad. Hogyan indul a navigációs rendszer?";},
  opts:[["„Készültség” üzemmód: a Sigma 30 bekapcsolása, majd az önellenőrzés betölti az indítási adatokat a háttértárolóból a munkamemóriába.",1],
        ["Először a GPS-t kell bekapcsolni, a Sigma 30 csak lövés után indul.",0],
        ["A navigációt a tűzparancs megérkezése után kell elindítani.",0]],
  e:"Rendszerindítás – üzemmód: készültség (= Sigma 30 bekapcsolása). Önellenőrzés: a járműre és a felhasználóra vonatkozó indítási adatokat áttölti egy háttértárolóból a munkamemóriába.",r:"10. Navigációs rendszer (36. o.)",
  run:async function(run){lamp("lpSys","g");lamp("lpNav","a");$("modeCap").textContent="Készültség";
    var L=["SIGMA 30 ......... BE","ÜZEMMÓD: KÉSZÜLTSÉG","ÖNELLENŐRZÉS …"];for(var i=1;i<=3;i++){fke(L.slice(0,i));SND.tick();await wait(350);if(!alive(run))return;}
    fke(["SIGMA 30 ......... BE","ÜZEMMÓD: KÉSZÜLTSÉG","ÖNELLENŐRZÉS ...... OK"]);SND.compressor(2.6);}},
 {t:"Tájolás",who:"Lövegparancsnok",hl:["ssigma","dial"],
  sit:function(){return "A löveg a legutóbbi kikapcsolás óta nem mozdult el, a tárolt helyzet egyezik a tényleges helyzettel. Melyik tájolást választod?";},
  opts:[["Stored Heading (eltárolt irányadat): kb. 90 mp után navigáció- és tűzkész, a 15 perces tájolás a háttérben lefut.",1],
        ["Giroszkópos tájolás, és megvárom a teljes 15 percet, mielőtt bármit csinálnék.",0],
        ["Tájolás nélkül indulok, a GPS majd korrigál lövés közben.",0]],
  e:"Ha a jelenlegi helyzet megegyezik a legutolsó kikapcsoláskor elmentett helyzettel, a rendszer 90 másodperc után navigáció- és tűzkész, a tájolás folyamata (15 perc) a háttérben lefut.",r:"10. Navigációs rendszer (36. o.)",
  run:async function(run){for(var s=0;s<=90;s+=10){fke(["TÁJOLÁS: STORED HEADING",s+" / 90 MP"]);await wait(110);if(!alive(run))return;}lamp("lpNav","g");fke(["TÁJOLÁS: STORED HEADING","NAVIGÁCIÓKÉSZ ✓","(HÁTTÉR: 15 PERC)"]);}},
 {t:"Harci üzem előtt",who:"Lövegparancsnok",hl:["shatchLid","lamps"],
  sit:function(){return "A rendszer tűzkész, a búvónyílás még nyitva. Mit kell elvégezni, mielőtt a tűzfeladat elindul?";},
  opts:[["Bezárom a búvónyílásokat – tűzfeladat közben minden esetben zárva kell lenniük.",1],
        ["A búvónyílást nyitva hagyom, hogy a lőporgáz távozzon.",0],
        ["A biztonsági kapcsolót „átjáró szabad” (ZÖLD) állásban hagyom, hogy bárki ki-be járhasson tűzfeladat közben.",0]],
  e:"Tűzfeladat közben a búvónyílásokat minden esetben be kell zárni. A lőporgázokat a füstelszívó vezeti ki a csőből. Az „átjáró szabad” (ZÖLD) állás a ki- és beszálláshoz, illetve a lőszerszállító elemek közé való belépéshez kell.",r:"2. Biztonsági rendszabályok (7–8. o.)",
  run:async function(){setT("shatchLid","rotate(0deg)",600);await wait(600);SND.clang(0.55,null,190);lamp("lpHatch","g");lamp("lpSafe","");$("modeCap").textContent="Harci üzem";fke(["BÚVÓNYÍLÁS ..... ZÁRVA","ÜZEMMÓD: HARCI","VÁRAKOZÁS TŰZPARANCSRA"]);}},
 {t:"Tűzparancs érkezett",who:"Lövegparancsnok",hl:["fkeBox"],
  pre:function(){SND.chime();fke(["TŰZPARANCS ÉRKEZETT","FELADAT: "+SC.name.toUpperCase(),"TÁV "+mtr(TAV),"OLDAL "+v4(ELO)+" v · MAG. "+v3(ELM)+" v"]);},
  sit:function(){return "Megérkezett a tűzparancs az FKE-re („"+SC.name+"”). Honnan és hogyan jöttek az adatok?";},
  opts:[["Digitális adatösszeköttetésen (IC2A) a tűzvezető ponttól: célkoordináták, lőszer- és időjárási adatok, fedezőgerinc; a lőelemeket a számítógép számolja.",1],
        ["Hangrádión, a lőelemeket az irányzó számolja ki térképről.",0],
        ["A V0-mérőműszer küldi a célkoordinátákat.",0]],
  e:"(Digitális) rádióhullámos adatösszeköttetés → „IC2A” → tüzérségi rendszereket köti össze. A tűzvezető pont biztosítja a célkoordinátákat, lőszeradatokat, fedezőgerinc legmagasabb pontjait, időjárási adatokat. A V0-mérő a kezdősebességet méri.",r:"1. Általános adatok (3–4. o.)"},
 {t:"Lőszer kiválasztása",who:"Lövegparancsnok",hl:["smagBox","fkeBox"],dyn:true,
  sit:function(){return "Feladat: „"+SC.name+"”. Melyik gránát–gyújtó párosítás felel meg a tananyag szerint?";},
  opts:function(){return [[SC.ok,1],[SC.bad[0],0],[SC.bad[1],0]];},
  e:function(){return SC.e;},r:"11. Lőszerek (39–45. o.)",
  run:async function(){fke(["LŐSZER KIJELÖLVE",SC.fk[0],SC.fk[1],"TÖLTET: DM72/DM92 MODULÁRIS"]);}},
 {t:"Irányzás",who:"Irányzó",hl:["sgun","dial"],
  sit:function(){return "Közvetett tüzelés, automata üzem. A löveg 0 vonáson áll, a cél távolsága "+mtr(TAV)+", a lőelem oldal "+v4(ELO)+" v, magasság "+v3(ELM)+" v (≈"+ANG.toFixed(1)+"°). Hogyan áll rá a löveg?";},
  opts:[["Automata irányzás: az irányzó rendszer szervomotorjai a tornyot oldalirányban, a csövet magasságban a számított lőelemekre állítják.",1],
        ["A vezérlőkarral, a „Közvetlen irányzás” nyomókapcsolóval irányzok.",0],
        ["Kézikerékkel tekerem be, a szervomotort közben bekapcsolva hagyom.",0]],
  e:"Beépített automata irányzó és tűzvezető berendezés: automatizált az irányzás és annak javítása. A vezérlőkar vezérelt irányzás módban használható (FKE), a „Közvetlen irányzás” a közvetlen tüzeléshez való. Elektromos módban a tengelykapcsoló leválasztja a kézi hajtóművet, a kézikerék szabadon forog.",r:"1. Általános adatok (3. o.) · 3. Fegyverrendszer (17–18. o.)",
  run:aAim},
 {t:"A gránát útja",who:"Töltőrendszer (TRVE)",hl:["smagBox","sptmBox","sptr","sprog","sptaBar"],order:true,
  sit:function(){return "A cső "+v3(ELM)+" vonáson áll. Indul az automata töltés: kattints sorban, mi történik a gránáttal! Minden helyes lépést le is játszunk.";},
  items:["PTM: kiveszi a gránátot a lőszertárolóból","PTR: átveszi és a szállítósínen viszi","Programozó fej: rácsúszik a gyújtóra, beállítja","PTA: átveszi és töltősíkba emeli"],
  anims:[withAct(aPTM,["sptmArm","sptmBox"]),withAct(aPTR,["scar","sptr"]),withAct(aProg,["sprog"]),withAct(aPTA,["spta"])],
  e:"A PTM a lőszertárolóból kiveszi a gránátot és átadja a szállítósínnek (PTR). A sínben a programozó fej rácsúszik a gyújtóra és beállítja a kezdőelemet. A PTR átadja a töltőkarnak (PTA), ami a cső emelkedési tengelyével azonos pont körül a csőfar mögé, töltősíkba emeli.",r:"5. Lőszerszállító rendszer (23–25. o.)"},
 {t:"Betöltés",who:"Töltőrendszer (PTA)",hl:["sptaBar","sbreech"],
  sit:function(){return "A gránát a töltőkaron, töltősíkban, a cső "+v3(ELM)+" vonáson (≈"+ANG.toFixed(1)+"°). Hogyan tölti be a PTA?";},
  opts:[["Az emelkedési szögnek és a lövedék súlyfokozatának megfelelő nyomással tölti be.",1],
        ["Mindig azonos nyomással, a szögtől és a súlyfokozattól függetlenül.",0],
        ["A töltőkezelő kézzel tolja be, a PTA csak megtartja a gránátot.",0]],
  e:"Töltőkar (PTA): automata vagy kézi üzemmódban a gránátot a csőfar mögé töltősíkba emeli, és az emelkedési szögnek és a lövedék súlyfokozatának megfelelő nyomással betölti. Nagy emelkedésnél a lövegzár megakadályozza a lövedék kicsúszását.",r:"5. Lőszerszállító rendszer (24. o.) · 3. Fegyverrendszer (14. o.)",
  run:withAct(aRam,["spta","sbreech"])},
 {t:"Töltet behelyezése előtt",who:"2-es töltőkezelő",hl:["sptaBar","schgBox"],
  sit:function(){return "A gránát a csőben, a töltőkar még töltőhelyzetben a csőfar mögött. A 2-es töltőkezelő a töltettárolónál vár a modulokkal. Mit kell szigorúan elvégezni a töltet behelyezése előtt?";},
  opts:[["A töltőkart (PTA) a csőhátrasiklás útjából csőfar alatti vagy készenléti helyzetbe kell hajtani és ott rögzíteni.",1],
        ["A PTA-t töltőhelyzetben hagyom, így gyorsabb a következő lövés.",0],
        ["A PTA szelepét „Lövedékeltávolítás” állásba teszem.",0]],
  e:"Lövés előtt a töltőkart a csőhátrasiklás útjából le kell hajtani csőfar alatti helyzetbe vagy készenléti helyzetbe, és ott rögzíteni kell. Ezt minden esetben szigorúan a töltet behelyezése előtt el kell végezni. A „Lövedékeltávolítás” a munkatartály leeresztésére szolgál a lőszer kivétele előtt.",r:"2. Biztonsági rendszabályok (8. o.) · 5. Lőszerszállító rendszer (24. o.)",
  run:aCharge},
 {t:"Zárás és ellenőrzés",who:"Lövegparancsnok",hl:["swedge",loader],
  sit:function(){return "A töltet a helyén, a 2-es töltőkezelő a csőfar mögött áll, a normál hátrasiklás útjában. Mit teszel, mielőtt az ékzár lezár?";},
  opts:[["Kiparancsolom: a lövedék betöltése után senki nem tartózkodhat a csőfar mögött. Ellenőrzöm, hogy a zár teljesen lezárt-e.",1],
        ["Hagyom, a hátrasiklás csak 70 mm, oda nem ér el.",0],
        ["Nem számít, mert a zár lövés után nem nyit ki magától.",0]],
  e:"A lövedék betöltése után senki nem tartózkodhat a csőfar mögött! A normál hátrasiklás 700 mm. A félautomata ékzár megakadályozza a lövést, ha nincs teljesen lezárt állapotban, és lövés után önműködően nyit.",r:"2. Biztonsági rendszabályok (7. o.) · 3. Fegyverrendszer (14. o.)",
  run:aClose},
 {t:"Löveg töltve",who:"Töltőkezelő → lövegparancsnok",hl:["lamps","swedge"],
  sit:function(){return "A gránát betöltve, a töltet behelyezve, az ékzár lezárt, a csőfar mögött senki. Mi a következő lépés?";},
  opts:[["Jelentés a lövegparancsnoknak: „Löveg töltve!” – a parancsnok a kijelzőkön ellenőrzi: Töltve ✓, Ékzár zárva ✓.",1],
        ["Jelentés nélkül azonnal megnyomom a TŰZ gombot, hogy időt nyerjünk.",0],
        ["A töltőkezelő a csőfar mögé áll, hogy lövés közben szemmel ellenőrizze a zárat.",0]],
  e:"A töltés befejezését jelenteni kell, a lövegparancsnok pedig a kezelőegységek és kijelzők alapján meggyőződik a löveg állapotáról (töltve, ékzár lezárva). A lövedék betöltése után senki nem tartózkodhat a csőfar mögött; a félautomata ékzár megakadályozza a lövést, ha nincs teljesen lezárva.",r:"2. Biztonsági rendszabályok (7. o.) · 3. Fegyverrendszer (14. o.)",
  run:aLoaded},
 {t:"Tűzkész",who:"Lövegparancsnok",hl:["fkeBox","sgun"],
  sit:function(){return "Löveg a lőelemen ("+v4(ELO)+" / "+v3(ELM)+" v), töltve, ékzár lezárva, a töltőkar a hátrasiklás útjából lehajtva, búvónyílások zárva, a csőfar mögött senki. Mi a teendő?";},
  opts:[["Jelentés a tűzvezetés felé: „Tűzkész!” – és várakozás a „Tűz!” parancsra.",1],
        ["A „Tűz!” parancs nélkül, a jelentéssel egy időben tüzelek.",0],
        ["„Tűzkész”-t jelentek, pedig az automata irányzás még mozgatja a csövet.",0]],
  e:"Tűzkész jelentés csak akkor adható, ha minden feltétel teljesül: a löveg a lőelemen áll, töltve, az ékzár lezárt, a töltőkar a hátrasiklás útjából lehajtva és rögzítve, a búvónyílások zárva, a csőfar mögött senki. Ezután a löveg a „Tűz!” parancsra vár.",r:"2. Biztonsági rendszabályok (7–8. o.) · 1. Általános adatok (3. o.)",
  run:aReady},
 {t:"Tűz!",who:"Irányzó / lövegparancsnok",hl:["fireBtn","estop"],
  pre:function(){callout("Tűzvezetés","TŰZ!");SND.boom(0.05,300);$("tgt").setAttribute("opacity",1);},
  sit:function(){return "Megérkezett a parancs: „Tűz!” A löveg tűzkész ("+v4(ELO)+" / "+v3(ELM)+" v). Mit teszel?";},
  opts:[["Megnyomom a TŰZ gombot.",1],
        ["Előbb kinyitom a búvónyílást, hogy lássam a lövést.",0],
        ["Megnyomom a vészleállítót, hogy a torony ne mozduljon lövés közben.",0]],
  e:"A vezérlőkaron TŰZ gomb van. Tűzfeladat közben a búvónyílás zárva marad. A vészleállító harci módról készenléti módra kapcsol és lekapcsolja a vezérlő elektronikákat; az utasítás nélküli cső- vagy toronymozgásra való.",r:"3. Fegyverrendszer (18. o.) · 2. Biztonsági rendszabályok (7. o.)",
  run:function(run){return aFire(run,{dx:CORR.m>0?-75:75,txt:["Megfigyelő",obsTxt()]});}},
 {t:"Javítás",who:"Lövegparancsnok · tűzvezetés",hl:["fkeBox","sgun"],
  pre:function(){var c=corrVals();SND.chime();fke(["JAVÍTÁS ÉRKEZETT","MEGFIGYELŐ: "+obsTxt(),"ÚJ TÁV: "+mtr(c.t)+" ("+(CORR.d>0?"+":"−")+Math.abs(CORR.d)+" m)","ÚJ LŐELEM: "+v4(c.o)+" / "+v3(c.m)+" v"]);},
  sit:function(){var c=corrVals();return "Az első gránát becsapódott, a megfigyelő jelentése: „"+obsTxt().toLowerCase()+"”. A tűzvezetés javítást küld: távolság "+mtr(c.t)+" ("+(CORR.d>0?"+":"−")+Math.abs(CORR.d)+" m), oldal "+v4(c.o)+" v, magasság "+v3(c.m)+" v. Mi történik?";},
  opts:[["Az automata irányzás a javított lőelemre állítja a löveget, közben újratöltünk (gránát: PTM–PTR–PTA, töltet: 2-es töltőkezelő).",1],
        ["A javítást kézikerékkel visszük be, az automata irányzást ehhez kikapcsoljuk.",0],
        ["Ugyanazzal a lőelemmel lövünk még egyet, és csak utána javítunk.",0]],
  e:"A rendszerjellemzők szerint automatizált a kapcsolattartás a tűzvezető ponttal, az irányzás és annak javítása, valamint a málházási és töltési folyamatok. A javított lőelemet a tűzvezetés küldi, a löveg automatikusan rááll; a gránátot a PTM–PTR–PTA tölti, a töltetet a 2-es töltőkezelő helyezi be (előtte a PTA-t a hátrasiklás útjából le kell hajtani).",r:"1. Általános adatok (3–4. o.) · 5. Lőszerszállító rendszer (23–25. o.)",
  run:aCorrect},
 {t:"Hatásra: 3 gránát",who:"Irányzó · teljes kezelőszemélyzet",hl:["fireBtn"],burst:true,
  pre:function(){callout("Tűzvezetés","3 GRÁNÁT – HATÁSRA!");SND.chime();loaderTo(255,900);},
  sit:function(){return "Parancs: 3 gránát, hatásra – a lehető leggyorsabban! Nyomd meg a TŰZ gombot, amint a löveg töltve. Cél: 3 lövés 10 mp alatt.";},
  e:function(){return (SIM.burst?"Az időd: "+sec1(SIM.burst)+" mp"+(SIM.burst<=10?" – a névleges értéken belül. ":". ")+" ":"")+"Tűzgyorsaság a tananyag szerint: 3 lövés 10 mp alatt, 8 lövés 1 perc alatt, 20 lövés 3 perc alatt. Ezt az automata lőszerszállító rendszer (PTM–PTR–PTA) teszi lehetővé. Sorozat közben is: a csőfar mögött senki, a töltőkart a töltet behelyezése előtt a hátrasiklás útjából le kell hajtani.";},
  r:"Harcászattechnikai adatok táblázat (5. o.) · 2. Biztonsági rendszabályok (7–8. o.)"},
 {t:"MRSI – mi ez?",who:"Lövegparancsnok · felkészítés",hl:["fkeBox"],
  pre:function(){SND.chime();fke(["KÖVETKEZŐ FELADAT: MRSI","MULTIPLE ROUNDS","SIMULTANEOUS IMPACT"]);callout("Tűzvezetés","MRSI-FELADAT KÖVETKEZIK");},
  sit:function(){return "A tűzvezetés MRSI-feladatot jelez. Mit jelent az MRSI (Multiple Rounds Simultaneous Impact)?";},
  opts:[["Egy löveg több gránátot lő ki különböző röppályákon úgy, hogy azok egyszerre csapódjanak be a célba.",1],
        ["Több üteg tüzel úgy, hogy a gránátjaik egyszerre érkezzenek (ez a TOT, Time on Target).",0],
        ["Gyorstűz: minél több lövés a lehető legrövidebb idő alatt, időzítés nélkül.",0]],
  e:"MRSI: egyetlen löveg, több lövés, egyidejű becsapódás – a cél nem tud fedezékbe húzódni az első gránát után, és egy löveg hatása közelít egy ütegéhez. A TOT ugyanezt több löveggel/üteggel éri el. A PzH 2000 az automata töltés és irányzás miatt akár 5 gránátos MRSI-re képes – ezt gyakoroljuk most. „Az ágyúkkal vívják a háborút.” – Napóleonnak tulajdonított mondás.",r:"Kiegészítő ismeret (MRSI) · Kisokos"},
 {t:"MRSI – melyik megy elsőnek?",who:"Irányzó",hl:["sgun"],
  sit:function(){return "Öt lövés: 740, 650, 560, 470 és 380 vonás csőemelkedéssel, eltérő töltettel, ugyanarra a célra. Melyiket kell elsőnek kilőni?";},
  opts:[["A legmeredekebbet (740 v), mert annak a leghosszabb a repülési ideje; a többit a repülési idők különbségével később.",1],
        ["A leglaposabbat (380 v), mert az ér oda leghamarabb.",0],
        ["Mindegy a sorrend, a gyújtó úgyis egyszerre robbantja őket.",0]],
  e:"A meredekebb röppályájú gránát tovább van a levegőben, ezért azt kell elsőnek indítani. A késleltetés = a repülési idők különbsége (pl. 68 mp − 63 mp = 5 mp). Okosság: a gyújtó nem „vár” – az egyidejűség csak a pontos indítási időkön múlik. „A tüzérség méltóságot kölcsönöz annak, ami különben csak egy csúnya verekedés lenne.” – II. (Nagy) Frigyesnek tulajdonítják.",r:"Kiegészítő ismeret (MRSI)"},
 {t:"MRSI – mi kell hozzá?",who:"Lövegparancsnok",hl:["fkeBox","sgun"],
  sit:function(){return "Mi teszi lehetővé, hogy egy PzH 2000 MRSI-t lőjön?";},
  opts:[["Gyors automata töltés és irányzás, számítógépes lőelemek, eltérő töltetek és csőemelkedések, pontos meteo és V0.",1],
        ["Elég a gyors kézi töltés; a csőemelkedés maradhat ugyanaz minden lövésnél.",0],
        ["Közelségi gyújtó kell minden gránátra, különben nem lehet egyszerre robbantani.",0]],
  e:"Minden lövésnek más röppálya (csőemelkedés + töltet) kell, a löveg közben automatikusan átirányoz és tölt; a pontosság a számításon, a meteón és a mért V0-n múlik. Okosság: rövidebb idő a tüzelőállásban – kisebb esély az ellentüzérségi felderítésre. „Nem kell mondanom, ki nyerte meg a háborút. Tudjátok: a tüzérségünk.” – George S. Patton tábornoknak tulajdonítják.",r:"1. Általános adatok (3–4. o.) · Kiegészítő ismeret (MRSI)"},
 {t:"MRSI tűzfeladat: 5 gránát",who:"Irányzó · teljes kezelőszemélyzet",hl:["fireBtn","fkeBox"],mrsi:true,last:true,
  pre:function(){callout("Tűzvezetés","MRSI – 5 GRÁNÁT, EGYIDEJŰ BECSAPÓDÁS!");SND.chime();},
  sit:function(){return "Lődd ki az 5 gránátot a terv szerint: az 1. lövéssel indul az óra, a többit a saját T+ időpontjában. Cél: a becsapódások 2 mp-en belül.";},
  e:function(){return (SIM.mrsi!=null?"Becsapódási ablak: "+sec1(SIM.mrsi)+" mp"+(SIM.mrsi<=2?" – sikeres MRSI. ":" – túl széthúzott, pontosabb indítás kell. "):"")+"A gránátok ugyanarra a célra, eltérő röppályán érkeztek. A repülési időket a játék gyorsítva mutatja; a terv értékei gyakorló példák, nem lőtáblázati adatok. Okosság: minél pontosabb az indítás, annál kisebb az ablak – a cél az első becsapódás után már nem tud reagálni.";},
  r:"Kiegészítő ismeret (MRSI) · 1. Általános adatok (3–4. o.)"}
];
var SIM={run:0,i:0,errors:0,missed:[],ord:0,tries:0,busy:false};
function startSim(o){o=(o&&!o.type)?o:{};wakeOn();SIM={run:SIM.run+1,i:0,errors:0,missed:[],ord:0,tries:0,busy:false,chg:0,burst:0,role:o.role!=null?o.role:(CFG.simRole||"all"),only:o.only||null};SIM.mode=SIM.only?"prac":(SIM.role!=="all"?"role":"full");applyWx();pick();show("sim");resetScene();renderStepBar();showStep();clkStart();}
/* stopper: másodperc + tized másodperc */
var CLK={t0:0,iv:null,el:0};
function clkFmt(sec){var t=Math.floor(sec*10),m=Math.floor(t/600),ss=Math.floor(t/10)%60,d=t%10;return m+":"+(ss<10?"0":"")+ss+","+d;}
function clkTick(){CLK.el=(performance.now()-CLK.t0)/1000;$("simClockT").textContent=clkFmt(CLK.el);}
function clkStart(){clkStop();CLK.t0=performance.now();CLK.el=0;$("simClock").classList.remove("done");CLK.iv=setInterval(clkTick,100);clkTick();}
function clkStop(){if(CLK.iv){clearInterval(CLK.iv);CLK.iv=null;clkTick();$("simClock").classList.add("done");}}
function renderStepBar(){$("stepBox").scrollTop=0;var b=$("stepBar");b.innerHTML="";STEPS.forEach(function(s,i){var x=document.createElement("i");if(i<SIM.i)x.className="d";else if(i===SIM.i)x.className="c";b.appendChild(x);});
  $("simScore").textContent="Hibák: "+SIM.errors;}
function val(v){return typeof v==="function"?v():v;}
function miss(st,y){if(SIM.tries===0){store.simStepErr=store.simStepErr||{};store.simStepErr[st.t]=(store.simStepErr[st.t]||0)+1;SIM.errors++;var ok=st.order?st.items.join(" → "):val(st.opts).filter(function(x){return x[1];})[0][0];
  SIM.missed.push({t:st.t,y:y,r:ok,w:val(st.e),f:st.r});renderStepBar();}SIM.tries++;}
function showStep(){var st=STEPS[SIM.i];SIM.tries=0;SIM.ord=0;SIM.busy=false;
  $("stepNo").textContent=(SIM.i+1)+". lépés / "+STEPS.length;$("stepWho").textContent=st.who;$("stepTitle").textContent=st.t;$("stepSit").textContent=val(st.sit);$("stepSit").classList.remove("hide");
  $("stepExpl").classList.add("hide");$("stepNext").classList.add("hide");hl(st.hl);if(st.pre)st.pre();
  var body=$("stepBody");body.innerHTML="";
  SIM.auto=!simMine(st);if(SIM.auto){var nt=document.createElement("p");nt.className="autonote";nt.textContent="▶ "+st.who+" végzi – figyeld meg, mi történik.";body.appendChild(nt);}
  if(st.t==="Tűzparancs érkezett"&&CFG.voice)setTimeout(function(){speakHu("Tűzparancs! Feladat: "+SC.name+". Távolság: "+mtr(TAV)+" méter. Oldalszög: "+v4(ELO)+". Magasság: "+v3(ELM)+".",{rate:1.02,pitch:.8});},400);
  if(st.t==="Tűz!"&&CFG.voice)setTimeout(function(){speakHu("Tűzkész! Tűz!",{rate:1.05,pitch:.75});},500);
  if(SIM.auto&&(st.mrsi||st.burst)){setTimeout(function(){if(STEPS[SIM.i]===st)nextStep();},900);return;}
  if(st.mrsi){buildMrsi(st,body);}
  else if(st.burst){buildBurst(st,body);}
  else if(st.order){var wrap=document.createElement("div");wrap.className="order";
    shuffle(st.items.map(function(t,i){return i;})).forEach(function(i){var b=document.createElement("button");b.className="ochip";b.type="button";b.textContent=st.items[i];
      b.addEventListener("click",async function(){if(b.disabled||SIM.busy)return;
        if(i===SIM.ord){var run=SIM.run;SIM.busy=true;b.disabled=true;b.classList.add("done");b.textContent=(SIM.ord+1)+". "+st.items[i];SIM.ord++;
          await st.anims[i](run);if(!alive(run))return;SIM.busy=false;if(SIM.ord===st.items.length)stepDone(SIM.tries===0,true,wrap);}
        else{SND.wrong();b.classList.remove("wrong");void b.offsetWidth;b.classList.add("wrong");miss(st,"Rossz sorrend: „"+st.items[i]+"”");}});
      wrap.appendChild(b);});body.appendChild(wrap);}
  else{var box=document.createElement("div");box.className="opts";
    shuffle(val(st.opts)).forEach(function(o){var b=document.createElement("button");b.className="opt";b.type="button";b.textContent=o[0];
      b.addEventListener("click",function(){if(b.classList.contains("go")){nextStep();return;}if(b.disabled)return;
        if(o[1]){if(!st.last)SND.right();Array.prototype.forEach.call(box.children,function(x){x.disabled=true;if(x!==b)x.classList.add("gone2");});b.classList.add("ok");stepDone(SIM.tries===0,false,b);}
        else{SND.wrong();b.classList.add("bad");b.disabled=true;miss(st,o[0]);
          var ex=$("stepExpl");ex.className="expl";ex.innerHTML="<b>Nem ez a helyes lépés – próbáld újra</b>";}});
      box.appendChild(b);});body.appendChild(box);}
  if(SIM.auto)simAutoPlay(st);}
function simMine(st){if(SIM.only)return SIM.only.indexOf(st.t)>=0;var r=SIM.role||"all";if(r==="all")return true;var w=(st.who||"").toLowerCase();
  if(/teljes kezelőszemélyzet/.test(w))return true;
  if(r==="pk")return /parancsnok/.test(w);if(r==="ir")return /irányzó/.test(w);if(r==="tk")return /töltő/.test(w);return true;}
function simAutoPlay(st){var run=SIM.run,sleep=function(ms){return new Promise(function(r){setTimeout(r,ms);});};
  (async function(){await sleep(1100);if(!alive(run))return;
    if(st.order){for(var k=0;k<st.items.length;k++){var c=[].slice.call(document.querySelectorAll("#stepBody .ochip")).filter(function(b){return b.textContent===st.items[k];})[0];if(!c||!alive(run))return;c.click();await sleep(150);while(SIM.busy&&alive(run))await sleep(120);await sleep(250);}}
    else{var ok=val(st.opts).filter(function(x){return x[1];})[0][0],b=[].slice.call(document.querySelectorAll("#stepBody .opt")).filter(function(x){return x.textContent===ok;})[0];if(b)b.click();}})();}
/* a látható sávba görget úgy, hogy a telefonon felül ragadó löveg-kép ne takarja */
function keepVisible(n){try{n.scrollIntoView({block:"nearest",behavior:"smooth"});}catch(e){}}
async function stepDone(first,played,anchor){var st=STEPS[SIM.i],run=SIM.run;$("stepSit").classList.add("hide");
  /* a Tovább gomb közvetlenül a helyes válaszban / a sorrend alatt jelenik meg – nem kell görgetni */
  var pill=document.createElement("span");pill.className="nextpill wait";pill.textContent="Figyeld a löveget…";
  var host=null;if(anchor&&anchor.classList.contains("opt")){host=anchor;var tx=document.createElement("span");tx.className="otxt";while(anchor.firstChild)tx.appendChild(anchor.firstChild);anchor.appendChild(pill);anchor.appendChild(tx);}
  if(host)keepVisible(pill);
  if(!host&&anchor){if(st.items){anchor.classList.add("fin");var sm=document.createElement("div");sm.className="osum";sm.textContent="✓ "+st.items.map(function(t){return t.split(":")[0];}).join(" → ");anchor.appendChild(sm);}host=document.createElement("button");host.type="button";host.className="opt ok go nexthost";host.disabled=true;host.appendChild(pill);anchor.appendChild(host);host.addEventListener("click",function(){if(host.classList.contains("go")&&!host.disabled)nextStep();});}
  var ex=$("stepExpl");ex.className="expl good";ex.innerHTML="<b>"+(first?"Helyes":"Most már helyes")+"</b><div></div><div class='ref'></div>";
  ex.children[1].textContent=val(st.e);ex.children[2].textContent="Tananyag: "+st.r;
  if(st.run&&!played)await st.run(run);
  if(!alive(run))return;var lbl=st.last?"Eredmény ›":"Tovább ›";pill.className="nextpill";pill.textContent=lbl;
  if(host){host.disabled=false;host.classList.add("go");host.setAttribute("aria-label",lbl);host.focus({preventScroll:true});keepVisible(pill);}
  else{var n=$("stepNext");n.textContent=lbl;n.classList.remove("hide");}
  store.simStepN=store.simStepN||{};if(!SIM.auto)store.simStepN[st.t]=(store.simStepN[st.t]||0)+1;
  if(SIM.auto){setTimeout(function(){if(alive(run)&&STEPS[SIM.i]===st)nextStep();},1300);}}
function nextStep(){if(STEPS[SIM.i].last){finishSim();return;}SIM.i++;renderStepBar();showStep();$("stepBox").scrollTop=0;}
$("stepNext").addEventListener("click",nextStep);
document.addEventListener("keydown",function(e){if(curSec()!=="sim"||e.key!=="Enter")return;var g=document.querySelector("#stepBody .go:not([disabled])");if(g&&document.activeElement!==g){e.preventDefault();nextStep();}});
function finishSim(){if(SIM.mode&&SIM.mode!=="full")return finishSimPrac();clkStop();var tm=CLK.el,prevT=store.simTime;SIM.run++;show("simEnd");var e=SIM.errors;
  $("simEndScore").textContent=(e===0?"Hibátlan":e+" hiba")+" · ⏱ "+clkFmt(tm);
  if(!store.simTime||tm<store.simTime)store.simTime=tm;
  $("simEndTime").textContent="Idő: "+clkFmt(tm)+" ("+tm.toFixed(1).replace(".",",")+" mp)"+(prevT?(tm<prevT?" – új egyéni csúcs! Előző: "+clkFmt(prevT):" – legjobb: "+clkFmt(prevT)):" – első mért idő");
  $("simEndSub").textContent=(e===0?"Minden lépést elsőre jól választottál. ":STEPS.length+" lépésből "+(STEPS.length-e)+" ment elsőre. ")+"Feladat: "+SC.name+", javított lőelem: "+mtr(TAV)+", "+v4(ELO)+" / "+v3(ELM)+" v."+(SIM.mrsi!=null?" MRSI-ablak: "+sec1(SIM.mrsi)+" mp.":"")+(SIM.burst?" Sorozat: 3 lövés "+sec1(SIM.burst)+" mp alatt"+(store.simBurst?" (legjobb: "+sec1(Math.min(store.simBurst,SIM.burst))+" mp)":"")+".":"");wakeOff();
  if(SIM.burst&&(!store.simBurst||SIM.burst<store.simBurst))store.simBurst=SIM.burst;
  renderReview($("simReview"),SIM.missed);if(store.simBest==null||e<store.simBest)store.simBest=e;save(store);LB.push();}
$("simAgain").addEventListener("click",startSim);
$("simStartBtn").addEventListener("click",startSim);
$("simBackBtn").addEventListener("click",function(){show("home");renderStats();});

/* ===== HÚZD-ODA: lőszertároló ===== */
/* A 25. oldali ábra szerint: A = bal lőszertároló (22 gr.), B = középső (14 gr.), C = jobb (24 gr.);
   1, 6 = tolórekeszek (A1–A8, O1–O8); 2, 3, 5 = csuklórekeszek (B1–B4, E1–E4, N1–N4) */
var MAGROWS={ /* a fészkek középpontjai az ábra arányai szerint (0–630 × 0–600) */
 A:[[189,368],[165,391],[141,414],[117,437],[176,440],[152,463],[128,486],[104,510]],
 B:[[178,328],[152,346],[126,364],[100,382]],
 C:[[165,290],[135,292],[105,294]],
 D:[[157,250],[129,247],[101,244]],
 E:[[180,208],[154,193],[128,178],[102,163]],
 F:[[206,172],[181,150],[156,128],[131,106]],
 G:[[236,148],[222,120],[208,92],[194,64]],
 H:[[268,128],[266,99],[264,70]],
 I:[[304,128],[318,99],[332,70]],
 J:[[463,145],[490,120],[517,95]],
 K:[[470,190],[497,175],[524,160]],
 L:[[460,236],[490,234],[520,232]],
 M:[[457,278],[487,281],[517,284]],
 N:[[460,320],[486,337],[512,354],[524,382]],
 O:[[416,360],[440,382],[464,404],[488,426],[410,434],[436,456],[462,478],[488,500]]
};
var OX=250,OY=20;
function drawMagazine(svg){
  var g=el("g",{transform:"translate("+OX+","+OY+")"},svg),pos={};
  /* tároló körvonala, belső tér, toronygyűrű */
  el("path",{d:"M78 40 L78 560 L130 590 Q 315 470 500 590 L552 560 L552 60 L470 40 L440 70 L420 40 L380 30 L360 60 L180 30 L120 40 Z",fill:"var(--cut)",stroke:"var(--line)","stroke-width":3},g);
  el("path",{d:"M215 560 L215 250 Q 215 150 315 150 Q 415 150 415 250 L415 560",fill:"var(--panel2)",stroke:"var(--line)","stroke-width":2},g);
  el("circle",{cx:315,cy:255,r:32,fill:"var(--cut2)",stroke:"var(--line)","stroke-width":2},g);
  el("rect",{x:290,y:290,width:50,height:270,rx:6,fill:"var(--cut2)",stroke:"var(--line)","stroke-width":2},g);
  for(var i=0;i<5;i++){el("rect",{x:226,y:370+i*36,width:44,height:24,rx:3,fill:"var(--cut2)",stroke:"var(--line)"},g);el("rect",{x:360,y:370+i*36,width:44,height:24,rx:3,fill:"var(--cut2)",stroke:"var(--line)"},g);}
  el("path",{d:"M120 600 Q 315 450 510 600",fill:"none",stroke:"var(--muted)","stroke-width":3,"stroke-dasharray":"10 6"},g);
  el("circle",{cx:112,cy:548,r:12,fill:"var(--muted)"},g);el("circle",{cx:518,cy:540,r:12,fill:"var(--muted)"},g);
  el("text",{x:315,y:470,"text-anchor":"middle","class":"lbl"},g,"PTM");
  var KIND={A:"tolo",O:"tolo",B:"csuklo",E:"csuklo",N:"csuklo"};
  Object.keys(MAGROWS).forEach(function(id){var pts=MAGROWS[id],t=el("g",{},g),kind=KIND[id]||"";
    var col=kind==="tolo"?"color-mix(in srgb,var(--gold) 45%,var(--cut2))":(kind==="csuklo"?"color-mix(in srgb,var(--ok) 38%,var(--cut2))":"color-mix(in srgb,var(--muted) 30%,var(--cut2))");
    var rows=pts.length===8?[pts.slice(0,4),pts.slice(4)]:[pts];
    rows.forEach(function(r){el("polyline",{points:r.map(function(p){return p.join(",");}).join(" "),fill:"none",stroke:col,"stroke-width":30,"stroke-linecap":"round","stroke-linejoin":"round"},t);});
    pts.forEach(function(p,k){el("circle",{cx:p[0],cy:p[1],r:11.5,fill:"var(--shell)",stroke:"var(--shell2)","stroke-width":1.5},t);
      el("circle",{cx:p[0],cy:p[1],r:7.5,fill:"none",stroke:"var(--band)","stroke-width":1.4},t);
      el("text",{x:p[0],y:p[1]+3,"text-anchor":"middle",style:"font:700 7px var(--f-mono);fill:#f3efd8"},t,id+(k+1));});
    var sx=0,sy=0;pts.forEach(function(p){sx+=p[0];sy+=p[1];});pos[id]={x:OX+sx/pts.length,y:OY+sy/pts.length};
    pos[id+"end"]={x:OX+pts[pts.length-1][0],y:OY+pts[pts.length-1][1]};});
  pos.A6={x:OX+152,y:OY+463};pos.O7={x:OX+462,y:OY+478};pos.E4={x:OX+102,y:OY+163};pos.B4={x:OX+100,y:OY+382};pos.N4={x:OX+524,y:OY+382};pos.G4={x:OX+194,y:OY+64};
  pos.Aside={x:OX+78,y:OY+268};pos.Cside={x:OX+552,y:OY+300};
  return pos;
}
var DD_ROUNDS=[
 {title:"Lőszertároló",vb:"0 0 1060 640",sub:"A tananyag 25. oldali ábrája. Húzd a megnevezést a betűhöz vagy a számhoz. Telefonon: koppints a címkére, majd a helyére. Nagyítás: + / − gomb, egérgörgő vagy két ujj.",
  draw:drawMagazine,
  zones:[{k:"zA",type:"bal",tag:"A",x:6,y:250,w:220,tgt:"Aside"},
         {k:"zB",type:"koz",tag:"B",x:6,y:40,w:220,tgt:"G4"},
         {k:"zC",type:"jobb",tag:"C",x:832,y:290,w:220,tgt:"Cside"},
         {k:"z1",type:"tolo",tag:"1",x:6,y:470,w:220,tgt:"A6"},
         {k:"z2",type:"csuklo",tag:"2",x:6,y:370,w:220,tgt:"B4"},
         {k:"z3",type:"csuklo",tag:"3",x:6,y:150,w:220,tgt:"E4"},
         {k:"z5",type:"csuklo",tag:"5",x:832,y:380,w:220,tgt:"N4"},
         {k:"z6",type:"tolo",tag:"6",x:832,y:470,w:220,tgt:"O7"}],
  chips:[["bal","Bal lőszertároló · 22 gr."],["koz","Középső lőszertároló · 14 gr."],["jobb","Jobb lőszertároló · 24 gr."],
         ["tolo","Tolórekesz"],["tolo","Tolórekesz"],["csuklo","Csuklórekesz"],["csuklo","Csuklórekesz"],["csuklo","Csuklórekesz"]],
  e:"A: bal lőszertároló 22 gr. (A–E rekesz), B: középső 14 gr. (F–I), C: jobb 24 gr. (J–O). 1, 6: tolórekeszek (A és O, 8 fészkes), 2, 3, 5: csuklórekeszek (B, E, N, 4 fészkes). F és G 4 férőhelyes normál rekesz, a többi 3 férőhelyes.",r:"5. Lőszerszállító rendszer (24–25. o.)"},
 {title:"Lőszerszállító rendszer",vb:"0 0 1000 560",sub:"Húzd a megnevezést a löveg metszetén a helyére.",
  draw:function(svg){var g=el("g",{transform:"translate(0,60)"},svg);drawPzH(g,{p:"d",interior:true,nolabel:true});$("dgun").style.transform="rotate(-14deg)";return {};},
  zones:[{k:"mag",type:"mag",x:150,y:500,w:250,tx:330,ty:440},
         {k:"ptm",type:"ptm",x:430,y:500,w:230,tx:324,ty:352},
         {k:"ptr",type:"ptr",x:520,y:430,w:250,tx:420,ty:350},
         {k:"pta",type:"pta",x:120,y:24,w:230,tx:360,ty:316},
         {k:"chg",type:"chg",x:10,y:90,w:200,tx:100,ty:250},
         {k:"brch",type:"brch",x:380,y:24,w:230,tx:430,ty:262},
         {k:"eng",type:"eng",x:760,y:500,w:200,tx:640,ty:410}],
  chips:[["mag","Lőszertároló"],["ptm","Lőszeradogató (PTM)"],["ptr","Szállítósín (PTR)"],["pta","Töltőkar (PTA)"],["chg","Töltettároló"],["brch","Csőfar · ékzár"],["eng","Motor"]],
  e:"A gránát útja: lőszertároló → PTM → PTR (gyújtóprogramozó fej) → PTA → csőfar. A töltettároló a torony hátsó részén, a motor elöl van.",r:"1. Általános adatok (4. o.) · 5. Lőszerszállító rendszer (23–25. o.)"}
];
var DD={r:0,err:0,errTot:0,done:0,pick:null};
var VB={x:0,y:0,w:1000,h:560},VB0=null;
function setVB(){$("ddSvg").setAttribute("viewBox",VB.x+" "+VB.y+" "+VB.w+" "+VB.h);}
function zoomAt(f,cx,cy){var nw=Math.max(VB0.w/5,Math.min(VB0.w,VB.w*f)),k=nw/VB.w;
  VB.x=cx-(cx-VB.x)*k;VB.y=cy-(cy-VB.y)*k;VB.w=nw;VB.h=VB0.h*nw/VB0.w;clampVB();setVB();}
function clampVB(){VB.x=Math.max(VB0.x,Math.min(VB0.x+VB0.w-VB.w,VB.x));VB.y=Math.max(VB0.y,Math.min(VB0.y+VB0.h-VB.h,VB.y));}
function svgPt(clx,cly){var r=$("ddSvg").getBoundingClientRect();var s=Math.max(VB.w/r.width,VB.h/r.height);
  var ox=(r.width-VB.w/s)/2,oy=(r.height-VB.h/s)/2;return {x:VB.x+(clx-r.left-ox)*s,y:VB.y+(cly-r.top-oy)*s};}
function startDD(){DD={r:0,err:0,errTot:0,done:0,pick:null};show("dd");buildDD();}
function buildDD(){var R=DD_ROUNDS[DD.r],svg=$("ddSvg");svg.innerHTML="";DD.done=0;DD.err=0;DD.pick=null;
  $("ddTitle").textContent=R.title;$("ddSub").textContent=R.sub;$("ddStep").textContent=(DD.r+1)+". / "+DD_ROUNDS.length+" feladat";
  $("ddMsg").textContent="";$("ddMsg").className="ddmsg";$("ddNext").classList.add("hide");$("ddErr").textContent="Hibák: 0";
  var v=R.vb.split(" ").map(Number);VB0={x:v[0],y:v[1],w:v[2],h:v[3]};VB={x:v[0],y:v[1],w:v[2],h:v[3]};setVB();
  var POS=R.draw(svg)||{};
  R.zones.forEach(function(z){if(z.tgt&&POS[z.tgt]){z.tx=POS[z.tgt].x;z.ty=POS[z.tgt].y;}var h=40,g=el("g",{"class":"zone","data-zone":z.k},svg);
    var cy=z.y+h/2,lx=z.tx<z.x?z.x:(z.tx>z.x+z.w?z.x+z.w:z.x+z.w/2),ly=(z.tx>=z.x&&z.tx<=z.x+z.w)?(z.ty>cy?z.y+h:z.y):cy;
    el("line",{x1:lx,y1:ly,x2:z.tx,y2:z.ty,stroke:"var(--muted)","stroke-width":1.5,"stroke-dasharray":"4 4"},g);
    el("circle",{cx:z.tx,cy:z.ty,r:5,fill:"var(--gold)"},g);
    el("rect",{"class":"slot",x:z.x,y:z.y,width:z.w,height:h,rx:6,"data-zone":z.k},g);
    if(z.tag){el("circle",{cx:z.x+20,cy:cy,r:13,fill:"var(--gold)","data-zone":z.k},g);el("text",{x:z.x+20,y:cy+5,"text-anchor":"middle","data-zone":z.k,style:"fill:var(--gold-ink);font:700 14px var(--f-mono)"},g,z.tag);}
    z.t=el("text",{x:z.tag?z.x+40:z.x+z.w/2,y:cy+5,"text-anchor":z.tag?"start":"middle","data-zone":z.k},g,"?");z.g=g;});
  var pool=$("pool");pool.innerHTML="";
  shuffle(R.chips).forEach(function(c){var b=document.createElement("button");b.type="button";b.className="chip";b.textContent=c[1];b.dataset.k=c[0];pool.appendChild(b);bindChip(b);});}
function zoneAt(x,y){var e=document.elementFromPoint(x,y);if(!e)return null;var z=e.closest?e.closest("[data-zone]"):null;if(!z)return null;
  var k=z.getAttribute("data-zone");return DD_ROUNDS[DD.r].zones.filter(function(q){return q.k===k;})[0]||null;}
function dropOn(chip,z){if(!z||z.g.classList.contains("done"))return;
  if(chip.dataset.k===z.type){z.g.classList.add("done");chip.classList.add("used");z.t.textContent=chip.textContent;
    DD.done++;SND.ding();$("ddMsg").className="ddmsg ok";$("ddMsg").textContent="Helyes: "+(z.tag?z.tag+" = ":"")+chip.textContent;
    if(DD.done===DD_ROUNDS[DD.r].zones.length)roundDone();}
  else{SND.wrong();z.g.classList.add("bad");setTimeout(function(){z.g.classList.remove("bad");},500);DD.err++;DD.errTot++;
    $("ddErr").textContent="Hibák: "+DD.err;$("ddMsg").className="ddmsg bad";$("ddMsg").textContent="Nem oda tartozik: „"+chip.textContent+"”"+(z.tag?" ("+z.tag+")":"");}
  chip.classList.remove("pick");DD.pick=null;}
function bindChip(b){var ghost=null,moved=false,sx=0,sy=0,hover=null;
  b.addEventListener("pointerdown",function(e){e.preventDefault();sx=e.clientX;sy=e.clientY;moved=false;b.setPointerCapture(e.pointerId);});
  b.addEventListener("pointermove",function(e){if(!b.hasPointerCapture(e.pointerId))return;
    if(!moved&&Math.hypot(e.clientX-sx,e.clientY-sy)>6){moved=true;ghost=document.createElement("div");ghost.className="dragghost";ghost.textContent=b.textContent;document.body.appendChild(ghost);}
    if(moved){ghost.style.left=e.clientX+"px";ghost.style.top=e.clientY+"px";var z=zoneAt(e.clientX,e.clientY);
      if(hover&&hover!==z)hover.g.classList.remove("hover");if(z&&!z.g.classList.contains("done")){z.g.classList.add("hover");hover=z;}else hover=null;}});
  b.addEventListener("pointerup",function(e){if(!b.hasPointerCapture(e.pointerId))return;b.releasePointerCapture(e.pointerId);
    if(hover)hover.g.classList.remove("hover");
    if(moved){if(ghost)ghost.remove();ghost=null;dropOn(b,zoneAt(e.clientX,e.clientY));}
    else{Array.prototype.forEach.call(document.querySelectorAll(".chip.pick"),function(c){if(c!==b)c.classList.remove("pick");});
      b.classList.toggle("pick");DD.pick=b.classList.contains("pick")?b:null;
      if(DD.pick){$("ddMsg").className="ddmsg";$("ddMsg").textContent="Most koppints a helyére: „"+b.textContent+"”";}}});
  b.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();b.classList.toggle("pick");DD.pick=b.classList.contains("pick")?b:null;}});}
/* nagyítás és mozgatás a rajzon: görgő, két ujj, húzás */
(function(){var svg=$("ddSvg"),pts={},start=null,pinch=null,movedPan=false;
  svg.addEventListener("wheel",function(e){e.preventDefault();var p=svgPt(e.clientX,e.clientY);zoomAt(e.deltaY>0?1.15:1/1.15,p.x,p.y);},{passive:false});
  svg.addEventListener("pointerdown",function(e){pts[e.pointerId]={x:e.clientX,y:e.clientY};var ids=Object.keys(pts);
    if(ids.length===1){start={x:e.clientX,y:e.clientY,vx:VB.x,vy:VB.y};movedPan=false;}
    if(ids.length===2){var a=pts[ids[0]],b=pts[ids[1]];pinch={d:Math.hypot(a.x-b.x,a.y-b.y),w:VB.w,c:svgPt((a.x+b.x)/2,(a.y+b.y)/2)};start=null;}});
  svg.addEventListener("pointermove",function(e){if(!pts[e.pointerId])return;pts[e.pointerId]={x:e.clientX,y:e.clientY};var ids=Object.keys(pts);
    if(ids.length===2&&pinch){var a=pts[ids[0]],b=pts[ids[1]],d=Math.hypot(a.x-b.x,a.y-b.y);if(d>0){var target=pinch.w*pinch.d/d;zoomAt(target/VB.w,pinch.c.x,pinch.c.y);}movedPan=true;}
    else if(start&&VB.w<VB0.w){var r=svg.getBoundingClientRect(),s=VB.w/r.width,dx=e.clientX-start.x,dy=e.clientY-start.y;
      if(Math.hypot(dx,dy)>6)movedPan=true;if(movedPan){VB.x=start.vx-dx*s;VB.y=start.vy-dy*s;clampVB();setVB();}}});
  function up(e){delete pts[e.pointerId];if(Object.keys(pts).length<2)pinch=null;if(!Object.keys(pts).length)start=null;}
  svg.addEventListener("pointerup",up);svg.addEventListener("pointercancel",up);
  svg.addEventListener("click",function(e){if(movedPan){movedPan=false;return;}if(!DD.pick)return;dropOn(DD.pick,zoneAt(e.clientX,e.clientY));});
  $("zIn").addEventListener("click",function(){zoomAt(1/1.35,VB.x+VB.w/2,VB.y+VB.h/2);});
  $("zOut").addEventListener("click",function(){zoomAt(1.35,VB.x+VB.w/2,VB.y+VB.h/2);});
  $("zReset").addEventListener("click",function(){VB={x:VB0.x,y:VB0.y,w:VB0.w,h:VB0.h};setVB();});
})();
function roundDone(){SND.right();var R=DD_ROUNDS[DD.r];$("ddMsg").className="ddmsg ok";$("ddMsg").textContent="Kész! "+R.e+" (Tananyag: "+R.r+")";
  var last=DD.r===DD_ROUNDS.length-1;$("ddNext").textContent=last?"Újra":"Következő";$("ddNext").classList.remove("hide");
  if(last){if(store.ddBest==null||DD.errTot<store.ddBest)store.ddBest=DD.errTot;save(store);playDay();LB.push();}}
$("ddNext").addEventListener("click",function(){if(DD.r===DD_ROUNDS.length-1){startDD();return;}DD.r++;buildDD();});
$("ddReset").addEventListener("click",function(){buildDD();});

/* ===== TEREPJÁRÁS: átjut-e a PzH? (Kezelői képzés, Alváz: Műszaki adatok dia) ===== */
var SILHREF=document.querySelector("#heroSvg image").getAttribute("href");
/* ===== Élethű PzH 2000 HU oldalnézet (SVG) + Wisent műszaki mentő – animált lánctalppal, NATO 3 színű álcával ===== */
var VEHN=0;
function vdefs(par){var svg=par.ownerSVGElement||par;if(svg.__vdefs)return svg.__vdefs;var u="vd"+(++VEHN),d=el("defs",{},svg);
  function lg(id,stops,x2,y2){var g=el("linearGradient",{id:u+id,x1:0,y1:0,x2:x2||0,y2:y2==null?1:y2},d);stops.forEach(function(s){el("stop",{offset:s[0],"stop-color":s[1],"stop-opacity":s[2]==null?1:s[2]},g);});}
  lg("body",[[0,"#6e7a4a"],[.35,"#566239"],[1,"#363e24"]]);lg("tur",[[0,"#7b8753"],[.18,"#626f42"],[.7,"#4c5634"],[1,"#363e25"]]);
  lg("gun",[[0,"#7a8552"],[.35,"#5a663c"],[.65,"#414a2c"],[1,"#2a301d"]]);lg("skirt",[[0,"#5c6840"],[.8,"#414a2d"],[1,"#2f3520"]]);
  lg("glass",[[0,"#bfe0ee"],[.5,"#5b8496"],[1,"#20343e"]]);lg("dust",[[0,"#8a7350",0],[.55,"#8a7350",.15],[1,"#7a6545",.55]]);
  lg("rub",[[0,"#2b2b28"],[1,"#141413"]]);lg("hl",[[0,"#ffffff",.22],[1,"#ffffff",0]]);
  var rg=el("radialGradient",{id:u+"disc"},d);[[0,"#4d5836"],[.6,"#5f6b42"],[.85,"#3d4529"],[1,"#2a301d"]].forEach(function(s){el("stop",{offset:s[0],"stop-color":s[1]},rg);});
  svg.__vdefs=u;return u;}
function wheel(g,x,y,r,u,o){o=o||{};var w=el("g",{transform:"translate("+x+","+y+")"},g),s=el("g",{"class":"whl"},w);
  el("circle",{r:r,fill:"url(#"+u+"rub)"},s);el("circle",{r:r*.8,fill:"url(#"+u+"disc)",stroke:"#262b1b","stroke-width":2},s);
  el("circle",{r:r*.52,fill:"none",stroke:"rgba(0,0,0,.35)","stroke-width":2},s);el("circle",{r:r*.26,fill:"#3a4229",stroke:"#20251a","stroke-width":2},s);
  for(var i=0;i<(o.bolts||8);i++){var a=i*2*Math.PI/(o.bolts||8);el("circle",{cx:Math.cos(a)*r*.38,cy:Math.sin(a)*r*.38,r:r*.05,fill:"#1f2418"},s);}
  el("path",{d:"M"+(-r*.7)+","+(-r*.25)+" A"+(r*.75)+","+(r*.75)+" 0 0 1 "+(r*.25)+","+(-r*.72),fill:"none",stroke:"rgba(255,255,255,.14)","stroke-width":r*.08,"stroke-linecap":"round"},w);
  el("path",{d:"M"+(-r*.9)+","+(r*.2)+" A"+(r*.92)+","+(r*.92)+" 0 0 0 "+(r*.9)+","+(r*.2),fill:"none",stroke:"rgba(120,95,60,.45)","stroke-width":r*.14},w);
  return s;}
function tracks(g,u,o){var I=o.idler,K=o.sprocket,W=o.wheels,last=W[W.length-1],first=W[0];
  var lp="M"+I[0]+","+(I[1]-o.ir-8)+" L"+K[0]+","+(K[1]-o.kr-8)+" A"+(o.kr+8)+","+(o.kr+8)+" 0 0 1 "+(K[0]+o.kr*.72)+","+(K[1]+o.kr*.78)+
    " L"+(last+20)+",-2 L"+(first-20)+",-2 L"+(I[0]-o.ir*.78)+","+(I[1]+o.ir*.62)+" A"+(o.ir+8)+","+(o.ir+8)+" 0 0 1 "+I[0]+","+(I[1]-o.ir-8)+" Z";
  el("path",{d:lp,fill:"#141512"},g);
  (o.rollers||[]).forEach(function(x){wheel(g,x,o.ry,13,u,{bolts:5});});
  W.forEach(function(x){wheel(g,x,o.wy,o.wr,u);});
  wheel(g,I[0],I[1],o.ir,u,{bolts:6});var sp=wheel(g,K[0],K[1],o.kr,u,{bolts:10});
  for(var i=0;i<13;i++)el("path",{d:"M-7,"+(-o.kr-9)+" L7,"+(-o.kr-9)+" L4,"+(-o.kr+3)+" L-4,"+(-o.kr+3)+" Z",fill:"#26271f",transform:"rotate("+(i*360/13)+")"},sp);
  el("path",{d:lp,fill:"none",stroke:"#20211c","stroke-width":18,"stroke-linejoin":"round"},g);
  el("path",{d:lp,fill:"none",stroke:"#3d3e35","stroke-width":11,"stroke-dasharray":"11 6","class":"tlinks"},g);
  el("path",{d:lp,fill:"none",stroke:"rgba(125,100,65,.35)","stroke-width":18,"stroke-dasharray":"2 30"},g);}
function camo(g,u,clipD,seed){var id=u+"cl"+(++VEHN),cp=el("clipPath",{id:id},g);clipD.forEach(function(d){el("path",{d:d},cp);});
  var c=el("g",{"clip-path":"url(#"+id+")",opacity:.9},g),r=seed||7;function rnd(){r=(r*9301+49297)%233280;return r/233280;}
  for(var i=0;i<26;i++){var x=rnd()*1050-20,y=-rnd()*420,w=60+rnd()*130,h=26+rnd()*60,col=i%3===0?"#5b4a30":(i%3===1?"#25271c":"#4a5a2e");
    el("path",{d:"M"+x+","+y+" q"+(w*.3)+","+(-h*.6)+" "+(w*.6)+","+(-h*.1)+" q"+(w*.5)+","+(h*.2)+" "+(w*.4)+","+(h*.7)+" q"+(-w*.4)+","+(h*.5)+" "+(-w*.7)+","+(h*.2)+" q"+(-w*.4)+","+(-h*.2)+" "+(-w*.3)+","+(-h*.8)+" Z",fill:col,opacity:.75},c);}}
function pzhSide(par,o){o=o||{};var ed=(o.elev==null?21:o.elev),e=ed*Math.PI/180,P=[655,-322],BL=1020,ext=P[0]+(BL+60)*Math.cos(e)+30,S=(o.w||430)/Math.max(1010,ext);
  var u=vdefs(par),g=el("g",{"class":"vehs pzhs",transform:"translate("+(o.x||0)+","+(o.y||0)+") scale("+S+")"},par);
  el("ellipse",{cx:510,cy:8,rx:560,ry:20,fill:"rgba(0,0,0,.42)"},g);
  tracks(g,u,{idler:[72,-92],ir:44,sprocket:[948,-120],kr:48,wheels:[178,287,396,505,614,723,832],wy:-46,wr:44,rollers:[300,520,740],ry:-150});
  var HULL="M12,-74 L12,-222 L700,-222 L962,-176 L1002,-128 L994,-74 Z",TUR="M30,-222 L30,-370 L66,-394 L598,-394 L688,-334 L700,-262 L690,-222 Z";
  el("path",{d:HULL,fill:"url(#"+u+"body)",stroke:"#252b19","stroke-width":3},g);
  el("path",{d:"M700,-222 L962,-176",stroke:"rgba(255,255,255,.2)","stroke-width":4},g);
  /* első rész: vezetőnyílás, periszkópok, lámpák, vontatószem, menetzár */
  el("rect",{x:790,y:-214,width:70,height:14,rx:4,fill:"#3a4229",transform:"rotate(10 825 -207)"},g);
  for(var p=0;p<3;p++)el("rect",{x:800+p*20,y:-222,width:14,height:7,rx:2,fill:"url(#"+u+"glass)",transform:"rotate(10 825 -207)"},g);
  el("rect",{x:962,y:-168,width:26,height:14,rx:4,fill:"#2a2e22"},g);el("rect",{x:966,y:-165,width:18,height:8,rx:3,fill:"#efe7c2"},g);
  el("circle",{cx:994,cy:-104,r:9,fill:"#1d2116",stroke:"#3a4229","stroke-width":4},g);el("circle",{cx:14,cy:-110,r:8,fill:"#1d2116",stroke:"#3a4229","stroke-width":4},g);
  if(ed<8){el("path",{d:"M902,-188 L930,-262 L950,-262 L944,-186",fill:"#3a4229",stroke:"#20251a","stroke-width":3},g);}
  /* oldalkötény */
  el("path",{d:"M108,-206 L940,-206 L936,-124 L118,-124 Z",fill:"url(#"+u+"skirt)",stroke:"#20251a","stroke-width":2.5},g);
  for(var i=1;i<6;i++)el("line",{x1:108+i*139,y1:-204,x2:108+i*139,y2:-126,stroke:"rgba(0,0,0,.35)","stroke-width":3},g);
  for(var i2=0;i2<6;i2++)for(var r2=0;r2<2;r2++)el("circle",{cx:124+i2*139,cy:-196+r2*62,r:3,fill:"#2b3120"},g);
  el("path",{d:"M118,-124 L936,-124 L932,-112 L122,-112 Z",fill:"#1a1b17"},g);
  el("rect",{x:108,y:-206,width:832,height:5,fill:"rgba(255,255,255,.12)"},g);
  /* torony */
  el("rect",{x:30,y:-232,width:670,height:12,fill:"rgba(0,0,0,.4)"},g);
  el("path",{d:TUR,fill:"url(#"+u+"tur)",stroke:"#252b19","stroke-width":3},g);
  camo(g,u,[HULL,TUR],o.seed||11);
  el("path",{d:"M66,-394 L598,-394",stroke:"rgba(255,255,255,.28)","stroke-width":5},g);
  el("path",{d:"M30,-300 L700,-300",stroke:"rgba(0,0,0,.22)","stroke-width":3},g);
  /* tárolódobozok, kosár, ajtó, lőszer-utántöltő nyílás */
  [[52,150],[164,286],[300,430]].forEach(function(b){el("rect",{x:b[0],y:-362,width:b[1]-b[0],height:50,rx:5,fill:"rgba(0,0,0,.12)",stroke:"rgba(0,0,0,.35)","stroke-width":2.5},g);
    el("rect",{x:b[0]+6,y:-358,width:b[1]-b[0]-12,height:4,fill:"rgba(255,255,255,.12)"},g);el("rect",{x:(b[0]+b[1])/2-10,y:-340,width:20,height:8,rx:2,fill:"#2a3020"},g);});
  el("path",{d:"M40,-290 L440,-290 L440,-240 L40,-240",fill:"none",stroke:"#2a3020","stroke-width":3,"stroke-dasharray":"4 8"},g);
  el("rect",{x:40,y:-296,width:56,height:60,rx:5,fill:"#2f3526",stroke:"#1f2418","stroke-width":2,id:o.hatchId||null},g);
  el("rect",{x:470,y:-292,width:150,height:58,rx:6,fill:"rgba(0,0,0,.16)",stroke:"rgba(0,0,0,.35)","stroke-width":2.5},g);el("circle",{cx:606,cy:-263,r:5,fill:"#232818"},g);
  el("rect",{x:604,y:-386,width:8,height:8,fill:"#c9a54a"},g);
  /* magyar felségjel */
  var hu=el("g",{transform:"translate(500,-372)"},g);el("rect",{width:42,height:9,fill:"#ce2939"},hu);el("rect",{y:9,width:42,height:9,fill:"#f4f1e6"},hu);el("rect",{y:18,width:42,height:9,fill:"#477050"},hu);
  /* tetőelemek: parancsnoki periszkóp, géppuska, antenna, ködgránát-vetők */
  el("path",{d:"M440,-394 L440,-430 L512,-430 L520,-394 Z",fill:"#4a5434",stroke:"#252b19","stroke-width":3},g);
  el("rect",{x:452,y:-450,width:52,height:22,rx:4,fill:"#3a4229",stroke:"#20251a","stroke-width":2},g);el("rect",{x:458,y:-445,width:38,height:11,rx:2,fill:"url(#"+u+"glass)"},g);
  el("rect",{x:250,y:-414,width:86,height:22,rx:6,fill:"#3e4730"},g);el("rect",{x:280,y:-436,width:7,height:24,fill:"#23271c"},g);
  el("path",{d:"M260,-438 L380,-446 L380,-440 L262,-432 Z",fill:"#1f231a"},g);el("rect",{x:300,y:-452,width:18,height:12,rx:2,fill:"#2a2e22"},g);
  [[70,-640],[118,-600]].forEach(function(a){el("rect",{x:a[0]-6,y:-404,width:14,height:12,rx:2,fill:"#2a3020"},g);el("line",{x1:a[0],y1:-404,x2:a[0]-26,y2:a[1],stroke:"#22261b","stroke-width":4,"stroke-linecap":"round"},g);});
  for(var k=0;k<4;k++){var sg=el("g",{transform:"translate("+(612+k*17)+","+(-372+k*10)+") rotate(-30)"},g);el("rect",{x:-7,y:-18,width:14,height:28,rx:4,fill:"#353d27",stroke:"#1e2217","stroke-width":2},sg);el("ellipse",{cx:0,cy:-18,rx:7,ry:3,fill:"#16180f"},sg);}
  /* por, kopás, árnyék a torony alatt */
  el("path",{d:HULL,fill:"url(#"+u+"dust)"},g);el("path",{d:"M108,-206 L940,-206 L936,-124 L118,-124 Z",fill:"url(#"+u+"dust)"},g);
  el("path",{d:TUR,fill:"url(#"+u+"hl)",opacity:.6},g);
  /* löveg */
  var gun=el("g",{transform:"translate("+P[0]+","+P[1]+") rotate("+(-ed)+")"},g);
  el("path",{d:"M-58,-56 L70,-50 L84,-30 L84,30 L70,46 L-58,52 Z",fill:"url(#"+u+"gun)",stroke:"#22281a","stroke-width":3},gun);
  el("rect",{x:-40,y:-44,width:110,height:8,fill:"rgba(255,255,255,.15)"},gun);
  el("rect",{x:70,y:22,width:300,height:16,rx:7,fill:"#3a4229",stroke:"#22281a","stroke-width":2},gun);
  el("path",{d:"M80,-20 L"+BL+",-14 L"+BL+",14 L80,20 Z",fill:"url(#"+u+"gun)",stroke:"#22281a","stroke-width":2.5},gun);
  el("path",{d:"M80,-16 L"+BL+",-11",stroke:"rgba(255,255,255,.2)","stroke-width":4},gun);
  el("path",{d:"M520,-20 Q540,-29 560,-29 L660,-28 Q680,-28 690,-18 L690,18 Q680,28 660,28 L560,29 Q540,29 520,20 Z",fill:"url(#"+u+"gun)",stroke:"#22281a","stroke-width":2.5},gun);
  el("rect",{x:BL-6,y:-27,width:62,height:54,rx:7,fill:"#3a4229",stroke:"#1d2216","stroke-width":2.5},gun);
  for(var m=0;m<3;m++)el("rect",{x:BL+4+m*17,y:-27,width:9,height:54,rx:2,fill:"#151710"},gun);
  el("path",{d:"M"+(BL+56)+",-18 L"+(BL+66)+",-12 L"+(BL+66)+",12 L"+(BL+56)+",18 Z",fill:"#2a301d"},gun);
  g.muzzle={x:(o.x||0)+(P[0]+(BL+66)*Math.cos(e))*S,y:(o.y||0)+(P[1]-(BL+66)*Math.sin(e))*S};g.S=S;return g;}
function pzhSolve(tx,ty,x0,gy){/* olyan méret+emelés, hogy a csőtorkolat (tx,ty)-ba essen */
  var best=null;for(var ed=8;ed<=45;ed+=.25){var e=ed*Math.PI/180,mx=655+1086*Math.cos(e),my=-322-1086*Math.sin(e),S1=(tx-x0)/mx,S2=(ty-gy)/my,d=Math.abs(S1-S2);if(!best||d<best.d)best={d:d,ed:ed,S:(S1+S2)/2,ext:655+1080*Math.cos(e)+30};}
  return {elev:best.ed,w:best.S*Math.max(1010,best.ext)};}
/* ===== Az eredeti PzH 2000 sziluett geometriája, kiegészítve: álcafestés, árnyékolás, kötény, futómű, forgó görgők ===== */
function pzhSil(par,o){o=o||{};var W=933,H=459,S=(o.w||430)/W,u=vdefs(par),id=u+"sm"+(++VEHN);
  var g=el("g",{"class":"vehs pzhsil",transform:"translate("+(o.x||0)+","+(o.y||0)+") scale("+S+")"},par),L=el("g",{transform:"translate(0,"+(-H)+")"},g);
  var df=el("defs",{},L),fl=el("filter",{id:id+"f",x:0,y:0,width:1,height:1},df);el("feColorMatrix",{type:"matrix",values:"0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1 0"},fl);
  var mk=el("mask",{id:id,maskUnits:"userSpaceOnUse",x:0,y:0,width:W,height:H},df);el("image",{x:0,y:0,width:W,height:H,href:SILHREF,filter:"url(#"+id+"f)"},mk);
  var A=el("g",{mask:"url(#"+id+")"},L);el("rect",{width:W,height:H,fill:"#9aa56c"},A);
  var B=el("g",{mask:"url(#"+id+")"},L),C=el("g",{transform:"translate(0,3)"},B);
  el("rect",{width:W,height:H,fill:"url(#"+u+"tur)"},C);
  var r=o.seed||9;function rnd(){r=(r*9301+49297)%233280;return r/233280;}
  for(var i=0;i<34;i++){var x=rnd()*940-20,y=rnd()*380,w=50+rnd()*120,h=22+rnd()*50,col=i%3===0?"#5b4a30":(i%3===1?"#23251b":"#4a5a2e");
    el("path",{d:"M"+x+","+y+" q"+(w*.3)+","+(-h*.6)+" "+(w*.6)+","+(-h*.1)+" q"+(w*.5)+","+(h*.2)+" "+(w*.4)+","+(h*.7)+" q"+(-w*.4)+","+(h*.5)+" "+(-w*.7)+","+(h*.2)+" q"+(-w*.4)+","+(-h*.2)+" "+(-w*.3)+","+(-h*.8)+" Z",fill:col,opacity:.72},C);}
  /* torony/test határ, tárolódobozok, ajtó */
  el("rect",{x:0,y:274,width:440,height:12,fill:"rgba(0,0,0,.42)"},C);
  [[28,120],[132,232],[244,350]].forEach(function(b){el("rect",{x:b[0],y:200,width:b[1]-b[0],height:44,rx:4,fill:"rgba(0,0,0,.12)",stroke:"rgba(0,0,0,.4)","stroke-width":2.5},C);el("rect",{x:b[0]+5,y:203,width:b[1]-b[0]-10,height:3,fill:"rgba(255,255,255,.14)"},C);});
  el("rect",{x:14,y:296,width:58,height:70,rx:4,fill:"rgba(0,0,0,.22)",stroke:"rgba(0,0,0,.45)","stroke-width":2.5,id:o.hatchId||null},C);
  var hu=el("g",{transform:"translate(360,212)"},C);el("rect",{width:34,height:7,fill:"#ce2939"},hu);el("rect",{y:7,width:34,height:7,fill:"#f4f1e6"},hu);el("rect",{y:14,width:34,height:7,fill:"#477050"},hu);
  /* oldalkötény panelekkel */
  el("rect",{x:80,y:328,width:640,height:62,fill:"rgba(0,0,0,.2)"},C);el("rect",{x:80,y:328,width:640,height:4,fill:"rgba(255,255,255,.12)"},C);
  for(var p=1;p<6;p++)el("line",{x1:80+p*108,y1:330,x2:80+p*108,y2:388,stroke:"rgba(0,0,0,.4)","stroke-width":3},C);
  for(var q=0;q<6;q++)el("circle",{cx:92+q*108,cy:340,r:3,fill:"rgba(0,0,0,.45)"},C);
  /* cső: sötétebb tónus + fénycsík */
  el("line",{x1:378,y1:240,x2:914,y2:6,stroke:"#424b2e","stroke-width":30,"stroke-linecap":"round",opacity:.75},C);
  el("line",{x1:420,y1:212,x2:908,y2:0,stroke:"rgba(255,255,255,.18)","stroke-width":5},C);
  /* futómű */
  el("rect",{x:0,y:390,width:W,height:H-390,fill:"#1a1b17"},C);
  [[177,410],[249,410],[318,410],[405,410],[473,410],[541,410],[613,410]].forEach(function(w){wheel(C,w[0],w[1],32,u);});
  wheel(C,118,398,20,u,{bolts:6});var sp=wheel(C,668,396,22,u,{bolts:10});
  el("path",{d:"M100,384 L690,384",stroke:"#2a2b25","stroke-width":8},C);
  el("path",{d:"M128,440 L700,440",stroke:"#3d3e35","stroke-width":8,"stroke-dasharray":"9 6","class":"tlinks"},C);
  el("path",{d:"M100,384 L690,384",stroke:"#45463e","stroke-width":5,"stroke-dasharray":"9 6","class":"tlinks"},C);
  /* por és kopás alul, fény felül */
  el("rect",{width:W,height:H,fill:"url(#"+u+"dust)"},C);el("rect",{width:W,height:200,fill:"url(#"+u+"hl)",opacity:.5},C);
  el("rect",{x:0,y:441,width:W,height:H-441,fill:"rgba(0,0,0,.5)"},C);L.insertBefore(el("ellipse",{cx:430,cy:448,rx:420,ry:9,fill:"rgba(0,0,0,.32)"},L),L.firstChild.nextSibling);
  g.muzzle={x:(o.x||0)+910*S,y:(o.y||0)+(8-H)*S};g.S=S;return g;}
function wisentSide(par,o){o=o||{};var S=(o.w||300)/1090,u=vdefs(par),g=el("g",{"class":"vehs arv",transform:"translate("+(o.x||0)+","+(o.y||0)+") scale("+S+")"},par);
  el("ellipse",{cx:520,cy:8,rx:560,ry:20,fill:"rgba(0,0,0,.42)"},g);
  tracks(g,u,{idler:[70,-86],ir:42,sprocket:[930,-104],kr:44,wheels:[172,280,388,496,604,712,820],wy:-44,wr:42,rollers:[330,560,790],ry:-140});
  var HULL="M20,-74 L20,-210 L760,-210 L982,-172 L1000,-120 L992,-74 Z",SUP="M560,-210 L560,-338 L850,-338 L930,-210 Z";
  el("path",{d:HULL,fill:"url(#"+u+"body)",stroke:"#252b19","stroke-width":3},g);
  el("path",{d:"M100,-196 L930,-196 L926,-120 L108,-120 Z",fill:"url(#"+u+"skirt)",stroke:"#20251a","stroke-width":2.5},g);
  for(var i=1;i<6;i++)el("line",{x1:100+i*138,y1:-194,x2:100+i*138,y2:-122,stroke:"rgba(0,0,0,.35)","stroke-width":3},g);
  el("path",{d:SUP,fill:"url(#"+u+"tur)",stroke:"#252b19","stroke-width":3},g);
  camo(g,u,[HULL,SUP],23);
  el("rect",{x:596,y:-322,width:92,height:44,rx:5,fill:"url(#"+u+"glass)",stroke:"#20251a","stroke-width":2},g);el("rect",{x:704,y:-322,width:92,height:44,rx:5,fill:"url(#"+u+"glass)",stroke:"#20251a","stroke-width":2},g);
  el("path",{d:"M90,-238 L850,-268 L856,-244 L96,-214 Z",fill:"#5c6840",stroke:"#252b19","stroke-width":3},g);
  el("rect",{x:840,y:-286,width:40,height:40,rx:6,fill:"#3a4229"},g);el("path",{d:"M870,-250 Q900,-230 884,-200",fill:"none",stroke:"#1a1c15","stroke-width":7},g);
  el("rect",{x:50,y:-262,width:90,height:52,rx:6,fill:"#3e4730",stroke:"#20251a","stroke-width":2},g);
  el("path",{d:"M990,-36 L1072,-26 L1088,-160 L1002,-170 Z",fill:"#4a5534",stroke:"#20251a","stroke-width":3},g);
  for(var t=0;t<5;t++)el("rect",{x:1068,y:-30-t*6,width:12,height:4,fill:"#2a3020"},g);
  el("path",{d:"M1002,-170 L1088,-160",stroke:"rgba(255,255,255,.22)","stroke-width":5},g);
  el("path",{d:HULL,fill:"url(#"+u+"dust)"},g);
  el("circle",{cx:996,cy:-112,r:9,fill:"#1d2116",stroke:"#3a4229","stroke-width":4},g);
  el("text",{x:330,y:-150,"text-anchor":"middle",style:"font:700 36px var(--f-mono);fill:rgba(240,235,210,.6)"},g,"WISENT");
  g.S=S;return g;}
/* kezdőlap: élethű PzH modell a sziluett helyett */
(function(){var hs=$("heroSvg");if(!hs)return;var img=hs.querySelector("image");if(!img)return;img.style.display="none";
  var wrap=document.createElementNS(SVGNS,"g");img.parentNode.insertBefore(wrap,img.nextSibling);pzhSil(wrap,{x:20,y:444,w:700,seed:5});window.HEROPZ=wrap;})();
/* a sziluett-maszkokhoz egyszer fehér PNG készül, így nincs képkockánkénti szűrőszámítás (villogás ellen) */
(function(){try{var im=new Image();im.onload=function(){try{var c=document.createElement("canvas");c.width=im.width;c.height=im.height;var x=c.getContext("2d");x.drawImage(im,0,0);
  var d=x.getImageData(0,0,c.width,c.height),p=d.data;for(var i=0;i<p.length;i+=4){p[i]=p[i+1]=p[i+2]=255;}x.putImageData(d,0,0);var w=c.toDataURL("image/png");
  Array.prototype.forEach.call(document.querySelectorAll("mask image[filter]"),function(n){if(n.getAttribute("href")===SILHREF){n.setAttribute("href",w);n.removeAttribute("filter");}});}catch(e){}};im.src=SILHREF;}catch(e){}})();
/* ===== v1.42 tűzfeladat: a főoldali animált PzH 2000 az etalon – ugyanaz a külső, röntgenszerűen áttetszően a belső metszet fölött ===== */
(function(){var R=$("simPzh");if(!R||!window.pzhSil)return;var svg=$("simSvg"),K=1.0375,X0=45,Y0=456-440*K;
  var defs=svg.querySelector("defs");var cp=el("clipPath",{id:"pzSilC"},defs);el("polygon",{points:"-200,-900 500,-900 500,258 1200,258 1200,700 -200,700"},cp);
  var gun=$("sgun"),hull=$("strack").parentNode;
  /* tömör alap a belső metszet alatt + áttetsző „röntgen” réteg fölötte */
  var B=el("g",{id:"pzExtB","class":"pzextb","clip-path":"url(#pzSilC)"});hull.insertBefore(B,hull.firstChild);pzhSil(B,{x:X0,y:Y0+459*K,w:933*K,seed:5});

  /* belső metszet a valós arányokhoz igazítva */
  var cuts=hull.querySelectorAll('[fill="var(--cut)"]');
  if(cuts[0])cuts[0].setAttribute("points","70,288 68,214 84,202 300,198 380,196 428,204 440,226 424,238 418,288");
  if(cuts[1])cuts[1].setAttribute("points","72,378 72,306 640,306 758,342 768,366 752,396 130,396");
  var eng=$("sengine");if(eng)eng.setAttribute("transform","translate(72,0)");
  var gs=R.querySelectorAll(".ghost-g");if(gs[0])gs[0].setAttribute("transform",(gs[0].getAttribute("transform")||"")+" translate(66,0)");
  var cb=$("schgBox");if(cb&&cb.parentNode)cb.parentNode.setAttribute("transform","translate(26,0)");
  var hl0=$("shatchLid");if(hl0){hl0.setAttribute("y",188);hl0.style.transformOrigin="196px 191px";}
  var sh=R.querySelector(".pzx");if(sh){sh.setAttribute("cx",430);sh.setAttribute("rx",410);}
  /* motortér: a páncéltest ferde homlokvonalát követi, a powerpack lekerekített */
  var eb=$("sengBox");if(eb){eb.style.display="none";el("path",{d:"M566 314 L660 314 Q672 316 680 326 L690 350 Q694 362 686 372 L676 386 L566 386 Q560 386 560 380 L560 320 Q560 314 566 314 Z","class":"pzbay"},eb.parentNode).parentNode.insertBefore(eb.parentNode.lastChild,eb.nextSibling);}
  Array.prototype.forEach.call(document.querySelectorAll("#sengine .pzengb,#sengine .pzcyl,#sengine .pzturbo"),function(n){n.setAttribute("rx",n.classList.contains("pzengb")?12:5);});
  /* páncélos fejvédő minden kezelőn */
  function helm(c){var x=+c.getAttribute("cx"),y=+c.getAttribute("cy"),r=+c.getAttribute("r")||8.5,g=c.parentNode;
    var h=el("path",{d:"M"+(x-r-1.5)+" "+(y+1)+" Q"+(x-r-2)+" "+(y-r-3)+" "+x+" "+(y-r-2.5)+" Q"+(x+r+2)+" "+(y-r-3)+" "+(x+r+1.5)+" "+(y+1)+" L"+(x+r+1.5)+" "+(y+4)+" L"+(x-r-1.5)+" "+(y+4)+" Z","class":"pzhelm"});
    g.insertBefore(h,c.nextSibling);el("rect",{x:x-r-3,y:y-1,width:5,height:8,rx:2,"class":"pzear"},g);el("rect",{x:x+r-2,y:y-1,width:5,height:8,rx:2,"class":"pzear"},g);}
  Array.prototype.forEach.call(document.querySelectorAll("#simSvg .ghost-g circle.ghost, #simSvg .ghost-g circle"),function(c){if(!c.classList.contains("xd"))helm(c);});
  if(window.loader){var lc=loader.querySelector("circle");if(lc)helm(lc);}
  /* töltettároló: csak a töltetek (3 oszlop), ember nincs benne */
  Array.prototype.forEach.call(document.querySelectorAll(".scmod"),function(c,i){if(i%4===3)c.remove();});
  if(cb){cb.setAttribute("width",90);}
  if(gs[3])gs[3].setAttribute("transform",(gs[3].getAttribute("transform")||"")+" translate(78,0)");
  if(gs[1])gs[1].setAttribute("transform",(gs[1].getAttribute("transform")||"")+" translate(40,0)");
  /* gránáttároló: forgó dob a csőfar alatt – a lövedékek körben állnak */
  var mag=$("smag"),mb=$("smagBox");if(mag&&mb){
    Array.prototype.forEach.call(mag.querySelectorAll(".smagShell,line,.pzmagback"),function(n){n.remove();});
    mb.setAttribute("x",246);mb.setAttribute("width",282);mb.setAttribute("y",304);mb.setAttribute("height",88);
    var CX=387,RX=126,RY=13,FY=380,dr=el("g",{"class":"pzdrum"},mag);
    el("ellipse",{cx:CX,cy:FY+4,rx:RX+12,ry:RY+4,"class":"pzdrumf"},dr);
    var N=30,pts=[];for(var i=0;i<N;i++){var a=i/N*Math.PI*2;pts.push({x:CX+RX*Math.cos(a),y:FY+RY*Math.sin(a),f:Math.sin(a)});}
    pts.sort(function(p,q){return p.y-q.y;});
    pts.forEach(function(p){if(p.f>.3&&Math.abs(p.x-324)<14)return; /* átadási hely a PTM-nél */
      var k=.86+.14*(p.f+1)/2,sh2=shellShape(dr,p.x,p.y,-90,k);sh2.setAttribute("class","smagShell"+(p.f<0?" pzback":""));});
    el("ellipse",{cx:CX,cy:FY+RY+2,rx:RX+10,ry:4,"class":"pzdrumr"},dr);}
})();



var TSV=$("terSvg"),TG=40; /* ~30 px / m a rajzon */
var TLIM={
 arok:{t:"Árokáthidaló képesség",lim:3.00,u:"m",fmt:1,q:function(v){return "Az árok szélessége "+hu(v,1)+" m. Átjut rajta a PzH?";},e:"Az árokáthidaló képesség 3,00 m: ennél szélesebb árkon a jármű nem jut át."},
 lepcso:{t:"Lépcsőmászó képesség",lim:1.00,u:"m",fmt:2,q:function(v){return "A függőleges lépcső (fal) magassága "+hu(v,2)+" m. Fel tud mászni rá a PzH?";},e:"A lépcsőmászó képesség 1,00 m: ennél magasabb függőleges akadályra nem tud felmászni."},
 kap:{t:"Kapaszkodó képesség",lim:50,u:"%",fmt:0,q:function(v){return "Az emelkedő "+v+" %-os (≈"+hu(Math.atan(v/100)*180/Math.PI,1)+"°). Fel tud kapaszkodni a PzH?";},e:"A kapaszkodó képesség 50 % (22,5 fok): ennél meredekebb emelkedőn nem jut fel."},
 oldal:{t:"Oldaldőlés",lim:25,u:"%",fmt:0,q:function(v){return "A lejtőn haladva az oldaldőlés "+v+" % (≈"+hu(Math.atan(v/100)*180/Math.PI,1)+"°). Megengedett ez a PzH-nak?";},e:"A megengedett oldaldőlés 25 % (13 fok): ennél nagyobb oldaldőlésnél a jármű felborulhat."},
 gazlo:{t:"Gázlás",lim:1.10,lim2:1.50,u:"m",fmt:2,q:function(v,prep){return "A gázló mélysége "+hu(v,2)+" m, a jármű "+(prep?"elő van készítve":"nincs előkészítve")+" a gázlásra. Átkelhet?";},e:"Gázlóképesség: 1,10 m előkészület nélkül, 1,50 m előkészülettel."},
 hid:{t:"Hídterhelés",lim:30.5,u:"m",fmt:1,q:function(v){return "Az első PzH már a hídon van. A második "+hu(v,1)+" m-re lenne mögötte. Felhajthat így a hídra?";},e:"Hídon a PzH és PzH közötti legkisebb távolság 30,5 m."}
};
function hu(n,d){return n.toFixed(d).replace(".",",");}
var TER={run:0,i:0,list:[],ok:0,err:0,missed:[],locked:false};
function startTer(){TER={run:TER.run+1,i:0,ok:0,err:0,missed:[],locked:false,list:[]};
  var types=shuffle(Object.keys(TLIM));types=types.concat(shuffle(Object.keys(TLIM)).slice(0,2));
  TER.list=types.map(function(k){var L=TLIM[k],good=Math.random()<0.5,prep=k==="gazlo"?Math.random()<0.5:false,lim=k==="gazlo"&&prep?L.lim2:L.lim,v;
    if(k==="hid"){v=good?30.5+Math.random()*25:12+Math.random()*16;v=Math.round(v*10)/10;}
    else{v=good?lim*(0.55+Math.random()*0.43):lim*(1.06+Math.random()*0.45);var f=Math.pow(10,L.fmt);v=Math.round(v*f)/f;if(good&&v>lim)v=lim;if(!good&&v<=lim)v=lim+(L.fmt?1/f:2);v=Math.round(v*f)/f;}
    return {k:k,v:v,prep:prep,pass:k==="hid"?v>=30.5:v<=lim,lim:lim};});
  show("ter");terShow();}
function terShow(){var s=TER.list[TER.i],L=TLIM[s.k];TER.locked=false;
  $("terNo").textContent=(TER.i+1)+". / "+TER.list.length;$("terTitle").textContent=L.t;$("terQ").textContent=L.q(s.v,s.prep);
  $("terFb").className="expl hide";$("terNext").classList.add("hide");$("terScore").textContent="Helyes: "+TER.ok+" · Hiba: "+TER.err;
  ["terYes","terNo2"].forEach(function(id){$(id).disabled=false;$(id).className="opt";});
  $("terYes").textContent=s.k==="hid"?"Igen, felhajthat":(s.k==="oldal"?"Igen, megengedett":"Igen, átjut / felmegy");
  $("terNo2").textContent=s.k==="hid"?"Nem, túl közel van":(s.k==="oldal"?"Nem, túl nagy a dőlés":"Nem, ez meghaladja a képességét");
  drawTer(s);}
function veh(g,x,y,w,id){var v=el("g",{id:id||null,transform:"translate("+x+","+y+")"},g);var iv=el("g",{},v);var pz=pzhSil(iv,{w:w,seed:7});return {g:v,inner:iv,pz:pz,w:w};}
function dim(g,x1,y1,x2,y2,txt,tx,ty){el("line",{x1:x1,y1:y1,x2:x2,y2:y2,stroke:"#a8741a","stroke-width":2},g);
  [[x1,y1],[x2,y2]].forEach(function(p){el("circle",{cx:p[0],cy:p[1],r:3,fill:"#a8741a"},g);});
  var b=el("g",{},g);el("rect",{x:tx-46,y:ty-14,width:92,height:24,rx:4,fill:"#fff8e2",stroke:"#a8741a"},b);el("text",{x:tx,y:ty+3,"text-anchor":"middle",style:"font:700 13px var(--f-mono);fill:#5a3d08"},b,txt);}
var TS={};
function drawTer(s){TSV.innerHTML="";TSV.__vdefs=null;TS={};var G=el("g",{},TSV);var GY=280,P=TG;
  el("rect",{width:900,height:380,fill:"url(#terSky)"},G);
  for(var cl=0;cl<4;cl++)el("ellipse",{cx:120+cl*230,cy:50+(cl%2)*24,rx:70,ry:16,fill:"#fff",opacity:.35},G);
  var tl="M0 "+(GY-40);for(var tx=0;tx<=900;tx+=18)tl+=" L"+tx+" "+(GY-46-Math.round(Math.abs(Math.sin(tx*.07))*22+(tx%36?0:10)));tl+=" L900 "+GY+" L0 "+GY+" Z";
  el("path",{d:tl,fill:"#7f8a62",opacity:.55},G);
  var u=s.v,L=TLIM[s.k],lbl=(L.fmt===0?u+" %":hu(u,L.fmt===2?2:1)+" m");
  if(s.k==="arok"){var w=u*P,x0=450-w/2;
    el("path",{d:"M0 "+GY+" H"+x0+" V"+(GY+70)+" H"+(x0+w)+" V"+GY+" H900 V380 H0 Z",fill:"#5b4e33"},G);
    el("rect",{x:x0,y:GY+40,width:w,height:30,fill:"#3d3322"},G);
    dim(G,x0,GY+18,x0+w,GY+18,lbl,450,GY+52);TS.v=veh(G,20,GY,260,"tv");}
  else if(s.k==="lepcso"){var h=u*P;el("path",{d:"M0 "+GY+" H520 V"+(GY-h)+" H900 V380 H0 Z",fill:"#5b4e33"},G);
    dim(G,540,GY,540,GY-h,lbl,600,GY-h/2);TS.v=veh(G,40,GY,260,"tv");TS.h=h;}
  else if(s.k==="kap"){var a=Math.atan(u/100),x1=300,len=560,x2=x1+len*Math.cos(a),y2=GY-len*Math.sin(a);
    el("path",{d:"M0 "+GY+" H"+x1+" L"+x2+" "+y2+" L900 "+y2+" V380 H0 Z",fill:"#5b4e33"},G);
    var ag=el("path",{d:"M"+(x1+70)+" "+GY+" A70 70 0 0 0 "+(x1+70*Math.cos(a))+" "+(GY-70*Math.sin(a)),fill:"none",stroke:"#a8741a","stroke-width":2},G);
    dim(G,x1+130,GY-4,x1+130,GY-4-130*Math.tan(a),lbl,x1+200,GY-40);TS.v=veh(G,20,GY,240,"tv");TS.a=a;TS.x1=x1;}
  else if(s.k==="oldal"){var a2=Math.atan(u/100);var gp=el("g",{transform:"rotate("+(-a2*180/Math.PI)+" 450 "+GY+")"},G);
    el("rect",{x:-200,y:GY,width:1300,height:300,fill:"#5b4e33"},gp);
    var rv=el("g",{id:"tvr",transform:"translate(450,"+GY+")"},gp);var ri=el("g",{},rv);TS.rv=ri;
    el("rect",{x:-120,y:-58,width:240,height:58,rx:8,fill:"#1c1c1a"},ri);el("rect",{x:-132,y:-34,width:46,height:34,rx:6,fill:"#1c1c1a"},ri);el("rect",{x:86,y:-34,width:46,height:34,rx:6,fill:"#1c1c1a"},ri);
    el("rect",{x:-88,y:-118,width:176,height:62,rx:10,fill:"#1c1c1a"},ri);el("rect",{x:-12,y:-150,width:24,height:36,rx:4,fill:"#1c1c1a"},ri);el("circle",{cx:0,cy:-152,r:15,fill:"#1c1c1a"},ri);
    el("text",{x:0,y:-74,"text-anchor":"middle",style:"font:600 11px var(--f-mono);fill:#8d8a78"},ri,"hátulnézet");
    el("line",{x1:250,y1:GY,x2:450,y2:GY,stroke:"#a8741a","stroke-width":2,"stroke-dasharray":"5 4"},G);
    dim(G,700,GY-1,700,GY-250*Math.tan(a2)-1,lbl,770,GY-60);}
  else if(s.k==="gazlo"){var d=u*P;el("rect",{x:0,y:GY,width:900,height:100,fill:"#5b4e33"},G);
    el("path",{d:"M0 "+(GY-0)+" H900 V380 H0Z",fill:"#5b4e33"},G);
    TS.v=veh(G,20,GY,260,"tv");
    var wtr=el("rect",{x:240,y:GY-d,width:440,height:d+4,fill:"#5d8aa8",opacity:.72},G);
    el("path",{d:"M240 "+(GY-d)+" q20 -6 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0",fill:"none",stroke:"#cfe3ef","stroke-width":2},G);
    dim(G,700,GY,700,GY-d,lbl,775,GY-d/2);
    el("text",{x:20,y:30,style:"font:700 14px var(--f-mono);fill:#3d3322"},G,s.prep?"ELŐKÉSZÍTVE ✓":"NINCS ELŐKÉSZÍTVE");TS.d=d;}
  else if(s.k==="hid"){el("rect",{x:0,y:GY,width:900,height:100,fill:"#5b4e33"},G);el("rect",{x:300,y:GY+18,width:600,height:82,fill:"#5d8aa8",opacity:.7},G);
    el("path",{d:"M260 "+GY+" H900 V"+(GY+14)+" H260 Z",fill:"#6f6a5c"},G);
    for(var p=0;p<5;p++)el("rect",{x:330+p*120,y:GY+14,width:10,height:70,fill:"#4b473d"},G);
    var gapPx=Math.min(330,u*7.5);TS.v1=veh(G,620,GY,200,"tv1");TS.v=veh(G,620-gapPx-200,GY,200,"tv");
    dim(G,620-gapPx,GY-110,620,GY-110,lbl,620-gapPx/2,GY-140);
    el("text",{x:20,y:30,style:"font:700 13px var(--f-mono);fill:#3d3322"},G,"Előírt legkisebb távolság a hídon: ?");}
}
function vt(v,x,y,r,dur,ease){return v.g.animate([{transform:v.g.style.transform||"translate("+v.g.transform.baseVal.consolidate().matrix.e+"px,"+v.g.transform.baseVal.consolidate().matrix.f+"px)"},{transform:"translate("+x+"px,"+y+"px) rotate("+(r||0)+"deg)"}],{duration:dur,easing:ease||"ease-in-out",fill:"forwards"});}
function moveV(v,x,y,r,dur){v.g.removeAttribute("transform");var from=v.cur||{x:v.x0,y:v.y0,r:0};v.cur={x:x,y:y,r:r||0};
  var vg=v.pz||v.g;if(vg&&vg.classList){vg.classList.add("moving");vg.classList.toggle("rev",x<from.x);setTimeout(function(){vg.classList.remove("moving","rev");},dur);}
  return v.g.animate([{transform:"translate("+from.x+"px,"+from.y+"px) rotate("+from.r+"deg)"},{transform:"translate("+x+"px,"+y+"px) rotate("+(r||0)+"deg)"}],{duration:dur,easing:"ease-in-out",fill:"forwards"}).finished;}
async function animTer(s){var run=TER.run,GY=280,ok=s.pass;
  ["tv","tv1"].forEach(function(k){var v=k==="tv"?TS.v:TS.v1;if(v){var m=v.g.transform.baseVal.consolidate().matrix;v.x0=m.e;v.y0=m.f;}});
  SND.servo(2.2,0.5);
  if(s.k==="arok"){if(ok){await moveV(TS.v,620,GY,0,2600);}else{var x0=450-s.v*TG/2;await moveV(TS.v,x0-150,GY,0,1500);await moveV(TS.v,x0-110,GY+40,22,700);SND.clunk();}}
  else if(s.k==="lepcso"){if(ok){await moveV(TS.v,300,GY,0,1100);await moveV(TS.v,330,GY-8,-24,600);await moveV(TS.v,560,GY-TS.h,0,1200);}
    else{await moveV(TS.v,300,GY,0,1100);await moveV(TS.v,310,GY-6,-16,500);SND.clunk();await moveV(TS.v,280,GY,0,500);}}
  else if(s.k==="kap"){var a=TS.a,deg=-a*180/Math.PI;await moveV(TS.v,TS.x1-150,GY,0,1000);await moveV(TS.v,TS.x1,GY,deg,700);
    var far=ok?330:150,px=TS.x1+far*Math.cos(a),py=GY-far*Math.sin(a);await moveV(TS.v,px,py,deg,ok?2200:1600);
    if(!ok){SND.wrong();await moveV(TS.v,TS.x1,GY,deg,1200);await moveV(TS.v,TS.x1-160,GY,0,900);}}
  else if(s.k==="oldal"){var ri=TS.rv;if(ok){await ri.animate([{transform:"rotate(0)"},{transform:"rotate(-3deg)"},{transform:"rotate(0)"}],{duration:900}).finished;}
    else{await ri.animate([{transform:"rotate(0)"},{transform:"rotate(-12deg)",offset:.5},{transform:"translate(-40px,30px) rotate(-75deg)"}],{duration:1500,easing:"ease-in",fill:"forwards"}).finished;SND.boom(.25,400);}}
  else if(s.k==="gazlo"){if(ok){await moveV(TS.v,640,GY,0,3000);}else{await moveV(TS.v,330,GY,0,1600);SND.wrong();
    for(var i=0;i<6;i++){var c=el("circle",{cx:420+Math.random()*80,cy:GY-TS.d+10,r:5,fill:"#e6f2f8"},TSV);c.animate([{transform:"translateY(0)",opacity:1},{transform:"translateY(-40px)",opacity:0}],{duration:900,delay:i*120,fill:"forwards"});}}}
  else if(s.k==="hid"){if(ok){await moveV(TS.v,TS.v.x0+160,GY,0,1800);}else{await moveV(TS.v,TS.v.x0+40,GY,0,800);SND.wrong();}}
  if(!ok&&TER.run===run&&TS.v&&TS.v.pz&&s.k!=="hid"&&s.k!=="oldal")await recoverTer(run,GY);
}
/* elakadás: megérkezik a Wisent harctéri műszaki mentő és elvontatja a PzH-t */
async function recoverTer(run,GY){var cur=TS.v.cur||{x:TS.v.x0,y:TS.v.y0,r:0},aw=230;
  var lab=el("g",{opacity:0},TSV);el("rect",{x:300,y:14,width:300,height:30,rx:8,fill:"#1d2116",stroke:"#e3b341"},lab);el("text",{x:450,y:34,"text-anchor":"middle",style:"font:800 13px var(--f-mono);fill:#e3b341"},lab,"WISENT – harctéri műszaki mentés");
  lab.animate([{opacity:0},{opacity:1}],{duration:400,fill:"forwards"});
  var A={g:el("g",{},TSV)};A.pz=wisentSide(A.g,{w:aw});A.x0=-aw-40;A.y0=GY;A.cur={x:-aw-40,y:GY,r:0};A.g.setAttribute("transform","translate("+A.x0+","+GY+")");
  SND.servo(2.4,0.6);var stopX=Math.max(-40,cur.x-aw-30);await moveV(A,stopX,GY,0,2200);if(TER.run!==run)return;
  var hx=cur.x+4,hy=cur.y-22;var cab=el("line",{x1:stopX+aw-6,y1:GY-18,x2:hx,y2:hy,stroke:"#1b1b18","stroke-width":3,"stroke-dasharray":"6 3"},TSV);SND.clunk();await wait(600);if(TER.run!==run)return;
  cab.remove();
  await Promise.all([moveV(A,-aw-120,GY,0,2600),moveV(TS.v,-aw*0.2-120+aw*0.0,GY,0,2600).then(function(){})]);
  if(TER.run!==run)return;await moveV(TS.v,-500,GY,0,900);}
async function terAnswer(saysYes){if(TER.locked)return;TER.locked=true;var s=TER.list[TER.i],L=TLIM[s.k],right=(saysYes===s.pass),run=TER.run;
  $("terYes").disabled=true;$("terNo2").disabled=true;(saysYes?$("terYes"):$("terNo2")).classList.add(right?"ok":"bad");
  if(right){TER.ok++;SND.right();}else{TER.err++;SND.wrong();(saysYes?$("terNo2"):$("terYes")).classList.add("ok");
    TER.missed.push({t:L.t+": "+L.q(s.v,s.prep),y:saysYes?"Igen":"Nem",r:s.pass?"Igen":"Nem",w:L.e,f:"Alváz: Műszaki adatok (Rheinmetall dia) · Harcászattechnikai adatok (5. o.)"});}
  var fb=$("terFb");fb.className="expl"+(right?" good":"");fb.innerHTML="<b>"+(right?"Helyes":"Nem jó")+"</b><div></div>";
  fb.children[1].textContent=(s.pass?"Igen. ":"Nem. ")+L.e;
  $("terScore").textContent="Helyes: "+TER.ok+" · Hiba: "+TER.err;
  await animTer(s);if(TER.run!==run)return;
  $("terNext").textContent=TER.i===TER.list.length-1?"Eredmény":"Következő";$("terNext").classList.remove("hide");$("terNext").focus({preventScroll:true});}
$("terYes").addEventListener("click",function(){terAnswer(true);});
$("terNo2").addEventListener("click",function(){terAnswer(false);});
$("terNext").addEventListener("click",function(){if(TER.i===TER.list.length-1){terEnd();return;}TER.i++;terShow();});
function terEnd(){TER.run++;show("terEnd");$("terEndScore").textContent=TER.ok+" / "+TER.list.length;
  $("terEndSub").textContent=TER.err===0?"Minden akadálynál jól döntöttél.":TER.err+" helyzetben tévedtél.";
  renderReview($("terReview"),TER.missed);if(store.terBest==null||TER.ok>store.terBest)store.terBest=TER.ok;save(store);LB.push();}
$("terAgain").addEventListener("click",startTer);

/* ===== LŐSZERRAKTÁR: bevásárlókocsi ===== */
var HSRC={t:"Tananyag 11. fejezet (39–45. o.)",a:"Kiegészítés: Assegai lőszercsalád (Rheinmetall Denel Munition)"};
var ITEMS=[
 /* gránátok */
 {id:"dm131",cat:"granat",name:"DM131A1",sub:"155 mm repesz · Base Bleed",look:"he",cal:155,
  info:"Gázgenerátoros (Base-Bleed) repeszgránát. ~46 kg, 802 mm (gyújtó nélkül), 8,9 kg Rh 30, max. kezdősebesség 929 m/s (DM92 6-os töltet), lőtávolság ~40 km. Hajtótöltet: DM72/DM92 moduláris.",src:HSRC.t},
 {id:"m1712",cat:"granat",name:"M1712A1",sub:"155 mm repesz · Boat Tail / Hollow Base",look:"he",cal:155,
  info:"Hagyományos áramvonalas repesz-romboló gránát, érzéketlen (IM) lőszer. A PzH 2000-ből kb. 30–36 km. A tananyag szerint maximális töltettel akár 30 km.",src:HSRC.t+" · "+HSRC.a},
 {id:"m1711",cat:"granat",name:"M1711",sub:"155 mm repesz · Base Bleed (Assegai)",look:"assegai",cal:155,
  info:"Fenékáramlás-csökkentő (BB) gyűrűvel ellátott repesz-romboló gránát, érzéketlen (IM) lőszer, L52-es csőre optimalizálva. A PzH 2000-ből kb. 40–47 km.",src:HSRC.a},
 {id:"vlap",cat:"granat",name:"Assegai M2005 V-LAP",sub:"155 mm · rakéta-póthajtás + Base Bleed",look:"vlap",cal:155,
  info:"Velocity Enhanced Long-Range Artillery Projectile: kombinált rakéta-póthajtásos (RAP) és fenékáramlás-csökkentett (BB) lövedék. Normál töltettel kb. 54 km; speciális, megnövelt hatótávú hajtótöltettel a PzH 2000 67 km-t ért el (Alkantpan lőtér).",src:HSRC.a},
 {id:"rh1901",cat:"granat",name:"RH1901",sub:"155 mm ködgránát · Base Bleed",look:"smoke",cal:155,
  info:"Ködképző gránát gázgenerátorral (Base-Bleed). Saját erők takarása, fedett mozgás, az ellenség elvakítása, IR tartományt is blokkol. Gyújtó: időzíthető DM52C1.",src:HSRC.t},
 {id:"rh1902",cat:"granat",name:"RH1902",sub:"155 mm ködgránát · Boat Tail",look:"smoke",cal:155,
  info:"Ködképző gránát normál (Boat Tail) kivitelben. Időzíthető gyújtó (DM52C1), kivető szerkezet, ködképző altöltetek.",src:HSRC.t},
 {id:"aillum",cat:"granat",name:"Assegai megvilágító",sub:"155 mm · látható és IR fény",look:"illum",cal:155,
  info:"Harctéri megvilágító gránát látható fényű és infravörös (IR) változatban. Különleges rendeltetésű gránát: időzíthető gyújtó aktiválja a röppálya adott pontján.",src:HSRC.a+" · "+HSRC.t},
 {id:"aprac",cat:"granat",name:"Assegai gyakorló",sub:"155 mm · gyakorló (practice)",look:"practice",cal:155,
  info:"Költséghatékony kiképzést támogató, ballisztikailag az éles gránátnak megfelelő gyakorló lövedék.",src:HSRC.a},
 {id:"of540",cat:"granat",name:"OF-540",sub:"152 mm repesz (keleti)",look:"east",cal:152,
  info:"152 mm-es űrméret: a PzH 2000 155 mm-es L52 csövébe nem való. A PzH a NATO-ban rendszeresített 155 mm-es lőszerekkel kompatibilis.",src:HSRC.t},
 {id:"of462",cat:"granat",name:"OF-462",sub:"122 mm repesz (keleti)",look:"east",cal:122,
  info:"122 mm-es űrméret: nem PzH-lőszer.",src:HSRC.t},
 {id:"apfsds",cat:"granat",name:"120 mm APFSDS",sub:"harckocsi-páncéltörő",look:"dart",cal:120,
  info:"Harckocsiágyú páncéltörő nyíllövedéke. Nem tüzérségi lőszer, és nem 155 mm.",src:HSRC.t},
 {id:"m1_105",cat:"granat",name:"M1",sub:"105 mm repesz",look:"small",cal:105,
  info:"105 mm-es tarackgránát: nem illeszkedik a 155 mm-es csőbe.",src:HSRC.t},
 /* gyújtók */
 {id:"pd544",cat:"gyujto",name:"PD544",sub:"pillanat / késleltetett",look:"fuzeP",
  info:"Ütőgyújtó: az ütőszeg ütközéskor ráüt a csappantyúra, ami elindítja a gyújtási kört. Beállítás: pillanat és késleltetett (valamint biztosított).",src:HSRC.t},
 {id:"dm52",cat:"gyujto",name:"DM52C1",sub:"időzíthető 2–200 mp",look:"fuzeT",
  info:"Időzíthető gyújtó: elektronikus úton 2–200 mp + pillanat. Indukciós programozás (PTR vagy DM10). Ködképző, megvilágító gránátokhoz.",src:HSRC.t},
 {id:"dm84",cat:"gyujto",name:"DM84",sub:"multifunkciós · közelségi",look:"fuzeM",
  info:"Multifunkciós gyújtó: időzített 1–200 mp, pillanat és késleltetett, közelségi (6 m / 12 m) radarral.",src:HSRC.t},
 {id:"rgm2",cat:"gyujto",name:"RGM-2",sub:"keleti ütőgyújtó",look:"fuzeE",
  info:"Keleti 122/152 mm-es lövedékekhez való ütőgyújtó, nem a PzH rendszeresített gyújtója.",src:HSRC.t},
 /* hajtótöltetek */
 {id:"dm72",cat:"toltet",name:"DM72",sub:"moduláris hajtótöltet",look:"mod",
  info:"Moduláris hajtótöltet. A modulok a töltőűrben égnek el (nem robbannak), a lőporgázok nyomása hajtja ki a gránátot a kellő kezdősebességgel. 48 töltettároló, 288 modul.",src:HSRC.t},
 {id:"dm92",cat:"toltet",name:"DM92",sub:"moduláris hajtótöltet",look:"mod",
  info:"Moduláris hajtótöltet; DM92 6-os töltettel a DM131A1 kezdősebessége 929 m/s.",src:HSRC.t},
 {id:"erc",cat:"toltet",name:"Megnövelt hatótávú töltet",sub:"speciális (Nitrochemie)",look:"modX",
  info:"Speciális, megnövelt hatótávú moduláris hajtótöltet. Ezzel és az M2005 V-LAP lövedékkel érte el a PzH 2000 a 67 km-t.",src:HSRC.a},
 {id:"case152",cat:"toltet",name:"152 mm hüvelyes töltet",sub:"keleti tarackhoz",look:"case",
  info:"Hüvelyes hajtótöltet keleti 152 mm-es lövegekhez. A PzH moduláris töltetet használ.",src:HSRC.t},
 /* indítóöltény */
 {id:"primer",cat:"indito",name:"Indítóöltény",sub:"gyutacstárba (32 db)",look:"primer",
  info:"A lőszer harmadik eleme a gránát és a hajtótöltet mellett. A gyutacstár kapacitása 32 db.",src:HSRC.t},
 {id:"mag762",cat:"indito",name:"7,62 mm lőszer",sub:"FN MAG géppuskához",look:"belt",
  info:"A PzH másodlagos fegyverzetének (FN MAG 7,62 mm) lőszere, a 155 mm-es lövéshez nem kell.",src:HSRC.t},
 /* nemzetközi, létező 155 mm-es lőszerek – a PzH ki tudná lőni, de az MH-nál nem rendszeresítettek */
 {id:"dm121",cat:"granat",name:"DM121",sub:"155 mm repesz · Boat Tail (német)",look:"he",cal:155,intl:1,info:"Létező német 155 mm-es repeszgránát, a Bundeswehr PzH 2000-eseinek egyik alaplőszere. A PzH ki tudja lőni, de a magyar tananyag lőszerei között nem szerepel: a raktárból a rendszeresítettet kell kiadni.",src:"Nemzetközi forrás (gyártói adatok, sajtó) · MH-nál nem rendszeresített"},
 {id:"m795",cat:"granat",name:"M795",sub:"155 mm repesz (amerikai)",look:"he",cal:155,intl:1,info:"Az amerikai hadsereg 155 mm-es repeszgránátja, a régi M107 utódja. NATO-szabványos, a PzH-ból kilőhető, de az MH-nál nem rendszeresített.",src:"Nemzetközi forrás (gyártói adatok, sajtó) · MH-nál nem rendszeresített"},
 {id:"dm702",cat:"granat",name:"DM702 SMArt 155",sub:"célkereső, páncélelhárító",look:"he",cal:155,intl:1,code:"SMART",info:"Két célkereső altöltetet vet ki, amelyek ejtőernyőn ereszkedve radarral és infraérzékelővel keresik a harckocsit, és felülről támadják. Létező lőszer, de az MH-nál nem rendszeresített, és a gyakorlat feladataihoz nem ez kell.",src:"Nemzetközi forrás (gyártói adatok, sajtó) · MH-nál nem rendszeresített"},
 {id:"m982",cat:"granat",name:"M982 Excalibur",sub:"GPS-vezérelt (amerikai–svéd)",look:"he",cal:155,intl:1,guided:1,code:"GPS",info:"GPS/INS-vezérelt, kormányszárnyas lövedék, néhány méteres pontossággal. Drága, és az MH-nál nem rendszeresített.",src:"Nemzetközi forrás (gyártói adatok, sajtó) · MH-nál nem rendszeresített"},
 {id:"bonus",cat:"granat",name:"BONUS",sub:"célkereső altöltetes (svéd–francia)",look:"he",cal:155,intl:1,code:"BONUS",info:"Két, forogva ereszkedő célkereső altöltetet tartalmaz páncélozott célok ellen. Létező NATO-lőszer, de az MH-nál nem rendszeresített.",src:"Nemzetközi forrás (gyártói adatok, sajtó) · MH-nál nem rendszeresített"},
 {id:"vulcano",cat:"granat",name:"Vulcano 155",sub:"nagy hatótávú, vezérelt (olasz)",look:"he",cal:155,intl:1,guided:1,code:"GLR",info:"Kis keresztmetszetű, szárnystabilizált olasz lövedékcsalád, a vezérelt változat nagy, 50–70 km körüli lőtávolsággal (változattól függően). Az MH-nál nem rendszeresített.",src:"Nemzetközi forrás (gyártói adatok, sajtó) · MH-nál nem rendszeresített"},
 {id:"krumpli",cat:"granat",name:"155 mm-es krumpli",sub:"a konyháról, frissen",look:"potato",cal:155,joke:1,info:"Ez nem lőszer, hanem krumpli – bár pont 155 mm. Gulyásba való, nem a csőbe. Ha ezt adod a töltőkezelőnek, a PK is megkérdezi, mi folyik itt.",src:"Laktanyai konyha"},
 {id:"m1156",cat:"gyujto",name:"M1156 PGK",sub:"GPS-es pályakorrekciós gyújtó",look:"fuzeG",intl:1,info:"Precision Guidance Kit: szabványos gyújtófészekbe csavarható GPS-es gyújtó, kis kormányszárnyakkal korrigálja a röppályát. Létező, de az MH-nál nem rendszeresített.",src:"Nemzetközi forrás (gyártói adatok, sajtó) · MH-nál nem rendszeresített"},
 {id:"zippo",cat:"gyujto",name:"PK öngyújtója",sub:"benzines, kopott",look:"zippo",joke:1,info:"Ez is gyújtó, csak a cigihez. A gránátba nem csavarható be, és a PK nagyon keresi.",src:"A PK zsebe"},
 {id:"m232",cat:"toltet",name:"M232",sub:"moduláris töltet (amerikai MACS)",look:"modUS",intl:1,info:"Az amerikai moduláris tüzérségi töltetrendszer (MACS) modulja. A közös 155 mm-es szabvány miatt elvben kompatibilis, de az MH a DM72/DM92 töltetet használja.",src:"Nemzetközi forrás (gyártói adatok, sajtó) · MH-nál nem rendszeresített"},
 {id:"energia",cat:"toltet",name:"Energiaital 6-os pakk",sub:"„töltet” a kezelőnek",look:"can",joke:1,info:"Ez a kezelőszemélyzet hajtótöltete, nem a lövegé. Hajnali négykor hasznos, a töltőűrben nem.",src:"Büfé"}
];
var CATS=[["granat","A sor · Gránátok"],["gyujto","B sor · Gyújtók"],["toltet","C sor · Hajtótöltetek"],["indito","D sor · Indítóöltény"]];
var SLOTN={granat:"Gránát",gyujto:"Gyújtó",toltet:"Hajtótöltet",indito:"Indítóöltény"};
var MISSIONS=[
 {t:"Becsapódó repesztűz",km:25,d:"Ellenséges tüzelőállás 25 km-re. Repesz-romboló hatás kell, a gránát becsapódáskor robbanjon.",
  ok:{granat:["m1712","dm131","m1711"],gyujto:["pd544"],toltet:["dm72","dm92"],indito:["primer"]},
  why:"25 km-re bármelyik 155 mm-es repeszgránát elég. Becsapódásra a PD544 ütőgyújtó (pillanat) robbant. Moduláris töltet és indítóöltény."},
 {t:"Légrobbanás 38 km-en",km:38,d:"Fedetlen élőerő 38 km-re. A gránát a talaj felett robbanjon.",
  ok:{granat:["dm131","m1711"],gyujto:["dm84"],toltet:["dm72","dm92"],indito:["primer"]},
  why:"38 km-hez Base Bleed gránát kell (DM131A1 ~40 km, M1711 40–47 km); az M1712A1 kb. 30–36 km. Talaj feletti robbanás: DM84 közelségi módban (6/12 m)."},
 {t:"Ködfüggöny",d:"A saját erők átkelését takarni kell az ellenség megfigyelése elől, hőkamerák ellen is.",
  ok:{granat:["rh1901","rh1902"],gyujto:["dm52"],toltet:["dm72","dm92"],indito:["primer"]},
  why:"Ködképző gránát (RH1901/RH1902), amely az IR tartományt is blokkolja. Időzíthető DM52C1 gyújtó indítja a kivető szerkezetet."},
 {t:"Kiemelt cél 60 km-en",km:60,d:"Vezetési pont 60 km-re. Csak egy lövedék éri el, és csak egy töltettel.",
  ok:{granat:["vlap"],gyujto:["pd544","dm84"],toltet:["erc"],indito:["primer"]},
  why:"60 km-t csak az M2005 V-LAP (rakéta-póthajtás + Base Bleed) ér el, és csak a speciális, megnövelt hatótávú töltettel (normál töltettel kb. 54 km; rekord 67 km)."},
 {t:"Éjszakai megvilágítás",d:"Éjjel a terepszakaszt meg kell világítani a saját éjjellátók és a szabad szem számára is.",
  ok:{granat:["aillum"],gyujto:["dm52"],toltet:["dm72","dm92"],indito:["primer"]},
  why:"Megvilágító gránát (látható és IR változat). A különleges rendeltetésű gránátokat (köd, világító) időzíthető gyújtó (DM52C1) aktiválja a röppálya adott pontján."},
 {t:"Gyakorló lövészet",d:"Kiképzési lövészet a lőtéren, költséghatékonyan, éles hatás nélkül.",
  ok:{granat:["aprac"],gyujto:["pd544","dm52","dm84"],toltet:["dm72","dm92"],indito:["primer"]},
  why:"Gyakorló (practice) lövedék: ballisztikailag megfelel, de költséghatékony. A többi elem a szokásos: rendszeresített gyújtó, moduláris töltet, indítóöltény."}
];
var LOOK={he:["#5f6435","#e0c23a"],assegai:["#6d6a3c","#e0c23a"],vlap:["#55603f","#e0c23a"],smoke:["#8a9483","#e6efe0"],illum:["#6c705a","#ffffff"],practice:["#2f5d8a","#ffffff"],east:["#4d5a4a","#b9c0b0"],small:["#5f6435","#e0c23a"],dart:["#3b3b36","#c9b27a"]};
function pileSvg(it){var s=document.createElementNS(SVGNS,"svg");s.setAttribute("viewBox","0 0 160 96");s.setAttribute("aria-hidden","true");
  el("rect",{x:6,y:82,width:148,height:8,fill:"#8a6a3c"},s);el("rect",{x:12,y:90,width:16,height:6,fill:"#6d5230"},s);el("rect",{x:72,y:90,width:16,height:6,fill:"#6d5230"},s);el("rect",{x:132,y:90,width:16,height:6,fill:"#6d5230"},s);
  var L=it.look;
  if(LOOK[L]){var c=LOOK[L],sc=it.cal?it.cal/155:1,len=(L==="dart"?120:66)*sc,dia=16*sc;
    var rows=[[0,4],[1,3],[2,2],[3,1]];rows.forEach(function(r){for(var i=0;i<r[1];i++){var y=78-r[0]*dia*0.86-dia/2,x=10+(r[0]*0.5+i)*(len*0.38)+(4-r[1])*2;
      var g=el("g",{transform:"translate("+(x+i*2)+","+y+")"},s);
      if(L==="dart"){el("rect",{x:0,y:-3,width:len*0.9,height:6,rx:2,fill:c[0]},g);el("polygon",{points:"0,-9 14,-3 14,3 0,9",fill:c[1]},g);}
      else{el("path",{d:"M0,"+(-dia/2)+" L"+len*0.6+","+(-dia/2)+" C"+len*0.78+","+(-dia/2)+" "+len*0.92+","+(-dia*0.15)+" "+len+",0 C"+len*0.92+","+(dia*0.15)+" "+len*0.78+","+(dia/2)+" "+len*0.6+","+(dia/2)+" L0,"+(dia/2)+" Z",fill:c[0],stroke:"rgba(0,0,0,.35)","stroke-width":1},g);
        el("rect",{x:len*0.08,y:-dia/2,width:3,height:dia,fill:"#b8743a"},g);el("rect",{x:len*0.45,y:-dia/2,width:4,height:dia,fill:c[1]},g);
        if(L==="vlap")el("rect",{x:-6,y:-dia*0.32,width:7,height:dia*0.64,fill:"#3a3a30"},g);}
    }});}
  else if(L==="mod"||L==="modX"){for(var r2=0;r2<3;r2++)for(var i2=0;i2<5-r2;i2++){var x2=14+r2*13+i2*26,y2=58-r2*24;
      el("rect",{x:x2,y:y2,width:24,height:24,rx:3,fill:L==="modX"?"#d39b52":"#c8b07a",stroke:"#8f784a"},s);el("rect",{x:x2,y:y2+9,width:24,height:5,fill:L==="modX"?"#9c5e1f":"#9d8656"},s);}}
  else if(L==="case"){for(var i3=0;i3<6;i3++){el("rect",{x:14+i3*22,y:28,width:16,height:54,rx:3,fill:"#b5893a",stroke:"#7a5a22"},s);el("rect",{x:14+i3*22,y:28,width:16,height:6,fill:"#6b6b5c"},s);}}
  else if(L==="primer"||L==="belt"){el("rect",{x:20,y:40,width:120,height:42,rx:3,fill:"#4d5a3a",stroke:"#2d3622"},s);
    el("text",{x:80,y:66,"text-anchor":"middle",style:"font:700 12px var(--f-mono);fill:#e6dfb8"},s,L==="primer"?"INDÍTÓÖLT.":"7,62 NATO");
    for(var i4=0;i4<8;i4++)el("rect",{x:28+i4*13,y:L==="belt"?18:26,width:L==="belt"?5:8,height:L==="belt"?22:14,rx:2,fill:"#c9a54a"},s);}
  else {var fc={fuzeP:"#3a3a35",fuzeT:"#2f4a6a",fuzeM:"#6a3a2f",fuzeE:"#55604e"}[L];
    el("rect",{x:20,y:46,width:120,height:36,rx:3,fill:"#5a5a46",stroke:"#33332a"},s);
    for(var i5=0;i5<4;i5++){var x5=34+i5*26;el("path",{d:"M"+x5+" 46 l9 -26 l9 26 Z",fill:fc,stroke:"#111","stroke-width":.8},s);el("rect",{x:x5,y:46,width:18,height:6,fill:"#a5a598"},s);}}
  return s;}

/* ===== LŐSZER-ADATLAPOK: nyilvános adatok, történet, fejlesztési érdekesség, poén ===== */
var ITEMX={
 dm131:{d:[["Űrméret","155 mm (155/52, JBMoU)"],["Típus","repesz-romboló, Base Bleed (gázgenerátoros fenék)"],["Tömeg","kb. 46 kg"],["Hossz","802 mm gyújtó nélkül"],["Robbanóanyag","8,9 kg Rh 30 (tananyag)"],["Kezdősebesség","max. 929 m/s (DM92, 6-os töltet)"],["Lőtávolság","kb. 40 km"]],
  h:"A DM jelölés a „Deutsches Muster” (német minta) rövidítése: a Bundeswehr így jelöli a rendszeresített eszközeit. A Base Bleed elvét Svédországban dolgozták ki az 1960-as években, és Gerald Bull nagy hatótávú lövedékei tették világszerte ismertté.",
  v:"A Base Bleed nem tolja a lövedéket, mint egy rakéta. A fenék mögött keletkező szívó örvényt egy lassan égő gázgenerátor tölti ki, így csökken a fenékellenállás, ami a teljes légellenállás jelentős része. Az eredmény kb. 20–30%-kal nagyobb lőtávolság.",
  j:"A Base Bleed nem azt jelenti, hogy a gránát vérzik. Csak hátul füstöl egy kicsit, mint a srácok a pihenőben."},
 m1712:{d:[["Űrméret","155 mm"],["Típus","repesz-romboló, Boat Tail / Hollow Base"],["Kivitel","érzéketlen (IM) lőszer"],["Lőtávolság","PzH 2000-ből kb. 30–36 km"],["Gyújtó","ütő-, idő- vagy közelségi"]],
  h:"A Boat Tail (csónakfar) kúposan elkeskenyedő fenék: kisebb a lövedék mögötti örvény, kisebb a fenékellenállás. Ezt a formát már a régi amerikai M107 gránát is használta; a mai változatok érzéketlen robbanóanyaggal készülnek.",
  v:"Az IM (Insensitive Munition) lőszer tűzben, belövéskor vagy egy szomszédos gránát robbanásakor sem detonál, legfeljebb elég. A raktárban és a löveg belsejében ez életet ment.",
  j:"A csónakfar nem attól csónak, hogy úszik. Ha vízbe dobod, elsüllyed – ezt ne teszteld."},
 m1711:{d:[["Űrméret","155 mm"],["Típus","repesz-romboló, Base Bleed"],["Család","Assegai (Rheinmetall Denel Munition)"],["Kivitel","érzéketlen (IM), L52-es csőre optimalizált"],["Lőtávolság","PzH 2000-ből kb. 40–47 km"]],
  h:"Az Assegai lőszercsaládot a dél-afrikai Rheinmetall Denel Munition gyártja, nevét a zulu harcosok rövid szúrólándzsájáról kapta. A család tagjai (repesz, köd, megvilágító, gyakorló) a gyártó szerint ballisztikailag egymáshoz igazítottak.",
  v:"A dél-afrikai tüzérségi ipar a nagy hatótávú lövedékek egyik központja lett: a G5 és G6 lövegek Gerald Bull terveiből nőttek ki, és ez a tudás került át a mai 155 mm-es lőszerekbe.",
  j:"Lándzsának nehéz, gránátnak pont jó."},
 vlap:{d:[["Űrméret","155 mm"],["Típus","rakéta-póthajtás (RAP) + Base Bleed"],["Jelölés","M2005 V-LAP (Velocity enhanced Long-range Artillery Projectile)"],["Lőtávolság","normál töltettel kb. 54 km"],["Rekord","67 km PzH 2000-ből (Alkantpan lőtér, Dél-Afrika, 2019)"]],
  h:"A rekordlövést a PzH 2000 egy speciális, megnövelt hatótávú töltettel érte el. Ez a csöves tüzérség egyik legnagyobb lőtávolsága volt irányítás nélküli lövedékkel.",
  v:"A V-LAP fenekében előbb a gázgenerátor dolgozik, majd a röppálya emelkedő szakaszán begyullad a rakétamotor. A rakéta helyet foglal el, ezért kevesebb a robbanóanyag: a nagy távolságnak hatásban is ára van.",
  j:"Az egyetlen gránát, amelyik kilövés után még gázt ad. Mint a tizedes, amikor meglátja a menázst."},
 rh1901:{d:[["Űrméret","155 mm"],["Típus","ködképző, Base Bleed"],["Gyújtó","időzíthető DM52C1"],["Hatás","takarás látható és IR (hőkamerás) tartományban is"]],
  h:"Ködgránátot már az I. világháborúban használtak. A korszerű gránátok altölteteket szórnak ki, amelyek a földön égve sűrű ködöt fejlesztenek, és a hőkamerák elől is takarnak.",
  v:"A kivető szerkezet a röppálya végén kitolja a gránát fenekét, az altöltetek a célterületre szóródnak és perceken át füstölnek. A Base Bleed fenék miatt messzebbre is el lehet vele érni.",
  j:"Az egyetlen gránát, amire a parancsnok azt mondja: most aztán ködösíts nyugodtan."},
 rh1902:{d:[["Űrméret","155 mm"],["Típus","ködképző, Boat Tail"],["Gyújtó","időzíthető DM52C1"],["Szerkezet","kivető szerkezet + ködképző altöltetek"]],
  h:"A ködgránát a tüzérség egyik legrégebbi „nem pusztító” lőszere: nem a célt rombolja, hanem a saját erőket védi a megfigyeléstől.",
  v:"A köd hatékonysága a széltől és a páratartalomtól is függ, ezért a tűzvezetés a meteo-adatok alapján számolja, hová és hány gránátot kell lőni.",
  j:"Hivatalos szürke zóna. Szó szerint."},
 aillum:{d:[["Űrméret","155 mm"],["Típus","megvilágító (látható és IR változat)"],["Gyújtó","időzíthető"],["Működés","ejtőernyős fáklya, kb. egy percig világít"]],
  h:"A megvilágító gránát a röppálya megadott pontján ejtőernyős fáklyát vet ki, ami lassan ereszkedve világítja meg a terepet. A második világháborútól kezdve általános tüzérségi eszköz.",
  v:"Az infravörös változat szabad szemmel szinte sötét marad, éjjellátóval viszont nappali világosságot ad. Így a saját erők látnak, az ellenség csak akkor, ha neki is van éjjellátója.",
  j:"Térvilágítás állami pénzből – a villanyszámlát a lőszerraktár fizeti."},
 aprac:{d:[["Űrméret","155 mm"],["Típus","gyakorló (practice)"],["Szín","kék (NATO: gyakorló lőszer)"],["Ballisztika","az éles gránáthoz illesztett"]],
  h:"A NATO-ban a kék szín a gyakorló lőszert jelöli. Tömege és alakja az éles gránátéhoz igazodik, ezért ugyanúgy repül, de nincs repesz-romboló hatása.",
  v:"Az olcsóbb gyakorló lőszer miatt a kezelők többet lőhetnek kiképzésen. A tűzgyorsaság és a fegyelem gyakorlással jön, nem a kézikönyvből.",
  j:"Kék, mert szomorú: nem robbanhat."},
 of540:{d:[["Űrméret","152 mm (keleti)"],["Típus","repesz-romboló (OF = oszkolocsno-fugasznij)"],["Lövegek","pl. D-20, 2Sz3 Akacija"],["Tömeg","kb. 43–44 kg"],["Gyújtó","pl. RGM-2"]],
  h:"A keleti 152 mm-es űrméret a cári orosz 6 hüvelykes (152,4 mm) hagyományból ered, a NATO 155 mm-e a francia lövegekből. Két rendszer, két szabvány.",
  v:"A 3 mm különbség nem apróság: a vezetőgyűrű nem töltené ki a huzagolást, a gázok elszöknének, a lövedék a csőben kóvályogna. A töltet is más: a keleti löveg hüvelyes töltetet használ.",
  j:"152 + 3 = 155? Szigetelőszalaggal nem pótolható."},
 of462:{d:[["Űrméret","122 mm (keleti)"],["Típus","repesz-romboló"],["Lövegek","pl. D-30 tarack, 2Sz1 Gvozgyika"],["Tömeg","kb. 22 kg"]],
  h:"A 122 mm-es tarack a keleti tüzérség igáslova volt, így a Magyar Néphadseregben is rendszeresítették.",
  v:"A kisebb gránát könnyebb, gyorsabban tölthető, de a hatás és a lőtávolság messze elmarad a 155 mm-es NATO-lőszertől.",
  j:"Kicsi, de egy keleti tarackban nagy legény."},
 apfsds:{d:[["Űrméret","120 mm (harckocsiágyú)"],["Típus","leválasztó köpenyes, szárnystabilizált nyíllövedék"],["Hatás","mozgási energia, nem robban"],["Kezdősebesség","kb. 1600–1750 m/s"]],
  h:"A nyíllövedék a hatalmas mozgási energiájával üti át a páncélt. A leválasztó köpeny (sabot) a torkolat után lehull. A Magyar Honvédség Leopard 2A7HU harckocsijai is 120 mm-es Rheinmetall löveggel lőnek.",
  v:"A nyílvessző sebessége közel kétszerese a tüzérségi gránát kezdősebességének. A cső, a töltet és a lövedék egészen más mérnöki világ.",
  j:"Ha ezt a töltőkezelő kezébe adod, a harckocsizók évekig mesélik a kantinban."},
 m1_105:{d:[["Űrméret","105 mm"],["Típus","repesz-romboló"],["Lövegek","pl. M101, M102, M119"],["Tömeg","kb. 15 kg"]],
  h:"Az amerikai M1 105 mm-es gránátot az 1930-as években rendszeresítették. A második világháború egyik legtöbbet használt tüzérségi lőszere volt, és változataiban ma is gyártják.",
  v:"A 105 mm-es löveg könnyű, helikopterrel is szállítható, de hatása és lőtávolsága messze elmarad a 155 mm-estől.",
  j:"Kicsi gránát nagy reményekkel. A PzH csövében úgy zörögne, mint borsó a fazékban."},
 pd544:{d:[["Típus","ütőgyújtó (Point Detonating)"],["Beállítás","pillanat / késleltetett / biztosított"],["Élesedés","lövéskor, a gyorsulás és a pörgés hatására"]],
  h:"Az ütőgyújtó a legrégebbi gyújtótípus. Az I. világháborúban a brit No. 106-os pillanatgyújtó forradalmi volt: a gránát már a szögesdrótot érintve robbant, nem fúródott a sárba.",
  v:"Késleltetett beállításnál a gránát előbb behatol (fedezékbe, épületbe), és csak utána robban. A kettős biztosítás miatt a gyújtó csak a csőben, lövéskor élesedik.",
  j:"A PD544 mottója: előbb ütök, aztán kérdezek."},
 dm52:{d:[["Típus","elektronikus időzíthető gyújtó"],["Időtartomány","2–200 mp + pillanat"],["Programozás","indukciós (PTR vagy DM10)"],["Felhasználás","köd-, megvilágító gránátok"]],
  h:"Az időzített gyújtók őse a kanócos, majd a mechanikus órás gyújtó. Utóbbit valódi órásmesterek fejlesztették: a német Junghans órásműhelyből lett a mai gyújtógyártók egyike.",
  v:"Az elektronikus időzítőt a programozó érintés nélkül, indukcióval állítja be közvetlenül a töltés előtt. Nem kell kulcs, és tizedmásodpercre pontos.",
  j:"Az egyetlen a raktárban, aki tényleg pontosan érkezik."},
 dm84:{d:[["Típus","multifunkciós gyújtó"],["Módok","időzített 1–200 mp, pillanat, késleltetett, közelségi"],["Közelségi","radar, 6 m vagy 12 m magasságban robbant"]],
  h:"A közelségi gyújtó a második világháború titkos fegyvere volt: az amerikai Johns Hopkins Egyetem Alkalmazott Fizikai Laboratóriumában, Merle Tuve vezetésével fejlesztették. A „VT” (variable time) jelölés fedőnév volt. Szárazföldön 1944 decemberében, az Ardennekben vetették be először.",
  v:"A gyújtó orrában kis radar méri a talaj távolságát. A talaj felett robbanó gránát repeszei felülről érik a fedetlen élőerőt, ezért sokkal hatásosabb, mint a becsapódáskor robbanó.",
  j:"Van benne radar, de traffipaxként nem használható."},
 rgm2:{d:[["Típus","keleti ütőgyújtó"],["Lőszer","122 és 152 mm-es keleti gránátok"],["Beállítás","pillanat / tehetetlenségi / késleltetett (sapkával)"]],
  h:"A szovjet RGM-2 a keleti tüzérség tömegesen használt ütőgyújtója volt több évtizeden át.",
  v:"A NATO 155 mm-es gránátok gyújtófészke szabványos, a keleti gyújtók menete és mérete ettől eltér. Ezért a két rendszer gyújtói nem cserélhetők.",
  j:"Csak oroszul érti, ha ráütnek."},
 dm72:{d:[["Típus","moduláris hajtótöltet"],["Burkolat","éghető, nem marad hüvely"],["Működés","a töltőűrben ég el, nem robban"],["PzH-ban","48 töltettároló, 288 modul"]],
  h:"A moduláris töltet a régi szövetzsákos töltetek utódja. A zsákos töltetből kézzel kellett kivenni a felesleges zsákokat, a modulokat egyszerűen darabra kell számolni: a töltetszám a modulok száma.",
  v:"Az éghető burkolat teljesen elég, ezért nincs kidobandó hüvely, és a modulok automatikusan kezelhetők. A lőpor hőmérséklete befolyásolja a kezdősebességet, ezt a tűzvezetés figyelembe veszi.",
  j:"Hat modul, hat barát – együtt erősebbek."},
 dm92:{d:[["Típus","moduláris hajtótöltet"],["Teljesítmény","DM131A1 + DM92 6-os töltet: 929 m/s"],["Burkolat","éghető"]],
  h:"A moduláris töltetrendszer a 155/52-es lövegekhez készült: a nagyobb töltőűr több modult és nagyobb kezdősebességet tesz lehetővé.",
  v:"Hidegben a lőpor lassabban ég, rövidebbre esik a lövés. Ezért a töltetet védeni kell a tűző naptól és a fagytól.",
  j:"Télen ő is lassabban indul reggel."},
 erc:{d:[["Típus","speciális, megnövelt hatótávú moduláris töltet"],["Felhasználás","V-LAP lövedékkel nagy távolságra"],["Ára","gyorsabb csőkopás"]],
  h:"A 67 km-es rekord nem csak a lövedéken múlt: a speciális hajtótöltet nagyobb gáznyomást és kezdősebességet adott.",
  v:"A nagyobb teljesítmény ára a gyorsabb csőkopás. Ilyen töltetet csak indokolt feladatra használnak.",
  j:"Az a töltet, amitől még a csőkopás-számláló is fél."},
 case152:{d:[["Típus","hüvelyes hajtótöltet"],["Löveg","keleti 152 mm-es tarackok"],["Hüvely","sárgaréz vagy lakkozott acél"]],
  h:"A keleti lövegek nagy része osztott töltésű: a töltet fémhüvelyben van, amit lövés után ki kell dobni. Az acélhüvely a sárgaréz-hiány miatt terjedt el.",
  v:"A hüvely lövéskor kitágul és tömíti a zárat. A PzH zárja viszont a moduláris töltethez és a külön indítóöltényhez készült.",
  j:"Nagyon csillog, de a PzH nem szarka."},
 primer:{d:[["Típus","indítóöltény"],["Tárolás","gyutacstár, 32 db"],["Szerep","a lőszer 3. eleme a gránát és a töltet mellett"]],
  h:"Különálló lőszernél a lövést külön indítóöltény indítja: a zárban lévő kis töltény lángja gyújtja be a hajtótöltet modulokat.",
  v:"A PzH lövés után automatikusan cseréli az indítóöltényt a tárból. Ezért fér bele a 3 lövés kb. 10 másodperc alatt.",
  j:"Kicsi, de nélküle a 46 kilós gránát is csak dísz."},
 mag762:{d:[["Űrméret","7,62×51 mm NATO"],["Fegyver","FN MAG géppuska"],["Szerep","a PzH önvédelmi fegyverzete"]],
  h:"Az FN MAG (Mitrailleuse d'Appui Général – általános támogató géppuska) belga fegyver, az FN Herstal tervezte az 1950-es években. Sok ország hadseregében rendszeresítették.",
  v:"A tetőn lévő géppuska közeli önvédelemre szolgál. A 155 mm-es lövéshez semmi köze.",
  j:"Ha ezt adod a 155-ös csőbe, a gránát kinevet."}
};
ITEMS.forEach(function(it){it.x=ITEMX[it.id]||null;it.base={dm131:"bb",m1711:"bb",rh1901:"bb",vlap:"rap"}[it.id]||"bt";});
/* ===== Lőszer-művészet: állított, árnyékolt SVG ===== */
var ART_N=0;
function shade(hex,a){var n=parseInt(hex.slice(1),16),r=n>>16,g=(n>>8)&255,b=n&255,t=a<0?0:255,p=Math.abs(a);
  function m(c){return Math.round(c+(t-c)*p);}return "rgb("+m(r)+","+m(g)+","+m(b)+")";}
function itemArt(it){var s=document.createElementNS(SVGNS,"svg");s.setAttribute("viewBox","0 0 120 260");s.setAttribute("aria-hidden","true");s.setAttribute("class","iart");
  var u="a"+(++ART_N),df=el("defs",{},s),gr=el("linearGradient",{id:"sh"+u,x1:0,x2:1,y1:0,y2:0},df);
  [[0,"rgba(0,0,0,.6)"],[.14,"rgba(255,255,255,.32)"],[.3,"rgba(255,255,255,.1)"],[.6,"rgba(0,0,0,.1)"],[1,"rgba(0,0,0,.65)"]].forEach(function(x){el("stop",{offset:x[0],"stop-color":x[1]},gr);});
  var gl=el("radialGradient",{id:"gl"+u},df);el("stop",{offset:0,"stop-color":"rgba(255,240,200,.18)"},gl);el("stop",{offset:1,"stop-color":"rgba(255,240,200,0)"},gl);
  el("ellipse",{cx:60,cy:150,rx:58,ry:110,fill:"url(#gl"+u+")"},s);
  el("ellipse",{cx:60,cy:252,rx:34,ry:5,fill:"rgba(0,0,0,.5)"},s);
  function part(d,col,extra){var p=el("path",Object.assign({d:d,fill:col},extra||{}),s);el("path",{d:d,fill:"url(#sh"+u+")"},s);return p;}
  function cyl(x0,y0,w,h,col){return part("M"+x0+" "+y0+"h"+w+"v"+h+"h"+(-w)+"Z",col);}
  function txt(x,y,t,sz,col,w){el("text",{x:x,y:y,"text-anchor":"middle",style:"font:700 "+sz+"px 'IBM Plex Mono',monospace;fill:"+col+";letter-spacing:.04em"+(w?";opacity:"+w:"")},s,t);}
  var L=it.look,cx=60,B=248;
  if(L==="potato"){part("M60 92 C30 92 30 130 34 170 C38 214 48 246 62 246 C82 246 92 214 88 170 C86 128 92 92 60 92 Z","#b08a52",{stroke:"#7a5a2e","stroke-width":2});
    [[50,130],[70,160],[55,200],[72,222],[48,175]].forEach(function(p){el("ellipse",{cx:p[0],cy:p[1],rx:3,ry:2,fill:"#6f5228"},s);});txt(cx,64,"155 MM",9,"#e3b341");}
  else if(L==="zippo"){part("M38 150 h44 v86 h-44 Z","#b9bbb6",{stroke:"#6b6d68","stroke-width":2});part("M38 120 h44 v30 h-44 Z","#c9cbc6",{stroke:"#6b6d68","stroke-width":2});
    for(var zi=0;zi<4;zi++)el("circle",{cx:46+zi*9,cy:132,r:2.6,fill:"#555"},s);el("path",{d:"M60 116 q-12 -26 0 -46 q12 20 0 46 Z",fill:"#ffb43c",opacity:.9},s);el("path",{d:"M60 112 q-5 -14 0 -26 q5 12 0 26 Z",fill:"#fff2b0"},s);txt(cx,196,"PK",10,"#4a4c48");}
  else if(L==="can"){[[36,140],[60,140],[84,140],[36,196],[60,196],[84,196]].forEach(function(p){part("M"+(p[0]-11)+" "+(p[1]-26)+" h22 v52 h-22 Z",p[1]<160?"#1f6fd1":"#1a1a1a",{stroke:"#0d0d0d","stroke-width":1});el("rect",{x:p[0]-11,y:p[1]-6,width:22,height:12,fill:"#e8ff3c"},s);});txt(cx,96,"ENERGY",9,"#e3b341");}
  else if(it.cat==="granat"&&L!=="dart"){var c=LOOK[L]||LOOK.he,k=(it.cal||155)/155,r=19*k,Ln=196*k,yb=B,yt=yb-Ln,yo=yb-0.58*Ln;
    var tail=it.base==="bt"?0.09*Ln:0,rb=it.base==="bt"?r*0.8:r;
    var prof="M"+(cx-rb)+" "+yb+"L"+(cx-r)+" "+(yb-tail)+"L"+(cx-r)+" "+yo+"C"+(cx-r)+" "+(yo-(yo-yt)*0.55)+" "+(cx-r*0.62)+" "+(yt+(yo-yt)*0.1)+" "+(cx-r*0.3)+" "+yt+"L"+(cx+r*0.3)+" "+yt+"C"+(cx+r*0.62)+" "+(yt+(yo-yt)*0.1)+" "+(cx+r)+" "+(yo-(yo-yt)*0.55)+" "+(cx+r)+" "+yo+"L"+(cx+r)+" "+(yb-tail)+"L"+(cx+rb)+" "+yb+"Z";
    var cp=el("clipPath",{id:"cp"+u},df);el("path",{d:prof},cp);
    part(prof,c[0],{stroke:"rgba(0,0,0,.5)","stroke-width":.8});
    var cg=el("g",{"clip-path":"url(#cp"+u+")"},s);
    if(L==="he"||L==="assegai"||L==="vlap"||L==="small"){el("rect",{x:0,y:yo-0.13*Ln,width:120,height:0.03*Ln,fill:c[1]},cg);}
    if(L==="illum"||L==="practice"){el("rect",{x:0,y:yo-0.13*Ln,width:120,height:0.025*Ln,fill:"#fff"},cg);}
    if(L==="smoke"){el("rect",{x:0,y:yo-0.13*Ln,width:120,height:0.025*Ln,fill:"#111"},cg);}
    el("rect",{x:0,y:yo+3,width:120,height:2,fill:"rgba(255,255,255,.18)"},cg);
    el("rect",{x:0,y:yo,width:120,height:1,fill:"rgba(0,0,0,.35)"},cg);
    if(it.base==="bb"){cyl(cx-r*0.97,yb-0.1*Ln,r*1.94,0.1*Ln,"#3d3f3a");el("ellipse",{cx:cx,cy:yb,rx:r*0.5,ry:1.6,fill:"#111"},s);}
    if(it.base==="rap"){cyl(cx-r*0.97,yb-0.2*Ln,r*1.94,0.2*Ln,"#4a4c45");el("rect",{x:cx-r*0.97,y:yb-0.2*Ln,width:r*1.94,height:1.4,fill:"#e0c23a"},s);el("rect",{x:cx-r*0.4,y:yb-2,width:r*0.8,height:5,fill:"#1a1a18"},s);}
    var bandY=it.base==="bt"?yb-0.16*Ln:(it.base==="rap"?yb-0.27*Ln:yb-0.18*Ln);
    cyl(cx-r*1.05,bandY,r*2.1,0.035*Ln,"#b87333");el("rect",{x:cx-r*1.05,y:bandY+0.012*Ln,width:r*2.1,height:0.8,fill:"rgba(0,0,0,.35)"},s);
    var sc=L==="smoke"?"#151515":(L==="east"?"#141414":c[1]),fs=Math.max(4.6,6.4*k);
    txt(cx,yo+0.11*Ln,(it.cal||155)+" MM",fs,sc);
    txt(cx,yo+0.18*Ln,L==="east"?(it.id==="of540"?"ОФ-540":"ОФ-462"):it.name.replace("Assegai ","").replace(" V-LAP","").slice(0,9),fs*0.92,sc);
    txt(cx,yo+0.25*Ln,it.code||{he:"HE",assegai:"HE BB",vlap:"HE V-LAP",smoke:"SMK",illum:"ILLUM",practice:"TP",east:"",small:"HE"}[L]||"",fs*0.85,sc);if(it.guided){[-1,1].forEach(function(sd){el("path",{d:"M"+(cx+sd*r*0.5)+" "+(yt+0.16*Ln)+" l"+(sd*12)+" 6 l"+(-sd*12)+" 10 Z",fill:"#2a2e24"},s);el("path",{d:"M"+(cx+sd*r)+" "+(yb-0.12*Ln)+" l"+(sd*10)+" 14 l"+(-sd*10)+" 4 Z",fill:"#2a2e24"},s);});}
    txt(cx,yo+0.31*Ln,L==="east"?"":"LOT 24-07",fs*0.6,sc,.75);
    cyl(cx-r*0.3,yt-5,r*0.6,5,"#6b6f66");el("circle",{cx:cx,cy:yt-10,r:5*k+1,fill:"none",stroke:"#55584f","stroke-width":2.6},s);el("circle",{cx:cx,cy:yt-10,r:5*k+1,fill:"none",stroke:"rgba(255,255,255,.25)","stroke-width":.8},s);}
  else if(L==="dart"){cyl(cx-18,B-14,36,14,"#8d8f86");part("M"+(cx-17)+" "+(B-14)+"L"+(cx-17)+" "+(B-118)+"L"+(cx-15)+" "+(B-128)+"L"+(cx+15)+" "+(B-128)+"L"+(cx+17)+" "+(B-118)+"L"+(cx+17)+" "+(B-14)+"Z","#c9b98a");
    txt(cx,B-80,"120 MM",6,"#3a3020");txt(cx,B-70,"APFSDS-T",5.4,"#3a3020");
    part("M"+(cx-15)+" "+(B-128)+"L"+(cx-15)+" "+(B-160)+"L"+(cx-6)+" "+(B-182)+"L"+(cx+6)+" "+(B-182)+"L"+(cx+15)+" "+(B-160)+"L"+(cx+15)+" "+(B-128)+"Z","#3a3d33");
    el("path",{d:"M"+(cx-5)+" "+(B-128)+"V"+(B-180)+"M"+(cx+5)+" "+(B-128)+"V"+(B-180),stroke:"#1c1e18","stroke-width":1},s);
    part("M"+(cx-2.6)+" "+(B-182)+"V"+(B-236)+"L"+cx+" "+(B-246)+"L"+(cx+2.6)+" "+(B-236)+"V"+(B-182)+"Z","#64676b");}
  else if(it.cat==="gyujto"){var fc={fuzeP:"#5b5e4f",fuzeT:"#3c4a5c",fuzeM:"#4a4d4a",fuzeE:"#6a7262",fuzeG:"#4d5a3c"}[L]||"#555",nose=B-150;
    cyl(cx-13,B-34,26,34,"#3b3a33");
    cyl(cx-21,B-62,42,28,"#a7a99f");for(var ti=0;ti<7;ti++)el("rect",{x:cx-21,y:B-60+ti*4,width:42,height:1.2,fill:"rgba(0,0,0,.35)"},s);
    cyl(cx-25,B-74,50,12,shade(fc,-.15));
    var fp="M"+(cx-25)+" "+(B-74)+"C"+(cx-25)+" "+(B-112)+" "+(cx-12)+" "+(nose+18)+" "+(cx-4)+" "+nose+"L"+(cx+4)+" "+nose+"C"+(cx+12)+" "+(nose+18)+" "+(cx+25)+" "+(B-112)+" "+(cx+25)+" "+(B-74)+"Z";
    part(fp,fc,{stroke:"rgba(0,0,0,.5)","stroke-width":.8});
    if(L==="fuzeM"){var cpm=el("clipPath",{id:"cf"+u},df);el("path",{d:fp},cpm);var gm=el("g",{"clip-path":"url(#cf"+u+")"},s);el("rect",{x:0,y:nose-2,width:120,height:58,fill:"#1d1f1e"},gm);el("rect",{x:0,y:nose-2,width:120,height:58,fill:"url(#sh"+u+")"},gm);}
    if(L==="fuzeE"){part("M"+(cx-7)+" "+(nose+12)+"Q"+cx+" "+(nose-6)+" "+(cx+7)+" "+(nose+12)+"Z","#b08d45");}
    if(L==="fuzeP"){part("M"+(cx-5)+" "+(nose+6)+"L"+(cx-3)+" "+(nose-2)+"L"+(cx+3)+" "+(nose-2)+"L"+(cx+5)+" "+(nose+6)+"Z","#9a9c94");}
    if(L==="fuzeT"){el("rect",{x:cx-18,y:B-100,width:36,height:3,fill:"#e07b2a"},s);}
    txt(cx,B-82,{fuzeP:"PD544",fuzeT:"DM52C1",fuzeM:"DM84",fuzeE:"РГМ-2",fuzeG:"M1156"}[L]||"",8,"#f1ead0");if(L==="fuzeG"){[-1,1].forEach(function(sd){el("path",{d:"M"+(cx+sd*14)+" "+(B-118)+" l"+(sd*16)+" -4 l"+(-sd*4)+" 16 Z",fill:"#2a2e24"},s);});}
    txt(cx,B-120,{fuzeP:"SQ · D",fuzeT:"ET",fuzeM:"MF · PX",fuzeE:""}[L]||"",6,"#e6dfb8",.85);}
  else if(L==="mod"||L==="modX"||L==="modUS"){var mc=L==="modUS"?"#9aa36c":L==="modX"?"#c98a45":(it.id==="dm92"?"#b7ac78":"#cdb680"),hw=30,mh=46,ry=7;
    for(var mi=0;mi<3;mi++){var ybt=B-mi*(mh+2),ytp=ybt-mh;
      part("M"+(cx-hw)+" "+ytp+"L"+(cx-hw)+" "+ybt+"A"+hw+" "+ry+" 0 0 0 "+(cx+hw)+" "+ybt+"L"+(cx+hw)+" "+ytp+"Z",mc,{stroke:"rgba(0,0,0,.35)","stroke-width":.7});
      el("rect",{x:cx-hw,y:ytp+mh*0.62,width:hw*2,height:5,fill:L==="modX"?"#8f2b1a":shade(mc,-.32)},s);
      txt(cx,ytp+mh*0.42,it.name.length>5?"ERC":it.name,7.5,"#3a2c12");
      el("ellipse",{cx:cx,cy:ytp,rx:hw,ry:ry,fill:shade(mc,.18),stroke:"rgba(0,0,0,.3)","stroke-width":.6},s);el("ellipse",{cx:cx,cy:ytp,rx:7,ry:2.2,fill:"#2a2418"},s);}}
  else if(L==="case"){part("M"+(cx-25)+" "+B+"L"+(cx-25)+" "+(B-7)+"L"+(cx-22)+" "+(B-9)+"L"+(cx-20)+" "+(B-170)+"L"+(cx+20)+" "+(B-170)+"L"+(cx+22)+" "+(B-9)+"L"+(cx+25)+" "+(B-7)+"L"+(cx+25)+" "+B+"Z","#c49a3c",{stroke:"#6e5420","stroke-width":.8});
    el("ellipse",{cx:cx,cy:B-170,rx:20,ry:4,fill:"#6d6a5c"},s);el("rect",{x:cx-20,y:B-176,width:40,height:6,fill:"#5b594d"},s);
    txt(cx,B-110,"152 мм",7,"#4a3510");txt(cx,B-100,"ЗАРЯД",5.5,"#4a3510",.7);}
  else if(L==="primer"){[34,60,86].forEach(function(x){cyl(x-10,B-8,20,8,"#a98336");part("M"+(x-8)+" "+(B-8)+"L"+(x-8)+" "+(B-56)+"L"+(x-5)+" "+(B-62)+"L"+(x+5)+" "+(B-62)+"L"+(x+8)+" "+(B-56)+"L"+(x+8)+" "+(B-8)+"Z","#c9a54a");el("circle",{cx:x,cy:B-63,r:2.2,fill:"#7a5a22"},s);});
    cyl(18,B-100,84,28,"#4d5a3a");txt(cx,B-82,"INDÍTÓ",8,"#e6dfb8");}
  else if(L==="belt"){[28,44,60,76,92].forEach(function(x){part("M"+(x-5)+" "+B+"L"+(x-5)+" "+(B-46)+"L"+(x-3)+" "+(B-52)+"L"+(x+3)+" "+(B-52)+"L"+(x+5)+" "+(B-46)+"L"+(x+5)+" "+B+"Z","#c9a54a");
      part("M"+(x-3)+" "+(B-52)+"L"+(x-3)+" "+(B-62)+"Q"+x+" "+(B-80)+" "+(x+3)+" "+(B-62)+"L"+(x+3)+" "+(B-52)+"Z","#b87333");el("rect",{x:x-6,y:B-30,width:12,height:6,fill:"#2a2a26"},s);});
    txt(cx,B-100,"7,62 NATO",8,"#e6dfb8");}
  return s;}
function openItem(it){var m=$("cardModal");openCard(it.name+" · "+it.sub,"","Forrás: "+it.src+" · nyilvános források");m.querySelector(".mcard").classList.add("itemc");
  var b=$("cmB");b.textContent="";var g=document.createElement("div");g.className="itgrid";var a=document.createElement("div");a.className="itart";a.appendChild(itemArt(it));g.appendChild(a);
  var inf=document.createElement("div");inf.className="itinfo";var x=it.x||{};
  function h(t){var e=document.createElement("h4");e.textContent=t;inf.appendChild(e);}
  function p(t,c){var e=document.createElement("p");e.textContent=t;if(c)e.className=c;inf.appendChild(e);}
  h("Adatok");if(x.d){var dl=document.createElement("dl");x.d.forEach(function(r){var dt=document.createElement("dt"),dd=document.createElement("dd");dt.textContent=r[0];dd.textContent=r[1];dl.appendChild(dt);dl.appendChild(dd);});inf.appendChild(dl);}
  p(it.info);if(x.h){h("Történet");p(x.h);}if(x.v){h("Fejlesztési érdekesség");p(x.v);}if(x.j){h("Poén");p(x.j,"itjoke");}
  g.appendChild(inf);b.appendChild(g);}

/* ===== LŐSZER-ISMERTETŐ: felcímkézett metszet, színkód, lőtávolság-skála ===== */
var RNG={dm131:[40,40],m1712:[30,36],m1711:[40,47],vlap:[54,67]};
function compat(it){if(it.joke)return ["joke","Poén – nem lőszer"];if(it.intl)return ["intl","Nemzetközi: a PzH kilőhetné, de az MH-nál nem rendszeresített"];
  if(it.cal&&it.cal!==155)return ["no","Nem PzH-lőszer: "+it.cal+" mm"];if(["rgm2","case152","mag762"].indexOf(it.id)>=0)return ["no","Nem a PzH 155 mm-es lövéséhez való"];return ["ok","Rendszeresített PzH-lőszer (MH)"];}
function anat(it){var L=it.look,P=[],B=248;
  if(it.joke)return [[150,60,{potato:"Krumpli. Konyhára vele, ne a csőbe.",zippo:"A PK öngyújtója – a cigihez való gyújtó.",can:"Energiaital: a kezelő „hajtótöltete”."}[L]||"Poén"]];
  if(it.cat==="granat"&&L!=="dart"){var k=(it.cal||155)/155,r=19*k,Ln=196*k,yt=B-Ln,yo=B-.58*Ln,bandY=it.base==="bt"?B-.16*Ln:(it.base==="rap"?B-.27*Ln:B-.18*Ln);
    P.push([yt-9,60+6,L==="east"?"Keleti gyújtófészek (RGM-2-höz)":"Gyújtófészek – ide csavarják a gyújtót"]);
    P.push([yt+(yo-yt)*.5,60+r*.75,"Ogiva (orr-rész): áramvonalas, kisebb légellenállás"]);
    P.push([yo-.115*Ln,60+r,{he:"Sárga sáv: repesz-romboló (HE)",assegai:"Sárga sáv: repesz-romboló (HE)",vlap:"Sárga sáv: repesz-romboló (HE)",small:"Sárga sáv: repesz-romboló (HE)",smoke:"Fekete jelölés, világos test: ködképző",illum:"Fehér sáv: megvilágító",practice:"Kék test: gyakorló (TP)",east:"Cirill felirat: keleti lőszer"}[L]||"Színjelölés"]);
    P.push([yo+.16*Ln,60+r,"Felirat: űrméret · típus · gyártási tétel"]);
    P.push([bandY+.017*Ln,60+r*1.05,"Vezetőgyűrű (réz): a huzagolás megpörgeti, tömít"]);
    P.push([B-.05*Ln,60+r*.9,{bb:"Base Bleed fenék: gázgenerátor, ~20–30% több lőtávolság",bt:"Boat Tail (kúpos) fenék: kisebb örvény",rap:"Rakéta-póthajtás + Base Bleed: a legnagyobb lőtávolság"}[it.base]]);}
  else if(L==="dart"){P.push([B-210,62,"Nyíllövedék: mozgási energiával üt át"]);P.push([B-150,77,"Leválasztó köpeny (sabot)"]);P.push([B-70,77,"Harckocsiágyú-lőszer, nem tüzérségi"]);}
  else if(it.cat==="gyujto"){var nose=B-150;
    P.push([nose+8,64,{fuzeP:"Ütőszeg: becsapódásra robbant (pillanat / késleltetett)",fuzeT:"Elektronikus időzítő: 2–200 mp, indukciós programozás",fuzeM:"Radaros orr: közelségi robbantás 6 / 12 m-en",fuzeE:"Keleti ütőgyújtó: menete nem illik",fuzeG:"GPS + kormányszárnyak: röppálya-korrekció"}[L]]);
    P.push([B-68,85,"Beállító / programozó váll"]);P.push([B-48,81,L==="fuzeE"?"Keleti menet – NATO-gránátba nem megy":"Menet: a gránát gyújtófészkébe csavarható"]);P.push([B-14,73,"Biztosító rész: csak lövéskor élesedik"]);}
  else if(L==="mod"||L==="modX"||L==="modUS"){P.push([B-118,90,"Egy modul = 1 töltetszám (pl. 6 modul = 6-os töltet)"]);P.push([B-62,90,"Éghető burkolat: nem marad hüvely"]);P.push([B-46-7,67,"Középső gyújtócsatorna: az indítóöltény lángja ezen fut végig"]);
    if(L==="modX")P.push([B-20,90,"Megnövelt hatótávú: csak indokolt feladatra (csőkopás)"]);if(L==="modUS")P.push([B-20,90,"Amerikai MACS modul – az MH DM72/DM92-t használ"]);}
  else if(L==="case"){P.push([B-170,80,"Fémhüvely: keleti, osztott töltésű löveghez"]);P.push([B-60,85,"A PzH moduláris töltetet és külön indítóöltényt használ"]);}
  else if(L==="primer"){P.push([B-60,68,"Indítóöltény: a zárban begyújtja a modulokat"]);P.push([B-86,102,"Gyutacstár: 32 db, lövés után automatikus csere"]);}
  else if(L==="belt"){P.push([B-60,95,"7,62×51 NATO heveder – FN MAG géppuska"]);P.push([B-20,95,"Önvédelmi fegyverzet, a 155 mm-hez nem kell"]);}
  return P;}
function wrapTxt(t,n){var w=t.split(" "),out=[],cur="";w.forEach(function(x){if((cur+" "+x).trim().length>n&&cur){out.push(cur);cur=x;}else cur=(cur+" "+x).trim();});if(cur)out.push(cur);return out;}
function renderLab(it){var box=$("ammoLab");if(!box||!it)return;box.innerHTML="";box.classList.remove("in");void box.offsetWidth;box.classList.add("in");
  var cp=compat(it),hd=document.createElement("div");hd.className="alhead"+(CFG.hgHelp===false?" nohelp":"");var bd=document.createElement("span");bd.className="alb "+cp[0];bd.textContent=({ok:"✓ ",intl:"◐ ",no:"✕ ",joke:"☺ "})[cp[0]]+cp[1];hd.appendChild(bd);
  var tl=document.createElement("span");tl.className="k";tl.textContent="Lőszer-ismertető";hd.appendChild(tl);box.appendChild(hd);
  var gr=document.createElement("div");gr.className="algrid";
  var sv=document.createElementNS(SVGNS,"svg");sv.setAttribute("viewBox","0 0 380 262");sv.setAttribute("class","alsvg");sv.setAttribute("role","img");sv.setAttribute("aria-label",it.name+" felcímkézett ábrája");
  var art=itemArt(it);art.setAttribute("x","0");art.setAttribute("y","0");art.setAttribute("width","120");art.setAttribute("height","260");sv.appendChild(art);
  var P=anat(it).filter(function(p){return p&&p[2];}).sort(function(a,b){return a[0]-b[0];}),lys=[],prev=-1e9;
  P.forEach(function(p){var n=wrapTxt(p[2],28).length,ly=Math.max(p[0],prev+13);lys.push([ly,n]);prev=ly+n*13+6;});
  var over=prev-6-258;if(over>0)for(var i=lys.length-1;i>=0;i--){lys[i][0]-=over;if(i>0){var lim=lys[i][0]-(lys[i-1][1]*13+6);if(lys[i-1][0]>lim){over=lys[i-1][0]-lim;}else break;}}
  P.forEach(function(p,i){var ly=Math.max(6,lys[i][0]),g=el("g",{"class":"alc"},sv);g.style.animationDelay=(i*90)+"ms";
    el("path",{d:"M"+p[1]+" "+p[0]+" L132 "+ly+" L140 "+ly,"class":"alline"},g);el("circle",{cx:p[1],cy:p[0],r:3.2,"class":"aldot"},g);
    var t=el("text",{x:144,y:ly+4,"class":"altx"},g);wrapTxt(p[2],28).forEach(function(w,j){var ts=el("tspan",{x:144,dy:j?13:0},t);ts.textContent=w;});});
  gr.appendChild(sv);
  var side=document.createElement("div");side.className="alside";
  var x=it.x||{};if(x.d){var dl=document.createElement("dl");x.d.slice(0,4).forEach(function(r){var dt=document.createElement("dt"),dd=document.createElement("dd");dt.textContent=r[0];dd.textContent=r[1];dl.appendChild(dt);dl.appendChild(dd);});side.appendChild(dl);}
  else{var pp=document.createElement("p");pp.textContent=it.info;side.appendChild(pp);}
  var m=HG.list&&HG.list[HG.i];
  if(RNG[it.id]&&CFG.hgHelp!==false){var rg=RNG[it.id],rb=document.createElement("div");rb.className="alrng";var MX=70;
    rb.innerHTML='<div class="k">Lőtávolság (km)</div><div class="trk"><i class="fill"></i>'+(m&&m.km?'<i class="tgt"><b></b></i>':'')+'</div><div class="sc"><span>0</span><span>35</span><span>70</span></div>';
    var f=rb.querySelector(".fill");f.style.left=(rg[0]/MX*100)+"%";f.style.width=Math.max(1.5,(rg[1]-rg[0])/MX*100)+"%";f.title=rg[0]+"–"+rg[1]+" km";
    var lab=document.createElement("span");lab.className="rl";lab.textContent=(rg[0]===rg[1]?"~"+rg[0]:rg[0]+"–"+rg[1])+" km";f.appendChild(lab);
    if(m&&m.km){var tg=rb.querySelector(".tgt");tg.style.left=(m.km/MX*100)+"%";tg.querySelector("b").textContent="Cél: "+m.km+" km";var ok=m.km<=rg[1];tg.classList.toggle("ok",ok);rb.classList.toggle("short",!ok);}
    side.appendChild(rb);}
  if(it.cat==="granat"&&!it.joke&&it.look!=="dart"){var key={he:"he",assegai:"he",vlap:"he",small:"he",smoke:"smk",illum:"ill",practice:"tp"}[it.look];
    var lg=document.createElement("div");lg.className="allg";lg.innerHTML='<div class="k">NATO színkód</div>';
    [["he","#5f6435","#e0c23a","Olív + sárga: repesz-romboló"],["smk","#8a9483","#111","Világos + fekete: köd"],["ill","#6c705a","#fff","Fehér sáv: megvilágító"],["tp","#2f5d8a","#fff","Kék: gyakorló"]].forEach(function(c){
      var r2=document.createElement("div");r2.className="sw2"+(c[0]===key?" on":"");r2.innerHTML='<i style="background:linear-gradient(90deg,'+c[1]+' 0 62%,'+c[2]+' 62% 74%,'+c[1]+' 74%)"></i><span></span>';r2.querySelector("span").textContent=c[3];lg.appendChild(r2);});
    side.appendChild(lg);}
  gr.appendChild(side);box.appendChild(gr);}
/* ===== LŐSZERRAKTÁR 2: add a töltőkezelő kezébe ===== */
var STEPK=["granat","gyujto","toltet","indito"];
var HSV=$("hgSvg");
(function buildHangar(){
  var g=el("g",{},HSV);
  /* LŐTÉR: reggeli ég, hegyvonulat, célterület becsapódási füsttel, lőtérfigyelő torony, álcaháló alatti lőszerpont */
  var dfs=el("defs",{},g);function lgr(id,st){var q=el("linearGradient",{id:id,x1:0,y1:0,x2:0,y2:1},dfs);st.forEach(function(t){el("stop",{offset:t[0],"stop-color":t[1]},q);});}
  lgr("rgSky",[[0,"#2f4456"],[.45,"#8a978a"],[.82,"#d9c08b"],[1,"#ead09a"]]);lgr("rgGnd",[[0,"#8c7c56"],[.4,"#76674a"],[1,"#4e4230"]]);
  var np=el("pattern",{id:"netP",width:16,height:12,patternUnits:"userSpaceOnUse"},dfs);el("rect",{width:16,height:12,fill:"#4d5634"},np);
  el("path",{d:"M0 6 L4 2 L8 6 L4 10Z",fill:"#6b6d3e"},np);el("path",{d:"M8 0 L12 4 L16 0Z M8 12 L12 8 L16 12Z",fill:"#3a3f27"},np);el("circle",{cx:12,cy:6,r:1.6,fill:"#7a6640"},np);
  el("rect",{width:1000,height:420,fill:"url(#rgSky)"},g);
  el("circle",{cx:800,cy:200,r:150,fill:"#fff0c0",opacity:.13},g);el("circle",{cx:800,cy:200,r:44,fill:"#fff4d2",opacity:.6},g);
  for(var cl=0;cl<4;cl++){var cg=el("g",{opacity:.22},g);var cy0=60+cl*34,cx0=cl*270;[[0,0,70,13],[40,-8,50,14],[-40,-4,44,10]].forEach(function(e){el("ellipse",{cx:e[0],cy:cy0+e[1],rx:e[2],ry:e[3],fill:"#fffaf0"},cg);});
    cg.animate([{transform:"translateX("+(cx0-200)+"px)"},{transform:"translateX("+(cx0+1100)+"px)"}],{duration:160000+cl*30000,iterations:Infinity,delay:-cl*40000});}
  el("path",{d:"M0 246 L70 232 L150 242 L250 216 L350 236 L440 222 L540 238 L650 208 L750 230 L860 214 L1000 232 V300 H0Z",fill:"#66705f",opacity:.85},g);
  el("path",{d:"M0 274 Q120 250 240 264 T480 260 T720 252 T1000 262 V300 H0Z",fill:"#7b7a55"},g);
  /* célterület: kiégett harckocsi-célok, becsapódási füstoszlopok */
  [[640,258],[760,252],[890,257]].forEach(function(t){var h=el("g",{transform:"translate("+t[0]+","+t[1]+") scale(.55)"},g);el("path",{d:"M-30 0 L-26 -10 L26 -10 L30 0Z M-14 -10 L-10 -18 L10 -18 L14 -10Z",fill:"#2b2a22"},h);el("rect",{x:8,y:-17,width:28,height:3,fill:"#2b2a22"},h);});
  [[700,254,1],[845,250,.8],[590,258,.6]].forEach(function(p,k){var pl=el("g",{transform:"translate("+p[0]+","+p[1]+") scale("+p[2]+")","class":"plume"},g);pl.style.animationDelay=(-k*2.3)+"s";
    for(var q=0;q<5;q++)el("circle",{cx:(q%2?6:-5)+q*3,cy:-q*16,r:9+q*4,fill:q<2?"#5d574a":"#8a8476",opacity:.75-q*.1},pl);});
  /* talaj, lánctalpnyomok, kavics */
  el("rect",{x:0,y:286,width:1000,height:134,fill:"url(#rgGnd)"},g);
  el("path",{d:"M0 286 Q250 282 500 288 T1000 284",stroke:"#9b8b62","stroke-width":3,fill:"none",opacity:.6},g);
  ["M-20 392 Q300 352 620 362 T1040 338","M-20 410 Q320 368 640 378 T1040 354"].forEach(function(d){el("path",{d:d,stroke:"#4a3e2a","stroke-width":14,fill:"none",opacity:.45,"stroke-dasharray":"5 3"},g);});
  for(var gv=0;gv<60;gv++)el("ellipse",{cx:Math.random()*1000,cy:292+Math.random()*126,rx:1+Math.random()*2.4,ry:.8+Math.random()*1.2,fill:Math.random()<.5?"#a99868":"#3f3626",opacity:.7},g);
  /* tüzelővonal-jelzők (piros-fehér karók) */
  [436,552,986].forEach(function(px){for(var sg=0;sg<5;sg++)el("rect",{x:px,y:252+sg*9,width:4,height:9,fill:sg%2?"#f2efe6":"#c0281e"},g);});
  /* szélzsák */
  el("rect",{x:604,y:178,width:3,height:110,fill:"#5a5a52"},g);var ws=el("g",{transform:"translate(606,182)","class":"wsock"},g);
  [["#e8571c",0],["#f4f1e8",9],["#e8571c",18],["#f4f1e8",27]].forEach(function(w){el("path",{d:"M"+w[1]+" "+(-7+w[1]*.12)+" L"+(w[1]+9)+" "+(-7+(w[1]+9)*.12)+" L"+(w[1]+9)+" "+(7-(w[1]+9)*.12)+" L"+w[1]+" "+(7-w[1]*.12)+"Z",fill:w[0]},ws);});
  /* lőtérfigyelő torony – az erkélyen a PK basszusgitározik */
  var tw=el("g",{id:"rgTower"},g);
  [[470,300,486,206],[540,300,524,206]].forEach(function(l){el("line",{x1:l[0],y1:l[1],x2:l[2],y2:l[3],stroke:"#3d3a31","stroke-width":5},tw);});
  for(var tr=0;tr<3;tr++){var y1=300-tr*31,y2=y1-31;el("line",{x1:470+tr*5.3,y1:y1,x2:540-(tr+1)*5.3,y2:y2,stroke:"#4a463b","stroke-width":2},tw);el("line",{x1:540-tr*5.3,y1:y1,x2:470+(tr+1)*5.3,y2:y2,stroke:"#4a463b","stroke-width":2},tw);}
  el("rect",{x:452,y:212,width:106,height:6,fill:"#4b4639"},tw);for(var rl=0;rl<8;rl++)el("rect",{x:454+rl*14,y:196,width:2,height:16,fill:"#4b4639"},tw);el("rect",{x:452,y:194,width:106,height:3,fill:"#4b4639"},tw);
  el("rect",{x:474,y:150,width:62,height:46,fill:"#6d6a58",stroke:"#3d3a31","stroke-width":2},tw);el("path",{d:"M466 152 L505 136 L544 152Z",fill:"#4a473c"},tw);
  [478,500,522].forEach(function(wx){el("rect",{x:wx,y:158,width:14,height:14,fill:"#a8c3cc",opacity:.85},tw);});
  el("rect",{x:478,y:180,width:56,height:11,rx:2,fill:"#f2efe6"},tw);el("text",{x:506,y:189,"text-anchor":"middle",style:"font:800 7.5px var(--f-mono);fill:#a11d16;letter-spacing:.06em"},tw,"LŐTÉRFIGYELŐ");
  el("rect",{x:541,y:92,width:2.5,height:46,fill:"#2f2d26"},tw);var flag=el("g",{transform:"translate(543,94)"},tw);el("path",{d:"M0 0 Q12 -3 24 2 Q34 6 40 3 L40 21 Q32 24 22 19 Q11 15 0 18Z",fill:"#c0281e","class":"flagw"},flag);
  /* álcaháló alatti lőszerpont */
  [16,168,318].forEach(function(px){el("rect",{x:px,y:236,width:5,height:96,fill:"#3a3328"},g);});
  el("path",{d:"M-10 240 Q80 222 170 232 Q250 220 340 236 L344 252 Q256 242 172 254 Q86 244 -10 262Z",fill:"url(#netP)",stroke:"#2f3420","stroke-width":1.5},g);
  for(var fr=0;fr<26;fr++){var fx0=-6+fr*13.5;el("path",{d:"M"+fx0+" "+(252+Math.sin(fr)*4)+" l3 "+(8+fr%3*4)+" l3 -"+(8+fr%3*4)+"Z",fill:fr%2?"#4d5634":"#3a3f27"},g);}
  el("rect",{x:122,y:204,width:96,height:22,rx:3,fill:"#f2efe6",stroke:"#2b2a22"},g);el("rect",{x:168,y:226,width:5,height:10,fill:"#3a3328"},g);el("text",{x:170,y:219,"text-anchor":"middle",style:"font:800 11px var(--f-mono);fill:#2b2a22;letter-spacing:.06em"},g,"LŐSZERPONT 3.");
  /* raklapok gránátheggyel a háttérben */
  [[30,330,5],[170,330,4],[300,330,3]].forEach(function(p){
    el("rect",{x:p[0],y:p[1]-10,width:120,height:10,fill:"#8a6a3c"},g);
    for(var r=0;r<p[2];r++)for(var i=0;i<p[2]-r;i++){var sx=p[0]+8+r*11+i*22,sy=p[1]-14-r*12;
      var sh=el("g",{transform:"translate("+sx+","+sy+") rotate(-90)"},g);
      el("path",{d:"M0,-6 L26,-6 C34,-6 40,-2 44,0 C40,2 34,6 26,6 L0,6 Z",fill:r%2?"#5f6435":"#6d7140",stroke:"rgba(0,0,0,.35)"},sh);
      el("rect",{x:18,y:-6,width:3,height:12,fill:"#e0c23a"},sh);}});
  [[190,292,"DM92"],[250,292,"DM131"],[220,264,"PD544"]].forEach(function(b){el("rect",{x:b[0],y:b[1],width:56,height:28,rx:2,fill:"#4d5a3a",stroke:"#2d3622"},g);el("rect",{x:b[0],y:b[1]+12,width:56,height:3,fill:"#e0c23a",opacity:.8},g);el("text",{x:b[0]+28,y:b[1]+10,"text-anchor":"middle",style:"font:700 8px var(--f-mono);fill:#e6dfb8"},g,b[2]);});
  /* PzH a jobb oldalon, hátulja felénk */
  var pz=el("g",{id:"hgPz",transform:"translate(560,334)"},g);
  var PZ=pzhSil(pz,{w:430,hatchId:"hgHatch",seed:3});window.HG_MUZ={x:560+PZ.muzzle.x,y:334+PZ.muzzle.y};
  /* robbanás-réteg, torkolattűz-réteg */
  el("g",{id:"hgFx"},g);
})();

/* ===== SZURKOLÓK: széken ülő, dohányzó és kondizó bajtársak ===== */
var FANS=[],FANT=null;
(function(){var root=el("g",{id:"fans","class":"fans"},HSV),U="#56653d",PN="#3e4a2c",SK="#d2a882";
  function fig(x,y,sc,o){var g=el("g",{transform:"translate("+x+","+y+") scale("+(o.flip?-sc:sc)+","+sc+")"},o.p||root);if(!o.p)el("ellipse",{cx:2,cy:1,rx:24,ry:4,fill:"rgba(0,0,0,.35)"},g);var b=el("g",{"class":"fb"},g),sh=o.shirt||U,hx=0,hy=-86;if(o.dl)b.style.animationDelay=o.dl+"s";
    if(o.pose==="sit"){el("rect",{x:-17,y:-36,width:34,height:5,rx:1,fill:o.crate?"#6d5230":"#5a4a30"},b);
      if(o.crate)el("rect",{x:-17,y:-31,width:34,height:31,fill:"#7a5c34",stroke:"#4a3820"},b);else{el("rect",{x:-15,y:-31,width:3,height:31,fill:"#3a3328"},b);el("rect",{x:12,y:-31,width:3,height:31,fill:"#3a3328"},b);el("rect",{x:-19,y:-72,width:4,height:41,fill:"#3a3328"},b);}
      el("rect",{x:-10,y:-41,width:28,height:9,rx:4,fill:PN},b);el("rect",{x:11,y:-36,width:8,height:34,rx:3,fill:PN},b);el("rect",{x:11,y:-4,width:14,height:5,rx:2,fill:"#1d1d1a"},b);
      el("rect",{x:-12,y:-78,width:21,height:40,rx:7,fill:sh},b);hx=-2;hy=-90;}
    else if(o.pose==="stand"){el("rect",{x:-7,y:-34,width:9,height:34,rx:3,fill:PN},b);el("rect",{x:-1,y:-34,width:9,height:34,rx:3,fill:PN},b);el("rect",{x:-7,y:-4,width:15,height:5,rx:2,fill:"#1d1d1a"},b);el("rect",{x:-1,y:-4,width:15,height:5,rx:2,fill:"#1d1d1a"},b);
      el("rect",{x:-11,y:-74,width:22,height:42,rx:7,fill:sh},b);}
    if(o.pose==="push"){var pu=el("g",{"class":"pu"},b);el("rect",{x:-44,y:-9,width:44,height:8,rx:3,fill:PN},pu);el("rect",{x:-76,y:-13,width:34,height:12,rx:5,fill:sh},pu);el("circle",{cx:-84,cy:-10,r:8,fill:SK},pu);
      el("rect",{x:-72,y:-6,width:6,height:12,rx:2,fill:SK},pu);el("rect",{x:4,y:-5,width:7,height:5,fill:"#1d1d1a"},pu);
      FANS.push({x:x-84*sc,y:y-26*sc,g:g,gy:y,push:1});return g;}
    el("circle",{cx:hx,cy:hy,r:10.5,fill:o.skin||SK},b);el("circle",{cx:hx+6,cy:hy-1,r:1.3,fill:"#2a1d12"},b);
    if(o.helmet){el("path",{d:"M"+(hx-13)+" "+(hy+1)+"Q"+(hx-13)+" "+(hy-17)+" "+hx+" "+(hy-17)+"Q"+(hx+13)+" "+(hy-17)+" "+(hx+13)+" "+(hy+1)+"Z",fill:o.helmet},b);el("rect",{x:hx-14,y:hy-1,width:28,height:3,rx:1.5,fill:"rgba(0,0,0,.35)"},b);}
    else if(o.bare){el("path",{d:"M"+(hx-10)+" "+(hy-4)+"Q"+hx+" "+(hy-14)+" "+(hx+10)+" "+(hy-4)+"Z",fill:o.hair||"#3a2a1a"},b);}
    else el("path",{d:"M"+(hx-12)+" "+(hy-3)+"Q"+hx+" "+(hy-19)+" "+(hx+12)+" "+(hy-3)+"L"+(hx+(o.back?-16:16))+" "+(hy+1)+"L"+(hx-13)+" "+(hy+1)+"Z",fill:o.cap||"#3e4a2c"},b);
    var sx=hx,sy=hy+16;var fa=el("g",{transform:"translate("+(sx-4)+","+sy+")"},b),af=el("g",{"class":"armF"},fa);el("rect",{x:-3,y:0,width:7,height:26,rx:3,fill:sh},af);el("circle",{cx:0.5,cy:27,r:4,fill:SK},af);
    var aa=el("g",{transform:"translate("+(sx+3)+","+sy+")"},b);
    if(o.act==="smoke"){var as=el("g",{"class":"armS"},aa);el("rect",{x:-3,y:0,width:7,height:26,rx:3,fill:sh},as);el("circle",{cx:0.5,cy:27,r:4,fill:SK},as);el("rect",{x:2,y:25.5,width:10,height:2.2,fill:"#f2efe6"},as);el("circle",{cx:12.5,cy:26.6,r:1.6,fill:"#ff7a2a","class":"cig"},as);
      var pf=el("g",{"class":"puffs",transform:"translate("+(hx+10)+","+(hy+2)+")"},b);for(var i=0;i<3;i++){var c=el("circle",{cx:0,cy:0,r:5,fill:"#cfd2c8","class":"puff"},pf);c.style.animationDelay=(i*1.4+(o.d||0))+"s";}}
    else if(o.act==="curl"){el("rect",{x:-3,y:0,width:7,height:16,rx:3,fill:SK},aa);var fo=el("g",{transform:"translate(0.5,15)"},aa),cu=el("g",{"class":"curl"},fo);el("rect",{x:-3,y:0,width:7,height:15,rx:3,fill:SK},cu);
      el("rect",{x:-9,y:13,width:19,height:3,fill:"#2a2a26"},cu);el("rect",{x:-11,y:9,width:5,height:11,rx:1,fill:"#1a1a18"},cu);el("rect",{x:6,y:9,width:5,height:11,rx:1,fill:"#1a1a18"},cu);}
    var aS=el("g",{"class":"armF2"},aa);if(o.act!=="smoke"&&o.act!=="curl"){el("rect",{x:-3,y:0,width:7,height:26,rx:3,fill:sh},aS);el("circle",{cx:0.5,cy:27,r:4,fill:SK},aS);}
    FANS.push({x:x+(o.flip?-hx:hx)*sc,y:y+(hy-14)*sc,g:g,gy:y});return g;}
  fig(66,412,.86,{pose:"sit",act:"smoke",d:0});
  fig(140,412,.86,{pose:"sit",act:"smoke",d:2.1,cap:"#5b4a2e"});
  fig(222,412,.86,{pose:"stand",act:"curl",shirt:"#8b8a5c"});
  fig(336,412,.86,{pose:"push",shirt:"#7d7c52"});
  fig(508,330,.7,{pose:"sit",act:"smoke",flip:true,crate:true,d:.8});
  /* háttal álló, szurkoló bajtárs (közeli tömeg) */
  window.backFig=function(par,x,y,sc,o){var SKN=o.skin||"#cfa27c",g=el("g",{transform:"translate("+x+","+y+") scale("+sc+")"},par),b=el("g",{"class":"fb"},g);if(o.dl)b.style.animationDelay=o.dl+"s";
    var aL=el("g",{transform:"translate(-20,-76)"},b),L=el("g",{"class":"aL"},aL);el("rect",{x:-5,y:0,width:10,height:38,rx:5,fill:o.tee?SKN:o.shirt},L);el("rect",{x:-5,y:0,width:10,height:o.tee?12:38,rx:5,fill:o.shirt},L);el("circle",{cx:0,cy:40,r:5.5,fill:SKN},L);
    var aR=el("g",{transform:"translate(20,-76)"},b),R=el("g",{"class":"aR"},aR);el("rect",{x:-5,y:0,width:10,height:38,rx:5,fill:o.tee?SKN:o.shirt},R);el("rect",{x:-5,y:0,width:10,height:o.tee?12:38,rx:5,fill:o.shirt},R);el("circle",{cx:0,cy:40,r:5.5,fill:SKN},R);
    el("path",{d:"M-24 -72 Q-24 -82 -14 -82 L14 -82 Q24 -82 24 -72 L19 -20 L-19 -20 Z",fill:o.shirt},b);
    el("path",{d:"M-24 -72 Q-24 -82 -14 -82 L-6 -82 L-8 -20 L-19 -20 Z",fill:"rgba(255,255,255,.06)"},b);
    el("path",{d:"M6 -82 L14 -82 Q24 -82 24 -72 L19 -20 L8 -20 Z",fill:"rgba(0,0,0,.18)"},b);
    if(o.vest){el("rect",{x:-17,y:-80,width:7,height:56,rx:2,fill:"rgba(0,0,0,.28)"},b);el("rect",{x:10,y:-80,width:7,height:56,rx:2,fill:"rgba(0,0,0,.28)"},b);el("rect",{x:-17,y:-50,width:34,height:6,rx:2,fill:"rgba(0,0,0,.25)"},b);}
    el("rect",{x:-6,y:-92,width:12,height:12,rx:3,fill:SKN},b);el("circle",{cx:-12,cy:-100,r:3,fill:SKN},b);el("circle",{cx:12,cy:-100,r:3,fill:SKN},b);
    el("circle",{cx:0,cy:-102,r:12.5,fill:SKN},b);
    if(o.helmet){el("path",{d:"M-15 -96 Q-16 -121 0 -121 Q16 -121 15 -96 Q0 -91 -15 -96 Z",fill:o.helmet},b);el("path",{d:"M-15 -96 Q0 -91 15 -96",stroke:"rgba(0,0,0,.35)","stroke-width":2,fill:"none"},b);}
    else if(o.cap){el("path",{d:"M-13 -100 Q-13 -117 0 -117 Q13 -117 13 -100 Z",fill:o.cap},b);el("rect",{x:-6,y:-103,width:12,height:4,rx:2,fill:"rgba(0,0,0,.35)"},b);}
    else el("path",{d:"M-12.5 -98 Q-14 -116 0 -116 Q14 -116 12.5 -98 Q0 -102 -12.5 -98 Z",fill:o.hair||"#3a2a1a"},b);
    FANS.push({x:x,y:y-126*sc,g:g,gy:418,front:1});return g;};
  window.buildCrowd=function(){var cr=el("g",{id:"crowd","class":"fans crowd"},HSV);
    var C=[[40,505,1.5,{shirt:"#4f5e38",helmet:"#46523a",dl:0}],[120,512,1.62,{shirt:"#7f7d52",hair:"#2b1d10",dl:.4,tee:1}],[200,500,1.48,{shirt:"#5a6a40",cap:"#3e4a2c",dl:.8,vest:1}],
      [282,514,1.66,{shirt:"#6e6a45",helmet:"#55613f",dl:.2}],[770,512,1.62,{shirt:"#556540",cap:"#2f3a24",dl:.6,vest:1}],[852,503,1.5,{shirt:"#8b8a5c",hair:"#6b4a2a",dl:1,tee:1}],[940,516,1.72,{shirt:"#4a5836",helmet:"#46523a",dl:.3}]];
    C.forEach(function(c){backFig(cr,c[0],c[1],c[2],c[3]);});
    [0,1].forEach(function(k){var bb=el("g",{id:"fanBub"+k,opacity:0,"class":"fbub"},HSV);el("rect",{x:-78,y:-34,width:156,height:28,rx:9,fill:"#fff8e2",stroke:"#a8741a","stroke-width":1.5},bb);el("path",{d:"M-6 -6 l6 10 l6 -10 Z",fill:"#fff8e2",stroke:"#a8741a"},bb);
      el("text",{x:0,y:-15,"text-anchor":"middle",id:"fanSay"+k,style:"font:800 14px var(--f-body);fill:#3a2a08"},bb,"");});};
  var bub=el("g",{id:"fanBub",opacity:0},root);el("rect",{x:-62,y:-30,width:124,height:24,rx:7,fill:"#fff8e2",stroke:"#a8741a"},bub);el("path",{d:"M-5 -6 l5 9 l5 -9 Z",fill:"#fff8e2",stroke:"#a8741a"},bub);
  el("text",{x:0,y:-13,"text-anchor":"middle",id:"fanSay",style:"font:700 12px var(--f-body);fill:#3a2a08"},bub,"");})();
var FANL={ask:["Hajrá, tesó!","Figyelj a sorra!","Nézd meg kétszer!","Ne keverd a gyújtót!","Csak nyugi!","Te vagy a legjobb!","Gyerünk, gyerünk!","Gránát, gyújtó, töltet, gyutacs!","Ne izgulj, megy ez!","Olvasd el a feliratot!","Fókusz, tüzér!","Ketyeg az óra!"],
  cheer:["Ez az!","Na ugye!","Profi!","Mehet a csőbe!","Igeen!","Ez az, tesó!","Ez a beszéd!","Királyság!","Na, ez tüzér!","Tanítani kéne!","Hajrá üteg!"],
  boo:["Neeem baaaj, hagyjaaad!","Jaj, ne…","Fedezékbe!","Ezt nem kéne…","Mit csinálsz?!","Hasra!","Ki tanított?!","Vissza az egész!","Na, ezt nem!","Nézd meg még egyszer!"]};
function fans(mood,ms){var r=$("fans"),cr=$("crowd");if(!r)return;clearTimeout(FANT);var cl=(mood&&mood!=="ask"?" "+mood:"");r.setAttribute("class","fans"+cl);if(cr)cr.setAttribute("class","fans crowd"+cl);
  var L=FANL[mood];if(L){var rc=HSV.getBoundingClientRect(),vis=(rc.height&&rc.width/rc.height<1000/420)?420*rc.width/rc.height:1000,lo=500-vis/2+82,hi=500+vis/2-82;
    var pool=FANS.filter(function(q){return q.x>lo-40&&q.x<hi+40;}),used={};if(!pool.length)pool=FANS.slice();[0,1].forEach(function(k){if(k===1&&mood==="ask"&&Math.random()<.5)return;if(k===1&&used._x!=null)pool=pool.filter(function(q){return Math.abs(q.x-used._x)>Math.min(200,vis/3);});if(!pool.length)return;var i=Math.floor(Math.random()*pool.length),f=pool.splice(i,1)[0],t;used._x=f.x;
      do{t=L[Math.floor(Math.random()*L.length)];}while(used[t]&&L.length>1);used[t]=1;var b=$("fanBub"+k);if(!b)return;
      b.setAttribute("transform","translate("+Math.max(lo,Math.min(hi,f.x))+","+Math.max(40,Math.min(f.y,380))+")");$("fanSay"+k).textContent=t;b.setAttribute("opacity",1);});}
  FANT=setTimeout(function(){r.setAttribute("class","fans");if(cr)cr.setAttribute("class","fans crowd");["fanBub0","fanBub1"].forEach(function(id){var b=$(id);if(b)b.setAttribute("opacity",0);});},ms||2400);}
/* töltőkezelő: oldalnézetes figura sétáló lábakkal */
var LD=el("g",{id:"ld",transform:"translate(600,330)"},HSV);
(function(){var b=el("g",{"class":"walker"},LD);
  el("rect",{x:-9,y:-62,width:4,height:0,fill:"none"},b);
  var legA=el("g",{"class":"legA"},b);el("rect",{x:-6,y:-34,width:9,height:34,rx:3,fill:"#3e4a2c"},legA);el("rect",{x:-6,y:-4,width:15,height:5,rx:2,fill:"#1d1d1a"},legA);
  var legB=el("g",{"class":"legB"},b);el("rect",{x:-4,y:-34,width:9,height:34,rx:3,fill:"#4b5836"},legB);el("rect",{x:-4,y:-4,width:15,height:5,rx:2,fill:"#1d1d1a"},legB);
  el("rect",{x:-11,y:-74,width:22,height:42,rx:7,fill:"#56653d"},b);
  el("rect",{x:-11,y:-60,width:22,height:4,fill:"#3a4428"},b);
  el("circle",{cx:0,cy:-86,r:11,fill:"#d2a882"},b);
  el("path",{d:"M-13 -90 Q0 -106 13 -90 L14 -86 L-14 -86 Z",fill:"#3e4a2c"},b);
  var arm=el("g",{"class":"arm"},b);el("rect",{x:-2,y:-70,width:28,height:8,rx:4,fill:"#56653d"},arm);el("circle",{cx:27,cy:-66,r:5,fill:"#d2a882"},arm);
  el("g",{id:"ldItem",transform:"translate(30,-70)"},b);
  var bub=el("g",{id:"ldBubble",opacity:0},LD);el("rect",{x:-110,y:-158,width:220,height:40,rx:8,fill:"#fff8e2",stroke:"#a8741a"},bub);
  el("path",{d:"M-6 -118 l6 12 l6 -12 Z",fill:"#fff8e2",stroke:"#a8741a"},bub);
  el("text",{x:0,y:-133,"text-anchor":"middle",id:"ldSay",style:"font:700 13px var(--f-body);fill:#3a2a08"},bub,"");
  el("rect",{x:-40,y:-130,width:80,height:130,fill:"transparent",id:"ldHit","data-hand":"1"},LD);})();
el("ellipse",{cx:0,cy:2,rx:26,ry:4.5,fill:"rgba(0,0,0,.38)"},LD).parentNode.insertBefore(LD.lastChild,LD.firstChild);
if(window.buildCrowd)buildCrowd();el("g",{id:"hgGore"},HSV);
/* PK: cigivel a szájában, basszusgitárral */
var LELE=(function(){var g=el("g",{id:"lele",transform:"translate(500,212) scale(.56)"});var twr=$("rgTower");if(twr)twr.appendChild(g);else HSV.insertBefore(g,LD);el("rect",{x:26,y:-30,width:22,height:30,rx:2,fill:"#1d1d1a",stroke:"#555"},g);el("circle",{cx:37,cy:-17,r:7,fill:"#333",stroke:"#777"},g);el("circle",{cx:37,cy:-17,r:2.5,fill:"#111"},g);el("ellipse",{cx:2,cy:1,rx:24,ry:4,fill:"rgba(0,0,0,.35)"},g);var b=el("g",{"class":"fb"},g);
  el("rect",{x:-8,y:-36,width:10,height:36,rx:3,fill:"#36402a"},b);el("rect",{x:0,y:-36,width:10,height:36,rx:3,fill:"#3d4830"},b);el("rect",{x:-9,y:-4,width:16,height:6,rx:2,fill:"#1a1a17"},b);el("rect",{x:-1,y:-4,width:16,height:6,rx:2,fill:"#1a1a17"},b);
  el("rect",{x:-13,y:-78,width:28,height:46,rx:8,fill:"#5d6b45"},b);el("rect",{x:-13,y:-50,width:28,height:5,fill:"#2f3824"},b);
  el("rect",{x:-14,y:-68,width:30,height:10,rx:5,fill:"#4f5c3a"},b);el("rect",{x:-14,y:-60,width:30,height:9,rx:4,fill:"#56633f"},b);
  el("circle",{cx:1,cy:-91,r:12,fill:"#cf9f7a"},b);el("circle",{cx:7,cy:-93,r:1.5,fill:"#2a1d12"},b);el("path",{d:"M-3 -84 q5 3 11 0",stroke:"#7a4a30","stroke-width":1.5,fill:"none"},b);
  el("path",{d:"M-12 -94 Q1 -110 14 -94 L19 -91 L-12 -91 Z",fill:"#2f3a24"},b);el("rect",{x:-2,y:-105,width:6,height:4,fill:"#c9a54a"},b);
  el("rect",{x:9,y:-86,width:13,height:2.6,fill:"#f2efe6"},b);el("circle",{cx:22.5,cy:-84.7,r:1.9,fill:"#ff7a2a","class":"cig"},b);
  var pf=el("g",{"class":"puffs",transform:"translate(24,-90)"},b);for(var i=0;i<3;i++){var c=el("circle",{cx:0,cy:0,r:5,fill:"#d6d8cf","class":"puff"},pf);c.style.animationDelay=(i*1.3+.5)+"s";}
  el("path",{d:"M-8 -74 L18 -36",stroke:"#2a1d12","stroke-width":3},b);
  var gt=el("g",{transform:"translate(8,-44) rotate(28)"},b);
  el("rect",{x:-66,y:-2.4,width:54,height:4.8,rx:1.5,fill:"#7a5232"},gt);for(var fr=0;fr<6;fr++)el("rect",{x:-62+fr*8,y:-2.4,width:1,height:4.8,fill:"#d9c58a"},gt);
  el("rect",{x:-78,y:-4,width:13,height:8,rx:2,fill:"#1d1410"},gt);for(var pg=0;pg<4;pg++)el("circle",{cx:-76+pg*3.4,cy:pg%2?5:-5,r:1.3,fill:"#c9c9c4"},gt);
  el("path",{d:"M-14 -9 C-4 -17 8 -12 14 -7 C20 -3 20 6 13 10 C5 15 -6 14 -14 9 C-10 4 -10 -4 -14 -9 Z",fill:"#8b1f1a",stroke:"#2a0d0a","stroke-width":1.4},gt);
  el("path",{d:"M-8 -6 C0 -9 8 -6 10 -2 L2 6 C-4 6 -8 2 -8 -6 Z",fill:"#111"},gt);el("rect",{x:2,y:-3.5,width:3,height:7,fill:"#c9c9c4"},gt);
  for(var st=0;st<4;st++)el("line",{x1:-74,y1:-1.6+st*1.07,x2:10,y2:-1.6+st*1.07,stroke:"#e8e4d0","stroke-width":.35},gt);
  var la=el("g",{transform:"translate(-11,-72)"},b);el("path",{d:"M0 0 L-6 14 L-20 12",stroke:"#56633f","stroke-width":7,fill:"none","stroke-linecap":"round","stroke-linejoin":"round"},la);el("circle",{cx:-21,cy:11,r:4,fill:"#cf9f7a"},la);
  var ra0=el("g",{transform:"translate(13,-72)"},b),ra=el("g",{"class":"strum"},ra0);el("path",{d:"M0 0 L5 14 L0 26",stroke:"#56633f","stroke-width":7,fill:"none","stroke-linecap":"round","stroke-linejoin":"round"},ra);el("circle",{cx:0,cy:27,r:4,fill:"#cf9f7a"},ra);
  var tag=el("g",{transform:"translate(0,-128)"},g);el("rect",{x:-20,y:-12,width:40,height:20,rx:6,fill:"#1d2116",stroke:"#e3b341"},tag);el("text",{x:0,y:3,"text-anchor":"middle",style:"font:800 12px var(--f-mono);fill:#e3b341;letter-spacing:.1em"},tag,"PK");
  var bub=el("g",{id:"leleBub",opacity:0,transform:"translate(500,128)"},HSV);el("rect",{x:-150,y:-30,width:300,height:30,rx:9,fill:"#fff8e2",stroke:"#a8741a","stroke-width":1.5},bub);el("path",{d:"M-6 0 l6 12 l6 -12 Z",fill:"#fff8e2",stroke:"#a8741a"},bub);
  el("text",{x:0,y:-10,"text-anchor":"middle",id:"leleSay",style:"font:800 13px var(--f-body);fill:#3a2a08"},bub,"");
  var T=null;return {say:function(t,ms,voice){$("leleSay").textContent=t;var w=Math.min(420,Math.max(160,t.length*7.4+30));bub.firstChild.setAttribute("x",-w/2);bub.firstChild.setAttribute("width",w);
    var rc=HSV.getBoundingClientRect(),vis=(rc.height&&rc.width/rc.height<1000/420)?420*rc.width/rc.height:1000,lo=500-vis/2+w/2+6,hi=500+vis/2-w/2-6;w=Math.min(w,vis-12);bub.firstChild.setAttribute("x",-w/2);bub.firstChild.setAttribute("width",w);bub.setAttribute("transform","translate("+Math.max(lo,Math.min(hi,500))+",128)");bub.setAttribute("opacity",1);clearTimeout(T);T=setTimeout(function(){bub.setAttribute("opacity",0);},ms||2600);if(voice)speakHu(t,{rate:.98,pitch:.55});}};})();
/* ellenséges becsapódások: eltalálják a szurkolókat, de őket nem érdekli */
var HIT={t:0,next:0};
var HITL=["Na és?","Hagyjad, szívom…","Csak a cigi ne aludjon ki!","Ennyi?","Huszonhat… huszonhét…","Ez is megvolt.","Még egy kört!","Porolj le, haver!","Nem zavar."];
function incomingHit(){if(curSec()!=="hangar"||document.hidden||!CFG.blasts||HG.state==="boom"||!FANS.length)return;
  var f=FANS[Math.floor(Math.random()*FANS.length)],fx=$("hgFx"),x=f.x+(Math.random()-.5)*30,gy=f.y>300?Math.min(418,f.y+150):332;
  if(SND.whistle)SND.whistle();
  setTimeout(function(){if(curSec()!=="hangar")return;SND.boom(.42,650);buzz(25);
    var fl=el("circle",{cx:x,cy:gy-10,r:16,fill:"url(#blastG2)"},fx);fl.style.transformBox="fill-box";fl.style.transformOrigin="center";
    fl.animate([{transform:"scale(.3)",opacity:1},{transform:"scale(3)",opacity:0}],{duration:650,easing:"ease-out",fill:"forwards"});
    for(var j=0;j<7;j++){var sm=el("circle",{cx:x+(Math.random()-.5)*50,cy:gy-12,r:14+Math.random()*12,fill:j%2?"#6a6458":"#4a463e",opacity:0},fx);sm.style.transformBox="fill-box";sm.style.transformOrigin="center";
      sm.animate([{opacity:0,transform:"scale(.4)"},{opacity:.8,offset:.2},{opacity:0,transform:"translateY(-70px) scale(2.2)"}],{duration:2200,delay:j*50,easing:"ease-out",fill:"forwards"});}
    for(var d=0;d<10;d++){var a=-Math.PI*Math.random(),dist=40+Math.random()*90,r=el("rect",{x:x,y:gy-6,width:3+Math.random()*4,height:3+Math.random()*3,fill:"#3a372f"},fx);
      r.animate([{transform:"translate(0,0)",opacity:1},{transform:"translate("+Math.cos(a)*dist+"px,"+Math.sin(a)*dist+"px)",opacity:0}],{duration:900,easing:"cubic-bezier(.2,.7,.3,1)",fill:"forwards"});}
    f.g.classList.add("soot");setTimeout(function(){f.g.classList.remove("soot");fx.querySelectorAll("circle,rect").forEach(function(n){if(n.getAnimations&&!n.getAnimations().length)n.remove();});},4200);
    var b=$("fanBub0");if(b){var rc=HSV.getBoundingClientRect(),vis=(rc.height&&rc.width/rc.height<1000/420)?420*rc.width/rc.height:1000;b.setAttribute("transform","translate("+Math.max(500-vis/2+82,Math.min(500+vis/2-82,f.x))+","+Math.max(40,Math.min(f.y,380))+")");$("fanSay0").textContent=HITL[Math.floor(Math.random()*HITL.length)];b.setAttribute("opacity",1);
      setTimeout(function(){b.setAttribute("opacity",0);},2200);}},900);}
setInterval(function(){var now=Date.now();if(curSec()!=="hangar"){HIT.next=0;return;}if(!HIT.next){HIT.next=now+6000+Math.random()*5000;return;}
  if(now>=HIT.next){HIT.next=now+8000+Math.random()*9000;incomingHit();}},1000);
/* hangulat: porszemcsék a lámpafényben */
(function(){var d=el("g",{"class":"dust"},HSV);for(var i=0;i<26;i++){var c=el("circle",{cx:80+Math.random()*840,cy:80+Math.random()*240,r:.8+Math.random()*1.4,fill:"#fff6d0"},d);c.style.animationDelay=(-Math.random()*14)+"s";c.style.animationDuration=(10+Math.random()*8)+"s";}})();
var HG={run:0,list:[],i:0,step:0,score:0,errs:0,missed:[],t0:0,state:"idle",pick:null};
var HX={hand:360,home:600};
function ldPos(x,dur,face){return new Promise(function(res){var from=HG.lx==null?HX.home:HG.lx;HG.lx=x;LD.removeAttribute("transform");
  var dir=x<from?-1:1;LD.classList.add("walking");LD.querySelector(".walker").style.transform="scaleX("+(face||dir)+")";
  var a=LD.animate([{transform:"translate("+from+"px,330px)"},{transform:"translate("+x+"px,330px)"}],{duration:dur,easing:"linear",fill:"forwards"});
  a.onfinish=function(){LD.classList.remove("walking");res();};});}
function say(t){$("ldSay").textContent=t;$("ldBubble").setAttribute("opacity",t?1:0);}
function holdItem(it){var g=$("ldItem");g.innerHTML="";if(!it)return;var s=pileMini(it);g.appendChild(s);}
function pileMini(it){var g=document.createElementNS(SVGNS,"g");
  if(it.cat==="granat"){var c=LOOK[it.look]||LOOK.he,sc=(it.cal||155)/155,len=60*sc,d=14*sc;
    if(it.look==="dart"){el("rect",{x:0,y:-3,width:70,height:6,fill:c[0]},g);}
    else{el("path",{d:"M0,"+(-d/2)+" L"+len*0.6+","+(-d/2)+" C"+len*0.8+","+(-d/2)+" "+len*0.92+","+(-d*0.15)+" "+len+",0 C"+len*0.92+","+(d*0.15)+" "+len*0.8+","+(d/2)+" "+len*0.6+","+(d/2)+" L0,"+(d/2)+" Z",fill:c[0],stroke:"#222","stroke-width":.8},g);
      el("rect",{x:len*0.45,y:-d/2,width:4,height:d,fill:c[1]},g);el("rect",{x:4,y:-d/2,width:3,height:d,fill:"#b8743a"},g);}}
  else if(it.cat==="toltet"){if(it.look==="case")el("rect",{x:0,y:-26,width:16,height:40,rx:3,fill:"#b5893a"},g);else for(var i=0;i<2;i++)el("rect",{x:i*20,y:-18,width:18,height:20,rx:3,fill:it.look==="modX"?"#d39b52":"#c8b07a",stroke:"#8f784a"},g);}
  else if(it.cat==="gyujto"){el("path",{d:"M0 0 l9 -22 l9 22 Z",fill:"#3a3a35"},g);el("rect",{x:0,y:0,width:18,height:5,fill:"#a5a598"},g);}
  else{el("rect",{x:0,y:-14,width:30,height:16,rx:2,fill:"#4d5a3a"},g);}
  return g;}
function startHangar(){HG={run:HG.run+1,list:shuffle(MISSIONS).slice(0,5),i:0,step:0,score:0,errs:0,missed:[],t0:0,state:"idle",pick:null,lx:HX.home};
  show("hangar");hgMission();}
function hgMission(){LD.classList.remove("soot");hgReset();if(window.LELE&&HG.i===0)setTimeout(function(){LELE.say("Na, haladjunk, emberek!",2000);},900);var m=HG.list[HG.i];HG.step=0;HG.t0=performance.now();HG.bad=null;
  $("hgNo").textContent="Igénylés "+(HG.i+1)+" / "+HG.list.length;$("hgTitle").textContent=m.t;$("hgDesc").textContent=m.d;$("hgScore").textContent=fmt(HG.score)+" pont";
  $("hgModal").classList.add("hide");renderSteps();holdItem(null);
  LD.getAnimations().forEach(function(a){a.cancel();});HG.lx=HX.home;LD.setAttribute("transform","translate("+HX.home+",330)");
  nextRequest();}
function hgMiniUpd(){var m=HG.list&&HG.list[HG.i];if(!m||!$("hgMini"))return;$("hgMiniT").textContent=(HG.i+1)+"/"+HG.list.length+" · "+m.t;$("hgMiniD").textContent=m.d;
  $("hgMiniS").textContent=HG.step<4?"Kér: "+SLOTN[STEPK[HG.step]]:"Ellenőrzés";}
(function(){var mini=$("hgMini"),ord=document.querySelector("#hangar .hgorder"),out=false;if(!mini||!ord)return;
  function tbH(){var t=document.querySelector(".topbar");return t?Math.round(t.getBoundingClientRect().bottom):0;}
  function sync(){var hv=!$("hangar").classList.contains("hide"),t=tbH(),r=ord.getBoundingClientRect();out=hv&&r.bottom<t+8;
    mini.style.top=t+"px";mini.classList.toggle("hide",!out);
    document.documentElement.style.setProperty("--hgTop",(out?t+mini.offsetHeight+6:t)+"px");}
  window.addEventListener("scroll",sync,{passive:true});window.addEventListener("resize",sync);window.hgMiniSync=sync;
  mini.addEventListener("click",function(){mini.classList.toggle("open");sync();});})();
function renderSteps(){if(window.hgMiniSync){hgMiniUpd();hgMiniSync();}var c=$("hgSteps");c.innerHTML="";STEPK.forEach(function(k,i){var s=document.createElement("span");s.className="hgstep"+(i<HG.step?" done":(i===HG.step?" now":""));
  s.textContent=(i+1)+". "+SLOTN[k]+(i<HG.step&&HG.loaded&&HG.loaded[k]?": "+HG.loaded[k].name:"");c.appendChild(s);});}
async function nextRequest(){var run=HG.run,k=STEPK[HG.step];HG.state="walk";buildTray(k);say("");
  await ldPos(HX.hand,1300,-1);if(HG.run!==run)return;
  LD.querySelector(".walker").style.transform="scaleX(1)";
  $("ldBubble").setAttribute("opacity",1);$("ldSay").textContent={granat:"Kérem a gránátot!",gyujto:"Kérem a gyújtót!",toltet:"Kérem a hajtótöltetet!",indito:"Kérem az indítóöltényt!"}[k];
  HG.state="wait";$("hgHint").textContent="Forgasd a zsámolyt (húzd oldalra vagy ‹ ›), az elöl lévőt add át.";$("ttGive").disabled=false;if(Math.random()<.7)fans("ask",2600);}
/* ===== FORGÓZSÁMOLY: a sor tételei egy forgatható tárcsán; a középső (elöl lévő) tétel adható át ===== */
var TT={items:[],pos:0,shown:-1,R:200,stepA:60};
function buildTray(k){var ring=$("hgTray");ring.innerHTML="";$("hgTrayH").textContent={granat:"A sor · Gránátok",gyujto:"B sor · Gyújtók",toltet:"C sor · Hajtótöltetek",indito:"D sor · Indítóöltény"}[k];
  TT.items=shuffle(ITEMS.filter(function(x){return x.cat===k;}));var n=Math.max(4,TT.items.length);TT.stepA=360/n;TT.R=Math.round(Math.max(190,(innerWidth<600?52:74)/Math.tan(Math.PI/n)+34));TT.pos=0;TT.shown=-1;
  TT.items.forEach(function(it,i){var c=document.createElement("div");c.className="ttcard";c.style.transform="rotateY("+(i*TT.stepA)+"deg) translateZ("+TT.R+"px)";
    c.appendChild(itemArt(it));var nm=document.createElement("span");nm.className="pname";nm.textContent=it.name;c.appendChild(nm);var ib=document.createElement("button");ib.type="button";ib.className="ttci";ib.setAttribute("aria-label","Mi ez? – "+it.name);ib.textContent="i";ib.addEventListener("click",function(e){e.stopPropagation();openItem(it);});c.appendChild(ib);if(it.intl||it.joke){var tg=document.createElement("span");tg.className="tttag"+(it.joke?" joke":"");tg.textContent=it.joke?"POÉN":"NEMZETKÖZI";c.appendChild(tg);}
    c.addEventListener("click",function(e){if(TT.moved||e.target.closest(".ttci"))return;var cur=ttIdx();if(cur===i){ttGive();return;}var d=i-cur,n2=TT.items.length;if(d>n2/2)d-=n2;if(d<-n2/2)d+=n2;ttSet(TT.pos+d,true);});
    ring.appendChild(c);});
  ttSet(0,false);}
function ttIdx(){var n=TT.items.length;return ((Math.round(TT.pos)%n)+n)%n;}
function ttRender(anim){var ring=$("hgTray"),n=TT.items.length;ring.style.transition=anim?"transform .5s cubic-bezier(.25,.8,.3,1)":"none";
  ring.style.transform="translateZ("+(-TT.R)+"px) rotateY("+(-TT.pos*TT.stepA)+"deg)";
  $("ttPlate").style.transition=anim?"transform .5s cubic-bezier(.25,.8,.3,1)":"none";$("ttPlate").style.transform="rotateX(72deg) rotateZ("+(TT.pos*TT.stepA)+"deg)";
  Array.prototype.forEach.call(ring.children,function(c,i){var d=((i-TT.pos)%n+n)%n;if(d>n/2)d-=n;var a=Math.abs(d);c.style.opacity=String(Math.max(.12,1-a*0.32));c.classList.toggle("front",a<0.5);});
  var idx=ttIdx(),it=TT.items[idx];if(it){$("ttName").textContent=it.name;$("ttSub").textContent=it.sub;}
  if(idx!==TT.shown){if(TT.shown>=0)SND.tick();TT.shown=idx;renderLab(it);}}
function ttSet(p,anim){TT.pos=p;ttRender(anim);if(anim)SND.servo(0.35,0.35);}
function ttGive(){if(HG.state!=="wait")return;var it=TT.items[ttIdx()];if(it)give(it);}
(function(){var tt=$("tt"),sx=0,sp=0,lastX=0,lastT=0,vel=0,down=false;
  tt.addEventListener("pointerdown",function(e){if(e.target.closest(".ttarrow"))return;down=true;TT.moved=false;sx=lastX=e.clientX;sp=TT.pos;lastT=performance.now();vel=0;});
  window.addEventListener("pointermove",function(e){if(!down)return;var dx=e.clientX-sx;if(Math.abs(dx)>6){TT.moved=true;}if(!TT.moved)return;
    var now=performance.now();vel=(e.clientX-lastX)/Math.max(1,now-lastT);lastX=e.clientX;lastT=now;TT.pos=sp-dx/95;ttRender(false);});
  window.addEventListener("pointerup",function(){if(!down)return;down=false;if(TT.moved){ttSet(Math.round(TT.pos-vel*3.2),true);setTimeout(function(){TT.moved=false;},60);}});
  $("ttL").addEventListener("click",function(){ttSet(Math.round(TT.pos)-1,true);});
  $("ttR").addEventListener("click",function(){ttSet(Math.round(TT.pos)+1,true);});
  $("ttGive").addEventListener("click",ttGive);
  $("ttInfo").addEventListener("click",function(){var it=TT.items[ttIdx()];if(it)openItem(it);});
  document.addEventListener("keydown",function(e){if(curSec()!=="hangar"||!$("hgModal").classList.contains("hide"))return;
    if(e.key==="ArrowLeft"){ttSet(Math.round(TT.pos)-1,true);e.preventDefault();}else if(e.key==="ArrowRight"){ttSet(Math.round(TT.pos)+1,true);e.preventDefault();}
    else if(e.key==="Enter"&&document.activeElement===document.body){ttGive();}});})();
function overHand(x,y){var e=document.elementFromPoint(x,y);return !!(e&&e.closest&&e.closest("#ldHit,#ld"));}
function dragGive(bt,it){var ghost=null,moved=false,sx=0,sy=0;
  bt.addEventListener("pointerdown",function(e){if(HG.state!=="wait")return;if(e.pointerType==="mouse")e.preventDefault();sx=e.clientX;sy=e.clientY;moved=false;bt.setPointerCapture(e.pointerId);});
  bt.addEventListener("pointermove",function(e){if(!bt.hasPointerCapture(e.pointerId))return;
    if(!moved&&Math.hypot(e.clientX-sx,e.clientY-sy)>8){if(Math.abs(e.clientX-sx)>Math.abs(e.clientY-sy)&&e.pointerType!=="mouse"){bt.releasePointerCapture(e.pointerId);return;}
      moved=true;ghost=document.createElement("div");ghost.className="dragghost";ghost.textContent=it.name;document.body.appendChild(ghost);}
    if(moved){ghost.style.left=e.clientX+"px";ghost.style.top=e.clientY+"px";$("hgScene").classList.toggle("handhot",overHand(e.clientX,e.clientY));}});
  bt.addEventListener("pointerup",function(e){if(!bt.hasPointerCapture(e.pointerId))return;bt.releasePointerCapture(e.pointerId);$("hgScene").classList.remove("handhot");
    if(moved){if(ghost)ghost.remove();ghost=null;if(overHand(e.clientX,e.clientY))give(it);}
    else{if(HG.pick===it){give(it);return;}HG.pick=it;Array.prototype.forEach.call(document.querySelectorAll("#hgTray .pbtn"),function(x){x.classList.toggle("picked",x===bt);});
      $("hgHint").textContent="Kiválasztva: "+it.name+". Koppints a töltőkezelőre (vagy még egyszer a tételre) az átadáshoz.";}});}
$("hgSvg").addEventListener("click",function(e){if(HG.state==="wait"&&HG.pick&&overHand(e.clientX,e.clientY))give(HG.pick);});
function speakHu(txt,o){o=o||{};try{if(!CFG.sfx||!window.speechSynthesis)return false;var u=new SpeechSynthesisUtterance(txt);u.lang="hu-HU";
  var vs=speechSynthesis.getVoices()||[],v=vs.filter(function(x){return /^hu/i.test(x.lang);})[0];if(v)u.voice=v;u.rate=o.rate||1.08;u.pitch=o.pitch||0.62;u.volume=1;
  speechSynthesis.cancel();speechSynthesis.speak(u);return true;}catch(e){return false;}}
if(window.speechSynthesis){try{speechSynthesis.getVoices();speechSynthesis.onvoiceschanged=function(){speechSynthesis.getVoices();};}catch(e){}}
async function give(it){if(HG.state!=="wait")return;HG.state="carry";HG.pick=null;var run=HG.run,m=HG.list[HG.i],k=STEPK[HG.step];$("ttGive").disabled=true;
  SND.clunk();holdItem(it);say("");$("hgHint").textContent="Viszi a lövegbe…";
  await ldPos(HX.home,1400,1);if(HG.run!==run)return;
  holdItem(null);SND.ram();
  HG.loaded=HG.loaded||{};HG.loaded[k]=it;
  HG.step++;renderSteps();
  if(HG.step<4){nextRequest();return;}
  var bad=STEPK.filter(function(kk){return m.ok[kk].indexOf(HG.loaded[kk].id)<0;});
  await hgVerdict(bad,run);if(HG.run!==run)return;
  if(!bad.length){await fireOk();return;}
  await blowUp(bad);}
function itName(id){return ITEMS.filter(function(x){return x.id===id;})[0].name;}
async function hgVerdict(bad,run){var m=HG.list[HG.i];HG.state="check";$("ttGive").disabled=true;say("Ellenőrzöm a töltést…");$("hgHint").textContent="A lövegparancsnok ellenőrzi a betöltött lőszert…";
  var chips=document.querySelectorAll("#hgSteps .hgstep");
  for(var i=0;i<STEPK.length;i++){await wait(520);if(HG.run!==run)return;var b=bad.indexOf(STEPK[i])>-1;if(chips[i])chips[i].classList.add(b?"bad":"good");if(b)SND.wrong();else SND.ding();}
  var v=$("hgVerd");v.innerHTML="";v.className="hgverd"+(bad.length?"":" okv");
  if(!bad.length){v.textContent="✓ Minden tétel stimmel. Tűzkész!";}
  else{var h=document.createElement("b");h.textContent="✗ HIBÁS TÖLTÉS – "+bad.length+" hiba";v.appendChild(h);
    bad.forEach(function(kk){var r=document.createElement("div"),it=HG.loaded[kk];r.textContent=SLOTN[kk]+": "+it.name+(it.joke?" (ez nem is lőszer!)":it.intl?" (nem rendszeresített)":"")+" → helyes: "+m.ok[kk].map(itName).join(" / ");v.appendChild(r);});}
  say(bad.length?"Állj! Hibás a töltés!":"Tűzkész!");
  $("hgHint").textContent=bad.length?"Hibás töltés! Nézd meg, mi volt a rossz.":"Minden stimmel.";
  await wait(bad.length?2600:500);}
async function fireOk(){var run=HG.run,m=HG.list[HG.i];HG.state="fire";say("Tűzkész!");await wait(600);if(HG.run!==run)return;say("");
  var fx=$("hgFx"),mx=(window.HG_MUZ||{x:979}).x,my=(window.HG_MUZ||{y:126}).y;
  var fl=el("g",{transform:"translate("+mx+","+my+") rotate(-21)"},fx);el("ellipse",{cx:30,cy:0,rx:50,ry:18,fill:"#ffcf5a"},fl);el("ellipse",{cx:16,cy:0,rx:24,ry:10,fill:"#fff4c4"},fl);
  fl.animate([{opacity:1},{opacity:0}],{duration:350,fill:"forwards"});setTimeout(function(){fl.remove();},400);
  SND.shot();shake("hgScene");fans("cheer",3000);
  var secs=Math.round((performance.now()-HG.t0)/1000),pts=1000+Math.max(0,400-secs*8);HG.score+=pts;
  await wait(900);if(HG.run!==run)return;
  lesson(true,"Helyes kiadás! +"+pts+" pont ("+secs+" mp)",null,m);}
function shake(id){var sc=$(id);sc.classList.remove("shake");void sc.offsetWidth;sc.classList.add("shake");}
var CARN=[];
function hgCarnage(run){var gore=CFG.gore,G=$("hgGore");if(!G)return;G.innerHTML="";
  /* PzH: lőszer-belobbanás, szúrólángok a nyílásokból */
  var pzg=$("hgPz");if(pzg)pzg.classList.add("burnt");
  [[612,204,0],[652,198,.15],[694,206,.3],[566,262,.45]].forEach(function(j,ix){var jt=el("g",{transform:"translate("+j[0]+","+j[1]+")"+(ix===3?" rotate(-70)":"")},G);
    var f1=el("ellipse",{cx:0,cy:-60,rx:16,ry:62,fill:"url(#blastG2)"},jt),f2=el("ellipse",{cx:0,cy:-40,rx:8,ry:40,fill:"#fff2b8",opacity:.85},jt);
    [f1,f2].forEach(function(f){f.style.transformBox="fill-box";f.style.transformOrigin="50% 100%";
      f.animate([{transform:"scaleY(.1)",opacity:0},{transform:"scaleY(1.6)",opacity:1,offset:.15},{transform:"scaleY(.9)",opacity:1,offset:.3},{transform:"scaleY(1.8)",opacity:1,offset:.5},{transform:"scaleY(1.1)",opacity:.9,offset:.75},{transform:"scaleY(.4)",opacity:0}],{duration:2600,delay:j[2]*1000+200,easing:"ease-out",fill:"forwards"});});});
  var fb=el("circle",{cx:660,cy:200,r:40,fill:"url(#blastG2)"},G);fb.style.transformBox="fill-box";fb.style.transformOrigin="center";
  fb.animate([{transform:"scale(.2)",opacity:1},{transform:"scale(3.2)",opacity:1,offset:.35},{transform:"scale(4)",opacity:0}],{duration:1800,delay:250,easing:"ease-out",fill:"forwards"});
  for(var e=0;e<30;e++){var a=-Math.PI*(0.1+Math.random()*0.8),d=150+Math.random()*260,sp=el("circle",{cx:655,cy:200,r:1.5+Math.random()*2,fill:Math.random()<.5?"#ffd36a":"#ff7a2a"},G);
    sp.animate([{transform:"translate(0,0)",opacity:1},{transform:"translate("+Math.cos(a)*d+"px,"+(Math.sin(a)*d+120)+"px)",opacity:0}],{duration:1500+Math.random()*900,delay:300,easing:"cubic-bezier(.2,.6,.4,1)",fill:"forwards"});}
  var burn=el("g",{"class":"burnfire"},G);[[620,212],[660,206],[700,214],[640,226],[685,222]].forEach(function(p,ix){var fl=el("path",{d:"M"+(p[0]-9)+" "+p[1]+" Q"+p[0]+" "+(p[1]-46)+" "+(p[0]+9)+" "+p[1]+" Z",fill:ix%2?"#ff8a2a":"#ffc24a",opacity:.9},burn);fl.style.animationDelay=(ix*.13)+"s";});
  for(var sm=0;sm<10;sm++){var c=el("circle",{cx:640+Math.random()*60,cy:190,r:20+Math.random()*16,fill:sm%2?"#2b2925":"#3d3a33",opacity:0},G);c.style.transformBox="fill-box";c.style.transformOrigin="center";
    c.animate([{opacity:0,transform:"translate(0,0) scale(.5)"},{opacity:.85,offset:.2},{opacity:0,transform:"translate("+(Math.random()*80-20)+"px,-260px) scale(3)"}],{duration:5200,delay:600+sm*280,iterations:Infinity,easing:"ease-out"});}
  /* katonák: drámai elesés, halálhörgés, vér */
  var victims=FANS.slice();victims.forEach(function(f,ix){var dl=250+Math.random()*900,body=f.g.querySelector(".fb");if(!body)return;f.g.classList.add("dead");
    var dir=Math.random()<.5?-1:1,kf=f.front?[{transform:"translate(0,0) rotate(0)"},{transform:"translate(0,-6px) rotate("+(dir*8)+"deg)",offset:.25},{transform:"translate("+(dir*20)+"px,140px) rotate("+(dir*28)+"deg)"}]
      :f.push?[{transform:"rotate(0)"},{transform:"rotate(-4deg)"}]:[{transform:"rotate(0)"},{transform:"rotate("+(dir*-12)+"deg)",offset:.3},{transform:"rotate("+(dir*88)+"deg) translateY(4px)"}];
    CARN.push(body.animate(kf,{duration:f.front?1300:900,delay:dl,easing:"cubic-bezier(.55,.05,.7,.4)",fill:"forwards"}));
    if(ix<9)setTimeout(function(){if(HG.run===run&&SND.groan)SND.groan(.7+Math.random()*.6);},dl+200);
    if(gore&&!f.front){var bx=f.x+(f.push?0:dir*34),pool=el("ellipse",{cx:bx,cy:f.gy+2,rx:2,ry:1,fill:"#6e0b0b",opacity:.92},G);
      pool.animate([{rx:2,ry:1},{rx:46,ry:9}],{duration:3200,delay:dl+700,easing:"ease-out",fill:"forwards"});
      for(var d2=0;d2<6;d2++){var dr=el("circle",{cx:f.x,cy:f.gy-30,r:2+Math.random()*2.5,fill:"#8a1010"},G);var ang=-Math.PI*Math.random();
        dr.animate([{transform:"translate(0,0)",opacity:1},{transform:"translate("+(Math.cos(ang)*50)+"px,"+(28+Math.random()*10)+"px)",opacity:.9}],{duration:600,delay:dl+100,easing:"cubic-bezier(.3,0,.7,1)",fill:"forwards"});}}
    if(gore&&f.front){var fp=el("ellipse",{cx:f.x,cy:416,rx:2,ry:1,fill:"#6e0b0b",opacity:.9},G);fp.animate([{rx:2,ry:1},{rx:60,ry:10}],{duration:3000,delay:dl+900,fill:"forwards"});}});
  hgLimbs(G,victims);
  /* a töltőkezelő is */
  var wk=LD.querySelector(".walker");if(wk){CARN.push(wk.animate([{transform:"rotate(0)"},{transform:"rotate(-90deg) translateY(-6px)"}],{duration:800,delay:150,easing:"cubic-bezier(.55,.05,.7,.4)",fill:"forwards"}));
    setTimeout(function(){if(HG.run===run&&SND.groan)SND.groan(.8);},400);
    if(gore){var lx=(HG.lx||600)-30,lp=el("ellipse",{cx:lx,cy:332,rx:2,ry:1,fill:"#6e0b0b",opacity:.92},G);lp.animate([{rx:2,ry:1},{rx:50,ry:8}],{duration:3000,delay:900,fill:"forwards"});}}}
function hgLimbs(G,victims){var U="#4f5c3a",U2="#3d4830",SK="#cfa27c",n=0;
  var src=victims.map(function(f){return {x:f.x,y:f.front?f.gy-90:f.gy-40,gy:f.front?470:f.gy};});src.push({x:(HG.lx||600),y:300,gy:332});
  src.forEach(function(p,ix){var cnt=ix===src.length-1?3:(Math.random()<.6?2:1);for(var q=0;q<cnt&&n<26;q++,n++){
    var g=el("g",{transform:"translate("+p.x+","+p.y+")"},G),type=(q+ix)%3,lg=el("g",{},g);
    if(type===0){el("rect",{x:-3,y:-12,width:6,height:22,rx:3,fill:U},lg);el("circle",{cx:0,cy:12,r:3.6,fill:SK},lg);}
    else if(type===1){el("rect",{x:-4,y:-14,width:8,height:24,rx:3,fill:U2},lg);el("rect",{x:-5,y:9,width:12,height:6,rx:2,fill:"#1a1a17"},lg);}
    else{el("path",{d:"M-10 3 Q0 -13 10 3 Z",fill:"#2f3a24"},lg);el("rect",{x:-11,y:2,width:22,height:2.5,fill:"#232b1b"},lg);}
    if(CFG.gore&&type<2)el("circle",{cx:0,cy:-13,r:3,fill:"#8a1010"},lg);
    var dir=Math.random()<.5?-1:1,dx=dir*(50+Math.random()*190),h=90+Math.random()*170,land=p.gy-p.y-6,rot=dir*(360+Math.random()*900),fr=[];
    for(var t=0;t<=1.0001;t+=.125)fr.push({transform:"translate("+(dx*t).toFixed(1)+"px,"+(-h*4*t*(1-t)+land*t*t).toFixed(1)+"px)",offset:+t.toFixed(3)});
    var a=g.animate(fr,{duration:1300+Math.random()*700,delay:280+Math.random()*500,easing:"linear",fill:"forwards"});
    lg.animate([{transform:"rotate(0)"},{transform:"rotate("+rot+"deg)"}],{duration:1500+Math.random()*600,delay:280,easing:"cubic-bezier(.2,.6,.4,1)",fill:"forwards"});
    CARN.push(a);}});}
function hgReset(){var _v=$("hgVerd");if(_v){_v.className="hgverd hide";_v.innerHTML="";}var _e=$("hgEu");if(_e)_e.className="hgeu hide";CARN.forEach(function(a){try{a.cancel();}catch(e){}});CARN=[];var G=$("hgGore");if(G)G.innerHTML="";var pzg=$("hgPz");if(pzg)pzg.classList.remove("burnt");
  FANS.forEach(function(f){f.g.classList.remove("dead");var b=f.g.querySelector(".fb");if(b)b.getAnimations().forEach(function(a){a.cancel();});});
  var wk=LD.querySelector(".walker");if(wk)wk.getAnimations().forEach(function(a){a.cancel();});}
async function blowUp(bad){var run=HG.run,m=HG.list[HG.i],k=bad[0],it=HG.loaded[k];HG.state="boom";SND.wrong();hgCarnage(run);
  var fx=$("hgFx"),cx=600,cy=250;SND.boom(1,1800);shake("hgScene");
  var fl=$("hgFlash");fl.classList.remove("go");void fl.offsetWidth;fl.classList.add("go");
  var core=el("circle",{cx:cx,cy:cy,r:30,fill:"url(#blastG2)"},fx);core.style.transformBox="fill-box";core.style.transformOrigin="center";
  core.animate([{transform:"scale(.2)",opacity:1},{transform:"scale(5)",opacity:1,offset:.3},{transform:"scale(6.5)",opacity:0}],{duration:1400,easing:"ease-out",fill:"forwards"});
  for(var i=0;i<26;i++){var a=Math.random()*Math.PI*2,d=120+Math.random()*320,r=el("rect",{x:cx,y:cy,width:4+Math.random()*8,height:3+Math.random()*6,fill:i%3?"#2b2b26":"#ffb23c"},fx);
    r.animate([{transform:"translate(0,0) rotate(0)",opacity:1},{transform:"translate("+Math.cos(a)*d+"px,"+(Math.sin(a)*d-80)+"px) rotate("+(Math.random()*720)+"deg)",opacity:0}],{duration:1300+Math.random()*700,easing:"cubic-bezier(.2,.7,.3,1)",fill:"forwards"});}
  for(var j=0;j<12;j++){var s=el("circle",{cx:cx+(Math.random()-.5)*120,cy:cy+(Math.random()-.5)*60,r:30+Math.random()*30,fill:j%2?"#4a463c":"#2f2d27",opacity:0},fx);
    s.style.transformBox="fill-box";s.style.transformOrigin="center";
    s.animate([{opacity:0,transform:"scale(.4)"},{opacity:.85,offset:.2},{opacity:0,transform:"translateY(-120px) scale(2.4)"}],{duration:3200,delay:200+j*60,easing:"ease-out",fill:"forwards"});}
  LD.classList.add("soot");
  setTimeout(function(){if(HG.run!==run)return;var eu=$("hgEu");eu.classList.remove("hide","go");void eu.offsetWidth;eu.classList.add("go");
    speakHu("Eü! Eüüü! Eüüüüü!",{rate:1.25,pitch:1.6});if(window.LELE)LELE.say("EÜ! EÜÜÜ!",3000,true);buzz([60,40,60]);},650);
  await wait(4200);if(HG.run!==run)return;fx.innerHTML="";
  HG.errs++;bad.forEach(function(kk){var x=HG.loaded[kk];HG.missed.push({t:m.t+" – "+SLOTN[kk],y:x.name,r:m.ok[kk].map(itName).join(" / "),w:m.why,f:x.src});});
  lesson(false,"Hibáztál, parancsnok! Szerencsédre ez csak gyakorlás…",it,m,bad);}
function lesson(ok,head,it,m,k){var md=$("hgModal");md.classList.remove("hide");md.querySelector(".mcard").className="panel mcard "+(ok?"okc":"badc");
  $("mHead").textContent=head;
  var bl=Array.isArray(k)?k:[];
  $("mWhy").style.whiteSpace="pre-line";
  $("mWhy").textContent=(bl.length?bl.map(function(kk){var x=HG.loaded[kk];return "✗ "+SLOTN[kk]+": "+x.name+" → helyes: "+m.ok[kk].map(itName).join(" / ");}).join("\n")+"\n\n":"")+(it?it.info:"");$("mWhy").classList.toggle("hide",!it);
  var sol=$("mSol");sol.innerHTML="";
  STEPK.forEach(function(kk){var row=document.createElement("div");row.className="solrow"+(Array.isArray(k)&&k.indexOf(kk)>-1?" bad":"");var a=document.createElement("span");a.className="k";a.textContent=SLOTN[kk];
    var b=document.createElement("b");b.textContent=m.ok[kk].map(function(id){return ITEMS.filter(function(x){return x.id===id;})[0].name;}).join(" / ");row.appendChild(a);row.appendChild(b);sol.appendChild(row);});
  $("mExp").textContent=m.t+": "+m.why;
  $("mRetry").classList.toggle("hide",ok);$("mNext").textContent=HG.i===HG.list.length-1?"Eredmény":"Következő igénylés";
  $("hgScore").textContent=fmt(HG.score)+" pont";$("mNext").focus({preventScroll:true});}
$("mRetry").addEventListener("click",function(){HG.run++;var run=HG.run;HG.loaded={};hgMission();});
$("mNext").addEventListener("click",function(){$("hgModal").classList.add("hide");HG.run++;HG.loaded={};if(HG.i===HG.list.length-1){hgEnd();return;}HG.i++;hgMission();});
function hgEnd(){show("hangarEnd");$("hgEndScore").textContent=fmt(HG.score)+" pont";
  $("hgEndSub").textContent=HG.errs===0?"Minden igénylés elsőre ment, a raktár áll.":HG.errs+" robbanás volt a műszakban. A hibák listája lent.";
  renderReview($("hgReview"),HG.missed);var prevH=store.hgBest||0;if(store.hgBest==null||HG.score>store.hgBest)store.hgBest=HG.score;save(store);lbNote("hgEndLb",HG.score,prevH,"raktár");}
$("hgAgain").addEventListener("click",startHangar);


/* ===== HARCÁSZATTECHNIKAI ADATOK: kézzel beírós gyakorló, időzítő nélkül ===== */
var HTD_DATA=[
 ["Általános adatok","Hossz (rögzített cső)",[11687],"mm"],["Általános adatok","Szélesség (felhajtott tükrökkel)",[3560],"mm"],
 ["Általános adatok","Magasság (periszkópig)",[3460],"mm"],["Általános adatok","Magasság (toronytető)",[3065],"mm"],
 ["Általános adatok","Harci tömeg",[55500],"kg"],["Általános adatok","Torony tömege",[16],"t"],["Általános adatok","Katonai súlyfokozat",[62],"t"],
 ["Általános adatok","Hasmagasság",[440],"mm"],["Általános adatok","Nyomtáv",[2820],"mm"],["Általános adatok","Lánctalp szélessége",[550],"mm"],
 ["Általános adatok","Üzemanyagtartály mérete",[1000],"l"],
 ["Szerelt cső","Szerelt cső teljes hossza",[9129],"mm"],["Szerelt cső","Cső hossza",[8060],"mm"],["Szerelt cső","Szerelt cső teljes tömege",[3020],"kg"],
 ["Szerelt cső","Cső tömege",[1850],"kg"],["Szerelt cső","Űrméret",[155],"mm"],["Szerelt cső","Kaliber (csőhossz űrméretben)",[52],""],
 ["Szerelt cső","Huzagok száma (jobbos)",[60],"db"],["Szerelt cső","Töltőűr",[23],"l"],["Szerelt cső","Normál hátrasiklás",[700],"mm"],
 ["Szerelt cső","Lőtávolság normál gránáttal",[30],"km"],["Szerelt cső","Lőtávolság gázgenerátoros gránáttal",[40],"km"],
 ["Szerelt cső","Tűzgyorsaság: 3 lövés hány mp alatt?",[10],"mp"],["Szerelt cső","Tűzgyorsaság: hány lövés 1 perc alatt?",[8],"lövés"],["Szerelt cső","Tűzgyorsaság: hány lövés 3 perc alatt?",[20],"lövés"],
 ["Terepjáró képesség","Árokáthidaló képesség",[3],"m"],["Terepjáró képesség","Végsebesség",[62],"km/h"],["Terepjáró képesség","Hatótávolság",[420],"km"],
 ["Terepjáró képesség","Lépcsőmászó képesség",[1],"m"],["Terepjáró képesség","Kapaszkodó képesség",[22.5],"fok"],["Terepjáró képesség","Oldaldőlés",[13],"fok"],
 ["Terepjáró képesség","Gázlóképesség előkészítés nélkül",[1.1],"m"],["Terepjáró képesség","Gázlóképesség előkészítéssel",[1.5],"m"],
 ["Léghelyretoló","Léghelyretoló tömege",[150],"kg"],["Léghelyretoló","Léghelyretoló nyomása",[58],"bar"],
 ["Folyadékfék (2 db)","Egy folyadékfék tömege",[300],"kg"],["Folyadékfék (2 db)","Egy folyadékfék olaja (kb.)",[9],"l"],
 ["Kiegyensúlyozó szerkezet","Munkanyomás",[98],"bar"],
 ["Nagynyomású kompresszor","Tartályok száma tartalékkal együtt (4+1)",[5],"db"],["Nagynyomású kompresszor","Egy tartály térfogata",[10],"l"],
 ["Nagynyomású kompresszor","Megengedett dőlés hosszában",[30],"fok"],["Nagynyomású kompresszor","Megengedett dőlés keresztben",[15],"fok"],
 ["Alváz","Lánctagok száma oldalanként (új lánc)",[95],"db"],["Alváz","Lánctagok száma láncnyúlás után",[94],"db"],
 ["Alváz","Futógörgők oldalanként",[7],"db"],["Alváz","Támasztógörgők oldalanként",[4],"db"],
 ["Irányzás","Irányzási tartomány magasságban – alsó határ",[-43],"vonás"],["Irányzás","Irányzási tartomány magasságban – felső határ",[1150],"vonás"],
 ["Irányzás","Irányzási tartomány oldalban",[6400],"vonás"],["Irányzás","Kézikerék 1 fordulata magasságban",[3.3],"vonás"],
 ["Irányzás","Kézikerék 1 fordulata oldalban (durva)",[3.5],"vonás"],["Irányzás","Kézikerék 1 fordulata oldalban (finom)",[1.2],"vonás"],
 ["Lőszer","Lőszertároló kapacitása",[60],"gránát"],["Lőszer","Töltettárolók száma",[48],"db"],["Lőszer","Moduláris töltet kapacitás",[288],"db"],["Lőszer","Gyutacstár kapacitása",[32],"db"]
];
var HT=null;
function htdNum(v){v=String(v||"").trim().replace(/\s+/g,"").replace(/^\+/,"").replace(/[^\d,.\-]/g,"");if(!v)return NaN;
  if(/^-?\d{1,3}(\.\d{3})+$/.test(v))v=v.replace(/\./g,"");v=v.replace(",",".");return parseFloat(v);}
function startHtd(n){var pool=shuffle(HTD_DATA.slice());HT={list:pool.slice(0,n||15),i:0,ok:0,bad:[],done:false};show("htd");htdShow();}
function htdShow(){var it=HT.list[HT.i];$("htdNo").textContent=(HT.i+1)+" / "+HT.list.length;$("htdOk").textContent=HT.ok+" helyes";
  $("htdCat").textContent=it[0];$("htdQ").textContent=it[1];$("htdUnit").textContent=it[3];var inp=$("htdIn");inp.value="";inp.disabled=false;inp.className="";
  $("htdFb").textContent="";$("htdFb").className="htdfb";$("htdGo").textContent="Ellenőrzés";HT.done=false;$("htdBar").style.width=(HT.i/HT.list.length*100)+"%";setTimeout(function(){inp.focus();},60);}
function htdCheck(){if(!HT)return;if(HT.done){HT.i++;if(HT.i>=HT.list.length){htdEnd();return;}htdShow();return;}
  var it=HT.list[HT.i],v=htdNum($("htdIn").value);if(isNaN(v)){$("htdFb").textContent="Írj be egy számot.";$("htdFb").className="htdfb warn";return;}
  var ok=it[2].some(function(x){return Math.abs(x-v)<1e-9;});var corr=it[2].map(function(x){return String(x).replace(".",",");}).join(" / ")+(it[3]?" "+it[3]:"");
  HT.done=true;$("htdIn").disabled=true;$("htdIn").className=ok?"ok":"bad";
  if(ok){HT.ok++;SND.right();$("htdFb").textContent="Helyes! "+corr;$("htdFb").className="htdfb ok";}
  else{SND.wrong();HT.bad.push({t:it[1],y:String(v).replace(".",",")+(it[3]?" "+it[3]:""),r:corr,w:"",f:"Harcászattechnikai adatok – "+it[0]});$("htdFb").textContent="Nem jó. Helyes: "+corr;$("htdFb").className="htdfb bad";}
  $("htdOk").textContent=HT.ok+" helyes";$("htdGo").textContent=HT.i===HT.list.length-1?"Eredmény":"Következő ›";$("htdGo").focus();}
function htdEnd(){var n=HT.list.length;$("htdBar").style.width="100%";show("htdEnd");$("htdEndScore").textContent=HT.ok+" / "+n;
  $("htdEndSub").textContent=HT.ok===n?"Hibátlan! Minden adatot fejből tudtál.":(n-HT.ok)+" adatot érdemes átismételni, lent a listában.";
  renderReview($("htdReview"),HT.bad);var pct=Math.round(HT.ok/n*100);if(store.htdBest==null||pct>store.htdBest)store.htdBest=pct;save(store);}
$("htdGo").addEventListener("click",htdCheck);
$("htdIn").addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();htdCheck();}});
$("htdAgain").addEventListener("click",function(){startHtd(15);});
$("htdAll").addEventListener("click",function(){startHtd(HTD_DATA.length);});
/* ===== KISOKOS: tudásmorzsák, legendák, rekordok, jövő ===== */
var KIS=[
 {c:"Tudásmorzsa",t:"Mi az a Base Bleed (fenékgáz-generátor)?",b:"A repülő lövedék mögött, a fenékrész után ritkított, alacsony nyomású, örvénylő légtér keletkezik, ami fékezi. A Base Bleed gránát fenekében lassan égő gázgenerátor ezt a teret tölti fel gázzal, így csökken a fenékellenállás és nő a lőtávolság. A PzH-nál: DM131A1 és M1711 (kb. 40–47 km), az RH1901 ködgránát is ilyen."},
 {c:"Tudásmorzsa",t:"Boat Tail és Hollow Base",b:"A Boat Tail (csónakfar) a lövedék elkeskenyedő hátsó része: áramvonalasabb, kisebb a légellenállása. Az M1712A1 ilyen hagyományos kialakítású repeszgránát, a PzH-ból kb. 30–36 km-re repül."},
 {c:"Tudásmorzsa",t:"Rakéta-póthajtás (RAP)",b:"A lövedék fenekében kis rakétamotor gyullad be a röppályán, és tovább gyorsítja. A dél-afrikai M2005 V-LAP egyszerre használ rakéta-póthajtást és Base Bleedet: normál töltettel kb. 54 km, speciális töltettel 67 km a PzH 2000-ből."},
 {c:"Tudásmorzsa",t:"Miért moduláris a hajtótöltet?",b:"A DM72/DM92 modulokból annyit tesznek a csőbe, amennyi a távolsághoz kell. Kevesebb modul kisebb kezdősebességet és közelebbi becsapódást ad. A PzH 48 töltettárolójában 288 modul fér el."},
 {c:"Tudásmorzsa",t:"Közelségi gyújtó: robbanás a levegőben",b:"A DM84 közelségi módban radarral méri a talaj távolságát, és 6 vagy 12 m magasan robbantja a gránátot. A repeszek felülről, nagy területen hullanak a fedetlen élőerőre, ezért hatásosabb, mint a becsapódásra robbanó gránát."},
 {c:"Tudásmorzsa",t:"Mi az IM (érzéketlen) lőszer?",b:"Az Insensitive Munition olyan lőszer, amely tűzre, repeszre, lövedéktalálatra sokkal kevésbé hajlamos a nem kívánt robbanásra. A tárolás, a szállítás és a harcjármű személyzete is biztonságosabb vele."},
 {c:"Tudásmorzsa",t:"MRSI: több lövés, egyszerre csapódik be",b:"Multiple Rounds Simultaneous Impact: a löveg gyors egymásutánban, különböző szögekkel és töltetekkel tüzel, és a gránátok egyszerre érnek célba. A PzH 2000 automata töltője és tűzvezetése ezt teszi lehetővé, akár öt gránáttal."},
 {c:"Tudásmorzsa",t:"Mit mér a V0-mérő?",b:"A lövedék csőtorkolati kezdősebességét. A cső kopásával a kezdősebesség csökken; a mért érték alapján a tűzvezető számítás korrigálja a lőelemeket."},
 {c:"Legenda",t:"A Párizs-ágyú (1918)",b:"Az első világháborúban a németek kb. 120 km-ről lőtték Párizst. A lövedék a sztratoszférán át, kb. 40 km magasan repült, mert ott ritkább a levegő. Akkor senki nem hitte, hogy ágyú lő ilyen messzire: először repülőgéptámadásra gyanakodtak."},
 {c:"Legenda",t:"Dicke Bertha, a „Kövér Berta”",b:"42 cm-es német mozsár az első világháborúból. 1914-ben a belga Liège és Namur betonerődjeit napok alatt rombolta le, amit addig bevehetetlennek tartottak."},
 {c:"Legenda",t:"Schwerer Gustav: a legnagyobb harcban használt löveg",b:"80 cm-es vasúti löveg a második világháborúból. Egy lövedéke kb. 7 tonnás volt; 1942-ben Szevasztopol erődjeit lőtte. A kezeléséhez és a sínek építéséhez több mint ezer ember kellett."},
 {c:"Legenda",t:"Tűzhenger az első világháborúban",b:"A gyalogság előtt lépésről lépésre előre gördülő tüzérségi tűzfal. A gyalogosok szorosan mögötte haladtak, így az ellenség csak akkor bújhatott elő, amikor már késő volt."},
 {c:"Legenda",t:"Napóleon, a tüzértiszt",b:"Bonaparte Napóleon tüzértisztként kezdte, és első hírnevét Toulon ostrománál (1793) a tüzérség ügyes elhelyezésével szerezte. Neki tulajdonítják: „Az Isten a jobb tüzérséggel rendelkező fél oldalán harcol.”"},
 {c:"Magyar vonatkozás",t:"Bem apó, a tüzér",b:"Bem József lengyel születésű tábornok tüzértisztként vált híressé, és az 1848–49-es szabadságharcban az erdélyi hadsereget vezette. Katonái „Bem apónak” hívták."},
 {c:"Magyar vonatkozás",t:"Klapka György és Komárom vára",b:"A brigád névadója, Klapka György 1849-ben Komárom várának parancsnoka volt. A vár a szabadságharc végén is tartotta magát, és csak 1849 őszén, becsületes feltételekkel tette le a fegyvert."},
 {c:"Magyar vonatkozás",t:"Szent Borbála, a tüzérek védőszentje",b:"December 4., Borbála napja a tüzérek ünnepe. A legenda szerint a mennykő sújtotta a lányát kivégző apát, ezért lett a villám, a tűz és a robbanás veszélyében élők védőszentje."},
 {c:"Magyar vonatkozás",t:"A magyar PzH 2000-ek",b:"Magyarország 2018 decemberében 24 PzH 2000-et rendelt; ezek a tatai 25. Klapka György Lövészdandár tüzéreihez kerültek."},
 {c:"Rekord",t:"67 km egy csőtüzérségi lövegből",b:"2019 novemberében a dél-afrikai Alkantpan lőtéren a PzH 2000 L52-es csöve az M2005 V-LAP lövedékkel és megnövelt hatótávú töltettel kb. 67 km-re lőtt. Ez a 155 mm-es csöves tüzérség egyik legnagyobb lőtávolsága."},
 {c:"Rekord",t:"1 méteres pontosság 48 km-en",b:"GPS-irányítású M982 Excalibur gránátokkal végzett PzH 2000-es lövészeten 9 és 48 km közötti távolságokon a lövések 3 m-en belül csapódtak be, 48 km-en átlagosan kb. 1 m-es eltéréssel."},
 {c:"Jövő",t:"75 km és tovább",b:"A Rheinmetall 2020 óta tesztel L52-es prototípus csövet új töltettel, legalább 75 km-es lőtávolságra. A cél: a rakéta-tüzérség távolságait csöves löveggel elérni, olcsóbb lövedékkel."},
 {c:"Jövő",t:"Torlósugár-hajtású (ramjet) tüzérségi lövedék",b:"Fejlesztés alatt állnak olyan 155 mm-es lövedékek, amelyek a repülés közben beszívott levegővel égetik a hajtóanyagot, mint egy sugárhajtómű. Ettől még nagyobb lőtávolságot várnak."},
 {c:"Jövő",t:"Automatizált, kevés kezelős lövegek",b:"A PzH 2000 automata töltője már ma is percenként 8 lövésre képes. A fejlesztések iránya a még automatizáltabb, távvezérelt toronyrendszerek és a „lőj és tűnj el” (shoot and scoot) taktika: a löveg 2 percen belül tüzel és állást vált, mielőtt az ellentüzérség válaszolna."}
 ,{c:"Ballisztika",t:"Miért pörög a lövedék?",b:"A cső belsejében csavarvonalú huzagok futnak. A lövedék réz vezetőgyűrűje belepréselődik ezekbe, ezért a lövedék a csövön végigfutva gyors forgásba jön. A pörgő test úgy viselkedik, mint egy pörgettyű: stabilan, orral előre repül, nem bukfencezik."}
 ,{c:"Ballisztika",t:"A vezetőgyűrű kettős feladata",b:"A gránát hátsó részén lévő lágy fém (rendszerint réz) gyűrű egyszerre tömít és forgat. Tömít, mert nem engedi a lőporgázt a lövedék mellett előre szökni. Forgat, mert a huzagokba vágódva átadja a pörgést. Ha sérült vagy szennyezett, romlik a pontosság, ezért kezeléskor óvni kell."}
 ,{c:"Ballisztika",t:"Derivációs eltérés",b:"A jobbra csavarodó huzagolású csőből kilőtt, pörgő lövedék repülés közben lassan jobbra sodródik. Ez a deriváció. Nagy távolságon több tíz méter is lehet, ezért a lőelemek számításakor a tűzvezető rendszer automatikusan korrigálja."}
 ,{c:"Ballisztika",t:"A Föld forgása is beleszól",b:"Nagy lőtávolságon már a Coriolis-hatás is számít: a lövedék alatt a Föld közben elfordul. Az északi féltekén a becsapódás ettől jobbra tolódik. Néhány km-en elhanyagolható, 30–40 km-en viszont már a számítás része, ahogy a Párizs-ágyúnál is az volt."}
 ,{c:"Ballisztika",t:"Mit tud a meteo-üzenet?",b:"A szél, a hőmérséklet és a légnyomás rétegenként változik a röppálya mentén. A meteorológiai üzenet ezeket magassági rétegekre bontva adja meg, a tűzvezetés pedig minden rétegre korrigál. Friss meteo nélkül egy 30 km-es lövésnél akár több száz méter is lehet a hiba."}
 ,{c:"Ballisztika",t:"Meleg töltet messzebbre lő",b:"A hajtótöltet hőmérséklete befolyásolja az égés sebességét. Melegebb töltettel nagyobb a kezdősebesség és messzebbre repül a gránát, hidegebbel rövidebb lesz a lövés. Ezért számít a töltethőmérséklet, és ezért nem mindegy, hogy a töltet napon vagy árnyékban állt."}
 ,{c:"Ballisztika",t:"Két szög, ugyanaz a távolság",b:"Egy adott távolságra (a legnagyobb lőtávolság alatt) két csőemelkedéssel is el lehet találni: egy laposabbal (alsó szögcsoport) és egy meredekebbel (felső szögcsoport). A meredek röppálya hegyek, magas épületek vagy fedezék mögé is betalál, cserébe hosszabb a repülési idő."}
 ,{c:"Ballisztika",t:"Vonás: a tüzér szögmértéke",b:"A teljes kör 6400 vonás (a NATO-ban). A hasznos közelítés: 1 vonás nagyjából 1 m oldaleltérés 1 km-en. Így 10 km-en 1 vonás hiba kb. 10 m, 30 km-en kb. 30 m. Ezért kell a tüzérnek ilyen apró egységben gondolkodnia."}
 ,{c:"Ballisztika",t:"A szórási ellipszis",b:"Ugyanazzal a csővel és lőelemekkel lőtt gránátok sem esnek egy pontba. A becsapódások ellipszis alakú területen szóródnak, amely távolság irányban hosszabb, mint oldalirányban. Ezt okozza a töltetek, a lövedékek és a légkör apró eltérése. A tűzvezetés ezzel számol, amikor egy célra több lövést tervez."}
 ,{c:"Ballisztika",t:"Belövés nélkül, rögtön hatásra",b:"Régen az első lövések a belövést szolgálták, és ez figyelmeztette az ellenséget. Pontos saját helyzettel (navigáció), friss meteóval és mért kezdősebességgel ma rögtön hatásra lehet tüzelni. Ez a meglepetés: az első gránátok már a célba csapódnak."}
 ,{c:"Ballisztika",t:"Mi az a lőelem?",b:"A lőelemek határozzák meg, hova repül a gránát: az irány (oldalszög), a csőemelkedés, a töltet (hány modul) és a gyújtó beállítása. A PzH 2000-nél ezeket a tűzvezető számítógép adja ki, a kezelőknek a helyes lőszert és töltetet kell biztosítaniuk."}
 ,{c:"Ballisztika",t:"Repülési idő",b:"Egy 30 km-re kilőtt gránát fél percnél is tovább van a levegőben. Ez alatt egy jármű több száz métert megtehet. Ezért mozgó célra a tüzérség nehezen lő, és ezért fontos az irányított lövedék vagy a gyors tűzkérés."}
 ,{c:"Ballisztika",t:"Csőkopás",b:"Minden lövésnél a forró lőporgáz egy vékony réteget erodál a töltetűr elejéből és a huzagok kezdetéből. A kopott csőben a lövedék rosszabbul tömít, csökken a kezdősebesség. Ezért vezetik a cső lövésszámát (egyenértékű teljes töltetes lövésben), és ezért mérik a V0-t."}
 ,{c:"Ballisztika",t:"Miért kell hővédő burkolat a csőre?",b:"Ha a csövet csak egyik oldalról süti a nap vagy veri az eső, egyenetlenül melegszik, és szemmel nem láthatóan, de elhajlik. Pár ezred fok elhajlás is méterekben mérhető hibát okoz 30 km-en. A hővédő burkolat egyenletesen tartja a cső hőmérsékletét."}
 ,{c:"Technika",t:"L52: milyen hosszú a cső?",b:"Az L52 azt jelenti, hogy a cső hossza 52-szerese az űrméretnek: 155 mm × 52 ≈ 8 m. A hosszabb csőben a lőporgáz tovább gyorsítja a lövedéket, ezért nagyobb a kezdősebesség és a lőtávolság, mint a régebbi L39-es csöveknél."}
 ,{c:"Technika",t:"A 155/52 közös szabvány",b:"Több NATO-ország közös ballisztikai megállapodásban (JBMoU) rögzítette a 155 mm-es, 52 kaliberhosszú cső és a 23 literes töltetűr szabványát. Így a különböző gyártók lövedékei és töltetei elvileg egymás lövegeiben is használhatók. Ezért lőhet a PzH 2000 dél-afrikai Assegai lőszert is."}
 ,{c:"Technika",t:"Torkolatfék",b:"A cső végén lévő többkamrás torkolatfék a kiáramló lőporgáz egy részét oldalra és hátrafelé tereli. Ez előre húzza a csövet, és jelentősen csökkenti a hátrasiklás erejét. Ezért bírja a jármű a nagy töltetes lövéseket is."}
 ,{c:"Technika",t:"Füstelszívó (lőporgáz-elszívó)",b:"A cső közepén lévő hengeres tartály lövéskor megtelik nagynyomású gázzal. Amikor a lövedék elhagyta a csövet, ez a gáz ferde furatokon előre fúj, és kiszívja a maradék lőporgázt a csőből. Így a zár nyitásakor nem a küzdőtérbe áramlik a mérgező gáz."}
 ,{c:"Technika",t:"Hátrasiklás és előresiklás",b:"Lövéskor a cső hátrasiklik, a hátrasiklás-fék elnyeli az energiát, majd az előresiklató visszatolja a csövet. Enélkül a teljes visszarúgás a járműre jutna, és minden lövés után újra kellene irányozni."}
 ,{c:"Technika",t:"Saját navigáció: tudja, hol áll",b:"A PzH 2000 inerciális navigációval és műholdas helymeghatározással ismeri a saját helyzetét és a cső irányát. Nem kell hagyományos geodéziai előkészítés és irányzópont. Megállás után rövid időn belül tűzkész, majd lövés után azonnal továbbállhat."}
 ,{c:"Technika",t:"Miért automata a töltő?",b:"A PzH 2000 lőszerszállító rendszere a tárolóból a csőig maga viszi a gránátot, és be is tolja. A kezelőknek a töltet behelyezése és a felügyelet marad. Ez adja a nagy tűzgyorsaságot, és ez teszi lehetővé az MRSI-t, a több gránát egyidejű becsapódását."}
 ,{c:"Technika",t:"Motor elöl, torony hátul",b:"A PzH 2000-ben a motor és a hajtómű elöl van, a torony hátul. Így a nehéz torony és a cső a jármű hátsó részére kerül, a küzdőtér pedig nagy, jól kialakítható. A hajtást egy MTU dízelmotor adja kb. 1000 LE teljesítménnyel."}
 ,{c:"Technika",t:"Mozgékonyság",b:"Az kb. 55 tonnás PzH 2000 közúton kb. 60 km/h-val halad, és egy tankolással kb. 400 km-t tesz meg. Ez lánctalpas tüzérségi löveghez képest gyors. Tud együtt mozogni a harckocsikkal és a gyalogsági harcjárművekkel."}
 ,{c:"Technika",t:"Védett küzdőtér",b:"A páncéltest a kézifegyverek, a gránátrepeszek és a kisebb kaliberű lövedékek ellen véd, a tetőn kiegészítő páncél óv a felülről érkező kisbombák ellen. Az ABV-szűrő túlnyomást tart a küzdőtérben, így a vegyi és sugárszennyezett levegő nem jut be."}
 ,{c:"Technika",t:"Kettős biztosítás a gyújtóban",b:"A modern tüzérségi gyújtó két független hatásra élesedik: a lövés hátrafelé ható gyorsulására és a lövedék forgására. Raktárban, szállításkor vagy egy véletlen ejtéskor egyik sem lép fel egyszerre, ezért a gyújtó nem élesedik. A csőből kilépés után is csak biztonságos távolság megtétele után élesedik."}
 ,{c:"Technika",t:"Irányított gyújtó: régi gránát, új pontosság",b:"A precíziós irányítókészlet (pl. az amerikai PGK) egy gyújtó helyére csavarható, GPS-szel vezérelt egység. Kis kormánylapokkal korrigálja a röppályát, és egy hagyományos repeszgránát szórását több száz méterről néhány tíz méterre csökkenti."}
 ,{c:"Technika",t:"Excalibur: a GPS-es gránát",b:"Az M982 Excalibur 155 mm-es irányított lövedék a röppálya csúcsa után kinyitja a szárnyait, és GPS segítségével siklik a célra. Drága, de egy-két lövéssel elvégzi, amihez hagyományos gránátból tucatnyi kellene. Ráadásul a saját csapatok közelében is kisebb a kockázata."}
 ,{c:"Technika",t:"Ellentüzérségi radar",b:"A radar követi a beérkező gránát röppályáját, és visszaszámolja, honnan lőtték ki. Ez percek, sőt másodpercek alatt megvan. Ezért a modern löveg lő, és azonnal tovább is áll („shoot and scoot”), mielőtt a válaszcsapás megérkezne."}
 ,{c:"Technika",t:"Szenzortól a lövegig",b:"A tüzérség lánca: a felderítő (előretolt megfigyelő, drón, radar) megtalálja a célt, a tűzvezetés kiszámolja a lőelemeket, a löveg tüzel. Minél rövidebb az idő az észleléstől a becsapódásig, annál nagyobb az esély, hogy a cél még ott van. A digitális tűzvezetés ezt percekre csökkentette."}
 ,{c:"Tudásmorzsa",t:"TOT: időzített egyidejű becsapódás",b:"A Time on Target azt jelenti, hogy több löveg vagy üteg, különböző távolságokból úgy időzíti a lövéseit, hogy minden gránát ugyanabban a pillanatban csapódjon be. A célnak nincs ideje fedezékbe húzódni: az első becsapódás egyben az utolsó is."}
 ,{c:"Tudásmorzsa",t:"Közvetett és közvetlen irányzás",b:"A tüzérség jellemzően közvetett irányzással lő: a célt nem látja, a lőelemeket számítás adja. Közvetlen irányzásnál a löveg a látott célra lő, mint egy harckocsi. A PzH 2000 mindkettőre képes, de az ereje a nagy távolságú közvetett tűz."}
 ,{c:"Tudásmorzsa",t:"Honnan jön a „howitzer” szó?",b:"A tarack angol neve, a howitzer, a cseh „houfnice” szóból ered. Ez a huszita háborúkban (15. század) a kőgolyót szóró, szekérvárból használt löveget jelentette. A német Haubitze és az angol howitzer is innen származik."}
 ,{c:"Tudásmorzsa",t:"Tarack, ágyú, mozsár: mi a különbség?",b:"Az ágyú hosszú csövű, lapos röppályán, nagy kezdősebességgel lő. A mozsár rövid csövű, meredeken lő. A tarack a kettő között van: alsó és felső szögcsoportban is tüzelhet. A PzH 2000 hivatalosan önjáró tarack (Panzerhaubitze), a hosszú csöve miatt nagyon messzire hord."}
 ,{c:"Tudásmorzsa",t:"„A tüzérség a háború istene”",b:"Ezt a mondást Sztálinnak tulajdonítják a második világháborúból. A Vörös Hadsereg támadásait hatalmas tüzérségi előkészítés nyitotta, kilométerenként több száz löveggel. A mondás jól mutatja, mekkora szerepe volt a tüzérségnek a 20. század háborúiban."}
 ,{c:"Tudásmorzsa",t:"Repesz, a gránát hatóanyaga",b:"A repeszgránát hatását nem a robbanás nyomása, hanem a szétvetett acélburkolat darabjai adják. A burkolat anyaga és vastagsága úgy van megválasztva, hogy sok, megfelelő méretű repesz keletkezzen. Ezért számít a gyújtó beállítása: a levegőben robbanó gránát repeszei nagyobb területet fednek le."}
 ,{c:"Tudásmorzsa",t:"Ködgránát és megvilágító",b:"Nem minden tüzérségi lőszer robban a célban. A ködgránát a levegőben vagy a talajon füstöt fejleszt, ami eltakarja a saját mozgást az ellenséges megfigyelés elől. A megvilágító gránát ejtőernyőn ereszkedő fényforrást old ki, és éjjel kivilágítja a terepet. Modern változata infravörös fényben, csak éjjellátóval látható."}
 ,{c:"Tudásmorzsa",t:"Mennyi egy 155 mm-es gránát?",b:"Egy 155 mm-es repeszgránát tömege jellemzően 43–47 kg. Ezért fontos a gépesített lőszerkezelés: egy tüzelési sorozatban a kezelők tonnaszám mozgatnák a lőszert, ha mindent kézzel kellene."}
 ,{c:"Tudásmorzsa",t:"Miért nincs hüvely a PzH-ban?",b:"A PzH 2000 hüvely nélküli, moduláris hajtótöltettel lő. A töltetmodul égése után nem marad kivetendő fémhüvely, nem kell hüvelyt tárolni és elszállítani. A zár tömítését a zárszerkezet adja, a töltetet az indítóöltény gyújtja."}
 ,{c:"Tudásmorzsa",t:"Szent Borbála napja: december 4.",b:"A tüzérek ünnepe sok országban december 4. Ilyenkor hagyomány a „Borbála-ágacska”: a napon levágott cseresznyeágat vízbe teszik, és ha karácsonyra kivirágzik, szerencsés év jön."}
 ,{c:"Legenda",t:"Orbán, a magyar ágyúöntő",b:"1453-ban II. Mehmed szultán Konstantinápoly falait egy Orbán nevű, Magyarországról vagy Erdélyből származó mester öntötte óriásbronzágyúkkal lövette. Orbán először Bizáncnak ajánlotta a tudását, de ott nem tudták megfizetni. A falak, amelyek ezer évig álltak, a tüzérség előtt elestek."}
 ,{c:"Legenda",t:"Henry Shrapnel és a „srapnel”",b:"Henry Shrapnel brit tüzértiszt az 1780-as években olyan lövedéket talált fel, amely golyókkal volt megtöltve, és a cél felett kis töltettel vetette szét őket. A találmány annyira sikeres lett, hogy a neve köznévvé vált: ma a repeszeket is gyakran srapnelnek hívják."}
 ,{c:"Legenda",t:"Gribeauval, a szabványosító",b:"Jean-Baptiste de Gribeauval francia tábornok a 18. században egységesítette a lövegeket: azonos űrméretek, cserélhető alkatrészek, könnyebb lövegtalpak. Az így megújult francia tüzérséggel aratta később Napóleon a győzelmeit."}
 ,{c:"Legenda",t:"A francia 75-ös",b:"Az 1897-ben rendszeresített francia 75 mm-es tábori ágyú volt az első igazán modern löveg. A hidraulikus hátrasiklás-fék miatt lövéskor nem mozdult el, ezért nem kellett újra irányozni. Percenként 15 lövésre is képes volt, ami akkor forradalmi volt."}
 ,{c:"Legenda",t:"Verdun 1916: több mint ezer löveg nyitott",b:"1916. február 21-én a német támadás több mint ezer löveg órákig tartó tüzével kezdődött egy viszonylag keskeny arcvonalon. A verduni csata tíz hónapig tartott. A tüzérség okozta a veszteségek nagy részét, a táj egyes részei ma is krátermezők."}
 ,{c:"Legenda",t:"Somme 1916: a hét napos tűz",b:"A somme-i támadás előtt a brit tüzérség egy hétig mintegy másfél millió gránátot lőtt ki. Sok lövedék nem robbant fel, és a drótakadályok nagy része megmaradt. Az első napon a britek kb. 57 000 főt vesztettek. A tanulság: a mennyiség nem pótolja a pontosságot és a jó gyújtót."}
 ,{c:"Legenda",t:"A titkos közelségi gyújtó",b:"A második világháború egyik legjobban őrzött titka a rádiós közelségi (VT) gyújtó volt. Kezdetben csak tengerre lőhették, hogy ne kerüljön ellenséges kézbe. 1944 végén, az ardenneki csatában vetették be először szárazföldön, és a levegőben robbanó gránátok megtörték a német támadásokat."}
 ,{c:"Legenda",t:"Pointe du Hoc, 1944",b:"A partraszállás napján amerikai rangerek kötéllétrákon másztak fel a 30 m-es normandiai sziklafalra, hogy elpusztítsák az ott jelentett német lövegeket. Fent a lövegállások üresek voltak, a lövegeket hátrébb rejtették el. A rangerek megtalálták és harcképtelenné tették őket."}
 ,{c:"Legenda",t:"Dien Bien Phu, 1954",b:"A francia parancsnokság úgy hitte, a hegyekre nem lehet nehéztüzérséget felvinni. A vietnami erők szétszedve, kézzel, kerékpáron vonszolták fel a lövegeket, és a hegyoldalba vájt, álcázott állásokból lőtték a völgyben lévő támaszpontot. A francia ellentüzérség nem találta meg őket."}
 ,{c:"Legenda",t:"A PzH 2000 első harci bevetése",b:"A holland hadsereg 2006-tól Afganisztánban (Uruzgán tartományban) vetette be először harcban a PzH 2000-et, majd a német Bundeswehr is. A nagy pontosság miatt a saját csapatokhoz közeli célokra is lőhettek, ami tüzérséggel ritka."}
 ,{c:"Legenda",t:"PzH 2000 Ukrajnában",b:"2022-től Németország és Hollandia PzH 2000-eket adott Ukrajnának. A háború megmutatta a löveg erejét, de a gyengeségét is: a folyamatos, nagy intenzitású tüzelés nagyon megterheli a lőszerkezelő rendszert és a csövet, ezért kulcskérdés lett a karbantartás és az alkatrész-utánpótlás."}
 ,{c:"Legenda",t:"Felfújható PzH és drónok",b:"Ukrajnában mindkét fél felfújható vagy fából készült löveg- és harcjármű-makettekkel csalja a felderítést. A drónok miatt a löveg ma szinte állandóan megfigyelés alatt van, ezért az álcázás, az állásváltás és a gyors tüzelés életmentő."}
 ,{c:"Történelem",t:"Mons Meg, a skót óriás",b:"Az edinburgh-i várban ma is látható 15. századi óriás bombarda kb. 50 cm-es kőgolyókat lőtt. Olyan nehéz volt, hogy naponta csak néhány kilométert tudták vontatni."}
 ,{c:"Történelem",t:"A Cár-ágyú",b:"A moszkvai Kremlben álló, 1586-ban öntött bronzágyú űrmérete kb. 890 mm, tömege közel 40 tonna. Harcban soha nem használták; inkább a cári hatalom jelképe volt, mint fegyver."}
 ,{c:"Történelem",t:"Bombardák és kőgolyók",b:"A 14–15. századi korai lövegek kovácsolt vasrudakból abroncsolt vagy bronzból öntött csövek voltak, kőgolyót lőttek. Egy lövésre néha órákat kellett várni, a cső pedig gyakran felrobbant. Mégis ezek döntötték le a középkori várfalakat."}
 ,{c:"Történelem",t:"Mohács, 1526",b:"A mohácsi csatában a hagyomány szerint a török sereg nagy számú, láncokkal összekötött ágyúja a janicsárok előtt felsorakozva fogadta a magyar lovasroham. A tüzérség és a sáncolt állás együtt döntötte el a csatát. Évszázadokig tanulságként emlegették, mit jelent a tüzérség és a gyalogság együttműködése."}
 ,{c:"Történelem",t:"Az ostromtüzérség kora",b:"A 16–17. században a vár erőssége a tüzérséggel szembeni ellenállásán múlott. Ezért születtek a bástyás, alacsony, vastag falú erődök, amelyek oldalazó tűzzel védték egymást. A komáromi erődrendszer is ennek a gondolkodásnak a késői, 19. századi utóda."}
 ,{c:"Történelem",t:"Hidegháborús tüzérség itthon",b:"A Varsói Szerződés idején a magyar tüzérség szovjet típusú lövegeket használt, például vontatott 152 mm-es tarackokat és 122 mm-es önjáró tarackokat. A PzH 2000 rendszeresítése új korszakot nyitott: NATO-szabványú, digitális tűzvezetésű, automata töltésű löveg."}
 ,{c:"Történelem",t:"Sorozatvetők: a „Sztálin-orgona”",b:"A második világháborús szovjet Katyusa sorozatvető egyetlen sortűzzel nagy területet borított be rakétákkal. A német katonák a hangja miatt Sztálin-orgonának hívták. A rakéta-tüzérség és a csöves tüzérség azóta is kiegészíti egymást."}
 ,{c:"Magyar vonatkozás",t:"Gábor Áron, a székely ágyúöntő",b:"1848-ban a háromszéki Gábor Áron tanult öntőmester nélkül, harangokból és rézedényekből kezdett ágyút önteni, hogy a székely önvédelemnek legyen tüzérsége. Ágyúi a szabadságharc legendáivá váltak. 1849-ben Kökösnél esett el, a saját lövegei mellett."}
 ,{c:"Magyar vonatkozás",t:"Bornemissza Gergely tűzszerkezetei",b:"Az egri vár 1552-es ostromakor Bornemissza Gergely tüzes kerekeket és robbanó gránátokat szerkesztett a védőknek. Gárdonyi Géza Egri csillagok című regénye tette a nevét mindenki számára ismertté."}
 ,{c:"Magyar vonatkozás",t:"A Monostori erőd",b:"A komáromi Monostori erőd Közép-Európa egyik legnagyobb újkori erődje, a 19. század második felében épült. Kazamatái, lőrései és lövegállásai a korabeli tüzérség elleni védekezést mutatják. Ma múzeumként látogatható."}
 ,{c:"Magyar vonatkozás",t:"A Škoda 30,5 cm-es mozsár",b:"Az Osztrák–Magyar Monarchia Škoda gyártmányú 30,5 cm-es mozsara 1914-ben a német Dicke Bertha mellett lőtte a belga erődöket. Szétszedve, gépjárművekkel szállították, ami akkor újdonság volt. A monarchia nehéztüzérsége így beírta magát a hadtörténetbe."}
 ,{c:"Magyar vonatkozás",t:"Magyar tüzérek a Doberdón és az Isonzónál",b:"Az első világháború olasz frontján, a karsztos Doberdó-fennsíkon a gránát a kemény sziklán sok szilánkot vert le, ezért ott a tüzérségi tűz különösen pusztító volt. A magyar honvéd és közös hadseregbeli tüzérek az isonzói csatákban hónapokon át tartották az arcvonalat."}
 ,{c:"Rekord",t:"180 km magasra lőtt lövedék",b:"A kanadai–amerikai HARP-program 1966-ban egy átalakított, összetoldott hajóágyúval kb. 180 km magasra lőtt fel egy mérőlövedéket, az űr határán túlra. A programot Gerald Bull vezette, aki később a dél-afrikai G5/G6 lövegek és a nagy hatótávú lövedékek fejlesztésében is részt vett."}
 ,{c:"Rekord",t:"A legnagyobb űrméret: 914 mm",b:"Az amerikai „Little David” mozsár űrmérete 914 mm volt. A második világháborúban bunkerek rombolására fejlesztették, de harcban soha nem használták. Az ugyanilyen űrméretű 19. századi brit Mallet-mozsár szintén kísérleti példány maradt."}
 ,{c:"Rekord",t:"Atomágyú: egyetlen éles lövés",b:"1953-ban az amerikai 280 mm-es „Atomic Annie” ágyú egy kísérleten kb. 10 km-re lőtt ki egy atomtöltetű lövedéket. Ez volt a történelem egyetlen éles atomtüzérségi lövése. A hidegháborúban sok ilyen lövedék készült, de mára mindet kivonták."}
 ,{c:"Rekord",t:"Több tízezer gránát naponta",b:"Az ukrajnai háború csúcsidőszakaiban becslések szerint napi több tízezer tüzérségi lövedéket lőttek ki. A világháborúk óta nem látott lőszerfogyasztás miatt Európa-szerte újraindult és bővült a lőszergyártás."}
 ,{c:"Rekord",t:"A leggyorsabb első lövés",b:"A modern önjáró lövegek egyik legfontosabb mutatója, mennyi idő telik el a megállástól az első lövésig. A PzH 2000 automatizált irányzással és navigációval ebben a kategóriában a leggyorsabbak közé tartozik, ezért tud a válaszcsapás előtt elhagyni az állást."}
 ,{c:"Jövő",t:"RCH 155: torony távirányítással",b:"Az RCH 155 kerekes Boxer alvázra szerelt, távirányított tornyú löveg, ugyanazzal a 155/52-es csővel és sok rendszerelemmel, mint a PzH 2000. A toronyban nem ül ember, a személyzet a páncélozott vezetőfülkéből kezeli. Németország és az Egyesült Királyság is rendszeresíti."}
 ,{c:"Jövő",t:"Vulcano: irányított, nagy hatótávú lőszer",b:"Az olasz Vulcano 155 mm-es lövedékcsalád leválasztó köpenyes, kis keresztmetszetű, szárnyas lövedékkel 70 km körüli lőtávolságot ér el. GPS-szel és félaktív lézerrel vezérelt változata is van. A 155/52-es szabvány miatt a PzH 2000-ből is kilőhető."}
 ,{c:"Jövő",t:"ERCA: a 70 km-es amerikai próbálkozás",b:"Az amerikai hadsereg kísérleti, 58 kaliberhosszú csővel szerelt löveggel (XM1299) próbált 70 km-re lőni. A program 2024-ben leállt, mert a cső kopása túl nagy volt. A tanulság: a lőtávolság növelése nem csak a csövön, hanem a lövedéken és a tölteten is múlik."}
 ,{c:"Jövő",t:"Hiperszonikus lövedék csöves lövegből",b:"Kísérletek folynak olyan kis keresztmetszetű, nagy sebességű lövedékkel, amely a hagyományos 155 mm-es csőből is kilőhető, és sokkal gyorsabban ér célba. Ez légvédelmi és rakétaelhárító feladatokat is adhat a tüzérségnek."}
 ,{c:"Jövő",t:"Elektromágneses sínágyú",b:"A sínágyú lőpor nélkül, elektromágneses erővel gyorsítja a lövedéket. Az amerikai haditengerészet évekig fejlesztette, de 2021-ben leállította: a sínek kopása és az óriási energiaigény még nem megoldott. Az ötlet azonban nem tűnt el."}
 ,{c:"Jövő",t:"Csavarogó lőszer és tüzérség",b:"A célterület felett köröző, kamerás lőszer (loitering munition) egyszerre felderítő és fegyver. A jövő tüzérsége valószínűleg vegyesen használja: a drón megtalálja és megjelöli a célt, a löveg olcsó gránátokkal megsemmisíti."}
 ,{c:"Jövő",t:"Mesterséges intelligencia a tűzvezetésben",b:"A szenzoradatok (drón, radar, megfigyelő) gyorsabb feldolgozását, a célok rangsorolását és a lövegek közötti tűzelosztást egyre inkább gépi segédletek gyorsítják. A tűzparancs és a felelősség azonban az embernél marad."}
 ,{c:"Jövő",t:"Robotizált lőszerutánpótlás",b:"A tűzgyorsaság ma már gyakran nem a lövegen, hanem a lőszerutánpótláson múlik. Fejlesztések célja az automatikus átrakás a lőszerszállító járműről a lövegbe, hogy a kezelőknek ne kelljen a szabadban, kézzel tonnákat mozgatniuk."}
 ,{c:"Jövő",t:"Kerekes vagy lánctalpas?",b:"Az utóbbi években sok hadsereg kerekes önjáró löveget (pl. Archer, Caesar, RCH 155) választott: gyorsabb közúton, olcsóbb fenntartani. A lánctalpas PzH 2000 előnye a terepjáró képesség, a páncélvédelem és a nagy lőszerjavadalmazás. A két típus kiegészíti egymást."}
 ,{c:"Lőszer",t:"A gránát anatómiája alulról felfelé",b:"Fenék (Boat Tail vagy Base Bleed egység), vezetőgyűrű, hengeres test, központosító váll (bourrelet), csúcsív (ogiva) és a gyújtófészek. A test acélból készül, belül a robbanóanyag. Szállításkor a gyújtófészekben emelőcsavar (lifting plug) van, a gyújtót csak a felhasználás előtt csavarják be."}
 ,{c:"Lőszer",t:"Emelőcsavar: a gránát „füle”",b:"A gyújtó nélküli gránát orrában egy menetes dugó ül, gyakran füllel vagy horoggal. Védi a gyújtófészek menetét és a robbanóanyagot a szennyeződéstől, és ennél fogva lehet a gránátot emelni. A gyújtó becsavarása előtt kell kivenni, és a fészket ellenőrizni."}
 ,{c:"Lőszer",t:"A központosító váll (bourrelet)",b:"A gránát testén a csúcsív alatt egy kissé vastagabb, simára munkált sáv. A csőben ez és a vezetőgyűrű vezeti a lövedéket, így az nem billeg, és pontosan a cső tengelyében hagyja el a torkolatot. Ha sérült, a pontosság romlik."}
 ,{c:"Lőszer",t:"NATO színkódok a lőszeren",b:"A NATO-ban a szín a rendeltetést mutatja. Olívzöld test sárga jelöléssel: repesz-romboló. Világoszöld: köd. Kék: gyakorló. A felirat (űrméret, típus, gyártási tétel) a testre van festve. A részletek nemzetenként eltérhetnek, a tananyag és a raktári jelölés az irányadó."}
 ,{c:"Lőszer",t:"Gyártási tétel (lot)",b:"Minden gránát és töltet gyártási tételszámot visel. Egy tételen belül a ballisztikai tulajdonságok szinte azonosak, ezért tűzfeladathoz lehetőleg egy tételből kell lőni. Ha a tétel változik, a tűzvezetésnek tudnia kell róla, mert a kezdősebesség kicsit eltérhet."}
 ,{c:"Lőszer",t:"Egyrészes, osztott és különálló töltés",b:"Egyrészes lőszernél a lövedék és a hüvely egy egységet alkot (pl. harckocsiágyú). Osztott töltésnél a lövedék és a hüvelyes töltet külön kerül a csőbe (sok keleti tarack). A PzH-nál különálló a gránát, a moduláris töltet és az indítóöltény: három külön elem."}
 ,{c:"Lőszer",t:"Egy-, két- és háromalapú lőpor",b:"Az egyalapú lőpor fő anyaga a nitrocellulóz. A kétalapúban nitroglicerin is van: erősebb, de jobban koptatja a csövet. A háromalapú nitroguanidint is tartalmaz: hűvösebb égésű, kisebb torkolattűzzel és kopással. A tüzérségi töltetek összetétele típusonként eltér."}
 ,{c:"Lőszer",t:"Miért nem robban, hanem ég a lőpor?",b:"A hajtótöltet gyorsan ég (deflagráció), nem detonál. Az égési gázok nyomása fokozatosan nő, és végig tolja a lövedéket a csőben. Ha detonálna, a lökéshullám szétvetné a csövet. A lőporszemcsék alakja (pl. csöves, lyukacsos) szabályozza, milyen ütemben fejlődjön a gáz."}
 ,{c:"Lőszer",t:"Lángcsökkentő a töltetben",b:"A torkolattüzet és a visszavillanást a töltethez adott sók (pl. kálium-szulfát) csökkentik. Éjjel a torkolattűz árulkodó, és a kilépő forró gázok utólag is begyulladhatnak. Ezért van, hogy egyes töltetek „hűvösebbek”, mint mások."}
 ,{c:"Lőszer",t:"Kopáscsökkentő adalékok",b:"Egyes töltetekben vékony bevonatréteg (például titán-dioxid és viasz keveréke) van a cső felőli oldalon. Égéskor ez hőszigetelő réteget képez a cső falán, így lassabban kopik a huzagolás. Kis anyag, sokat ér: a cső élettartama lövésszámban mérhető."}
 ,{c:"Lőszer",t:"Repeszhatás: nem mindegy, hogyan törik",b:"A korszerű repeszgránát testét úgy gyártják, hogy robbanáskor sok, közel azonos méretű repeszre essen szét. Túl nagy darabból kevés van, túl apró hamar lelassul. Az acél minősége és a hőkezelés ugyanúgy számít, mint a robbanóanyag mennyisége."}
 ,{c:"Lőszer",t:"SMArt 155: a célt kereső altöltet",b:"A német SMArt 155 gránát két altöltetet vet ki a célterület fölött. Ezek ejtőernyőn forogva lefelé pásztáznak radarral és infraérzékelővel, és ha harckocsit találnak, felülről lövik ki rá a lövedékformáló töltetet. A PzH 2000 rendszeresített lőszerei között is szerepel."}
 ,{c:"Lőszer",t:"Kazettás lőszer és az Oslói Egyezmény",b:"A kazettás gránát sok kis bombát szór szét, de ezek egy része nem robban fel, és évekig veszélyezteti a civileket. A 2008-as Oslói Egyezmény (Convention on Cluster Munitions) betiltja az ilyen lőszerek nagy részét. Sok állam csatlakozott, néhány nagyhatalom nem."}
 ,{c:"Lőszer",t:"M982 Excalibur kontra PGK",b:"Az Excalibur teljes, irányított lövedék: drága, de néhány méterre pontos. A PGK (Precision Guidance Kit) ezzel szemben egy gyújtó, amit sima gránátba csavarnak: kis kormányszárnyakkal GPS alapján korrigál. Olcsóbb, de kevésbé pontos. Mindkettő 155 mm-es."}
 ,{c:"Lőszer",t:"Copperhead: lézerrel vezetett gránát",b:"Az amerikai M712 Copperhead az 1980-as évek lézerirányítású 155 mm-es gránátja volt: egy előretolt megfigyelő lézerrel jelölte meg a harckocsit, a gránát arra vezérelte magát. A ködben és füstben viszont a lézerfolt eltűnhetett. A mai irányított lőszerek nagy része GPS-t használ."}
 ,{c:"Lőszer",t:"Gyújtófészek-szabvány",b:"A NATO 155 mm-es gránátjainak gyújtófészke szabványos méretű és menetű. Ezért ugyanabba a gránátba ütő-, idő-, közelségi vagy irányító gyújtó is csavarható. A keleti lőszerek gyújtói más szabványúak, a két rendszer elemei nem cserélhetők."}
 ,{c:"Lőszer",t:"Gyújtóbeállítás indukcióval",b:"Az elektronikus gyújtót a töltés előtt egy programozó állítja be érintés nélkül, tekercsen keresztül (indukcióval). Nem kell kulcs vagy csavarhúzó, és a beállítás gyors. A PzH-nál a töltés folyamatába építve is elvégezhető."}
 ,{c:"Lőszer",t:"Miért fontos a lőszer hőmérséklete?",b:"A lőpor égési sebessége függ a hőmérséklettől. Hideg töltettel kisebb a kezdősebesség, rövidebbre esik a lövés. Ezért a töltetet védeni kell a tűző naptól és a fagytól, és a tűzvezetés a töltet hőmérsékletével is számol."}
 ,{c:"Lőszer",t:"A lőszer is tud öregedni",b:"A lőpor stabilizátort tartalmaz, ami lassítja a kémiai bomlást. Évek alatt ez fogy, ezért a lőszereket rendszeresen vizsgálják. A rossz tárolás (hőség, nedvesség) gyorsítja az öregedést. A régi lőszer kezdősebessége is eltérhet."}
 ,{c:"Lőszer",t:"Vakgránát (blind) – ne nyúlj hozzá!",b:"A fel nem robbant gránát (UXO) életveszélyes: a gyújtó élesedett, de nem működött, és egy kis mozdulat is elindíthatja. Szabály: nem nyúlunk hozzá, megjelöljük, jelentjük, a tűzszerész dolga. A lőtereken ezért van tilos terület."}
 ,{c:"Ballisztika",t:"A külső ballisztika négy fő erője",b:"Repülés közben a lövedékre a gravitáció, a légellenállás, a pörgésből adódó giroszkópos és Magnus-hatás, valamint a szél hat. A tűzvezető számítógép ezeket modellezi a lőtáblák és a meteo-adatok alapján. A pontos lövés mindegyik figyelembevételén múlik."}
 ,{c:"Ballisztika",t:"Belső, átmeneti és külső ballisztika",b:"A belső ballisztika a csőben zajló folyamatokat vizsgálja (égés, nyomás, gyorsulás). Az átmeneti a torkolat környékét, ahol a gázok megelőzik a lövedéket. A külső ballisztika a repülést, a végballisztika pedig azt, mi történik becsapódáskor."}
 ,{c:"Ballisztika",t:"Mekkora nyomás van a csőben?",b:"Egy nagy teljesítményű 155 mm-es lövegben a lőporgázok nyomása lövéskor több ezer bar is lehet, ami több tonnás terhelés négyzetcentiméterenként. Ezt bírja ki a cső és a zár, ezredmásodpercek alatt, lövésről lövésre."}
 ,{c:"Ballisztika",t:"Milyen gyorsan pörög a gránát?",b:"A huzagolás csavarodása egy körbefordulás kb. 20 kaliberhosszon. 900 m/s körüli kezdősebességnél ez a torkolatnál másodpercenként kb. 290 fordulat, vagyis percenként mintegy 17 000. Ez a pörgés stabilizálja a lövedéket a repülés során."}
 ,{c:"Ballisztika",t:"Miért nem 45° a legnagyobb lőtávolság szöge?",b:"Légüres térben 45°-on lehetne a legmesszebbre lőni. A valóságban a magasban ritkább a levegő, ezért a nagy kezdősebességű lövedékek meredekebb pályán, a ritka légrétegben jutnak messzebb. A PzH legnagyobb lőtávolságú szöge ezért 45° fölött van."}
 ,{c:"Ballisztika",t:"Csúcsmagasság",b:"Nagy távolságra lőve a gránát pályája sok kilométer magasra emelkedik. Ezért a tüzérségnek egyeztetnie kell a légtérrel: saját repülőgépek, helikopterek és drónok repülési útvonala nem keresztezheti a lövedékek pályáját."}
 ,{c:"Ballisztika",t:"Hangsebesség felett",b:"A 155 mm-es gránát a röppálya nagy részén hangsebesség felett repül. Ezért a célnál előbb becsapódik, és csak utána hallani a lövés hangját. A becsapódás előtti süvítés is a lassuló, hangsebesség alá kerülő gránáthoz tartozik."}
 ,{c:"Ballisztika",t:"Hidegcső-hatás",b:"Az első lövés kissé eltérhet a többitől, mert a hideg, olajos cső másképp viselkedik, mint a már bemelegedett. A tűzvezetés ezt a „hidegcső” korrekcióval kezeli. A második-harmadik lövéstől a cső kiegyensúlyozottabb."}
 ,{c:"Ballisztika",t:"Mi a lőtábla?",b:"A lőtábla a löveg-, lőszer- és töltetkombinációhoz tartozó ballisztikai adatgyűjtemény: milyen szög milyen távolságot ad, mennyi a repülési idő, hogyan hat a szél és a hőmérséklet. Régen könyv volt, ma a tűzvezető számítógép tartalmazza."}
 ,{c:"Ballisztika",t:"Légsűrűség: magasság és hőmérséklet",b:"Melegben és magasan fekvő tüzelőállásban ritkább a levegő, kisebb a légellenállás, messzebbre megy a lövés. Hidegben és sűrű levegőben rövidebb. A meteo-üzenet ezeket a rétegenkénti értékeket adja meg a röppálya magasságáig."}
 ,{c:"Ballisztika",t:"A szél nem csak oldalra fúj",b:"A szembeszél rövidíti, a hátszél nyújtja a lövést, az oldalszél eltéríti. A nagy csúcsmagasság miatt a gránát olyan légrétegeken is áthalad, ahol egészen más irányú és erősségű szél fúj, mint a talajon."}
 ,{c:"Ballisztika",t:"Középponti becsapódás",b:"Több lövés becsapódási pontjainak átlaga a középponti becsapódás. A javítást ehhez viszonyítják, nem egy-egy kiugró lövéshez. Ezért a tüzérségi javítás statisztikai gondolkodás: a szórás természetes, a középpontot kell a célra hozni."}
 ,{c:"Ballisztika",t:"Végballisztika",b:"A végballisztika azt vizsgálja, mi történik a célnál: a gránát behatol, robban, repeszeket szór. A becsapódási szög, a sebesség és a gyújtó beállítása együtt határozza meg a hatást. Meredek pálya fedezék mögé, lapos pálya nyílt terepre hatásosabb."}
 ,{c:"Technika",t:"PzH 2000: a fő adatok",b:"Űrméret 155 mm, csőhossz 52 kaliber (kb. 8 m). Harci tömeg kb. 55–57 tonna. Kezelőszemélyzet 5 fő (csökkentett létszámmal kevesebb is). Lőszerjavadalmazás kb. 60 gránát és a hozzá tartozó töltetek. Pontos adatok: a tananyag szerint."}
 ,{c:"Technika",t:"A motor",b:"A PzH 2000-et egy kb. 1000 lóerős MTU dízelmotor hajtja, automata sebességváltóval. Közúton 60 km/h körüli sebességre képes, hatótávolsága több száz kilométer. A motor elöl van, így a torony és a lőszertér hátul elfér."}
 ,{c:"Technika",t:"Segédáramforrás",b:"A segédáramforrás (APU) a főmotor járatása nélkül is ellátja energiával a torony rendszereit. Ez csökkenti a zajt, a hőnyomot és az üzemanyag-fogyasztást várakozás közben, és kíméli a főmotort."}
 ,{c:"Technika",t:"3 lövés 10 mp alatt",b:"A PzH 2000 gyorstűz (burst) üzemben kb. 10 másodperc alatt három lövést tud leadni, rövid ideig ennél gyorsabb tűzgyorsasággal is. Tartós tűznél a cső melegedése miatt lassabb ütemet kell tartani."}
 ,{c:"Technika",t:"Félautomata és kézi töltés",b:"Ha az automatika meghibásodik, a löveg nem áll le: tartalék üzemmódban, kézi segítséggel is tölthető, csak lassabban. A kezelők ezt is gyakorolják, mert harcban a legrosszabb pillanatban szokott elromlani valami."}
 ,{c:"Technika",t:"Lőszer felvétele kívülről",b:"A PzH hátsó lőszerfeltöltő nyílásán át a lőszer kívülről vehető fel, akár szállítójárműről. A gránátok a toronyban forgótárba kerülnek. A gyors feltöltés legalább annyira fontos, mint a gyors lövés."}
 ,{c:"Technika",t:"Tűzvezető számítógép a fedélzeten",b:"A PzH saját ballisztikai számítógéppel rendelkezik. A célkoordinátákból, a saját helyéből, a meteo- és lőszeradatokból kiszámítja a lőelemeket, és a csövet automatikusan beirányozza. A kezelő a parancsot ellenőrzi és jóváhagyja."}
 ,{c:"Technika",t:"Kiegészítő tetőpáncél",b:"A torony tetejére kiegészítő páncélelemek szerelhetők a felülről érkező repeszek és kisebb bombák ellen. A tetővédelem a drónok korában különösen fontos lett."}
 ,{c:"Technika",t:"ABV-védelem",b:"A küzdőtér túlnyomásos szűrő-szellőző rendszerrel védhető atom-, biológiai és vegyi szennyeződés ellen. A túlnyomás miatt a szennyezett levegő nem szivárog be a réseken."}
 ,{c:"Technika",t:"Zárszerkezet",b:"A PzH zárja a moduláris töltethez és a külön indítóöltényhez készült. A zár lezárja a töltőűrt, a gyutacstárból automatikusan új indítóöltény kerül a helyére, és lövés után az elhasznált kirepül. A zár tömítése nélkül a gázok hátrafelé törnének ki."}
 ,{c:"Technika",t:"Lövegcső-élettartam",b:"A cső élettartamát egyenértékű teljes töltetes lövésszámban (EFC) mérik: a gyengébb töltet kevésbé, az erősebb jobban koptat. A kopás miatt csökken a kezdősebesség, amit a V0-mérés figyel. Elhasznált csövet cserélni kell."}
 ,{c:"Technika",t:"Csőbölcső és kiegyensúlyozó",b:"A hosszú, nehéz cső súlypontja előre esik. A kiegyensúlyozó (hidraulikus-pneumatikus) szerkezet ezt kompenzálja, hogy a magassági irányzás gyorsan és kis erővel menjen."}
 ,{c:"Történelem",t:"Az első lőporos ágyúk",b:"Az első európai lőporos ágyúk a 14. század elejéről ismertek; korai ábrázolásuk egy 1326-os angol kéziratban maradt fenn, amely egy váza alakú, nyilat kilövő fegyvert mutat. Kezdetben inkább ijesztettek, mint pusztítottak."}
 ,{c:"Történelem",t:"Konstantinápoly, 1453",b:"II. Mehmed szultán ostromágyúi döntötték le Konstantinápoly falait. A legnagyobb ágyút a hagyomány szerint egy Orbán nevű, magyar vagy erdélyi származású ágyúöntő készítette. A falak, amelyek ezer évig álltak, a tüzérség előtt elestek."}
 ,{c:"Történelem",t:"A huzagolt löveg forradalma",b:"A 19. század közepén terjedt el a huzagolt csövű löveg (pl. Armstrong, Krupp). A pörgő, hengeres-csúcsíves lövedék sokkal messzebbre és pontosabban repült, mint a gömbgolyó. Ez alapjaiban változtatta meg a tüzérséget."}
 ,{c:"Történelem",t:"Hátrasiklófék: a francia 75-ös titka",b:"A hidraulikus hátrasiklófék előtt az egész löveg hátraugrott minden lövéskor, újra kellett irányozni. A francia 1897-es 75 mm-es löveg fékje elnyelte a hátrasiklást, a löveg a helyén maradt, így percenként sokszor lehetett lőni."}
 ,{c:"Történelem",t:"Közvetett tűz az I. világháborúban",b:"Az I. világháborúban vált általánossá, hogy a löveg nem látja a célt: térkép, megfigyelő és telefonvonal alapján lő. Ekkor születtek a modern tűzvezetés alapjai: lőelemszámítás, belövés, hangmérés és fényképes légi felderítés."}
 ,{c:"Történelem",t:"Hangmérő felderítés",b:"Az I. világháborúban mikrofonsorokkal mérték, mikor ér el a lövés hangja a különböző pontokra, és ebből kiszámolták az ellenséges löveg helyét. A mai ellentüzérségi radar ugyanezt a feladatot oldja meg, sokkal gyorsabban."}
 ,{c:"Történelem",t:"Az önjáró löveg megszületése",b:"Az önjáró tüzérség a II. világháborúban terjedt el: a lövegeket harckocsi-alvázra szerelték, hogy lépést tartsanak a páncélos egységekkel. Ilyen volt a német Wespe és Hummel, az amerikai M7 Priest, vagy a szovjet SZU-sorozat."}
 ,{c:"Történelem",t:"„Lőj és tűnj el” (shoot and scoot)",b:"Az ellentüzérségi radar óta a löveg nem maradhat sokáig egy helyben. Lövés után azonnal állást kell változtatni, mielőtt visszalőnek. A PzH 2000 gyors beállása és saját navigációja pont erre készült."}
 ,{c:"Történelem",t:"A NATO 155 mm-es szabvány",b:"A hidegháború idején a NATO-tagok közös 155 mm-es űrméretben egyeztek meg a közepes tüzérség számára. A későbbi közös ballisztikai megállapodás (JBMoU) a 155/52-es csőhöz és a töltőűr térfogatához is közös szabványt adott, így a lőszerek cserélhetők."}
 ,{c:"Történelem",t:"A PzH 2000 születése",b:"A PzH 2000 egy félbemaradt nemzetközi lövegprogram után német fejlesztésként jött létre az 1980–90-es években, a Krauss-Maffei Wegmann és a Rheinmetall részvételével. Sorozatgyártása az 1990-es évek végén indult."}
 ,{c:"Legenda",t:"Királyi fegyvernem",b:"Az angol nyelvű hadseregekben a tüzérséget gyakran „King of Battle”-nek, a csaták királyának nevezik. A gyalogság a „Queen of Battle”. A tüzérek szerint a király dönt, a királynő meg végrehajtja."}
 ,{c:"Legenda",t:"„Ultima ratio regum”",b:"„A királyok végső érve” – XIV. Lajos francia király ezt a feliratot vésette ágyúira. A mondás azóta a tüzérség jelmondata lett: ahol a tárgyalás véget ér, ott a löveg kezd beszélni."}
 ,{c:"Legenda",t:"Frigyes és a lovas tüzérség",b:"II. Frigyes porosz király vezette be a lovas tüzérséget a 18. században: a könnyű lövegek kezelői is lovon ültek, így együtt tudtak mozogni a lovassággal. A tüzérség mozgékonysága azóta is döntő."}
 ,{c:"Legenda",t:"A „Long Tom”",b:"A dél-afrikai búr háborúban (1899–1902) a búrok 155 mm-es francia Creusot lövegei, a „Long Tom”-ok nagy hatótávolságukkal sok gondot okoztak a briteknek. A 155 mm-es űrméret francia gyökerei innen is látszanak."}
 ,{c:"Legenda",t:"Sztálingrád tüzérsége",b:"Az 1942-es sztálingrádi ellentámadást (Uránusz hadművelet) hatalmas tüzérségi előkészítés vezette be: a szovjetek több ezer löveget és aknavetőt vontak össze. A tüzérség napját azóta is november 19-én ünneplik Oroszországban."}
 ,{c:"Legenda",t:"A Falklandi háború tüzérei",b:"1982-ben a brit tüzérség könnyű 105 mm-es lövegekkel, helikopterrel mozgatva támogatta a gyalogságot a hegyes, sáros terepen. A lövegek egy része a végén szinte kifogyott a lőszerből – a lőszerutánpótlás ott is döntő volt."}
 ,{c:"Legenda",t:"Ukrajna: a lőszer a szűk keresztmetszet",b:"Az ukrajnai háború megmutatta, hogy a modern háborúban naponta több ezer tüzérségi lövést adnak le. A nyugati országok 155 mm-es lőszergyártása nem bírta a tempót, ezért világszerte új lőszergyárak épülnek."}
 ,{c:"Magyar vonatkozás",t:"Zrínyi II rohamtarack",b:"A 40/43M Zrínyi II magyar fejlesztésű rohamtarack volt a II. világháborúban: a Turán harckocsi alvázára épített, 105 mm-es tarackkal felszerelt, torony nélküli páncélos. Egyetlen fennmaradt példánya a moszkvai Kubinkai Páncélos Múzeumban látható."}
 ,{c:"Magyar vonatkozás",t:"Nimród: magyar önjáró légvédelmi gépágyú",b:"A 40M Nimród a svéd Landsverk L-60 alvázra épített, 40 mm-es Bofors gépágyúval felszerelt magyar önjáró löveg volt. Légvédelmi célra tervezték, de a keleti fronton páncélelhárításra is használták."}
 ,{c:"Magyar vonatkozás",t:"Diósgyőr és Csepel ágyúi",b:"A 20. század első felében Magyarországon is gyártottak lövegeket és lőszert: a Diósgyőri Vasgyár és a csepeli Weiss Manfréd művek fontos hadiipari központok voltak. A magyar hadiipar a háborúk után többször újjászületett."}
 ,{c:"Magyar vonatkozás",t:"A Ludovika és a tüzértisztképzés",b:"A Ludovika Akadémia 1872-től a honvédtisztképzés központja volt, a tüzértisztek képzésében is fontos szerepe volt. Ma a Nemzeti Közszolgálati Egyetem viseli a nevét, a tisztképzés hagyománya folytatódik."}
 ,{c:"Magyar vonatkozás",t:"Új lőszergyártás Magyarországon",b:"A Magyar Honvédség fejlesztésével párhuzamosan Magyarországon is épül hadiipar: a Rheinmetall Zalaegerszegen a Lynx gyalogsági harcjárművet gyártja, és Várpalotán lőszer- és robbanóanyag-gyártás épül. A pontos termékkör a bejelentésekben követhető."}
 ,{c:"Magyar vonatkozás",t:"Leopard 2A7HU: a szomszéd a 120-assal",b:"A Magyar Honvédség új harckocsija a Leopard 2A7HU, 120 mm-es Rheinmetall löveggel. A harckocsi és a PzH 2000 ugyanabból a német járműcsaládból jön, sok közös logisztikai elemmel."}
 ,{c:"Magyar vonatkozás",t:"Magyar tüzérnap",b:"A magyar tüzérek Szent Borbála napját (december 4.) tartják ünnepnek. A hagyományos borbálanapi rendezvényeken a régi tüzérhagyományokat ápolják. A pontos dátumot és szokásokat lásd a „Szent Borbála napja” kártyán."}
 ,{c:"Magyar vonatkozás",t:"1848–49: magyar honvédtüzérség",b:"A szabadságharcban a magyar honvédtüzérség szinte a semmiből jött létre, mégis a hadsereg egyik legerősebb fegyverneme lett. Ágyúkat öntöttek Erdélyben és az ország több pontján, a tüzéreket gyorsan képezték ki."}
 ,{c:"Magyar vonatkozás",t:"Rheinmetall és Magyarország",b:"A PzH 2000 és a Leopard 2 lőszerei és lövegcsövei a Rheinmetall-családhoz kötődnek. A magyar–német hadiipari együttműködés a 2010-es évek végétől sokat bővült, ezért a lőszer- és alkatrész-utánpótlás részben hazai lehet."}
 ,{c:"Rekord",t:"Leghosszabb élettartamú lőszer",b:"Az amerikai M1 105 mm-es repeszgránátot az 1930-as években rendszeresítették, és több évtizeden át, a mai napig gyártják különböző változatokban. Kevés haditechnikai eszköz bírja ennyi ideig."}
 ,{c:"Rekord",t:"Legtöbb ország egy önjáró lövegből",b:"A PzH 2000-et a 2020-as évek közepéig számos európai ország rendszeresítette, köztük Németország, Hollandia, Olaszország, Görögország, Litvánia, Horvátország, Magyarország és Ukrajna. A pontos lista folyamatosan bővül."}
 ,{c:"Rekord",t:"Legnagyobb önjáró löveg",b:"Az egyik legnagyobb harcban használt önjáró löveg a német Karl-Gerät (60 cm-es mozsár) volt a II. világháborúban. Lánctalpas, de olyan nehéz, hogy nagy távolságra vasúton szállították."}
 ,{c:"Rekord",t:"Leggyorsabb kezelőszemélyzet",b:"A tüzérségi versenyeken a kezelőszemélyzetek a riasztástól az első lövésig eltelt időben versenyeznek. A PzH 2000 automatikája miatt a menetből történő megállás után kb. egy percen belül képes az első lövésre."}
 ,{c:"Rekord",t:"Legmagasabb tüzelőállás",b:"A hegyi háborúkban (pl. az Isonzónál vagy a Himalájában) lövegeket több ezer méter magasra vittek fel szétszedve, öszvéren vagy kézzel. A ritka levegőben a lövedék messzebbre repül – a lőtábla ezt is tartalmazza."}
 ,{c:"Jövő",t:"Hálózatba kötött tüzérség",b:"A jövő tüzérsége egy nagy szenzorhálózat része: drón, radar, műhold és katona jelzi a célt, a rendszer automatikusan kiválasztja a legalkalmasabb tűzeszközt. Cél: percek helyett másodpercek a felderítéstől a lövésig."}
 ,{c:"Jövő",t:"Ellendrón-tüzérség",b:"Egyre nagyobb fenyegetés a lövegre a felülről támadó drón. Fejlesztés alatt állnak tetőpáncélok, zavaróberendezések, és olyan gyújtók, amelyekkel a tüzérség légi célok ellen is felléphet."}
 ,{c:"Jövő",t:"Hosszabb cső: 58 és 60 kaliber",b:"A nagyobb lőtávolság egyik útja a hosszabb cső: hosszabb ideig gyorsul benne a lövedék. A határt a cső tömege, hajlása és kopása szabja meg. Több ország kísérletezik 58–60 kaliberes csövekkel."}
 ,{c:"Jövő",t:"Új generációs töltetek",b:"Kutatások folynak új lőporokon, amelyek egyenletesebben és nagyobb energiával égnek, kevésbé koptatják a csövet, és a hőmérséklet kevésbé befolyásolja őket. A töltet fejlesztése olcsóbb, mint az egész löveg cseréje."}
 ,{c:"Jövő",t:"Nemzetközi közös lőszerraktár",b:"Az ukrajnai háború után az európai országok közösen rendelnek 155 mm-es lőszert, és egymás lőszerét is használni tudják. A közös szabvány (155/52, JBMoU) ezt a gyakorlatban is lehetővé teszi."}
 ,{c:"Tudásmorzsa",t:"Lövegparancsnok – a gép lelke",b:"A lövegparancsnok felel a kezelőszemélyzetért, a löveg állapotáért és a parancsok végrehajtásáért. Ő ellenőrzi az adatokat, a biztonsági előírásokat, és ő adja ki a tüzelési engedélyt. Jó parancsnok alatt a gép és a csapat is gyorsabb."}
 ,{c:"Tudásmorzsa",t:"Mi az a tűzfeladat?",b:"A tűzfeladat egy célra vonatkozó tüzérségi megbízás: a cél leírása, helye, a kívánt hatás és a lőszer. A tűzvezetés ebből lőelemeket számol, a löveg végrehajtja. A végén a megfigyelő jelenti az eredményt."}
 ,{c:"Tudásmorzsa",t:"Biztonsági szög (minimális magassági szög)",b:"A lövegnek figyelembe kell vennie a takaró tereptárgyakat (domb, fa, épület): ha túl lapos a pálya, a gránát nekik csapódhat. A minimális magassági szög biztosítja, hogy a pálya átjusson a fedőn."}
 ,{c:"Tudásmorzsa",t:"Mi a lőirány?",b:"A lőirány az a fő irány, amerre az üteg lőni készül. A lövegeket erre tájolják, az eltérést innen mérik vonásban. Ha nagyot fordul a feladat iránya, újra kell tájolni."}
 ,{c:"Tudásmorzsa",t:"Hogyan jelent a megfigyelő?",b:"A megfigyelő a becsapódást a célhoz viszonyítva jelenti: rövid vagy hosszú, és mennyit balra-jobbra. Ezt a tűzvezetés javításra számolja át. A jól megfogalmazott jelentés rövid, egyértelmű és ismételhető."}
 ,{c:"Tudásmorzsa",t:"Üteg, osztály, ezred",b:"A tüzérségi alapegység az üteg (több löveggel). Több üteg osztályt, több osztály ezredet alkot. A nagyobb egység több tűzeszközt tud egy célra összevonni – ez a tüzérség igazi ereje."}
 ,{c:"Tudásmorzsa",t:"Sorozatvető vs. csöves tüzérség",b:"A sorozatvető (rakéta-sorozatvető) rövid idő alatt nagy területre sok rakétát lő, de az utántöltés lassú. A csöves tüzérség lassabb, de olcsóbban és tartósan tud lőni. A kettő együtt a legerősebb."}
 ,{c:"Tudásmorzsa",t:"Mi az a tűzkész állapot?",b:"Tűzkész a löveg, ha a cső betöltve, a lőelemek beállítva, a biztonsági feltételek teljesülnek, és a parancsnok jelentette a készenlétet. Innen a „Tűz!” parancsra azonnal kiváltható a lövés."}
 ,{c:"Tudásmorzsa",t:"Miért kiabálnak a tüzérek?",b:"A lövés zaja miatt a parancsokat hangosan, rövid, szabványos szavakkal adják és ismétlik vissza. A visszaismétlés nem udvariasság, hanem biztonsági eljárás: így derül ki azonnal, ha valaki félreértette."}
 ,{c:"Tudásmorzsa",t:"Hallásvédelem",b:"A 155 mm-es lövés zaja a löveg mellett halláskárosító lehet, még a járművön belül is. Ezért a hallásvédő viselése kötelező. A tüzérek régi mondása: aki nem hord füldugót, az nyugdíjasként mindent kétszer kérdez."}
 ,{c:"Poén",t:"A tüzér és a gyalogos",b:"A gyalogos azt mondja: „Mi megyünk előre, ti meg csak lőtök hátulról.” A tüzér: „Pontosan. És azért mentek előre olyan bátran, mert mi lövünk hátulról.”"}
 ,{c:"Poén",t:"A térkép mindig igaz",b:"Fiatal tiszt: „Uram, a térkép szerint itt egy híd van.” Öreg tüzér: „Akkor ott híd van. Ha nincs, a valóság téved.” – Persze a valóságban a felderítés dönt, nem a térkép."}
 ,{c:"Poén",t:"A tüzér matekja",b:"A tüzérnek három szám kell a boldogsághoz: távolság, irány, töltet. A negyedik a menázs ideje, de az szigorúan titkos."}
 ,{c:"Poén",t:"Javítás: plusz száz",b:"Megfigyelő: „Rövid, plusz száz!” Tüzér: „Értem, plusz száz.” Megfigyelő: „Most hosszú, mínusz ötven!” Tüzér: „Látod, mondtam, hogy a cél mozog.” – A belövés lényege pont az, hogy a célt közrefogjuk."}
 ,{c:"Poén",t:"Hány tüzér kell egy villanykörtéhez?",b:"Öt. Egy becsavarja, egy jelenti, hogy be van csavarva, egy visszaismétli, egy felírja a naplóba, a lövegparancsnok pedig ellenőrzi, hogy jó irányba csavarták-e. Ez nem bürokrácia, ez biztonság!"}
 ,{c:"Poén",t:"A gránát nem kér bocsánatot",b:"Régi tüzérmondás: „A gránát nem tudja, ki kérte. Csak azt tudja, hová kell mennie.” Ezért ellenőrizzük a koordinátát háromszor."}
 ,{c:"Poén",t:"A legjobb ébresztő",b:"Kiképzésen az újonc panaszkodik: „Nem tudok aludni a lövésektől.” Öreg tüzér: „Pár hét, és nem tudsz majd aludni nélkülük.”"}
 ,{c:"Poén",t:"Medve az ütegben",b:"Miért jó a medve az üteg címerében? Mert erős, kitartó, és ha felébresztik, mindenki tudja, hogy baj lesz. Pont mint a löveg hajnali négykor."}
];
KIS=KIS.concat([{"c":"Tudásmorzsa","t":"Mit jelent a „kaliber” a csőhossznál?","b":"A csőhosszt a tüzérségben a belső átmérő (űrméret) többszörösében adják meg. Az L52 azt jelenti, hogy a cső 52-szer olyan hosszú, mint az űrmérete: 155 mm × 52 ≈ 8,06 m. A hosszabb csőben tovább gyorsul a lövedék, ezért nagyobb a kezdősebesség és a lőtávolság."},{"c":"Tudásmorzsa","t":"Mi a huzagolás?","b":"A cső belső falába vájt, csavarvonalban futó barázdák. A lövedék vezetőgyűrűje belenyomódik ezekbe, így a gránát kilövéskor forgásba jön. A forgás stabilizálja a röppályán, ezért nem bukdácsol, és pontosabban talál."},{"c":"Tudásmorzsa","t":"Mező és huzag","b":"A huzagolt cső belsejében a kiemelkedő részek a mezők, a mélyedések a huzagok. Az űrméretet a szemben lévő mezők között mérik. A vezetőgyűrű anyaga a huzagokba préselődik, ez tömít és forgat egyszerre."},{"c":"Tudásmorzsa","t":"Mi az a töltőűr?","b":"A cső hátsó, kibővített része, ahová a gránát mögé a hajtótöltet kerül. Itt ég el a lőpor, és itt alakul ki a legnagyobb gáznyomás. A töltőűr mérete határozza meg, mennyi töltet fér be, ezért a 155/52-es lövegeknek nagyobb a töltőűrük, mint a régi 39 kaliberes csöveknek."},{"c":"Tudásmorzsa","t":"Mi a különbség az irányzó és a lövegparancsnok között?","b":"A lövegparancsnok vezeti a kezelőszemélyzetet, felel a biztonságért és a tűzfeladat végrehajtásáért. Az irányzó állítja be a löveget a kapott lőelemekre (oldal- és magassági szög). Korszerű lövegnél a számítógép sokat átvesz, de a felelősség és az ellenőrzés emberi feladat marad."},{"c":"Tudásmorzsa","t":"Mit jelent az „ütegállás”?","b":"Az a terület, ahol az üteg lövegei tüzelőállást foglalnak. Korszerű önjáró tüzérségnél a lövegek gyakran szétszórva, egymástól távolabb állnak, és tüzelés után gyorsan elhagyják a helyet, hogy az ellenséges tüzérség ne találja el őket."},{"c":"Tudásmorzsa","t":"Mi a fedezőgerinc?","b":"A tüzelőállás és a cél között lévő legmagasabb terepakadály (domb, erdő, épület). A röppályának át kell haladnia felette. A tűzvezetés ezért figyeli a fedezőgerinc magasságát: ebből adódik a legkisebb megengedett csőemelkedés."},{"c":"Tudásmorzsa","t":"Mi a „tűzrajtaütés”?","b":"Rövid ideig tartó, meglepetésszerű, nagy tűzsűrűségű tűz egy célra. A cél az, hogy az ellenség ne tudjon fedezékbe vonulni. Az MRSI és a TOT eljárás éppen ezt szolgálja: sok gránát egyszerre érkezzen."},{"c":"Tudásmorzsa","t":"Zárótűz","b":"Előre kijelölt vonal mentén vezetett tűz, amely megakadályozza, hogy az ellenség áthaladjon rajta. Védelemben a saját állások elé tervezik, és kérésre azonnal kiváltható."},{"c":"Tudásmorzsa","t":"Pusztítás, lefogás, elnyomás","b":"A tüzérségi tűz hatását fokozatokban mérik. Elnyomásnál a cél ideiglenesen nem tud hatékonyan harcolni, lefogásnál tartósan kiesik, pusztításnál végleg harcképtelenné válik. Minél nagyobb a kívánt hatás, annál több lőszer kell."},{"c":"Tudásmorzsa","t":"Mi az a tűzterv?","b":"Előre elkészített terv arról, mely célokra, mikor, milyen lőszerrel és mennyi tüzet kell kiváltani. A célokat azonosítóval látják el, így harc közben elég a célszámot közölni, a lőelemek már készen vannak."},{"c":"Tudásmorzsa","t":"Előretolt megfigyelő","b":"A tüzérség „szeme” a harcoló csapatok között. Felderíti a célokat, meghatározza a koordinátáikat, kéri a tüzet, és jelenti a becsapódásokat. Nélküle a tüzérség csak térképre lőne."},{"c":"Tudásmorzsa","t":"Miért fontos a pontos idő?","b":"A korszerű tüzérségben a navigáció, a rádiók és a tűzvezetés mind pontos időhöz igazodik. Az MRSI- és TOT-lövéseknél tized másodpercek számítanak, ezért a rendszerek a műholdas navigáció nagyon pontos idejét is használják."},{"c":"Tudásmorzsa","t":"Mi a tájolás?","b":"Annak meghatározása, merre néz a löveg a földrajzi vagy hálózati északhoz képest. Tájolás nélkül hiába tudjuk a cél helyét, nem tudjuk, merre kell fordítani a csövet. A PzH ezt saját navigációs rendszerével végzi."},{"c":"Tudásmorzsa","t":"Mi az inerciális navigáció?","b":"Giroszkópok és gyorsulásmérők alapján számolja a jármű helyét és irányát, külső jel nélkül. Előnye, hogy nem zavarható úgy, mint a műholdas navigáció, hátránya, hogy idővel kicsit elcsúszik, ezért rendszeresen pontosítják."},{"c":"Tudásmorzsa","t":"Miért zavarják a GPS-t?","b":"A műholdjelek nagyon gyengék, ezért egy földi zavaró viszonylag könnyen elnyomja vagy meghamisítja őket. A korszerű fegyverrendszerek ezért kombinálják a műholdas és az inerciális navigációt, hogy zavarás alatt is működjenek."},{"c":"Tudásmorzsa","t":"Mi az oldalszög?","b":"A cső vízszintes iránya egy alapirányhoz képest, vonásban mérve. A tűzvezető számítógép kiszámolja, mennyit kell a lövegnek oldalra fordulnia, hogy a röppálya a cél felé mutasson, a szél és a deriváció hatását is beszámítva."},{"c":"Tudásmorzsa","t":"Miért vonás, és nem fok?","b":"Egy vonás (mil) körülbelül 1 métert jelent 1 km távolságban. Ez nagyon kényelmes a javításoknál: ha a becsapódás 3 km-en 30 méterrel balra esik, kb. 10 vonással kell jobbra javítani. A NATO-ban 6400 vonás a teljes kör."},{"c":"Tudásmorzsa","t":"Mi a lövésszám és miért számolják?","b":"Minden cső élettartama korlátozott. A kilőtt lövéseket – a töltet erősségével súlyozva – nyilvántartják, mert ebből becsülhető a csőkopás és az, mikor kell csövet cserélni vagy mérni."},{"c":"Tudásmorzsa","t":"Mi a csőmérés?","b":"A cső belső méreteit, főleg a huzagolás kopását mérik speciális eszközzel. A kopott cső kisebb kezdősebességet ad, ezt a tűzvezetésnek figyelembe kell vennie, különben a lövések rövidek lesznek."},{"c":"Tudásmorzsa","t":"Mi az ABV?","b":"Atom-, biológiai és vegyi (ma gyakran CBRN, vegyi, biológiai, radiológiai és nukleáris) fegyverek elleni védelem. A páncélozott járművekben túlnyomásos szűrőrendszer akadályozza meg, hogy szennyezett levegő jusson a küzdőtérbe."},{"c":"Tudásmorzsa","t":"Miért fontos a rejtés?","b":"A drónok és a felderítő radarok korában egy álló, nem álcázott löveg gyorsan célponttá válik. Az álcaháló, a hőálcázás és a gyors helyváltoztatás legalább annyira véd, mint a páncél."},{"c":"Tudásmorzsa","t":"Mi a hőkép-álcázás?","b":"A meleg motor, a kipufogó és a frissen lőtt cső messziről látszik hőkamerával. Speciális álcahálók és takarások csökkentik a hőfoltot, így a jármű beleolvad a környezetbe."},{"c":"Tudásmorzsa","t":"Mi az a lőszerjavadalmazás?","b":"Az a lőszermennyiség, amelyet egy löveg vagy alegység magával visz. A PzH 2000 60 gránátot tárol a fedélzetén, a hozzá tartozó töltetekkel, és kívülről gyorsan feltölthető."},{"c":"Tudásmorzsa","t":"Mit jelent a „hidegindítás”?","b":"Amikor a rendszert hosszabb állás után, lehűlt állapotban kapcsolják be. Hidegben a motor, az akkumulátorok és a hidraulika is lassabban ébred, ezért a felkészülésnél a fűtésnek és az előmelegítésnek is szerepe van."},{"c":"Lőszer","t":"Mi a különbség gránát és lövedék között?","b":"A lövedék minden, amit a cső kilő. A gránát olyan lövedék, amelyben hatóanyag (robbanóanyag, köd, világító töltet) van, és gyújtó működteti. A tüzérségi lövedékek többsége gránát."},{"c":"Lőszer","t":"Mi a TNT-egyenérték?","b":"A robbanóanyagok erejét gyakran a TNT-hez hasonlítják. A korszerű robbanóanyagok egy része erősebb a TNT-nél, más része érzéketlenebb, biztonságosabb. A gránát hatása azonban nem csak a robbanóanyagtól, hanem a repeszképződéstől is függ."},{"c":"Lőszer","t":"Mi a gyutacs?","b":"Kis, érzékeny gyújtóelem, amely ütésre vagy elektromos impulzusra lángot ad. A tüzérségben a gyutacs indítja a hajtótöltet égését, illetve a gyújtóban a robbanási láncot."},{"c":"Lőszer","t":"A robbanási lánc","b":"A gránátban a robbanás lépcsőzetesen terjed: az érzékeny gyutacs indítja az erősebb átvivő töltetet, az pedig a fő robbanótöltetet. A biztosító szerkezet ezt a láncot addig megszakítja, amíg a gránát ki nem repült a csőből."},{"c":"Lőszer","t":"Mi az élesedési távolság?","b":"Az a távolság a torkolat után, ahol a gyújtó már robbantásra kész állapotba kerül. Ez védi a kezelőket: a gránát nem robbanhat a cső közelében, még ha valamibe bele is ütközik."},{"c":"Lőszer","t":"Miért festik a lőszert?","b":"A festék véd a korrózió ellen, a színkód pedig jelzi a típust: a NATO-ban az olajzöld test sárga jelöléssel repesz-romboló, a kék gyakorló, a fehér sáv megvilágító. Így sötétben, sietve is kevesebb a tévedés."},{"c":"Lőszer","t":"Mit jelent a „HE” jelölés?","b":"High Explosive, vagyis repesz-romboló (nagy robbanóerejű) gránát. A NATO-jelölésekben gyakori még: SMK (köd), ILLUM (megvilágító), TP (gyakorló), BB (Base Bleed), RAP (rakéta-póthajtás)."},{"c":"Lőszer","t":"Mi az a fehérfoszfor?","b":"Levegőn magától meggyulladó anyag, amelyet régebben köd- és gyújtólövedékekben is használtak. Súlyos égési sérüléseket okoz, ezért alkalmazását a nemzetközi humanitárius jog korlátozza, és sok ország más ködképzőre tért át."},{"c":"Lőszer","t":"Mi a vörösfoszfor ködképző?","b":"Biztonságosabb ködképző anyag, mint a fehérfoszfor: lassabban ég, és kevésbé okoz égési sérülést. Sok korszerű ködgránát ilyen vagy más, nem foszfor alapú ködképzőt használ."},{"c":"Lőszer","t":"Infravörös megvilágító","b":"Olyan világító töltet, amely főleg infravörös fényt ad. Szabad szemmel alig látszik, de éjjellátóval a terep nappali világosságú lesz. A saját erők így látnak, a fejlett éjjellátóval nem rendelkező ellenség nem."},{"c":"Lőszer","t":"A gyakorló lőszer haszna","b":"A gyakorló gránát ballisztikailag megegyezik az éles gránáttal, de nincs benne repesz-romboló töltet, vagy csak jelzőtöltet van benne. Így a kezelők valósághűen gyakorolhatják a töltést és a lövést, olcsóbban és biztonságosabban."},{"c":"Lőszer","t":"Mi a jelzőtöltet?","b":"Kis töltet, amely becsapódáskor füstöt vagy villanást ad, hogy a megfigyelő lássa a becsapódás helyét. Gyakorló lőszereknél fontos, mert éles robbanás nélkül is ellenőrizhető a találat."},{"c":"Lőszer","t":"Miért nehéz a gránát szállítása?","b":"Egy 155 mm-es gránát kb. 43–47 kg, a töltetekkel együtt egy lövés jóval több. Egy napi intenzív tüzeléshez egy üteg tonnákban mérhető lőszert használ, ezért a lőszerutánpótlás a tüzérség egyik legnagyobb kihívása."},{"c":"Lőszer","t":"Raklap és konténer","b":"A lőszert szabványos raklapokon és konténerekben szállítják, így targoncával, darus teherautóval gyorsan mozgatható. A szabványosítás a NATO-ban azt is jelenti, hogy egy szövetséges lőszere is betölthető."},{"c":"Lőszer","t":"Lőszerszállítás biztonsága","b":"Lőszer szállításakor tilos a nyílt láng és a dohányzás a jármű közelében, a rakományt rögzíteni kell, a járművet jelölni. Rakodáskor a gránátot nem szabad ejteni vagy dobálni, a sérült darabot félre kell tenni és jelenteni."},{"c":"Lőszer","t":"Lőszer és nedvesség","b":"A nedvesség korrodálja a fémrészeket, és rontja a lőpor és a gyutacsok megbízhatóságát. Ezért a lőszert lezárt csomagolásban, szellőzött, száraz helyen tárolják, és a sérült csomagolást jelentik."},{"c":"Lőszer","t":"Mi az a lőszer-kompatibilitás?","b":"Két ország lőszere attól lesz közösen használható, hogy azonos a cső űrmérete, a töltőűr, a gyújtófészek és a töltetrendszer. Erre szolgálnak a NATO közös ballisztikai megállapodásai a 155 mm-es lövegekhez."},{"c":"Lőszer","t":"Kettős célú hagyományos lőszer (DPICM)","b":"Sok kis altöltetet szóró gránát, amelyek repesz- és páncéltörő hatást is kifejtenek. A fel nem robbant altöltetek miatt sok ország betiltotta (Oslói Egyezmény), mert a harc után is veszélyeztetik a civileket."},{"c":"Lőszer","t":"Lőszer-élettartam vizsgálat","b":"A raktározott lőszerből időnként mintát vesznek, és megvizsgálják vagy kilövik. Így derül ki, hogy a tétel még biztonságos és megbízható-e. A régi, romlott tételeket kivonják és megsemmisítik."},{"c":"Lőszer","t":"Miért kell a gyújtót külön tárolni?","b":"Sok rendszerben a gránátot gyújtó nélkül, védőkupakkal szállítják, a gyújtót külön csomagolják. Így a szállítás és tárolás biztonságosabb, és a gyújtótípust a feladathoz lehet választani."},{"c":"Ballisztika","t":"Mi a kezdősebesség?","b":"A lövedék sebessége a csőtorkolat elhagyásakor. A PzH 2000 legerősebb töltettel 900 m/s feletti kezdősebességet ér el. Minél nagyobb, annál messzebb jut a gránát és annál rövidebb a repülési idő."},{"c":"Ballisztika","t":"Miért esik a gránát?","b":"Amint elhagyja a csövet, a gravitáció lefelé húzza, a légellenállás pedig lassítja. Ezért a röppálya nem egyenes, hanem ív. A cső emelésével ezt az esést kompenzálják: minél messzebb a cél, annál jobban fel kell emelni."},{"c":"Ballisztika","t":"Lapos és meredek röppálya","b":"Kis csőemelkedésnél a röppálya lapos, a repülési idő rövid. Nagy emelkedésnél (meredek, felső szögcsoport) a gránát magasra száll és szinte felülről esik be. Ez jó a fedezék mögötti célokra, de a repülési idő hosszabb."},{"c":"Ballisztika","t":"Mi a légellenállási tényező?","b":"Szám, amely megmutatja, mennyire áramvonalas a lövedék. Az orr formája, a fenék kialakítása és a felület simasága mind befolyásolja. Egy kis javítás is kilométerekkel növelheti a lőtávolságot."},{"c":"Ballisztika","t":"Mi a ballisztikus együttható?","b":"A lövedék tömegét, átmérőjét és formáját összefoglaló érték: azt mutatja, mennyire tartja meg a sebességét repülés közben. A nehéz, karcsú, áramvonalas lövedék messzebbre jut ugyanazzal a kezdősebességgel."},{"c":"Ballisztika","t":"Mi a Magnus-hatás?","b":"A forgó test a légáramlásban oldalirányú erőt kap: ez a Magnus-hatás. A pörgő focilabda is emiatt csavarodik. A tüzérségi gránátnál ez – a pörgéssel és a légellenállással együtt – hozzájárul az oldalra sodródáshoz (derivációhoz)."},{"c":"Ballisztika","t":"Mi a giroszkópos stabilitás?","b":"A gyorsan forgó test megtartja a tengelye irányát, mint a pörgettyű. A gránát ezért nem fordul át repülés közben. Ha túl lassan pörög, bukdácsol, ha túl gyorsan, nem tudja követni a röppálya ívét, és „farral” érkezhet."},{"c":"Ballisztika","t":"Mi a precesszió?","b":"A forgó gránát tengelye lassan körbeleng a röppálya érintője körül, mint a megbillent pörgettyű. Ez a mozgás normális, és a jól tervezett lövedéknél csillapodik, nem rontja a találati pontosságot."},{"c":"Ballisztika","t":"Miért lassul a gránát a pálya tetején?","b":"Felfelé a gravitáció is lassítja a függőleges mozgást, a légellenállás pedig az egész sebességet. A csúcsponton a gránát a leglassabb, utána lefelé újra gyorsul, de a légellenállás miatt kisebb sebességgel érkezik, mint amivel kilőtték."},{"c":"Ballisztika","t":"Becsapódási szög","b":"Az a szög, amelyben a gránát a talajba érkezik. Meredek becsapódásnál a repeszek egyenletesebben szóródnak körbe, lapos becsapódásnál a gránát könnyebben lepattan vagy a talajba fúródik. A gyújtó és a röppálya megválasztása ezért összefügg."},{"c":"Ballisztika","t":"Miért más a lövés hegyen?","b":"Magasabban ritkább a levegő, kisebb a légellenállás, ezért ugyanazzal a töltettel messzebbre jut a gránát. A tűzvezetésnek a löveg és a cél magasságkülönbségét is számolnia kell, mert a cél magasabban vagy mélyebben fekhet."},{"c":"Ballisztika","t":"Páratartalom és lövés","b":"A párás levegő valamivel kisebb sűrűségű, mint a száraz, így hatása a lőtávolságra csekély, de a meteoadatokban szerepel. Ennél sokkal nagyobb hatású a hőmérséklet, a légnyomás és a szél."},{"c":"Ballisztika","t":"Miért kell a lőszer tömegét figyelni?","b":"Két gránát tömege között gyártási okból kis eltérés lehet. A nehezebb gránát kisebb kezdősebességgel indul, ezért a lőszer tömegosztályát is beírják a tűzvezetésbe, hogy a lövések ne szóródjanak feleslegesen."},{"c":"Ballisztika","t":"Mi a lőtávolság-tartomány?","b":"Minden töltetnek és szögcsoportnak van egy legkisebb és legnagyobb lőtávolsága. Közelre kis töltettel és meredek pályával, messzire nagy töltettel lőnek. A tűzvezető számítógép választja ki a cél távolságához legjobban illő kombinációt."},{"c":"Ballisztika","t":"Miért lő rövidre a hideg lőpor?","b":"A hideg lőpor lassabban ég, kisebb a gáznyomás, ezért kisebb a kezdősebesség is. Ez néhány fokos eltérésnél is több tíz méteres hibát okozhat nagy távolságon. Ezért mérik és viszik be a töltet hőmérsékletét."},{"c":"Ballisztika","t":"Hogyan számol a ballisztikai számítógép?","b":"Lépésről lépésre, apró időszeletekben kiszámolja a gránát mozgását a légkörben a gravitáció, a légellenállás, a szél, a forgás és a Föld forgása figyelembevételével. Az eredmény a csőre beállítandó oldal- és magassági szög."},{"c":"Ballisztika","t":"Mi a NATO közös ballisztikai kernelje?","b":"A NATO-országok egy közösen fejlesztett és ellenőrzött ballisztikai számítómagot használnak a tűzvezetésben. Így ugyanarra a célra minden szövetséges rendszer ugyanazt a lőelemet számolja, és a lőszer is közösen használható."},{"c":"Ballisztika","t":"Miért nem lehet a végtelenségig növelni a töltetet?","b":"A nagyobb töltet nagyobb nyomást és hőt jelent: gyorsabb a csőkopás, nagyobb a terhelés a záron és a hátrasiklón. Egy határ felett a cső élettartama aránytalanul csökken, ezért a lőtávolságot inkább a lövedék formájával és póthajtással növelik."},{"c":"Ballisztika","t":"Lövedéksebesség és repesz","b":"A becsapódó gránát repeszei a robbanás energiájából nagy sebességre gyorsulnak. A repeszek hatása a távolsággal gyorsan csökken, mert a kis, szabálytalan darabokat a levegő erősen fékezi."},{"c":"Ballisztika","t":"Mi a lövéshang?","b":"A torkolati robbanás és a hangsebesség felett repülő lövedék lökéshulláma együtt adja. Mivel a gránát gyorsabb a hangnál, a becsapódás közelében előbb ér oda, mint a lövés hangja – ezért a becsapódást gyakran előbb lehet hallani, mint a lövést."},{"c":"Technika","t":"Mi a lánctalp előnye?","b":"A lánctalp nagy felületen osztja el a jármű tömegét, ezért kisebb a talajnyomás, és puha, sáros terepen is halad. Az önjáró tüzérségnél a lánctalpas jármű jól követi a harckocsikat terepen."},{"c":"Technika","t":"Torziós rugózás","b":"Sok lánctalpas jármű futógörgőit torziós rudak rugózzák: a rúd elcsavarodik, amikor a görgő felfelé mozdul. Egyszerű, megbízható megoldás, és a rudak a jármű padlója alatt kevés helyet foglalnak."},{"c":"Technika","t":"Mi a lánctalp-feszítés?","b":"A lánctalpnak megfelelően feszesnek kell lennie: a túl laza lánctalp lecsúszhat a görgőkről, a túl feszes gyorsan kopik és erőt vesz el. A feszítést a feszítőkerék helyzetével állítják, és rendszeresen ellenőrzik."},{"c":"Technika","t":"Mi a hajtókerék?","b":"A lánctalpat meghajtó fogas kerék. A PzH 2000-nél – a motor elöl elhelyezése miatt – elöl található. A fogai kapcsolódnak a lánctalp tagjaihoz, és így viszik át a motor erejét a talajra."},{"c":"Technika","t":"Mi a gumipapucs a lánctalpon?","b":"A lánctalptagokra szerelt gumibetét. Úton kíméli a burkolatot és csökkenti a zajt és a rezgést. Terepen kopik, ezért cserélhető. Sok országban szilárd úton csak gumipapuccsal szabad közlekedni."},{"c":"Technika","t":"Hidraulika a toronyban","b":"A torony és a cső mozgatását sok lövegnél elektromos vagy hidraulikus hajtás végzi. A korszerű rendszerek egyre inkább elektromosak, mert csendesebbek, kevésbé tűzveszélyesek, és könnyebb őket pontosan vezérelni."},{"c":"Technika","t":"Mi a csőrögzítő?","b":"Menet közben a csövet egy támasz rögzíti, hogy a rázkódás ne terhelje az irányzó mechanizmust. Tüzelés előtt ki kell oldani, menet előtt vissza kell tenni. Ha elmarad, a jármű vagy a cső is megsérülhet."},{"c":"Technika","t":"Miért van kamera a vezetőnél?","b":"A páncélozott jármű vezetője csak periszkópokon át lát ki. A hátrameneti kamera és a hőkamera segít, hogy szűk helyen, éjjel vagy füstben is biztonságosan mozogjon a jármű."},{"c":"Technika","t":"Mi a periszkóp?","b":"Tükrös vagy prizmás optikai eszköz, amellyel a páncél mögül biztonságosan lehet kilátni. A lövedékálló üveg és a megtört optikai út miatt egy találat sem jut be a küzdőtérbe."},{"c":"Technika","t":"Mi a túlnyomásos szűrőberendezés?","b":"A küzdőtérbe szűrt levegőt fúj, így bent kicsit nagyobb a nyomás, mint kint. Ha egy rés nyílik, a levegő kifelé áramlik, a szennyezett külső levegő nem jut be. Ez az ABV-védelem alapja."},{"c":"Technika","t":"Klíma a páncélban","b":"Zárt páncélozott járműben a motor, az elektronika és a lövések hője gyorsan felhevíti a levegőt. A klímaberendezés nemcsak kényelmi kérdés: a túl meleg küzdőtérben a kezelők hamarabb kifáradnak, a gépek hamarabb meghibásodnak."},{"c":"Technika","t":"Miért fontos az akkumulátor?","b":"A korszerű lövegben a számítógép, a navigáció, a rádiók és sok mozgató elektromos. Ha a motor áll, az akkumulátorok vagy a segédáramforrás adják az áramot. Hidegben az akkumulátor kapacitása csökken, ezért a fűtésük is fontos."},{"c":"Technika","t":"Mi a tűzoltó berendezés szerepe?","b":"A páncélozott járművekben automatikus tűzoltó rendszer figyeli a motorteret és a küzdőteret. Tűz esetén másodpercek alatt elárasztja az adott teret oltóanyaggal, mielőtt a tűz átterjedne a lőszerre vagy az üzemanyagra."},{"c":"Technika","t":"Miért kell bemelegíteni a hidraulikát?","b":"Hidegben az olaj sűrűbb, lassabban áramlik, a mozgások lassabbak és nagyobb a terhelés. Bemelegítés után a rendszer pontosabban és kíméletesebben dolgozik."},{"c":"Technika","t":"Mi a lövegpajzs?","b":"Régi vontatott lövegeken acéllemez, amely a kezelőket védi a kézifegyver-tűztől és a repeszektől. Az önjáró lövegeknél ezt a teljesen zárt páncéltorony váltotta fel."},{"c":"Technika","t":"Mi a hátrasikló-fék?","b":"Lövéskor a cső hátrafelé mozdul. A hátrasikló-fék (rendszerint hidraulikus) ezt az energiát elnyeli, a helyretoló pedig visszaviszi a csövet. Enélkül az egész jármű megugrana minden lövésnél."},{"c":"Technika","t":"Mi a gáztömítés a zárnál?","b":"A zárnak lövéskor tökéletesen kell tömítenie, különben a forró lőporgáz hátrafelé szökne. Hüvelyes lőszernél a kitáguló hüvely tömít, a moduláris töltetnél a zár saját tömítőeleme végzi ezt."},{"c":"Technika","t":"Ékzár és csavarzár","b":"Az ékzár oldalra vagy lefelé csúszó ékkel zárja a csövet, gyors és automatizálható. A csavarzár menetes elemmel zár, régebbi nehézlövegeken gyakori. A PzH 2000 ékzárat használ."},{"c":"Technika","t":"Mi a lövegtorony forgáskoszorúja?","b":"Nagy átmérőjű csapágy, amelyen a torony elfordul. A torony teljes tömege ezen nyugszik, ezért tisztán kell tartani, és rendszeresen kenni. Sérülése esetén a torony beragadhat."},{"c":"Technika","t":"Mi a vészleállító?","b":"Piros gomb, amellyel bármelyik kezelő azonnal leállíthatja a mozgó mechanizmusokat. Ha valaki rossz helyen van, vagy veszély látszik, nem kell parancsra várni: a vészleállítót meg kell nyomni."},{"c":"Technika","t":"Miért kell a lövegnek nyugodtan állnia?","b":"Lövéskor nagy erők hatnak a járműre. Ha a talaj puha vagy lejtős, a jármű elmozdulhat, és a következő lövés pontatlan lesz. A korszerű rendszerek a helyzetváltozást érzékelik és korrigálják, de a jó állásválasztás továbbra is fontos."},{"c":"Technika","t":"Mi a harcjármű-vezető kijelzője?","b":"A vezető előtt lévő képernyő mutatja a jármű állapotát, a navigációs adatokat és sok helyen a kamerák képét. Ezzel a vezető úgy is tudja követni az útvonalat, hogy nem kell kihajolnia a nyíláson."},{"c":"Technika","t":"Miért fontos a kenés?","b":"A mozgó alkatrészek – zár, forgáskoszorú, futómű – kenés nélkül gyorsan kopnak és beragadnak. A karbantartási utasítás pontosan előírja, hová, milyen kenőanyag és milyen gyakran kell."},{"c":"Technika","t":"Mi a napi karbantartás?","b":"Minden használat előtt és után rövid ellenőrzés: folyadékszintek, lánctalp, világítás, rögzítések, szivárgás, rádió. Ez kevés idő, de a hibák nagy részét még időben kiszűri."},{"c":"Legenda","t":"A brit 25 fontos","b":"A brit 25 fontos löveg-tarack a második világháború egyik legsokoldalúbb tüzérségi eszköze volt: könnyű, mozgékony, tarackként és páncéltörőként is használták. Sok ország évtizedekig rendszerben tartotta."},{"c":"Legenda","t":"A német 88-as","b":"Eredetileg légvédelmi ágyú volt, de nagy kezdősebessége miatt a második világháborúban félelmetes páncéltörő fegyverré vált. Jó példa arra, hogy egy löveget az eredeti céljától eltérően is sikeresen lehet használni."},{"c":"Legenda","t":"A Katyusa hangja","b":"A szovjet sorozatvetők jellegzetes, süvítő hangját a német katonák orgonához hasonlították. A tömeges rakétasortűz lélektani hatása szinte akkora volt, mint a pusztító."},{"c":"Legenda","t":"Az M777: titánból a könnyebb lövegért","b":"A 155 mm-es amerikai–brit vontatott tarack sok titán alkatrészt tartalmaz, ezért szokatlanul könnyű: helikopterrel is szállítható. Ukrajnában és Afganisztánban is széles körben használták."},{"c":"Legenda","t":"A CAESAR: teherautóra szerelt löveg","b":"A francia 155 mm-es löveg egy terepjáró teherautó platóján áll. Gyorsan települ, lő, és máris indul tovább. Jó példa arra, hogy a mozgékonyság a páncélvédettséget is részben pótolhatja."},{"c":"Legenda","t":"A szovjet 2Sz19 Msta-Sz","b":"A PzH 2000 keleti kortársa: 152 mm-es önjáró tarack, nagy toronnyal és automatizált töltéssel. Az űrméret eltérése miatt lőszere nem cserélhető a NATO 155 mm-es lőszerével."},{"c":"Legenda","t":"A K9 Thunder","b":"Dél-koreai 155/52-es önjáró löveg, amelyet sok ország vásárolt, köztük több NATO-tag is. A PzH 2000-hez hasonló teljesítményt kínál, és gyakran ugyanazokban a versenyeztetésekben indulnak."},{"c":"Legenda","t":"Az Archer: kerekeken, emberek nélkül a toronyban","b":"A svéd Archer 155 mm-es löveg egy terepjáró alvázra épül, a teljes töltés automatikus, a kezelők a páncélozott fülkéből vezérlik. Perceken belül tüzelőállást foglal és el is hagyja."},{"c":"Legenda","t":"A Paladin","b":"Az amerikai M109 önjáró tarack családja több mint fél évszázada szolgál, folyamatos korszerűsítéssel. A legújabb változatok hosszabb csövet és fejlett tűzvezetést kaptak."},{"c":"Legenda","t":"A Zuzana","b":"Szlovák kerekes önjáró löveg, amely egy terepjáró teherautóra épül. Eredetileg 152 mm-es volt, a későbbi változatok már NATO 155 mm-es csövet kaptak."},{"c":"Legenda","t":"Ubique – mindenütt","b":"A brit királyi tüzérség (Royal Artillery) jelmondata az „Ubique”, azaz „mindenütt”. Azért kapták, mert a tüzérek szinte minden csatában ott voltak, ezért nem egyes csaták nevét viselik a zászlaikon, hanem ezt az egy szót."},{"c":"Legenda","t":"Néry, 1914","b":"Az első világháború elején egy brit lovas tüzérüteg meglepetésszerű német támadásba futott. A kezelők egyetlen még működő lövegükkel addig tüzeltek, amíg segítség nem érkezett. A kitartásukért több Viktória-keresztet is kaptak."},{"c":"Legenda","t":"Knox és a nemes ágyúszállítmány","b":"1775–76 telén Henry Knox amerikai tiszt több tucat ágyút szállíttatott szánokon, havas hegyeken át egy elfoglalt erődből Boston alá. Az ágyúk megjelenése a város feletti magaslaton kényszerítette távozásra a brit csapatokat."},{"c":"Legenda","t":"Molly Pitcher legendája","b":"Az amerikai függetlenségi háború legendája szerint egy katonafeleség vizet hordott a tüzéreknek, majd amikor a férje kidőlt, átvette a helyét a lövegnél. A történet több valós asszony alakjából állhatott össze, és a tüzérség egyik ismert legendája lett."},{"c":"Legenda","t":"Anzio Annie","b":"A német K5 típusú, sínen mozgó 28 cm-es ágyúk egyike, amely 1944-ben az olaszországi anziói hídfőt lőtte nagy távolságról. Napközben alagútban rejtőzött, csak tüzelni gördült ki – a rejtés már akkor életmentő volt."},{"c":"Legenda","t":"A V-3 „szuperágyú”","b":"A második világháborús német terv egy több mint száz méter hosszú, oldalt elhelyezett segédtöltetekkel gyorsító cső volt, amely Londont lőtte volna. A szövetséges bombázások és a műszaki gondok miatt a terv nem valósult meg eredeti formájában."},{"c":"Legenda","t":"Karl, az óriásmozsár","b":"A második világháborús német önjáró mozsárcsalád 60 cm-es lövedékeket lőtt erődök ellen. Hatalmas, lassú jármű volt, saját lőszerszállító és daru kísérte. A tüzérségi gigantománia egyik példája."},{"c":"Legenda","t":"Gerald Bull és a Babilon-terv","b":"A kanadai mérnök egész életében óriás lövegekről álmodott, a nagy hatótávú lövedékeiből a mai Base Bleed lőszerek is merítettek. A Babilon-szuperágyú terve befejezetlen maradt, Bull 1990-ben merénylet áldozata lett."},{"c":"Legenda","t":"Finn tüzérek a téli háborúban","b":"1939–40-ben a finn tüzérségnek kevés lövege és lőszere volt, ezért nagyon pontos, előre tervezett tüzekkel takarékoskodtak. A precíz tűzvezetés részben pótolta a mennyiségi hátrányt."},{"c":"Legenda","t":"Borogyino, 1812","b":"A borogyinói csatában (1812) mindkét fél több száz löveget vetett be, és a nagy ágyúütegek egész napos párbaja óriási veszteségeket okozott. A napóleoni háborúkban a tüzérség vált a csatatér döntő erejévé."},{"c":"Történelem","t":"A lőpor születése","b":"A lőport a hagyomány szerint Kínában fedezték fel, eredetileg nem fegyverként. A salétrom, kén és faszén keveréke a 13–14. században jutott el Európába, ahol hamarosan megjelentek az első lőporos ágyúk."},{"c":"Történelem","t":"Huszita szekérvár és tarackok","b":"A 15. századi cseh huszita hadsereg szekerekből épített mozgó erődöt, a szekerek közé könnyű lövegeket állított. Az egyik ilyen fegyver neve (houfnice) adta később a „tarack” jelentésű szót több nyelvben."},{"c":"Történelem","t":"Gusztáv Adolf ezredágyúi","b":"A 17. századi svéd király könnyű, gyalogsággal együtt mozgó ágyúkat vezetett be. A tüzérség így nemcsak ostromra és nyitott csatára volt jó, hanem közvetlenül támogatta a harcoló gyalogságot."},{"c":"Történelem","t":"Vauban csillagerődjei","b":"A 17. századi francia hadmérnök a tüzérség ellen tervezett alacsony, vastag falú, csillag alakú erődöket. A bástyákról a védők oldalba lőhették a támadókat. Ez a forma egész Európában elterjedt, Magyarországon is."},{"c":"Történelem","t":"Paixhans robbanógránátja","b":"Az 1820-as években a francia Paixhans tábornok lapos röppályán kilőhető robbanó lövedékeket vezetett be a hajóágyúkhoz. A fa hadihajók ellen pusztító hatásuk volt, és felgyorsították a páncélos hajók megjelenését."},{"c":"Történelem","t":"A krími háború ostromtüzérsége","b":"Szevasztopol ostromában (1854–55) hónapokig tartó tüzérségi párbaj folyt. A hadjárat megmutatta, mennyire fontos a lőszerutánpótlás, és ekkor kezdtek a korszerű haditudósítások is beszámolni a tüzérség munkájáról."},{"c":"Történelem","t":"Az amerikai polgárháború huzagolt lövegei","b":"1861–65-ben a huzagolt csövű ágyúk pontosabbak és messzebbre hordók voltak, mint a sima csövűek. Az erődfalakat könnyebben rombolták, ami az erődítéstechnika gyors átalakulásához vezetett."},{"c":"Történelem","t":"A Krupp-acél","b":"A német Krupp-cég öntött acél ágyúi a 19. század második felében forradalmasították a tüzérséget. Az 1870–71-es porosz–francia háborúban az acél, hátultöltős lövegek nagy fölényt adtak a porosz tüzérségnek."},{"c":"Történelem","t":"A füstmentes lőpor","b":"Az 1880-as években francia vegyészek kifejlesztették a nitrocellulóz alapú, füstmentes lőport. Erősebb volt a fekete lőpornál, és nem takarta el a csatateret sűrű füsttel – a tüzérség rejtve maradhatott."},{"c":"Történelem","t":"Port Arthur, 1904","b":"Az orosz–japán háborúban a japánok nehéz tarackokkal lőtték a kikötő erődjeit és a bent álló hajókat. A közvetett tűz és a nehéztüzérség ostromban betöltött szerepe itt már előrevetítette az első világháborút."},{"c":"Történelem","t":"Gázgránátok az első világháborúban","b":"A háború alatt mérges gázzal töltött tüzérségi gránátokat is alkalmaztak. A borzalmas következmények miatt a vegyi fegyverek használatát később nemzetközi egyezmények tiltották, ma a Vegyifegyver-tilalmi Egyezmény az alapja."},{"c":"Történelem","t":"Kurszk, 1943: ellenelőkészítés","b":"A kurszki csata kezdetén a szovjet tüzérség a várható német támadás előtt nyitott tüzet a gyülekező csapatokra. Ez az ellenelőkészítés megzavarta a támadás időzítését – jó példa a felderítés és a tüzérség együttműködésére."},{"c":"Történelem","t":"Tűzbázisok Vietnamban","b":"A vietnami háborúban a lövegek megerősített dombtetőkön, úgynevezett tűzbázisokon álltak, ahonnan körkörösen tudták támogatni a környéken harcoló gyalogságot. A lövegeket és a lőszert gyakran helikopter vitte fel."},{"c":"Történelem","t":"Az iráni–iraki háború tüzérsége","b":"Az 1980–88-as háborúban mindkét fél hatalmas mennyiségű tüzérségi lőszert használt, a front hosszú szakaszokon állóháborúvá merevedett. A háború sok szempontból az első világháborús lövészárok-harcokra emlékeztetett."},{"c":"Történelem","t":"Öbölháború, 1991: a sorozatvetők","b":"A szövetséges csapatok a rakéta-sorozatvetőket és az ellentüzérségi radarokat együtt alkalmazták: az ellenséges ütegek lövéseit a radar bemérte, és percek alatt visszalőttek. Ez az eljárás azóta a modern tüzérség alapja."},{"c":"Történelem","t":"A digitális tűzvezetés kora","b":"Az ezredfordulótól a tűzkérések, a célkoordináták és a lőelemek egyre inkább digitális üzenetként futnak a megfigyelőtől a lövegig. Így percekről másodpercekre rövidült az idő a cél felderítése és az első lövés között."},{"c":"Történelem","t":"Wagram, 1809: a nagy üteg","b":"Napóleon a wagrami csatában sok tucat löveget vont össze egyetlen hatalmas ütegbe, és egy pontra koncentrált tüzével tört rést az ellenséges vonalon. A tűz összpontosítása azóta is a tüzérség alapelve."},{"c":"Történelem","t":"Crécy, 1346: az első ágyúk egyike","b":"A krónikák szerint az angol hadsereg már a crécyi csatában használt kezdetleges lőporos fegyvereket. Hatásuk inkább lélektani volt, mint pusztító, de a változás elindult."},{"c":"Történelem","t":"Koreai háború: lőszerfogyasztás","b":"Az 1950–53-as háborúban a frontvonal hosszú időre megmerevedett, és a tüzérség óriási lőszermennyiséget használt fel. A lőszergyártás és -szállítás a hadviselés egyik kulcskérdésévé vált."},{"c":"Történelem","t":"Az első lövegkocsi","b":"A korai ágyúkat fakeretekre szerelték, és nehéz volt mozgatni őket. A kerekes lövegtalp és a mellső fogat (a lövegkocsi elé kapcsolt kétkerekű kocsi) tette lehetővé, hogy a tüzérség a hadsereggel együtt menetelhessen."},{"c":"Magyar vonatkozás","t":"Neumann János és a lőtáblák","b":"A budapesti születésű matematikus a második világháború alatt az amerikai hadsereg ballisztikai kutatásaiban is dolgozott. Az ENIAC, az egyik első elektronikus számítógép, éppen lőtáblák számítására épült, Neumann pedig a gépek logikájának egyik megalkotója lett."},{"c":"Magyar vonatkozás","t":"Kármán Tódor, a légáramlás tudósa","b":"A budapesti születésű mérnök a hangsebesség feletti áramlás és a rakétatechnika egyik úttörője volt az Egyesült Államokban. Kutatásai a lövedékek és rakéták áramlástanát is megalapozták."},{"c":"Magyar vonatkozás","t":"Zrínyi Miklós, a hadtudós","b":"A 17. századi költő és hadvezér nemcsak harcolt, hanem hadtudományi műveket is írt. Bennük a fegyelmezett, kiképzett állandó hadsereg és a jól szervezett tüzérség fontosságát hangsúlyozta."},{"c":"Magyar vonatkozás","t":"Nándorfehérvár, 1456","b":"Az oszmán sereg erős ostromtüzérséggel lőtte a várat, a védők és Hunyadi János felmentő serege mégis győzött. A déli harangszó hagyománya ehhez a diadalhoz kapcsolódik."},{"c":"Magyar vonatkozás","t":"Szigetvár, 1566","b":"Az oszmán ostromtüzérség hetekig lőtte Szigetvár falait. A várvédő Zrínyi Miklós végül kitörésben esett el. A hősi védelem a magyar történelem egyik legismertebb eseménye lett."},{"c":"Magyar vonatkozás","t":"Esztergom és Buda ostromai","b":"A török háborúk korában Magyarország várai a tüzérségi ostromok színterei voltak. Buda 1686-os visszafoglalásánál a keresztény sereg nagy ostromtüzérsége kulcsszerepet játszott a falak megnyitásában."},{"c":"Magyar vonatkozás","t":"Mátyás király tüzérsége","b":"Hunyadi Mátyás zsoldosseregében, a fekete seregben a tüzérségnek is fontos szerep jutott. A korszak várostromaiban a lőporos fegyverek már döntő eszközök voltak."},{"c":"Magyar vonatkozás","t":"Petőfi, Bem segédtisztje","b":"1849-ben Petőfi Sándor Bem József erdélyi seregében szolgált segédtisztként. Bem, a kiváló tüzértiszt, a mozgékony, gyorsan összevont tüzérséggel ért el sikereket."},{"c":"Magyar vonatkozás","t":"A honvédtüzérség megszületése","b":"A kiegyezés utáni Magyar Királyi Honvédség sokáig nem rendelkezett saját tüzérséggel, csak az első világháború előtti években kapott. A honvédtüzérek a háborúban minden fronton harcoltak."},{"c":"Magyar vonatkozás","t":"Przemyśl ostroma","b":"Az első világháborúban a galíciai Przemyśl erődjét – sok magyar katonával a védőrségben – hónapokig ostromolták az orosz csapatok. Az erőd tüzérsége a védelem gerincét adta, végül 1915-ben kényszerült megadásra."},{"c":"Magyar vonatkozás","t":"A Don-kanyar, 1943","b":"A 2. magyar hadsereg a doni harcokban súlyos veszteségeket szenvedett. A visszavonulás során a nehéz fegyverzet, köztük a tüzérség nagy része elveszett. A tragédiára január 12-én emlékezünk."},{"c":"Magyar vonatkozás","t":"A komáromi Csillagerőd","b":"Komárom erődrendszerének egyik eleme, nevét csillag alakú alaprajzáról kapta. A 19. században épült erődrendszer a Monarchia egyik legnagyobb védelmi létesítménye volt."},{"c":"Magyar vonatkozás","t":"Gamma–Juhász lőelemképző","b":"A magyar Gamma Művek és Juhász István mérnök légvédelmi lőelemképző berendezése a két világháború között készült, és külföldön is használták. Mechanikus „számítógép” volt: kiszámolta, hová kell lőni a mozgó repülőgépre."},{"c":"Magyar vonatkozás","t":"D-20 és D-30 a Néphadseregben","b":"A hidegháború idején a Magyar Néphadsereg tüzérsége szovjet típusú lövegeket használt: többek között 152 mm-es D-20 ágyútarackot és 122 mm-es D-30 tarackot. Lőszerük nem volt cserélhető a NATO 155 mm-es lőszerével."},{"c":"Magyar vonatkozás","t":"A 2Sz1 Gvozgyika","b":"A 122 mm-es lánctalpas önjáró tarack a Magyar Néphadsereg és később a Honvédség rendszerében is szolgált. Úszóképes jármű volt, könnyű páncélzattal – a PzH 2000 teljesen más kategóriát képvisel."},{"c":"Magyar vonatkozás","t":"Rába katonai teherautók","b":"A győri Rába gyár terepjáró tehergépkocsijai évtizedek óta a Honvédség logisztikájának gerincét adják. Lőszert, felszerelést és csapatokat szállítanak a tüzérség számára is."},{"c":"Magyar vonatkozás","t":"Az Ural terepjáró","b":"A szovjet tervezésű, hatkerék-meghajtású Ural tehergépkocsikat a magyar alakulatok is hosszan használták, lövegek vontatására és lőszerszállításra. Nagy hasmagassága és összkerékhajtása miatt rossz terepen is boldogult."},{"c":"Rekord","t":"A leghosszabb szolgálatú tarackcsalád","b":"Az amerikai M101-es (eredetileg M2) 105 mm-es tarack az 1940-es évektől kezdve a világ számos hadseregében szolgált, néhány országban évtizedekkel később is. Kevés löveg élt ilyen hosszú életet."},{"c":"Rekord","t":"A legtöbbet gyártott önjáró löveg-család","b":"Az M109 családból több ezer darab készült, és több tucat ország használta vagy használja. A folyamatos korszerűsítés miatt a legújabb változatok már alig hasonlítanak az 1960-as évekbeli elődjükre."},{"c":"Rekord","t":"Az egyik legrégebbi fennmaradt ágyú","b":"A svédországi Loshultban talált kis bronzágyút a 14. századra keltezik. Alig nagyobb egy mai kézifegyvernél, mégis a tüzérség egyik legkorábbi tárgyi emléke."},{"c":"Rekord","t":"A legrégebbi tüzéralakulat","b":"A londoni Honourable Artillery Company 1537-ben kapott királyi alapítólevelet VIII. Henriktől, és a brit haderő legrégebbi, ma is fennálló alakulatának tartják."},{"c":"Rekord","t":"Gibraltár nagy ostroma","b":"1779 és 1783 között több mint három és fél évig ostromolták a sziklaerődöt. A védők izzított ágyúgolyókkal gyújtották fel a támadók úszó ütegeit. A tüzérségi párbaj hosszát kevés ostrom múlta felül."},{"c":"Rekord","t":"Leningrád: 872 nap","b":"A második világháborúban a várost közel két és fél évig tartották ostromzár alatt, és rendszeresen lőtték tüzérséggel. A lakosság és a védők szenvedése a háború egyik legsúlyosabb fejezete."},{"c":"Rekord","t":"Berlin, 1945: több tízezer cső","b":"A berlini hadművelet kezdetén a szovjet hadsereg több tízezer löveget és aknavetőt vonultatott fel. A világtörténelem egyik legnagyobb tüzérségi összpontosítása volt."},{"c":"Rekord","t":"Kargil, 1999: tüzérség 5000 méter felett","b":"Az indiai–pakisztáni kargili harcokban a lövegek a Himalája magashegyi állásaiból tüzeltek, rendkívül nehéz körülmények között. A ritka levegő a ballisztikát és a kezelők teljesítőképességét is befolyásolta."},{"c":"Rekord","t":"Egymillió gránát","b":"Az Európai Unió 2023-ban vállalta, hogy egy éven belül egymillió tüzérségi gránátot juttat Ukrajnának. A vállalás megmutatta, hogy a lőszergyártási kapacitás ma stratégiai kérdés."},{"c":"Rekord","t":"Négyszeres lőtávolság egy évszázad alatt","b":"Az első világháború elején a tábori lövegek nagyjából 8–10 km-re lőttek. Ma egy 155/52-es löveg normál lőszerrel 30–40 km-re, különleges lőszerrel ennél is messzebb. A fejlődés a csőben, a lőporban és a lövedék formájában is történt."},{"c":"Jövő","t":"Kiberbiztonság a tűzvezetésben","b":"Ha a tűzkérések és a lőelemek digitálisan futnak, a hálózatot is védeni kell. A titkosítás, a hitelesítés és a zavarás elleni védelem ugyanúgy a harcképesség része, mint a páncél."},{"c":"Jövő","t":"Műholdas felderítés percek alatt","b":"A kis műholdak és a gyors adatátvitel miatt egy célról akár percek alatt kép érkezhet. A tüzérségnek így egyre rövidebb idő alatt kell reagálnia – ezt csak automatizált tűzvezetéssel lehet követni."},{"c":"Jövő","t":"Hibrid hajtású harcjárművek","b":"Az elektromos és dízelmotort kombináló hajtás csendesebb mozgást, kisebb hőnyomot és álló helyzetben is elegendő áramot adhat a fedélzeti rendszereknek. Több ország kísérletezik ilyen harcjárművekkel."},{"c":"Jövő","t":"Lézeres légvédelem a tüzérség mellett","b":"A drónok ellen egyre több helyen kísérleteznek nagy teljesítményű lézerekkel. Egy lövés költsége nagyon alacsony, ezért olcsó drónok ellen gazdaságos lehet, ha a technika eléggé megérik."},{"c":"Jövő","t":"Prediktív karbantartás","b":"Érzékelők figyelik a motor, a hidraulika és a cső állapotát, és a rendszer előre jelzi, mi fog hamarosan meghibásodni. Így az alkatrész csere még a meghibásodás előtt megtörténhet."},{"c":"Jövő","t":"Digitális iker","b":"A jármű vagy a löveg pontos számítógépes mása, amely a valódi eszköz adataiból tanul. Segít a karbantartás tervezésében, a hibák felderítésében és a kezelők kiképzésében."},{"c":"Jövő","t":"3D nyomtatás a tábori javításban","b":"Egyes egyszerűbb alkatrészek, rögzítőelemek a helyszínen is kinyomtathatók. Ez rövidítheti a javítási időt, de a teherhordó és biztonsági alkatrészeknél továbbra is a gyári minőség a követelmény."},{"c":"Jövő","t":"Virtuális valóság a kiképzésben","b":"VR-szemüvegben a kezelők biztonságosan és lőszer nélkül gyakorolhatják a lépéseket, akár hibahelyzeteket is. A szimulátor nem pótolja az éles gyakorlatot, de sokat gyorsít a felkészülésen."},{"c":"Jövő","t":"Lőszerkövetés elektronikus címkével","b":"Az elektronikus címkék segítségével a raktártól a lövegig követhető, melyik gránát és töltet hol van, milyen tételből származik és milyen hőmérsékleten tárolták. Kevesebb a tévedés és a veszteség."},{"c":"Jövő","t":"Közös európai lőszergyártás","b":"Az európai országok egyre többször közösen rendelnek és gyártanak 155 mm-es lőszert. A közös szabvány miatt a gyártók piaca nagyobb, a hadseregek pedig egymás készleteiből is tudnak segíteni."},{"c":"Jövő","t":"Rakéta és löveg egy rendszerben","b":"Fejlesztés alatt állnak olyan moduláris hordozók, amelyek különböző rakétákat és lövedékeket is indíthatnak. A cél, hogy egy alegység a közeli és a nagyon távoli célokat is le tudja fogni."},{"c":"Jövő","t":"Csendesebb lövés, jobb hallásvédelem","b":"A torkolati nyomáshullám a kezelőket és a környezetet is terheli. Az aktív hallásvédők már ma is beszédet engednek át, de a hirtelen zajt elnyomják – a jövő rendszerei ezt a rádióval és a fedélzeti kommunikációval is összekötik."},{"c":"Jövő","t":"Pilóta nélküli megfigyelő","b":"A drón ma már sok helyen az előretolt megfigyelő „szárnyas szeme”: valós idejű képet ad a célról és a becsapódásról. A tüzérség és a drón együtt sokkal gyorsabb és pontosabb, mint külön."},{"c":"Poén","t":"A legerősebb hajtótöltet","b":"A kávé. Egy modul hajnali négykor, kettő a menet előtt, a harmadikat nem kéri senki, mégis mindenki megissza."},{"c":"Poén","t":"Fizikai törvény","b":"A lőszer tömege állandó, kivéve hajnali négykor, esőben, a harmadik rakodás után: akkor kétszer annyit nyom."},{"c":"Poén","t":"Tüzér szótár: „mindjárt”","b":"A tűzvezetésben: másodpercek. A raktárban: fél óra. A parancsnoki értekezleten: majd a jövő héten."},{"c":"Poén","t":"Tökéletes álcázás","b":"Akkor jó az álcázás, ha a saját parancsnokod is tíz percig keresi a löveget. Ha húsz percig, akkor ne mondd meg neki, hogy ott álltál mellette."},{"c":"Poén","t":"A tüzér nem lő mellé","b":"Csak a cél nem állt ott, ahol a térkép szerint kellett volna. Majd a következő lövésre odamegy."},{"c":"Poén","t":"Gyalogos kérdez, tüzér felel","b":"– Milyen messzire lőtök? – Olyan messzire, hogy mire becsapódik, mi már ebédelünk."},{"c":"Poén","t":"MRSI a menázsiban","b":"Ha öt csajka egyszerre érkezik az ételosztóhoz, azt nem tolakodásnak hívjuk, hanem több lövéses egyidejű becsapódásnak."},{"c":"Poén","t":"A fülvédő titka","b":"A tüzér azért hord fülvédőt, mert a lövés hangos. És azért nem veszi le soha, mert így a „még egy kört takarítunk” sem hallatszik olyan jól."},{"c":"Poén","t":"Hány tüzér kell egy tábla krétához?","b":"Egy, aki felírja a lőelemet, egy, aki ellenőrzi, egy, aki újraszámolja, és a lövegparancsnok, aki végül a saját fejéből mondja meg."},{"c":"Poén","t":"Tűzszünet","b":"A tüzérségnél kétféle szünet létezik: tűzszünet és ebédszünet. Az utóbbit sokkal pontosabban tartják."},{"c":"Tájékozódás","t":"Mi a térkép méretaránya?","b":"Megmutatja, mennyi a valóságban egy egység a térképen. Az 1:50 000-es térképen 1 cm 500 méter. Minél nagyobb a második szám, annál nagyobb terület fér el a lapon, de annál kevesebb a részlet."},{"c":"Tájékozódás","t":"Szintvonalak","b":"Az azonos tengerszint feletti magasságú pontokat összekötő vonalak. Ahol sűrűn futnak, ott meredek a lejtő, ahol ritkán, ott lankás a terep. Így a térkép síkján is látszik a domborzat."},{"c":"Tájékozódás","t":"Mi az MGRS koordináta?","b":"A NATO katonai hálózati koordináta-rendszere. Egy zónaazonosítóból, egy 100 km-es négyzet kétbetűs jeléből és számpárokból áll. Minél több számjegy, annál pontosabb: öt-öt számjegy 1 méteres pontosságot jelent."},{"c":"Tájékozódás","t":"„Jobbra, aztán fel”","b":"A hálózati koordinátát mindig először vízszintesen (keletre), aztán függőlegesen (északra) olvassuk le. A régi emlékeztető: előbb be a házba, aztán fel a lépcsőn."},{"c":"Tájékozódás","t":"Mágneses elhajlás","b":"Az iránytű nem pontosan a földrajzi északra mutat, hanem a mágneses északra. A kettő közti szög a mágneses elhajlás, amely helyről helyre és évről évre változik. A térkép szélén feltüntetik, és a pontos irányhoz be kell számítani."},{"c":"Tájékozódás","t":"Hálózati észak","b":"A térkép koordináta-hálójának függőleges vonalai felé mutató irány. Kicsit eltérhet a földrajzi és a mágneses északtól is. A tüzérség jellemzően a hálózati északhoz viszonyítva számol."},{"c":"Tájékozódás","t":"Mi az azimut?","b":"Egy irány szöge az északtól az óramutató járásával megegyezően mérve. Fokban (0–360) vagy vonásban (0–6400) adható meg. Az iránytűs menetvonal és a tüzérségi lőirány is erre épül."},{"c":"Tájékozódás","t":"Hátrametszés","b":"Ha két-három ismert tereptárgy irányát megméred, és a térképen visszafelé meghúzod ezeket az irányokat, a vonalak metszéspontjában állsz. Navigációs rendszer kiesésekor is működő, régi módszer."},{"c":"Tájékozódás","t":"Lépéspár-számolás","b":"Ha tudod, hány lépéspár kell neked 100 méterhez (sík terepen általában 60–70), a távolságot iránytű mellett lépésszámolással is mérheted. Emelkedőn, sárban és éjjel a szám nő."},{"c":"Tájékozódás","t":"A Sarkcsillag","b":"Az északi égbolton a Göncölszekér két hátsó csillagának vonalát kb. ötszörösére meghosszabbítva találjuk. Szinte pontosan északon áll, ezért derült éjszakán műszer nélkül is jó iránytű."},{"c":"Tájékozódás","t":"Katonai térképjelek","b":"A NATO-ban a csapatjeleket szabványos jelkulcs szerint rajzolják: a keret alakja és színe jelzi a saját, ellenséges vagy ismeretlen erőt, a belső jel a fegyvernemet. A tüzérség jele egy kitöltött kör."},{"c":"Tájékozódás","t":"Terep és térkép összevetése","b":"A legjobb navigációs módszer: folyamatosan összeveted, amit látsz, azzal, amit a térkép mutat – utak, vízfolyások, erdőszélek, magaslatok. Így a GPS hibáját is hamar észreveszed."},{"c":"Egészség","t":"Mentőhívás: 112","b":"Polgári környezetben baleset vagy rosszullét esetén az egységes segélyhívó szám 112. Mondd el, hol vagy, mi történt, hány sérült van, és ne tedd le, amíg a diszpécser nem kéri."},{"c":"Egészség","t":"Az érszorító szerepe","b":"Végtag súlyos, életveszélyes vérzésénél a szakszerűen felhelyezett érszorító életet menthet. Fontos a felhelyezés idejének feljegyzése, és hogy az érszorítót csak egészségügyi személyzet lazítsa vagy vegye le."},{"c":"Egészség","t":"A sokk jelei","b":"Sápadt, hideg, verejtékes bőr, szapora gyenge pulzus, nyugtalanság vagy zavartság. A sérültet fektesd le, takard be, ne adj neki enni-inni, és kérj azonnal szakszerű segítséget."},{"c":"Egészség","t":"Szén-monoxid a járműben","b":"Zárt térben járó motor vagy fűtés esetén szagtalan, láthatatlan szén-monoxid gyűlhet fel. Fejfájás, szédülés, álmosság lehet a jele. Szellőztess, és álló járműben járó motor mellett ne aludj zárt térben."},{"c":"Egészség","t":"Hőguta","b":"Nagy melegben, nehéz fizikai munka mellett a test túlhevülhet. Jelei: zavartság, forró bőr, hányinger, ájulás. A sérültet hűvös helyre kell vinni, hűteni, és azonnal orvosi segítséget hívni."},{"c":"Egészség","t":"Kihűlés","b":"Hidegben, szélben, nedves ruhában a test hamar kihűl. Az első jelek a didergés és az ügyetlenség, később a zavartság. A száraz ruha, a szélvédelem, a meleg ital és a mozgás sokat segít a megelőzésben."},{"c":"Egészség","t":"Folyadékpótlás","b":"Már a kisebb kiszáradás is rontja a figyelmet és a reakcióidőt. Ne várd meg, hogy szomjas legyél: kis adagokban, rendszeresen igyál, melegben és nehéz munkánál többet."},{"c":"Egészség","t":"Emelés helyesen","b":"Egy 155 mm-es gránát 40 kg feletti. Emelésnél egyenes háttal, térdből emelj, tartsd közel a testedhez, és ha lehet, kettesben vagy géppel mozgasd. A derék a tüzér egyik legféltettebb alkatrésze."},{"c":"Egészség","t":"Alvás és figyelem","b":"Hosszabb alváshiány alatt a reakcióidő és a döntéshozatal annyira romlik, mintha valaki ittas lenne. A rövid, tervezett pihenők a harcképesség részei, nem lustaság."},{"c":"Egészség","t":"Lábápolás","b":"Hosszú menetnél a vizes zokni és a rossz bakancs gyorsan feltöri a lábat. A száraz zokni, a beszaladt bakancs és a hólyagok időben való kezelése sok kiesést megelőz."},{"c":"Egészség","t":"Az elsősegély sorrendje","b":"Először a saját és mások biztonsága, aztán a súlyos vérzés megállítása, a légút és a légzés ellenőrzése, végül a többi sérülés. A sorrendet a katonai elsősegély-képzések is így tanítják."}]);
/* ===== NAPI TUDTAD-E: évfordulók (hh-nn) + új kisokos kártyák ===== */
var DAYF=[
 {d:"01-12",y:1943,t:"A Don-kanyar áttörése",b:"1943. január 12-én a szovjet csapatok az urivi hídfőből indítottak támadást a 2. magyar hadsereg ellen, erős tüzérségi előkészítés után. A kemény tél, a hiányos felszerelés és a tűzerő-fölény együtt vezetett a magyar hadtörténet egyik legsúlyosabb vereségéhez."},
 {d:"01-27",y:1944,t:"Véget ér Leningrád blokádja",b:"1944. január 27-én ért véget Leningrád csaknem 900 napos blokádja. A várost az ostrom alatt rendszeresen lőtte a német ostromtüzérség, a védők pedig hajóágyúkkal és vasúti lövegekkel vívtak ellentüzérségi harcot."},
 {d:"02-09",y:1849,t:"Piski: a híd, amely Erdélyt jelentette",b:"1849. február 9-én Bem József serege egész napos harcban tartotta a Sztrigy hídját Piskinél. A neki tulajdonított mondás szerint ha a hidat elveszítik, Erdélyt is elveszítik. A győzelemben a jól mozgatott tüzérség is döntő volt – Bem maga is tüzér volt."},
 {d:"02-13",y:1945,t:"Véget ér Budapest ostroma",b:"1945. február 13-án ért véget Budapest ötvennapos ostroma. Mindkét fél tömegesen használt tüzérséget a városban, a Várnegyed és a belváros nagy része súlyosan megrongálódott. Az utcai harc megmutatta: lakott területen a tüzérség hatása óriási, de a pusztítás is."},
 {d:"02-21",y:1916,t:"Verdun: az első nap",b:"1916. február 21-én hajnalban több mint ezer német löveg nyitott tüzet Verdun körül. A csata tíz hónapig tartott, és a „tüzérségi háború” jelképe lett: a veszteségek nagy részét a gránátok okozták, nem a puskák."},
 {d:"03-05",y:1776,t:"Knox ágyúi Boston felett",b:"1776. március 4–5. éjjelén az amerikaiak a Dorchester-magaslatra telepítették azokat az ágyúkat, amelyeket Henry Knox télen, szánokon hozott el a Ticonderoga-erődből. Reggelre a brit flotta lőtávolságba került, és a britek március 17-én kiürítették Bostont."},
 {d:"03-13",y:1954,t:"Dien Bien Phu: tüzérség a hegyekben",b:"1954. március 13-án a Việt Minh tüzet nyitott a francia erődrendszerre olyan hegyoldalakból, ahová a franciák szerint lövegeket nem lehetett felvinni. A szétszedve, kézzel felvontatott és jól álcázott ütegek eldöntötték a csatát."},
 {d:"03-14",y:1794,t:"Megszületik Bem József",b:"1794. március 14-én született Tarnówban Bem József lengyel tüzértiszt, a magyar szabadságharc erdélyi hadseregének legendás parancsnoka, „Bem apó”. Tüzérként a gyorsan mozgó, összpontosítva bevetett lövegek híve volt – ez a mai „lőj és tűnj el” elv őse."},
 {d:"03-15",y:1848,t:"A forradalomtól a honvédtüzérségig",b:"1848. március 15. után a magyar kormány saját haderőt kezdett szervezni. A honvédtüzérség szinte a semmiből jött létre: ágyút kellett önteni, lőport gyártani, tüzéreket kiképezni – mégis a szabadságharc egyik legütőképesebb fegyverneme lett."},
 {d:"03-21",y:1918,t:"Bruchmüller tűzcsapása",b:"1918. március 21-én hajnalban a német tavaszi offenzíva néhány órás, Georg Bruchmüller által megtervezett tűzcsapással kezdődött. A meglepetés kedvéért belövés nélkül, számított lőelemekkel lőttek – ez a mai, előzetes belövés nélküli lövés egyik első nagy alkalmazása."},
 {d:"03-23",y:1918,t:"Megszólal a Párizs-ágyú",b:"1918. március 23-án gránátok kezdtek hullani Párizsra, látható ellenség nélkül. A németek kb. 120 km-ről lőttek egy óriási, hosszú csövű ágyúval; a lövedék röppályája a sztratoszférán át vezetett. Katonailag kis hatású, lélektanilag hatalmas fegyver volt."},
 {d:"04-06",y:1453,t:"Kezdődik Konstantinápoly ostroma",b:"1453. április 6-án kezdődött Konstantinápoly ostroma. II. Mehmed szultán óriás bombardáit nagyrészt Orbán, a Magyarországról érkezett ágyúöntő készítette. A kőgolyók hetek alatt rést ütöttek a több száz éve bevehetetlen falakon."},
 {d:"04-06",y:1849,t:"Isaszeg",b:"1849. április 6-án a honvédsereg Isaszegnél győzött – a tavaszi hadjárat egyik döntő csatája. A tüzérség itt is a gyalogság és a lovasság mozgását támogatta, a honvéd ütegek ekkorra már kiképzett, tapasztalt erőt jelentettek."},
 {d:"04-07",y:1820,t:"Megszületik Klapka György",b:"1820. április 7-én született Temesváron Klapka György, Komárom várának legendás védője. A vár 1849-ben a szabadságharc bukása után is kitartott, és csak becsületes feltételekkel, szabad elvonulás fejében adta meg magát. Ez a „komáromi kapituláció”."},
 {d:"04-09",y:1917,t:"Vimy: a tökéletes tűzhenger",b:"1917. április 9-én a kanadai hadtest a Vimy-gerincet támadta. A gyalogság percre pontosan előrelépő tűzhenger mögött haladt, és előtte hetekig tartó ellentüzérségi harc semlegesítette a német ütegeket. A siker a gondos tűztervezés iskolapéldája lett."},
 {d:"04-12",y:1861,t:"Fort Sumter: az első lövés",b:"1861. április 12-én a déli ütegek tüzet nyitottak a charlestoni kikötő Fort Sumter erődjére. Ezzel kezdődött az amerikai polgárháború, amelyben a huzagolt lövegek és a vasúti utánpótlás új korszakot nyitott a tüzérségben."},
 {d:"04-16",y:1945,t:"Seelow: tűz és reflektorok",b:"1945. április 16-án hajnalban indult a berlini hadművelet a Seelow-i magaslatok előtt. A hatalmas tűzcsapás után Zsukov reflektorokkal akarta elvakítani a védőket – de a füstben és porban a fény inkább a saját csapatait zavarta."},
 {d:"04-26",y:1812,t:"Megszületik Alfred Krupp",b:"1812. április 26-án született Essenben Alfred Krupp. Az öntött acélból készült ágyúcsövei felváltották a bronzot és az öntöttvasat, és a Krupp név a 19. század végére a tüzérség fogalmává vált."},
 {d:"04-26",y:1849,t:"Komárom felmentése",b:"1849. április 26-án a honvédsereg Komáromnál győzött, és felmentette az ostromolt várat. A tavaszi hadjárat ezzel a Duna mentén is fordulatot hozott; a vár a szabadságharc végéig magyar kézen maradt."},
 {d:"05-01",y:1851,t:"Krupp ágyúja a világkiállításon",b:"1851. május 1-jén nyílt meg a londoni világkiállítás. Krupp egy öntött acél ágyúval és egy hatalmas acéltömbbel tűnt fel – a látogatók ekkor láthatták először, hogy a jövő lövege acélból készül."},
 {d:"05-02",y:1915,t:"Gorlice: az áttörés",b:"1915. május 2-án az osztrák–magyar és német csapatok Gorlice–Tarnów térségében összpontosított nehéztüzérségi előkészítés után áttörték az orosz frontot. Az első világháború keleti frontjának egyik legnagyobb sikere volt."},
 {d:"05-11",y:1881,t:"Megszületik Kármán Tódor",b:"1881. május 11-én született Budapesten Kármán Tódor, a légáramlás- és rakétakutatás egyik legnagyobb alakja. Az áramlástani eredményei a lövedékek és rakéták légellenállásának megértéséhez is hozzájárultak."},
 {d:"05-21",y:1849,t:"Buda visszafoglalása – a Honvédelem napja",b:"1849. május 21-én a honvédsereg visszafoglalta a budai várat. Az ostrom során a honvédtüzérség napokig lőtte a falat, amíg rés nyílt rajta. Ezért ünnepeljük május 21-én a Magyar Honvédelem Napját."},
 {d:"05-29",y:1453,t:"Konstantinápoly eleste",b:"1453. május 29-én elesett Konstantinápoly. A falakat Orbán ágyúi gyengítették meg – az ostrom megmutatta, hogy a középkori várfal a lőporos tüzérséggel szemben már nem nyújt biztos védelmet."},
 {d:"06-03",y:1761,t:"Megszületik Henry Shrapnel",b:"1761. június 3-án született Henry Shrapnel brit tüzértiszt. Az általa feltalált, golyókkal töltött és a cél fölött kirepesztett lövedékről kapta nevét a „srapnel” – ma köznyelvben minden repeszre használjuk."},
 {d:"06-04",y:1916,t:"Bruszilov-offenzíva",b:"1916. június 4-én indult az orosz Bruszilov-offenzíva. Rövid, de pontosan előkészített tüzérségi tűz egyszerre sok ponton nyitott rést az osztrák–magyar fronton. Az elv – sok helyen, meglepetésszerűen – ma is alapja a tűztervezésnek."},
 {d:"06-06",y:1944,t:"D-nap: lövegek a partokon",b:"1944. június 6-án a normandiai partraszállást hajóágyúk és önjáró lövegek támogatták. A Pointe du Hoc sziklái fölötti ütegállásokat amerikai rangerek mászták meg – a lövegeket aztán a hátországban találták meg és tették használhatatlanná."},
 {d:"06-18",y:1815,t:"Waterloo",b:"1815. június 18-án Waterloonál a csata a felázott talaj miatt csak késő délelőtt kezdődött: Napóleon várt, hogy a lövegei mozogni tudjanak és a golyók pattanjanak. A 12 fontos ágyúit állítólag „szép lányaimnak” hívta."},
 {d:"06-21",y:2022,t:"PzH 2000 Ukrajnában hadrendben",b:"2022. június 21-én Ukrajna védelmi minisztere bejelentette, hogy hadrendbe álltak az első PzH 2000-ek: hét német és öt holland löveg. A kezelők májusban Idar-Oberstein német tüzériskolájában kezdték a kiképzést."},
 {d:"06-24",y:1916,t:"Somme: kezdődik a hétnapos tűz",b:"1916. június 24-én kezdődött a Somme-i csatát előkészítő, hét napig tartó brit tüzérségi tűz. Bár másfél millió gránátot lőttek ki, sok drótakadály és mély fedezék épen maradt – a tanulság: a mennyiség nem pótolja a pontosságot és a gyújtót."},
 {d:"07-02",y:1849,t:"Gábor Áron halála és a második komáromi csata",b:"1849. július 2-án Kökösnél elesett Gábor Áron, a székely ágyúöntő, aki szinte a semmiből teremtett tüzérséget Háromszéken. Ugyanezen a napon Komáromnál súlyos harc folyt, ahol Görgei Artúr fején megsebesült."},
 {d:"07-03",y:1863,t:"Gettysburg: a nagy ágyúzás",b:"1863. július 3-án Gettysburgnél a déliek kb. 150 löveggel lőtték az északi vonalakat a Pickett-roham előtt. A gránátok nagy része átrepült a célon, az északi tüzérség pedig a roham közben pusztító tüzet zúdított a támadókra."},
 {d:"07-05",y:1943,t:"Kurszk: ellenelőkészítés",b:"1943. július 5-én hajnalban a szovjet tüzérség a német támadás előtt nyitott tüzet a gyülekező csapatokra. Kurszk a történelem egyik legnagyobb páncélos és tüzérségi csatája lett."},
 {d:"07-06",y:1809,t:"Wagram: a nagy üteg",b:"1809. július 6-án Napóleon Wagramnál mintegy száz ágyút vont össze egyetlen nagy ütegbe, hogy rést üssön az osztrák vonalon. A tömegben alkalmazott tüzérség ettől kezdve a hadvezetés alapelve lett."},
 {d:"07-10",y:2010,t:"A Bundeswehr első PzH-tüze harcban",b:"2010. július 10-én Kunduzban (Afganisztán) lőtt először harcban a német hadsereg nehéztüzérsége: PzH 2000 támogatta egy jármű kimentését. A lövegeket egy hónappal korábban, 2010 júniusában telepítették oda."},
 {d:"07-22",y:1456,t:"Nándorfehérvár",b:"1456. július 22-én Hunyadi János és Kapisztrán János seregei győzelmet arattak a nagy tüzérséggel ostromló török sereg felett. A déli harangszó ennek a győzelemnek az emléke a katolikus világban."},
 {d:"07-29",y:2015,t:"Horvátország első PzH 2000-e",b:"2015. július 29-én adták át Horvátországnak az első PzH 2000-et. Horvátország 16 használt löveget vett a német hadsereg készletéből – a szomszédunk így hamarabb kapta meg, mint mi."},
 {d:"08-10",y:2022,t:"Megérkezik az első magyar PzH 2000",b:"2022. augusztus 10-én éjjel érkezett meg Tatára az első magyar PzH 2000; a második egy héttel később. Magyarország 24 löveget rendelt 2018 decemberében – ezzel a magyar tüzérség évtizedeket ugrott előre."},
 {d:"08-12",y:1914,t:"Dicke Bertha Liège előtt",b:"1914. augusztus 12-én a német 42 cm-es „Kövér Berta” mozsarak lőni kezdték Liège erődjeit. A betonerődök, amelyeket „bevehetetlennek” tartottak, napok alatt elestek – a nehéztüzérség új korszakot nyitott."},
 {d:"08-15",y:1769,t:"Megszületik Napóleon, a tüzértiszt",b:"1769. augusztus 15-én született Ajaccióban Napoleone Buonaparte. Tüzértisztként kezdte, és egész pályáján a tüzérség összpontosított alkalmazására épített. Neki tulajdonítják: „A háborút tüzérséggel vívják.”"},
 {d:"08-17",y:2022,t:"Itt a második magyar PzH 2000",b:"2022. augusztus 17-én éjjel érkezett meg a második magyar PzH 2000. A kezelők kiképzése német segítséggel indult; a lövegek a Zrínyi Honvédelmi és Haderőfejlesztési Program legfontosabb tüzérségi beszerzései közé tartoznak."},
 {d:"08-26",y:1346,t:"Crécy: korai ágyúk",b:"1346. augusztus 26-án a crécyi csatában az angolok a krónikák szerint néhány kezdetleges ágyút is használtak. Hatásuk inkább a zaj és a riadalom volt, de Európában ez az egyik első leírt tábori ágyúhasználat."},
 {d:"08-29",y:1526,t:"Mohács",b:"1526. augusztus 29-én a mohácsi csatában a török sereg tüzérsége döntő szerepet játszott: a megrohamozott ágyúk mögött a janicsárok tüze tizedelte a magyar lovasságot. A vereség után Magyarország három részre szakadt."},
 {d:"09-07",y:1566,t:"Szigetvár",b:"1566. szeptember 7-én esett el Szigetvár, Zrínyi Miklós kirohanásával. A hetekig tartó török ostrom tüzérsége rommá lőtte a várat, a védők mégis kitartottak – a hősi védelmet később a dédunoka, a költő Zrínyi Miklós örökítette meg."},
 {d:"09-07",y:1812,t:"Borogyino",b:"1812. szeptember 7-én Borogyinónál a francia és az orosz sereg több mint ezer ágyúja szólt egyszerre. Napóleon orosz hadjáratának legvéresebb napja volt, amelyben a tüzérség okozta a veszteségek nagy részét."},
 {d:"09-15",y:1715,t:"Megszületik Gribeauval",b:"1715. szeptember 15-én született Jean-Baptiste de Gribeauval francia tüzértábornok. Ő szabványosította a francia lövegeket és lövegkocsikat: cserélhető alkatrészek, kevesebb űrméret, könnyebb ágyúk. Ez lett Napóleon tüzérségének alapja."},
 {d:"09-20",y:1792,t:"Valmy: az ágyúpárbaj",b:"1792. szeptember 20-án Valmynál a francia forradalmi sereg tüzérsége megállította a porosz előrenyomulást. Szinte csak ágyúpárbaj volt, mégis történelmet írt – Goethe szerint „itt és ma a világtörténelem új korszaka kezdődik”."},
 {d:"09-29",y:1848,t:"Pákozd",b:"1848. szeptember 29-én Pákozdnál a fiatal honvédsereg megállította Jelačić seregét. A csata nagyrészt tüzérségi párbaj volt, amelyben a magyar ütegek jól megállták a helyüket – ez volt az első nagy siker."},
 {d:"10-06",y:1849,t:"Az aradi vértanúk",b:"1849. október 6-án végezték ki Aradon a szabadságharc tizenhárom tábornokát. Egyikük, Lahner György irányította a honvédsereg fegyver- és lőszergyártását – nélküle a honvédtüzérség nem kapott volna ágyút és lőszert."},
 {d:"10-23",y:1942,t:"El-Alamein",b:"1942. október 23-án este a brit 8. hadsereg több száz lövege egyszerre nyitott tüzet El-Alameinnél. A pontosan időzített tűzcsapás után indult támadás fordulatot hozott az észak-afrikai hadszíntéren."},
 {d:"10-24",y:1917,t:"Caporetto",b:"1917. október 24-én az osztrák–magyar és német csapatok Caporettónál áttörték az olasz frontot. A rövid, intenzív tüzérségi előkészítés gázgránátokkal is lőtte az olasz állásokat; magyar egységek is részt vettek a sikeres áttörésben."},
 {d:"11-11",y:1918,t:"Az utolsó lövések",b:"1918. november 11-én 11 órakor lépett életbe az első világháborús fegyverszünet. Sok üteg az utolsó percig lőtt – egyes tüzérek szó szerint 10:59-kor rántották el utoljára a zsinórt."},
 {d:"11-17",y:1775,t:"Knox, a tüzérezredes",b:"1775. november 17-én nevezték ki Henry Knoxot az amerikai kontinentális hadsereg tüzérezredének parancsnokává. Az egykori könyvkereskedő a tüzérséget könyvekből tanulta – az amerikai tábori tüzérség ezt a napot tartja születésnapjának."},
 {d:"11-18",y:1664,t:"Zrínyi Miklós, a hadtudós",b:"1664. november 18-án halt meg Zrínyi Miklós költő, hadvezér és hadtudós. Hadtudományi műveiben az állandó, jól kiképzett és jól ellátott hadsereg fontosságáról írt – gondolatai a modern honvédelemhez is szólnak."},
 {d:"11-19",y:1942,t:"Sztálingrád: az Uránusz-hadművelet",b:"1942. november 19-én a szovjet tüzérség hatalmas tűzcsapással vezette be a Sztálingrádot bekerítő támadást. Oroszországban ma is ez a nap a rakéta- és tüzércsapatok napja."},
 {d:"12-02",y:1805,t:"Austerlitz",b:"1805. december 2-án Austerlitznél Napóleon a Pratzen-magaslat elfoglalása után tüzérségével lőtte a visszavonuló szövetségeseket. A „három császár csatája” a napóleoni hadvezetés mesterműve lett."},
 {d:"12-04",y:null,t:"Szent Borbála napja – a tüzérek ünnepe",b:"Ma van Szent Borbála napja, a tüzérek, tűzszerészek és bányászok védőszentjéé. A tüzérek hagyományosan ezen a napon ünnepelnek: összejönnek, felidézik a régi tüzérhagyományokat. Boldog Borbála-napot minden tüzérnek!"},
 {d:"12-10",y:1850,t:"Bem apó halála",b:"1850. december 10-én halt meg Aleppóban Bem József. A szabadságharc bukása után a török hadseregben szolgált Murád pasa néven. A magyar tüzérség egyik legnagyobb alakjaként emlékezünk rá."},
 {d:"12-19",y:1793,t:"Toulon: egy fiatal tüzérkapitány",b:"1793. december 19-én a francia forradalmi sereg visszafoglalta Toulont. A győzelmet a fiatal Bonaparte tüzérkapitány ütegei készítették elő, amelyek a kikötőt uraló magaslatokról elűzték a brit flottát. Itt kezdődött Napóleon karrierje."},
 {d:"12-19",y:2018,t:"Aláírják a magyar PzH 2000-szerződést",b:"2018. december 19-én írta alá Magyarország a Krauss-Maffei Wegmann-nal a 24 PzH 2000 önjáró löveg beszerzéséről szóló szerződést – a Leopard 2A7HU harckocsikkal közös csomagban."},
 {d:"12-26",y:1944,t:"Bezárul a gyűrű Budapest körül",b:"1944. december 26-án a szovjet csapatok bekerítették Budapestet. Kezdetét vette az ötvennapos ostrom, amelyben mindkét fél tüzérsége súlyos pusztítást okozott a városban."},
 {d:"12-28",y:1903,t:"Megszületik Neumann János",b:"1903. december 28-án született Budapesten Neumann János. A második világháborúban az amerikai Aberdeeni Ballisztikai Kutatólaboratórium munkájában is részt vett; a lőtáblák számítása az elektronikus számítógépek születését is siettette."}
];
var KIS_NEW=[
 {c:"PzH-történet",t:"Az SP70 kudarca",b:"Az 1970-es években Nagy-Britannia, az NSZK és Olaszország közösen fejlesztette az SP70 önjáró löveget. Megbízhatósági gondok és tervezési hibák miatt 1986-ban leállították. Ebből a kudarcból nőtt ki a német saját fejlesztés: a PzH 2000."},
 {c:"PzH-történet",t:"1987–1995: a tervezés évei",b:"Az SP70 után a német hadsereg új önjáró löveget akart. Több ipari tervből végül a Wegmann cég terve nyert. A tervezés kb. 1987 és 1995 között zajlott, a sorozatgyártás 1995-ben indult."},
 {c:"PzH-történet",t:"Miért „2000”?",b:"A név a 2000-es évek új lövegnemzedékére utal: a PzH 2000 a hidegháború végén tervezett, az ezredfordulóra szánt rendszer volt. A „PzH” a Panzerhaubitze rövidítése: páncélozott (önjáró) tarack."},
 {c:"PzH-történet",t:"1998: hadrendbe áll",b:"A német hadsereg 1998-ban állította hadrendbe az első PzH 2000-eket. Ugyanebben az évben Finnország is tesztelte, de végül olcsóbb vontatott lövegeket (155 K 98) vett."},
 {c:"PzH-történet",t:"Wegmann + Krauss-Maffei = KMW",b:"1999-ben a kasseli Wegmann és a müncheni Krauss-Maffei haditechnikai részlege egyesült: így jött létre a Krauss-Maffei Wegmann (KMW), a PzH 2000 és a Leopard 2 gyártója. 2015-ben a KMW a francia Nexterrel közös holdingba lépett (KNDS)."},
 {c:"PzH-történet",t:"A cső a Rheinmetalltól",b:"A PzH 2000 155 mm-es, 52 kaliberhosszú csövét a Rheinmetall készíti. A jármű és a torony a KMW-é, a cső és a lövegrendszer a Rheinmetallé – a két német óriás együtt adja a löveget."},
 {c:"PzH-történet",t:"JBMoU: a közös ballisztikai szabvány",b:"Az L52-es csövet és a 23 literes töltőűrt egy szövetséges megállapodás (Joint Ballistics Memorandum of Understanding, JBMoU) írja le. Ezért lőhet a PzH 2000 más NATO-országok 155 mm-es lőszerével is."},
 {c:"PzH-történet",t:"A motor: MTU MT881",b:"A PzH 2000-et egy MTU MT881 típusú, 8 hengeres dízelmotor hajtja, kb. 1000 lóerővel (735 kW). Az erőforrás a test elején van, így a nehéz torony és a lőszer hátul, jó súlyelosztással ül."},
 {c:"PzH-történet",t:"Az első exportvevő: Görögország",b:"Görögország 2001-ben 25 PzH 2000-et rendelt, ezek 2003–2004-ben érkeztek meg. 2002-ben Olaszország (70 db) és Hollandia (57 db) következett."},
 {c:"PzH-történet",t:"Hollandia: harcban elsőként",b:"A holland hadsereg 2006 augusztusában Afganisztánban, a Medusa hadműveletben lőtt először harcban PzH 2000-rel. 2007 júniusában, a chorai csatában is sokat lőttek vele."},
 {c:"PzH-történet",t:"Kunduz, 2010",b:"2010 júniusában három PzH 2000 érkezett a német ISAF-csapatokhoz Kunduzba. Júliusban lőttek vele először harcban, novemberben pedig a Halmazag hadműveletben volt kulcsszerepe."},
 {c:"PzH-történet",t:"Katar, Horvátország, Litvánia",b:"Katar 2013-ban 24 löveget rendelt (az első hármat 2015-ben kapta), Horvátország 16 használt löveget vett (az első 2015-ben érkezett), Litvánia 2015 és 2022 között 21-et kapott."},
 {c:"PzH-történet",t:"A magyar beszerzés",b:"Magyarország 2018 decemberében 24 PzH 2000-et rendelt. Az első kettő 2022 augusztusában érkezett meg Tatára; 2024-re 23 löveg érkezett meg."},
 {c:"PzH-történet",t:"Aki nem kérte",b:"Ausztrália 2012-ben törölte a saját önjáró löveg-beszerzését, amelyben a PzH 2000 is szóba került. Románia 2024-ben a dél-koreai K9 Thunder mellett döntött. Nem mindenki engedheti meg magának a legdrágábbat."},
 {c:"PzH-történet",t:"Mennyibe kerül?",b:"2022-es adatok szerint egy PzH 2000 kb. 17 millió euróba került. Egy Ukrajnának szánt 100 darabos csomagot kb. 1,7 milliárd euróra becsültek – a szerződést végül nem írták alá."},
 {c:"PzH-történet",t:"60 lövés 12 perc alatt",b:"Két kezelő 12 percnél rövidebb idő alatt tölti fel a lövegbe mind a 60 gránátot és a hozzájuk tartozó tölteteket. A lőszer feltöltése a gyakorlatban a tűzgyorsaságnál is fontosabb lehet."},
 {c:"PzH-történet",t:"Hány lövést bír a cső?",b:"A PzH 2000 csövét kb. 4500 lövésre tervezték. Ukrajnában a beszámolók szerint egyes csövek ennek a többszörösét is kibírták – igaz, a pontosság romlásával és sok karbantartással."},
 {c:"PzH-történet",t:"Napi 100 lövés – papíron",b:"A PzH 2000-et napi kb. 100 lövésre méretezték. Ukrajnában ennél jóval többet lőttek vele, és ez a lőszerkezelő rendszer hibáihoz vezetett. Tanulság: a karbantartás és a pótalkatrész ugyanolyan fegyver, mint a gránát."},
 {c:"PzH-történet",t:"Ukrajna és a PzH 2000",b:"2022 áprilisában Hollandia, májusban Németország jelentette be PzH 2000-ek átadását. 2024-ben Németország további 18 löveget ígért, és Katartól visszavásárolt 12-t, hogy Ukrajnának adja tovább."},
 {c:"PzH-történet",t:"Javítás Litvániában",b:"A hosszú ukrajnai használat után a meghibásodott PzH 2000-eket Litvániában és Szlovákiában javították. 2022 decemberére Litvánia hat löveget hozott rendbe – a frontmögötti javítóbázis a háború fontos része lett."},
 {c:"PzH-történet",t:"A4 és A5: a modernizálás",b:"2025 novemberében gördült ki az első A4-es változat. Németország és Hollandia 2021-ben közös középélettartam-modernizációról (A5) állapodott meg, amely 2028 körül várható."},
 {c:"PzH-történet",t:"75 km felé",b:"2019 novemberében egy L52-es csőből majdnem 67 km-re lőttek. A Rheinmetall 2020 óta egy új csőprototípust tesztel, amellyel legalább 75 km a cél."},
 {c:"PzH-történet",t:"Még nem állt le a gyártás",b:"2024 közepén még 41 PzH 2000 legyártása volt hátra: 1 Magyarországnak, 22 Németországnak és 18 Ukrajnának. Majdnem 30 évvel a gyártás kezdete után is készül."},
 {c:"Történelem",t:"Tartaglia: az első ballisztikakönyv",b:"Niccolò Tartaglia 1537-ben kiadott „Nova Scientia” című könyve az első tudományos kísérlet a lövedék pályájának leírására. Ő állapította meg, hogy a legnagyobb lőtávolságot kb. 45°-os csőemelkedéssel lehet elérni (légüres térben)."},
 {c:"Történelem",t:"Galilei parabolája",b:"Galileo Galilei 1638-ban bebizonyította, hogy légellenállás nélkül a lövedék parabola alakú pályán repül. A valóságban a levegő fékez, ezért a pálya leszálló ága meredekebb – ezt kell a lőtábláknak figyelembe venniük."},
 {c:"Történelem",t:"Robins és a ballisztikus inga",b:"Benjamin Robins 1742-ben ballisztikus ingával mérte meg először pontosan a lövedék sebességét. Kimutatta, hogy a légellenállás sokkal nagyobb, mint gondolták – ezzel megszületett a modern külső ballisztika."},
 {c:"Történelem",t:"Bruchmüller, az „áttörés-müller”",b:"Georg Bruchmüller német tüzértiszt az első világháború végén rövid, pontosan ütemezett, belövés nélküli tűzcsapásokat tervezett. Katonái „Durchbruchmüller”-nek, azaz áttörés-müllernek becézték."},
 {c:"Történelem",t:"Lövés belövés nélkül",b:"1918-ban a német tüzérség a lövegek egyedi eltéréseit és az időjárást előre megmérte, így előzetes belövés nélkül, meglepetésszerűen nyithatott tüzet. A mai tűzvezető számítógépek ugyanezt teszik – csak másodpercek alatt."},
 {c:"Történelem",t:"Armstrong-löveg",b:"William Armstrong 1855 körül huzagolt, hátultöltős, kovácsolt acélgyűrűkkel erősített löveget tervezett. A hátultöltés és a huzagolás együtt adta a pontosabb és gyorsabb tüzet – a modern löveg őse."},
 {c:"Magyar vonatkozás",t:"A Klapka-induló",b:"A Klapka-indulót Egressy Béni szerezte 1849-ben, Komárom ostroma idején. Ma is a magyar honvédség egyik legismertebb indulója, és Klapka György, Komárom védőjének nevét viseli."},
 {c:"Magyar vonatkozás",t:"Komárom kapitulációja",b:"Komárom vára 1849-ben a szabadságharc bukása után is kitartott. Klapka György csak becsületes feltételekkel adta át: a védők szabad elvonulást és menlevelet kaptak. „Komáromi kapituláció” – a büszke megadás jelképe."}
];

KIS=KIS.concat(KIS_NEW);
var MHU=["jan.","febr.","márc.","ápr.","máj.","jún.","júl.","aug.","szept.","okt.","nov.","dec."],MHUL=["január","február","március","április","május","június","július","augusztus","szeptember","október","november","december"],DNHU=["vasárnap","hétfő","kedd","szerda","csütörtök","péntek","szombat"];
DAYF.forEach(function(f){var m=+f.d.slice(0,2),d=+f.d.slice(3);KIS.push({c:"Naptár",t:MHU[m-1]+" "+d+". · "+f.t,b:f.b});});
var KISC=["Mind","Tudásmorzsa","Naptár","PzH-történet","Lőszer","Ballisztika","Technika","Legenda","Történelem","Magyar vonatkozás","Rekord","Jövő","Tájékozódás","Egészség","Poén"],kisF="Mind";
var kisList=[],kisIdx=-1;
function kisRd(){return store.kisRead||(store.kisRead={});}
function renderKis(){var f=$("kisFilters"),rd=kisRd();f.innerHTML="";
  KISC.forEach(function(c){var n=c==="Mind"?KIS.length:KIS.filter(function(k){return k.c===c;}).length;var b=document.createElement("button");b.type="button";b.className="tab"+(c===kisF?" on":"");
    b.textContent=c;var sm=document.createElement("small");sm.textContent=n;b.appendChild(sm);b.addEventListener("click",function(){kisF=c;renderKis();});f.appendChild(b);});
  var q=($("kisQ").value||"").trim().toLowerCase(),un=$("kisUnread").checked;
  kisList=KIS.filter(function(k){return (kisF==="Mind"||k.c===kisF)&&(!un||!rd[k.t])&&(!q||(k.t+" "+k.b+" "+k.c).toLowerCase().indexOf(q)>=0);});
  var g=$("kisGrid");g.innerHTML="";
  if(!kisList.length){var p=document.createElement("p");p.className="sub";p.textContent=un?"Ebben a szűrésben mindent elolvastál.":"Nincs találat.";g.appendChild(p);}
  kisList.forEach(function(k,i){var a=document.createElement("button");a.type="button";a.className="panel kcard"+(rd[k.t]?" read":"");
    a.innerHTML="<span class='k'></span><h3></h3><p></p>";a.children[0].textContent=k.c;if(rd[k.t]){var t=document.createElement("span");t.className="rd";t.textContent="✓ olvasva";a.children[0].appendChild(t);}
    a.children[1].textContent=k.t;a.children[2].textContent=k.b;a.addEventListener("click",function(){openKis(i);});g.appendChild(a);});
  $("kisProg").textContent="Olvasva: "+Object.keys(rd).filter(function(t){return KIS.some(function(k){return k.t===t;});}).length+" / "+KIS.length;}
function openKis(i){var k=kisList[i];if(!k)return;openCard(k.t,k.b,k.c+" · "+(i+1)+" / "+kisList.length);kisIdx=i;
  $("cmNext").classList.toggle("hide",i>=kisList.length-1);kisRd()[k.t]=1;save(store);}
$("kisQ").addEventListener("input",function(){renderKis();});
$("kisUnread").addEventListener("change",function(){renderKis();});
function randomFact(){var k=KIS[Math.floor(Math.random()*KIS.length)];return k;}
function openCard(t,b,ref){var m=$("cardModal");m.classList.remove("hide");m.querySelector(".mcard").classList.remove("itemc");kisIdx=-1;$("cmNext").classList.add("hide");m.querySelector(".mcard").scrollTop=0;$("cmT").textContent=t;$("cmB").textContent=b;$("cmR").textContent=ref||"";$("cmClose").focus();}
function closeCard(){$("cardModal").classList.add("hide");if(curSec()==="kis")renderKis();}
$("cmClose").addEventListener("click",closeCard);
$("fireBtn").addEventListener("click",function(){if(BURST_FIRE)BURST_FIRE();});
$("cmNext").addEventListener("click",function(){if(kisIdx>=0)openKis(kisIdx+1);});
$("cardModal").addEventListener("click",function(e){if(e.target===this)closeCard();});
$("kisRand").addEventListener("click",function(){var k=randomFact();openCard("Tudtad? · "+k.t,k.b,k.c);});
/*tick*/
(function(){var deck=[],cur=null,tm=0;
 function nxt(){if(!deck.length){deck=KIS.slice();for(var i=deck.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=deck[i];deck[i]=deck[j];deck[j]=t;}}return deck.pop();}
 function snip(b){return b.length>170?b.slice(0,168).replace(/[\s,;:–-]+\S*$/,"")+"…":b;}
 function vis(){var h=$("home");return h&&!document.hidden&&h.offsetParent!==null&&!h.classList.contains("hide");}
 function paint(){cur=nxt();$("tkT").textContent=cur.t;$("tkS").textContent=snip(cur.b);var p=$("tkP");p.classList.remove("run");void p.offsetWidth;p.classList.add("run");}
 function step(){var b=$("tkBody");b.classList.add("out");setTimeout(function(){paint();b.classList.remove("out");},450);}
 function loop(){clearTimeout(tm);tm=setTimeout(function(){if(vis())step();loop();},9000);}
 if(!$("tick"))return;paint();loop();
 $("tkNext").addEventListener("click",function(){step();loop();});
 $("tkBody").addEventListener("click",function(){if(!cur)return;openCard("Tudtad? · "+cur.t,cur.b,cur.c);kisRd()[cur.t]=1;save(store);});
})();
function factInto(id){var k=randomFact(),n=$(id);if(!n)return;n.innerHTML="<b>Tudtad?</b><div class='it'></div><div></div>";n.children[1].textContent=k.t;n.children[2].textContent=k.b;n.classList.remove("hide");}

/* ===== NAPI TUDTAD-E ===== */
var DAY={off:0,pool:null,spk:false};
function dayKeyOf(dt){return ("0"+(dt.getMonth()+1)).slice(-2)+"-"+("0"+dt.getDate()).slice(-2);}
function dayToday(){var d=new Date();return d.getFullYear()+"-"+dayKeyOf(d);}
function dayPool(){if(DAY.pool)return DAY.pool;var ex={"Poén":1,"Egészség":1,"Tájékozódás":1,"Naptár":1,"Szabályok":1},p=KIS.filter(function(k){return !ex[k.c]&&!k.add;}),a=0x2026;
  function r(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;}
  for(var i=p.length-1;i>0;i--){var j=Math.floor(r()*(i+1)),t=p[i];p[i]=p[j];p[j]=t;}return DAY.pool=p;}
function dayFor(dt){var k=dayKeyOf(dt),an=DAYF.filter(function(f){return f.d===k;});
  if(an.length)return an.map(function(f){return {ann:1,y:f.y,t:f.t,b:f.b,age:f.y?dt.getFullYear()-f.y:0};});
  var p=dayPool(),n=Math.floor(Date.UTC(dt.getFullYear(),dt.getMonth(),dt.getDate())/864e5),f=p[n%p.length];return [{t:f.t,b:f.b,c:f.c}];}
function dayDate(){var d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+DAY.off);return d;}
function dayDateTxt(d){return d.getFullYear()+". "+MHUL[d.getMonth()]+" "+d.getDate()+"., "+DNHU[d.getDay()];}
function dayRender(){var dt=dayDate(),it=dayFor(dt),b=$("dyBody");daySpeakStop();
  $("dyDate").textContent=dayDateTxt(dt);
  $("dyKick").textContent="Napi tudtad-e?"+(DAY.off===0?" · ma":DAY.off===-1?" · tegnap":DAY.off===1?" · holnap":"");
  b.innerHTML="";it.forEach(function(x){var w=document.createElement("div");w.className="dyit"+(x.ann?" ann":"");
    w.innerHTML="<span class='dyann'></span><h2></h2><p class='mwhy'></p>";
    w.children[0].textContent=x.ann?("Ezen a napon"+(x.y?" · "+x.y+(x.age>0?" · "+x.age+" éve":""):"")):("Érdekesség · "+x.c);
    w.children[1].textContent=x.t;w.children[2].textContent=x.b;b.appendChild(w);if(!x.ann){kisRd()[x.t]=1;}});
  DAY.it=it;$("dyAuto").checked=store.dayAuto!==false;$("dySpeak").classList.toggle("hide",!window.speechSynthesis);save(store);}
function dayChip(){var c=$("dyChip");if(!c)return;var d=new Date(),it=dayFor(d);$("dyChipD").textContent=MHU[d.getMonth()]+" "+d.getDate()+".";
  $("dyChipT").textContent=(it[0].ann?"Ezen a napon: ":"")+it[0].t;c.classList.toggle("ann",!!it[0].ann);}
function dayOpen(){DAY.off=0;dayRender();var m=$("dayModal");m.classList.remove("hide");m.querySelector(".mcard").scrollTop=0;try{$("dyClose").focus({preventScroll:true});}catch(e){}m.querySelector(".mcard").scrollTop=0;}
function dayClose(){daySpeakStop();$("dayModal").classList.add("hide");}
function daySpeakStop(){DAY.spk=false;try{if(window.speechSynthesis)speechSynthesis.cancel();}catch(e){}var b=$("dySpeak");if(b)b.textContent="🔊 Felolvasás";}
function daySpeak(){if(DAY.spk){daySpeakStop();return;}if(!window.speechSynthesis)return;var dt=dayDate(),parts=["Napi tudtad-e? "+dayDateTxt(dt)+"."];
  (DAY.it||[]).forEach(function(x){parts.push((x.ann?"Ezen a napon"+(x.y?", "+x.y+"-ben":"")+". ":"")+x.t+".");parts=parts.concat(x.b.match(/[^.!?…]+[.!?…]+[”"]?|[^.!?…]+$/g)||[x.b]);});
  try{speechSynthesis.cancel();var vs=speechSynthesis.getVoices()||[],v=vs.filter(function(x){return /^hu/i.test(x.lang);})[0];DAY.spk=true;$("dySpeak").textContent="⏹ Leállítás";
    parts.forEach(function(t,i){var u=new SpeechSynthesisUtterance(t.trim());u.lang="hu-HU";if(v)u.voice=v;u.rate=0.98;u.pitch=1;
      if(i===parts.length-1)u.onend=function(){if(DAY.spk)daySpeakStop();};speechSynthesis.speak(u);});}catch(e){daySpeakStop();}}
function dayAuto(){var k=dayToday();dayChip();if(store.dayAuto===false||store.daySeen===k)return;if(curSec()!=="home"||document.body.classList.contains("wzon"))return;
  if(document.querySelector(".modal:not(.hide)"))return;store.daySeen=k;save(store);dayOpen();}
$("dyChip").addEventListener("click",dayOpen);
$("dyClose").addEventListener("click",dayClose);
$("dayModal").addEventListener("click",function(e){if(e.target===this)dayClose();});
$("dyPrev").addEventListener("click",function(){if(DAY.off>-366){DAY.off--;dayRender();}});
$("dyNext").addEventListener("click",function(){if(DAY.off<366){DAY.off++;dayRender();}});
$("dySpeak").addEventListener("click",daySpeak);
$("dyAuto").addEventListener("change",function(){store.dayAuto=this.checked;save(store);});
dayChip();setTimeout(dayAuto,1500);
document.addEventListener("visibilitychange",function(){if(!document.hidden)setTimeout(dayAuto,600);});

/* ===== RANGLISTA: becenév + közös adatbázis (signed-in nézők) ===== */
/* ugyanaz a becenév több készülékről / böngészőből (pl. iPhone Safari + főképernyős app) egy sorba vonva, mezőnként a legjobb eredménnyel */
function lbDedupe(rows){var G={},out=[];rows.forEach(function(r){var k=String(r.nick||"").trim().toLowerCase().replace(/\s+/g," ");if(!k){out.push(r);return;}(G[k]=G[k]||[]).push(r);});
  Object.keys(G).forEach(function(k){var g=G[k];if(g.length===1){out.push(g[0]);return;}
    g.sort(function(a,b){return String(b.at||"").localeCompare(String(a.at||""));});var m=Object.assign({},g[0]);
    ["total","quiz","hangar","ter"].forEach(function(f){g.forEach(function(r){if(r[f]!=null&&(m[f]==null||r[f]>m[f]))m[f]=r[f];});});
    ["sim","dd"].forEach(function(f){g.forEach(function(r){if(r[f]!=null&&(m[f]==null||r[f]<m[f]))m[f]=r[f];});});
    if(g.some(function(r){return r._id===LB.me;}))m._id=LB.me;m._ids=g.map(function(r){return r._id;});out.push(m);});
  return out.sort(function(a,b){return (b.total||0)-(a.total||0);});}
var LB={db:null,me:null,unsub:null,rows:[],
  nick:function(){try{return localStorage.getItem(KEY+"-nick")||"";}catch(e){return "";}},
  setNick:function(n){try{localStorage.setItem(KEY+"-nick",n);}catch(e){}},
  total:function(){return (store.bonus||0)+(store.best||0)+(store.hgBest||0)+(store.simBest!=null?Math.max(0,12-store.simBest)*250:0)+(store.terBest||0)*250+(store.ddBest!=null?Math.max(0,15-store.ddBest)*100:0);},
  init:async function(){if(CFG.offline){LB.status("Offline mód bekapcsolva: a ranglista szünetel. Az eredményeid a készüléken gyűlnek, és visszakapcsoláskor feltöltődnek.");return;}
    if(LB.db){LB.status("");LB.push();return;}
    if(!window.claude||!claude.use){if(window.PZH_FIREBASE)return LB.initFirebase();LB.status("A ranglista ebben a változatban nincs bekapcsolva. A játék enélkül is működik, az eredményeid a készüléken maradnak.");return;}
    try{var db=await claude.use("db"),user=await claude.use("user");if(!db||!user){LB.status("A ranglista most nem érhető el (bejelentkezés kell). A játék enélkül is működik, az eredményeid a készüléken maradnak.");return;}
      LB.db=db;LB.me=await user.id();LB.status("");
      LB.unsub=db.collection("board").orderBy("total","desc").limit(500).onSnapshot(function(s){LB.rows=lbDedupe(s.docs.map(function(d){var x=d.data();x._id=d.id;return x;}));LB.render();},function(){LB.status("A ranglista kapcsolata megszakadt.");});
      if(LB.nick())LB.push();}catch(e){LB.status("A ranglista most nem érhető el.");}},
  status:function(t){var n=$("lbStatus");if(n){n.textContent=t;n.classList.toggle("hide",!t);}},
  push:async function(force){if(CFG.offline)return "offline";if(CFG.rank===false)return "rankoff";if(!LB.nick())return "nonick";if(!LB.db||!LB.me){LB.want=true;return "nodb";}var d={nick:LB.nick().slice(0,24),total:LB.total(),quiz:store.best||0,hangar:store.hgBest||0,
      sim:store.simBest!=null?store.simBest:null,ter:store.terBest!=null?store.terBest:null,dd:store.ddBest!=null?store.ddBest:null,at:new Date().toISOString()};
    if(store.bonus){d.bon=store.bonus|0;d.ps=store.pStreak|0;}
    if(store.bat)d.bat=+store.bat;if(store.wk){d.wk=store.wk;d.wkn=store.wkN||0;}if(store.daily&&store.daily.d){d.dly=store.daily.ok;d.dlyD=store.daily.d;d.stk=store.dstreak||0;}
    var key=JSON.stringify(d.bon+"|"+d.total+"|"+d.nick+"|"+d.quiz+"|"+d.hangar+"|"+d.sim+"|"+d.ter+"|"+d.dd+"|"+d.bat+"|"+d.dly+"|"+d.dlyD+"|"+d.wkn);
    if(!force&&LB.last===key)return LB.lastRes||"same";LB.last=key;LB.beatAt=Date.now();LB.lastRes="pending";
    try{await LB.db.doc("board/"+LB.me).set(d);LB.okAt=Date.now();LB.lastRes="ok";return "ok";}
    catch(e){if(d.bat!=null||d.dly!=null||d.wk!=null||d.bon!=null){delete d.bon;delete d.ps;delete d.bat;delete d.dly;delete d.dlyD;delete d.stk;delete d.wk;delete d.wkn;try{await LB.db.doc("board/"+LB.me).set(d);LB.okAt=Date.now();LB.lastRes="ok";return "ok";}catch(e3){e=e3;}}
      if(d.play!=null){LB.playOK=false;delete d.play;delete d.hide;try{await LB.db.doc("board/"+LB.me).set(d);LB.okAt=Date.now();LB.lastRes="ok";return "ok";}catch(e2){e=e2;}}
      LB.last=null;LB.lastRes="err";LB.status("Az eredmény mentése nem sikerült ("+(e&&e.code||"hiba")+"). Újrapróbálom, amint van kapcsolat.");return "err";}},
  beat:function(){},
  remove:async function(){if(!LB.db||!LB.me)return;try{var r=LB.db.doc("board/"+LB.me);if(r.delete)await r.delete();}catch(e){}LB.last=null;},
  render:function(){LB.renderView();renderDrawer();renderOnline();}
};
var LBV=[["total","Összesített",-1],["dly","Napi",-1],["bat","Ütegek",-1],["quiz","Kvíz",-1],["hangar","Raktár",-1],["sim","Tűzfeladat",1],["ter","Terep",-1],["dd","Lőszertároló",1]],lbView="total";
function lbVal(r,k){var v=r[k];if(v==null||v==="")return null;return +v;}
function lbFmt(k,v){return k==="sim"||k==="dd"?v+" hiba":k==="ter"?v+" / 8":k==="dly"?v+" / 5":fmt(v)+" p";}
function ago(iso){var t=Date.parse(iso);if(!t)return "";var m=(Date.now()-t)/60000;if(m<1)return "most";if(m<60)return Math.round(m)+" perce";if(m<1440)return Math.round(m/60)+" órája";return Math.round(m/1440)+" napja";}
LB.renderView=function(){var tb=$("lbBody");if(!tb)return;
  var tabs=$("lbTabs");tabs.innerHTML="";LBV.forEach(function(v){var b=document.createElement("button");b.type="button";b.className="tab"+(v[0]===lbView?" on":"");b.textContent=v[1];
    b.addEventListener("click",function(){lbView=v[0];LB.renderView();});tabs.appendChild(b);});
  var vw=LBV.filter(function(v){return v[0]===lbView;})[0],k=vw[0],dir=vw[2];if(k==="bat")return lbBatView(tb);
  var tdy=dayStr(0);var rows=LB.rows.filter(function(r){var v=lbVal(r,k);return r.nick&&v!=null&&(dir>0||v>0||k==="total")&&(k!=="dly"||r.dlyD===tdy);});
  rows.sort(function(a,b){var d=(lbVal(a,k)-lbVal(b,k))*dir;return d!==0?d:(lbVal(b,"total")||0)-(lbVal(a,"total")||0);});
  var now=Date.now(),act=LB.rows.filter(function(r){return r.at&&now-Date.parse(r.at)<3600000;}).length;
  var lv=$("lbLive");if(LB.db&&!isOff()){lv.classList.remove("hide");lv.textContent=LB.rows.length+" játékos a listán";}else lv.classList.add("hide");
  var me=$("lbMe");me.innerHTML="";var nk=LB.nick();
  if(!nk){var sp=document.createElement("span");sp.textContent="Még nincs beceneved, ezért nem szerepelsz a listán.";var bt=document.createElement("button");bt.type="button";bt.className="btn small";bt.textContent="Becenév megadása";
    bt.addEventListener("click",function(){route("set");setTimeout(function(){$("nickIn").focus();},50);});me.appendChild(sp);me.appendChild(bt);}
  else{var pos=-1;rows.forEach(function(r,i){if(r._id===LB.me)pos=i;});
    me.innerHTML="<span>Becenév: <b></b></span><span>Összpontszám: <b></b></span><span>Helyezés (<i></i>): <b></b></span>";
    var bs=me.querySelectorAll("b");bs[0].textContent=nk;bs[1].textContent=fmt(LB.total());me.querySelector("i").textContent=vw[1].toLowerCase();bs[2].textContent=pos>=0?(pos+1)+". / "+rows.length:"–";}
  var hd=$("lbHead");hd.innerHTML="";["#","Becenév",vw[1],k==="total"?"Kvíz":"Össz.","Utoljára"].forEach(function(h,j){var th=document.createElement("th");th.textContent=h;if(j===2||j===3)th.className="num";hd.appendChild(th);});
  tb.innerHTML="";
  if(!rows.length){var tr=document.createElement("tr");tr.innerHTML="<td colspan='5' style='color:var(--muted)'></td>";tr.firstChild.textContent=LB.db?"Ebben a kategóriában még nincs eredmény. Játssz egy kört!":"A ranglista hálózat nélkül vagy ebben a változatban nem érhető el.";tb.appendChild(tr);return;}
  rows.forEach(function(r,i){var tr=document.createElement("tr");if(r._id===LB.me)tr.className="me";if(i<3)tr.className+=" podium";
    var c=[String(i+1),rankOf(r.total||0).a+" "+r.nick,lbFmt(k,lbVal(r,k)),k==="total"?fmt(r.quiz||0)+" p":fmt(r.total||0)+" p",ago(r.at)];
    c.forEach(function(v,j){var td=document.createElement("td");td.textContent=v;if(j===2||j===3)td.className="num";if(j===4)td.className="when";
      if(false){var d=document.createElement("span");d.className="dot";d.title="Aktív az elmúlt órában";td.appendChild(d);}
      tr.appendChild(td);});tb.appendChild(tr);});};
setInterval(function(){if(curSec()==="rank")LB.renderView();},60000);
/* ===== RANGLISTA-FÜL minden felületen + ki játszik most ===== */
var PLAYN={home:"menü",start:"kvíz",game:"kvíz",end:"kvíz",sim:"tűzfeladat",simEnd:"tűzfeladat",dd:"lőszertároló",ter:"terepjárás",terEnd:"terepjárás",hangar:"lőszerraktár",hangarEnd:"lőszerraktár",kis:"kisokos",rank:"ranglista",set:"beállítások",share:"megosztás"};
var dView="total";
function lbOnline(){return [];var now=Date.now();return LB.rows.filter(function(r){return r.nick&&!r.hide&&r.at&&now-Date.parse(r.at)<180000;}).sort(function(a,b){return Date.parse(b.at)-Date.parse(a.at);});}
function lbRows(k){var vw=LBV.filter(function(v){return v[0]===k;})[0],dir=vw[2];
  var rows=LB.rows.filter(function(r){var v=lbVal(r,k);return r.nick&&v!=null&&(dir>0||v>0||k==="total");});
  rows.sort(function(a,b){var d=(lbVal(a,k)-lbVal(b,k))*dir;return d!==0?d:(lbVal(b,"total")||0)-(lbVal(a,"total")||0);});return rows;}
function renderOnline(){var on=lbOnline(),ch=$("onChip");if(!ch)return;var live=LB.db&&!isOff();
  ch.classList.toggle("hide",!live||!on.length);$("onN").textContent=on.length+" online";
  ch.title=on.slice(0,12).map(function(r){return r.nick+(r.play?" – "+r.play:"");}).join("\n");
  $("lbTabN").textContent=live&&on.length?String(on.length):"";
  var q=$("qLive");if(q){var oth=on.filter(function(r){return r._id!==LB.me;});q.classList.toggle("hide",!live||!oth.length);
    q.textContent="";if(oth.length){var i=document.createElement("i");q.appendChild(i);q.appendChild(document.createTextNode(" Most játszik: "+oth.slice(0,4).map(function(r){return r.nick+(r.play?" ("+r.play+")":"");}).join(", ")+(oth.length>4?" és még "+(oth.length-4):"")));}}}
function renderDrawer(){var dr=$("lbDrawer");if(!dr||!dr.classList.contains("open"))return;
  var tb=$("lbdTabs");tb.innerHTML="";LBV.forEach(function(v){var b=document.createElement("button");b.type="button";b.className="tab"+(v[0]===dView?" on":"");b.textContent=v[1];b.addEventListener("click",function(){dView=v[0];renderDrawer();});tb.appendChild(b);});
  var rows=lbRows(dView),ol=$("lbdList");ol.innerHTML="";var on=lbOnline(),onId={};on.forEach(function(r){onId[r._id]=r;});
  $("lbdLive").textContent=LB.db&&!isOff()?LB.rows.length+" játékos":"offline";
  if(!rows.length){var li=document.createElement("li");li.className="empty";li.textContent=LB.db?"Még nincs eredmény ebben a kategóriában.":"A ranglista most nem érhető el (offline vagy nincs bekapcsolva).";ol.appendChild(li);}
  rows.slice(0,20).forEach(function(r,i){var li=document.createElement("li");if(r._id===LB.me)li.className="me";if(i<3)li.className+=" pod";
    var n=document.createElement("span");n.className="n";n.textContent=i+1;var nm=document.createElement("span");nm.className="nm";nm.textContent=r.nick;
    if(onId[r._id]){var d=document.createElement("i");d.className="dot";d.title="Online"+(r.play?" – "+r.play:"");nm.appendChild(d);}
    var v=document.createElement("b");v.textContent=lbFmt(dView,lbVal(r,dView));li.appendChild(n);li.appendChild(nm);li.appendChild(v);ol.appendChild(li);});
  var me=$("lbdMe"),pos=-1;rows.forEach(function(r,i){if(r._id===LB.me)pos=i;});
  me.textContent=LB.nick()?("Te: "+LB.nick()+" · "+(pos>=0?(pos+1)+". hely / "+rows.length:"még nincs helyezés")+" · "+fmt(LB.total())+" p"):"Adj meg becenevet a Beállításokban, hogy felkerülj.";
  var od=$("lbdOn");od.textContent="";if(on.length){var h=document.createElement("b");h.textContent="Most online ("+on.length+")";od.appendChild(h);
    on.slice(0,10).forEach(function(r){var p=document.createElement("div");var i=document.createElement("i");i.className="dot";p.appendChild(i);p.appendChild(document.createTextNode(r.nick+(r.play?" – "+r.play:"")));od.appendChild(p);});}}
function drawer(open){var dr=$("lbDrawer");dr.classList.toggle("open",open);dr.setAttribute("aria-hidden",open?"false":"true");dr.inert=!open;$("lbTab").setAttribute("aria-expanded",open?"true":"false");
  if(open){dView=curSec()==="game"?"quiz":curSec()==="hangar"?"hangar":curSec()==="sim"?"sim":curSec()==="ter"?"ter":curSec()==="dd"?"dd":"total";renderDrawer();}}
$("lbTab").addEventListener("click",function(){drawer(!$("lbDrawer").classList.contains("open"));});
$("onChip").addEventListener("click",function(){drawer(true);});
$("lbdClose").addEventListener("click",function(){drawer(false);});
$("lbdFull").addEventListener("click",function(){drawer(false);go("rank");});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&$("lbDrawer").classList.contains("open"))drawer(false);});
/* v1.46: Esc bezárja a felugró ablakokat (kártya, napi tudtad-e, Kisokos-játék, jelzés) */
document.addEventListener("keydown",function(e){if(e.key!=="Escape")return;function op(id){var m=$(id);return m&&!m.classList.contains("hide");}
  if(op("exitModal"))return;if(op("repModal")&&window.repClose){repClose();return;}if(op("k2Modal")&&window.k2Close){k2Close();return;}if(op("cardModal")&&window.closeCard){closeCard();return;}if(op("dayModal")&&window.dayClose){dayClose();}});
document.addEventListener("pointerdown",function(e){var dr=$("lbDrawer");if(dr.classList.contains("open")&&!e.target.closest("#lbDrawer,#lbTab,#onChip"))drawer(false);});
setInterval(function(){renderOnline();renderDrawer();},20000);


/* Firebase-ranglista a GitHub Pages változathoz (firebase-config.js tölti ki a window.PZH_FIREBASE-t) */
LB.loadScript=function(src){return new Promise(function(res,rej){var s=document.createElement("script");s.src=src;s.onload=res;s.onerror=rej;document.head.appendChild(s);});};
LB.initFirebase=async function(){if(LB.initing||LB.db)return;LB.initing=true;try{await LB._initFb();}finally{LB.initing=false;}};
LB._initFb=async function(){var V="10.12.2",B="https://www.gstatic.com/firebasejs/"+V+"/";
  if(!navigator.onLine){LB.status("Offline vagy: a ranglista hálózat nélkül nem frissül, a játék működik. Az eredményeid kapcsolatkor feltöltődnek.");return;}
  try{if(!window.firebase){await LB.loadScript(B+"firebase-app-compat.js");await LB.loadScript(B+"firebase-auth-compat.js");await LB.loadScript(B+"firebase-firestore-compat.js");}
    if(!firebase.apps.length)firebase.initializeApp(window.PZH_FIREBASE);
    var cred=await firebase.auth().signInAnonymously();LB.me=cred.user.uid;var fs=firebase.firestore();
    var mt=null;try{mt=localStorage.getItem("pzh-milliomos-v1-mtok");}catch(e){}
    if(mt){try{await fs.doc("members/"+LB.me).set({t:mt,at:new Date().toISOString()});}catch(e){}}
    LB.db={doc:function(path){var r=fs.doc(path);return {set:function(d){return r.set(d);},delete:function(){return r.delete();}};}};
    fs.collection("board").orderBy("total","desc").limit(500).onSnapshot(function(s){LB.rows=lbDedupe(s.docs.map(function(d){var x=d.data();x._id=d.id;return x;}));LB.render();},function(){LB.status("A ranglista kapcsolata megszakadt.");});
    LB.status("");if(LB.nick())LB.push();}
  catch(e){LB.status("A ranglista most nem érhető el ("+(e&&e.code||"hiba")+"). A játék enélkül is működik.");}};
$("nickSave").addEventListener("click",function(){var v=$("nickIn").value.trim().replace(/\s+/g," ");if(v.length<2){$("nickMsg").textContent="Legalább 2 karakter legyen.";return;}
  var lv=v.toLowerCase(),taken=(LB.rows||[]).some(function(r){return String(r.nick||"").trim().toLowerCase().replace(/\s+/g," ")===lv&&(r._ids||[r._id]).indexOf(LB.me)<0;});
  if(taken&&lv!==LB.nick().toLowerCase()&&!confirm("Ezt a becenevet már használja valaki a ranglistán. Ha te vagy az (másik telefonról), maradhat – az eredmények egy sorba kerülnek. Ha nem, válassz másikat. Mented így?"))return;
  var real=/^[A-ZÁÉÍÓÖŐÚÜŰ][a-záéíóöőúüű]+\s+[A-ZÁÉÍÓÖŐÚÜŰ][a-záéíóöőúüű]+$/.test(v)||/(honvéd|őrvezető|tizedes|szakaszvezető|őrmester|főtörzs|zászlós|hadnagy|százados|őrnagy|alezredes|ezredes)/i.test(v);
  LB.setNick(v.slice(0,24));if(real){$("nickMsg").textContent="Mentve, de ez valódi névnek vagy rendfokozatnak tűnik. Biztonsági okból jobb egy álnév (pl. Medve07).";LB.last=null;LB.push();renderStats();return;}
  $("nickMsg").textContent=LB.db?"Mentve. Az eredményeid ezzel a névvel kerülnek a ranglistára.":"Mentve a készülékre. A ranglistára hálózaton, a megosztott linken kerülsz fel.";LB.last=null;LB.push();renderStats();});
$("nickIn").value=LB.nick();
(function(){var n=LB.nick();if(!n)return;var real=/^[A-ZÁÉÍÓÖŐÚÜŰ][a-záéíóöőúüű]+\s+[A-ZÁÉÍÓÖŐÚÜŰ][a-záéíóöőúüű]+$/.test(n)||/(honvéd|őrvezető|tizedes|szakaszvezető|őrmester|főtörzs|zászlós|hadnagy|százados|őrnagy|alezredes|ezredes)/i.test(n);
  var k="pzh-milliomos-v1-nickwarn";try{if(!real||localStorage.getItem(k))return;localStorage.setItem(k,"1");}catch(e){return;}
  setTimeout(function(){toast("Biztonsági kérés: a beceneved valódi névnek tűnik. Kérlek, cseréld álnévre a Beállításokban.");},2500);})();
LB.init();

/* ===== alkalmazás megosztása ===== */
function dlBase(){try{var u=new URL(location.href);u.hash="";u.search="";if(u.protocol==="http:"||u.protocol==="https:"){u.pathname=u.pathname.replace(/index\.html$/i,"");return u.href;}}catch(e){}
  return window.PZH_SHARE_URL||"";}
function resolveShareUrl(){var b=dlBase();if(!b)return "";if(window.DL&&DL.shMode==="pk"&&shPkKey())return b+"?pk="+encodeURIComponent(shPkKey());return (window.DL&&window.dlShareCode)?b+"?m="+dlShareCode():b;}
function shPkKey(){if(!window.QE||!QE.ed)return "";try{return localStorage.getItem("pzhPK")||"";}catch(e){return "";}}
var SHARE_URL=resolveShareUrl();
function renderShare(){
  SHARE_URL=resolveShareUrl();var field=$("shareUrl"),qr=$("qr");if(field)field.value=SHARE_URL||"A megosztáshoz előbb töltsd fel az alkalmazást webtárhelyre.";
  if(qr){qr.innerHTML="";if(SHARE_URL&&window.QRCode){try{new QRCode(qr,{text:SHARE_URL,width:180,height:180,colorDark:"#101310",colorLight:"#ffffff",correctLevel:QRCode.CorrectLevel.M});}catch(e){qr.textContent="A QR-kód nem készíthető el. Használd a linkmásolást.";}}else{qr.textContent=SHARE_URL?"A QR-kód most nem tölthető be (nincs hálózat). Használd a linkmásolást.":"QR-kód a közzétett alkalmazáslinkhez jelenik meg.";}}
  var how=$("howto");if(how)how.classList.toggle("hide",!SHARE_URL||!/^https?:/.test(SHARE_URL));
  var pkOK=!!shPkKey();if(!pkOK&&window.DL)DL.shMode="op";var pk=!!(window.DL&&DL.shMode==="pk");
  $("shMode").classList.toggle("hide",!pkOK);$("shOp").classList.toggle("on",!pk);$("shPk").classList.toggle("on",pk);$("shOp").setAttribute("aria-selected",String(!pk));$("shPk").setAttribute("aria-selected",String(pk));
  $("shWarn").classList.toggle("hide",!pk);$("shOpt").classList.toggle("hide",pk);document.querySelector("#share .dlcode").classList.toggle("hide",pk);
  if(window.dlShareCode){var c=pk?"PARANCSNOKI":dlShareCode();$("shCode").textContent=c;$("qrCodeTx").textContent=c;}
}
if(navigator.share){$("nativeShare").classList.remove("hide");$("nativeShare").addEventListener("click",function(){SHARE_URL=resolveShareUrl();if(!SHARE_URL){toast("Előbb tedd közzé az alkalmazást egy webcímen.");return;}var pk=window.DL&&DL.shMode==="pk";navigator.share({title:pk?"PzH Milliomos – parancsnoki verzió":"PzH Milliomos",text:pk?"PzH Milliomos parancsnoki verzió – nyisd meg és telepítsd appként (ne add tovább):":"PzH Milliomos – nyisd meg és telepítsd appként:",url:SHARE_URL}).catch(function(){});});}
$("shOp").addEventListener("click",function(){DL.shMode="op";renderShare();});
$("shPk").addEventListener("click",function(){DL.shMode="pk";renderShare();});
$("copyBtn").addEventListener("click",async function(){SHARE_URL=resolveShareUrl();if(!SHARE_URL){toast("Előbb tedd közzé az alkalmazást egy webcímen.");return;}var b=this;try{if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(SHARE_URL);}else{var f=$("shareUrl");f.value=SHARE_URL;f.focus();f.select();if(!document.execCommand("copy"))throw new Error("Másolás nem támogatott");}b.textContent="Másolva ✓";toast("Az alkalmazás linkje másolva.");setTimeout(function(){b.textContent="Másolás";},1800);}catch(e){var f=$("shareUrl");f.value=SHARE_URL;f.focus();f.select();toast("Jelöld ki és másold ki a megjelenő linket.");}});
if($("homeShare"))$("homeShare").addEventListener("click",function(){show("share");renderShare();});
var oldRoute=route;route=function(t){oldRoute(t);if(t==="share")renderShare();};
/* ===== HANG: Web Audio szintézis (külső fájl nélkül) ===== */
var SND=(function(){
  var revIn=null,ac=null,master,music,sfx,started=false,timer=null,nextBar=0,bar=0,noiseBuf=null;
  function ctx(){if(ac)return ac;var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;ac=new C();
    master=ac.createGain();master.gain.value=CFG.vol;master.connect(ac.destination);
    var comp=ac.createDynamicsCompressor();comp.threshold.value=-20;comp.knee.value=12;comp.ratio.value=8;comp.attack.value=0.002;comp.release.value=0.28;comp.connect(master);
    music=ac.createGain();music.gain.value=CFG.music?0.16*CFG.mvol:0;music.connect(comp);
    sfx=ac.createGain();sfx.gain.value=CFG.sfx?0.55*CFG.svol:0;sfx.connect(comp);
    noiseBuf=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);var d=noiseBuf.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1;
    try{var rv=ac.createConvolver();rv.buffer=mkIR(3.4);revIn=ac.createGain();revIn.connect(rv);var rg=ac.createGain();rg.gain.value=0.6;rv.connect(rg);rg.connect(sfx);}catch(e){revIn=null;}
    return ac;}
  function hz(n){return 440*Math.pow(2,(n-69)/12);}
  var N={C3:48,D3:50,E3:52,F3:53,G3:55,A3:57,Bb3:58,C4:60,Cs4:61,D4:62,E4:64,F4:65,G4:67,A4:69,Bb4:70,C5:72,Cs5:73,D5:74,E5:76,F5:77,G5:79,A5:81,C6:84,E6:88,G6:91,D2:38,Bb1:34,F2:41,C2:36,G2:43,A2:45};
  function env(g,t,a,peak,dur,rel){g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+a);g.gain.setValueAtTime(peak,t+Math.max(a,dur-rel));g.gain.exponentialRampToValueAtTime(0.0001,t+dur);}
  /* zenei hangszerek */
  function pad(freqs,t,dur){freqs.forEach(function(f){[ -6,6].forEach(function(dt){var o=ac.createOscillator(),g=ac.createGain(),lp=ac.createBiquadFilter();
    o.type="sawtooth";o.frequency.value=f;o.detune.value=dt;lp.type="lowpass";lp.frequency.value=900;lp.Q.value=0.4;
    o.connect(lp);lp.connect(g);g.connect(music);env(g,t,0.9,0.05,dur,0.9);o.start(t);o.stop(t+dur+0.05);});});}
  function brass(f,t,dur){var o=ac.createOscillator(),o2=ac.createOscillator(),g=ac.createGain(),lp=ac.createBiquadFilter(),vib=ac.createOscillator(),vg=ac.createGain();
    o.type="sawtooth";o2.type="sawtooth";o.frequency.value=f;o2.frequency.value=f;o2.detune.value=8;
    vib.frequency.value=5;vg.gain.value=f*0.006;vib.connect(vg);vg.connect(o.frequency);vg.connect(o2.frequency);
    lp.type="lowpass";lp.Q.value=1;lp.frequency.setValueAtTime(500,t);lp.frequency.linearRampToValueAtTime(2200,t+0.12);lp.frequency.linearRampToValueAtTime(1300,t+dur);
    o.connect(lp);o2.connect(lp);lp.connect(g);g.connect(music);env(g,t,0.06,0.12,dur,0.25);
    [o,o2,vib].forEach(function(x){x.start(t);x.stop(t+dur+0.05);});}
  function bass(f,t,dur){var o=ac.createOscillator(),g=ac.createGain();o.type="triangle";o.frequency.value=f;o.connect(g);g.connect(music);env(g,t,0.02,0.22,dur,0.3);o.start(t);o.stop(t+dur+0.05);}
  function timp(t,v){var o=ac.createOscillator(),g=ac.createGain();o.type="sine";o.frequency.setValueAtTime(110,t);o.frequency.exponentialRampToValueAtTime(58,t+0.5);
    o.connect(g);g.connect(music);env(g,t,0.005,0.5*v,1.2,1.1);o.start(t);o.stop(t+1.3);}
  function snare(t,v){var s=ac.createBufferSource(),g=ac.createGain(),bp=ac.createBiquadFilter();s.buffer=noiseBuf;bp.type="bandpass";bp.frequency.value=2200;bp.Q.value=0.7;
    s.connect(bp);bp.connect(g);g.connect(music);env(g,t,0.002,0.18*v,0.16,0.14);s.start(t,Math.random());s.stop(t+0.2);}
  /* 8 ütemes hősi téma d-mollban, 72 BPM */
  var BEAT=60/72,BARLEN=BEAT*4;
  var CH=[[N.D3,N.F3,N.A3],[N.Bb3-12,N.D3,N.F3],[N.F3,N.A3,N.C4],[N.C3,N.E3,N.G3],[N.D3,N.F3,N.A3],[N.G3-12,N.Bb3-12,N.D3],[N.A3-12,N.Cs4-12,N.E3],[N.A3-12,N.Cs4-12,N.E3]];
  var BS=[N.D2,N.Bb1,N.F2,N.C2,N.D2,N.G2,N.A2,N.A2];
  var MEL=[[[N.D5,2],[N.A4,1],[N.D5,1]],[[N.F5,3],[N.E5,0.5],[N.D5,0.5]],[[N.C5,2],[N.A4,1],[N.C5,1]],[[N.E5,4]],
           [[N.D5,2],[N.F5,1],[N.A5,1]],[[N.G5,2],[N.F5,1],[N.D5,1]],[[N.E5,2],[N.Cs5,1],[N.E5,1]],[[N.A4,4]]];
  var MODE="normal";
  function tenseBar(t,i){var k=i%4,root=[N.D2,N.D2,N.Bb1,N.A2-12][k];
    pad([hz(root+12),hz(root+19)],t,BARLEN+0.3);
    for(var b=0;b<4;b++){var tb=t+b*BEAT;bass(hz(root),tb,0.18);bass(hz(root),tb+0.2,0.14);}
    for(var e=0;e<8;e++){var te=t+e*BEAT/2,o=ac.createOscillator(),g=ac.createGain();o.type="triangle";o.frequency.value=hz((e%2?N.Bb4:N.A4)+(k===3?1:0));o.connect(g);g.connect(music);env(g,te,0.005,0.05+0.012*(e%4),BEAT*0.4,BEAT*0.3);o.start(te);o.stop(te+BEAT*0.5);}
    timp(t,0.8);if(k===3){for(var r=0;r<8;r++)snare(t+BEAT*2+r*BEAT/4,0.18+r*0.05);}}
  var HB=60/54,HBAR=HB*4;
  var HCH=[[50,57,62,66],[47,54,59,62],[43,55,59,62],[42,54,57,62],[40,52,55,59],[45,52,57,61],[43,50,55,59],[45,52,57,61],[50,57,62,66],[47,54,59,62],[43,55,59,62],[38,54,57,62],[40,55,59,64],[45,52,57,61],[43,55,59,62],[50,57,62,66]];
  var HMEL=[[[69,2],[74,1.5],[76,.5]],[[78,3],[76,1]],[[74,2],[71,2]],[[69,4]],[[71,2],[73,1],[74,1]],[[76,3],[69,1]],[[71,1],[74,1],[79,2]],[[78,4]],
            [[81,2],[78,1],[76,1]],[[74,3],[76,1]],[[79,2],[78,1],[76,1]],[[74,4]],[[76,2],[79,1.5],[78,.5]],[[76,2],[73,2]],[[71,1],[74,1],[76,2]],[[74,4]]];
  function strings(freqs,t,dur){freqs.forEach(function(f,ix){[-7,0,7].forEach(function(dt){var o=ac.createOscillator(),g=ac.createGain(),lp=ac.createBiquadFilter(),vb=ac.createOscillator(),vg=ac.createGain();
    o.type="sawtooth";o.frequency.value=f;o.detune.value=dt;vb.frequency.value=5.2;vg.gain.value=f*0.004;vb.connect(vg);vg.connect(o.frequency);
    lp.type="lowpass";lp.frequency.setValueAtTime(700,t);lp.frequency.linearRampToValueAtTime(1600,t+dur*0.5);lp.frequency.linearRampToValueAtTime(900,t+dur);lp.Q.value=0.5;
    o.connect(lp);lp.connect(g);g.connect(music);env(g,t,1.3,ix===0?0.05:0.032,dur,1.2);[o,vb].forEach(function(x){x.start(t);x.stop(t+dur+0.1);});});});}
  function horn(f,t,dur,v){var o=ac.createOscillator(),o2=ac.createOscillator(),g=ac.createGain(),lp=ac.createBiquadFilter();o.type="sawtooth";o2.type="triangle";o.frequency.value=f;o2.frequency.value=f/2;
    lp.type="lowpass";lp.Q.value=0.8;lp.frequency.setValueAtTime(400,t);lp.frequency.linearRampToValueAtTime(1500,t+Math.min(.5,dur*.4));lp.frequency.linearRampToValueAtTime(800,t+dur);
    o.connect(lp);o2.connect(lp);lp.connect(g);g.connect(music);env(g,t,0.28,(v||0.11),dur,0.5);[o,o2].forEach(function(x){x.start(t);x.stop(t+dur+0.05);});}
  function hymnBar(t,i){var k=i%16;var ch=HCH[k];strings(ch.slice(1).map(hz),t,HBAR+0.6);bass(hz(ch[0]-12),t,HB*3.6);
    if(k%4===0)timp(t,0.7);if(k%8===7){for(var r=0;r<14;r++)snare(t+HB*2+r*HB/7,0.12+r*0.03);timp(t+HB*3.5,0.9);}
    if(i>=4){var tt=t;HMEL[k].forEach(function(n){horn(hz(n[0]),tt,n[1]*HB*0.97,0.1);if(i>=20)horn(hz(n[0]-12),tt,n[1]*HB*0.97,0.05);tt+=n[1]*HB;});}}
  /* v1.45 „harctér” téma: d-moll, 92 BPM, 32 ütemes ív – mély vonós ostinato, taiko, halk indulódob, ritka kürtdallam. Magas, sistergő hangok nélkül, hogy ne zavarjon. */
  var WB=60/92,WBAR=WB*4;
  var WCH=[[50,53,57],[46,50,53],[53,57,60],[48,52,55],[50,53,57],[46,50,53],[43,46,50],[45,49,52]];
  var WRT=[38,34,41,36,38,34,31,33],WOST=[0,0,12,0,0,7,12,7];
  var WMEL=[[[62,1.5],[65,.5],[69,2]],[[70,3],[69,1]],[[69,1.5],[65,.5],[72,2]],[[67,4]],[[69,1.5],[74,.5],[72,1],[69,1]],[[70,2],[65,2]],[[67,1.5],[70,.5],[74,2]],[[73,4]]];
  function ost(f,t,dur,v){var o=ac.createOscillator(),o2=ac.createOscillator(),g=ac.createGain(),lp=ac.createBiquadFilter();o.type="sawtooth";o2.type="square";o.frequency.value=f;o2.frequency.value=f;o2.detune.value=-7;
    lp.type="lowpass";lp.Q.value=1.2;lp.frequency.setValueAtTime(1100,t);lp.frequency.exponentialRampToValueAtTime(380,t+dur);o.connect(lp);o2.connect(lp);lp.connect(g);g.connect(music);
    g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.09*v,t+0.006);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);[o,o2].forEach(function(x){x.start(t);x.stop(t+dur+0.02);});}
  function taiko(t,v){var o=ac.createOscillator(),g=ac.createGain();o.type="sine";o.frequency.setValueAtTime(92,t);o.frequency.exponentialRampToValueAtTime(42,t+0.38);o.connect(g);g.connect(music);env(g,t,0.004,0.55*v,0.55,0.5);o.start(t);o.stop(t+0.6);
    var s=ac.createBufferSource(),f=ac.createBiquadFilter(),g2=ac.createGain();s.buffer=noiseBuf;f.type="lowpass";f.frequency.value=380;s.connect(f);f.connect(g2);g2.connect(music);env(g2,t,0.002,0.22*v,0.12,0.1);s.start(t,Math.random());s.stop(t+0.15);}
  function msn(t,v){var s=ac.createBufferSource(),g=ac.createGain(),bp=ac.createBiquadFilter();s.buffer=noiseBuf;bp.type="bandpass";bp.frequency.value=1500;bp.Q.value=0.9;s.connect(bp);bp.connect(g);g.connect(music);env(g,t,0.002,0.11*v,0.09,0.08);s.start(t,Math.random());s.stop(t+0.11);}
  function wpad(freqs,t,dur,v){freqs.forEach(function(f){[-6,6].forEach(function(dt){var o=ac.createOscillator(),g=ac.createGain(),lp=ac.createBiquadFilter();o.type="sawtooth";o.frequency.value=f;o.detune.value=dt;lp.type="lowpass";lp.frequency.value=700;lp.Q.value=0.3;
    o.connect(lp);lp.connect(g);g.connect(music);env(g,t,1.0,0.022*v,dur,1.0);o.start(t);o.stop(t+dur+0.05);});});}
  function swell(t,dur){var s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noiseBuf;s.loop=true;f.type="lowpass";f.frequency.setValueAtTime(150,t);f.frequency.exponentialRampToValueAtTime(1300,t+dur);
    s.connect(f);f.connect(g);g.connect(music);g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.045,t+dur*0.95);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);s.start(t);s.stop(t+dur+0.05);}
  function warBar(t,i){var s=i%32,k=i%8,r=WRT[k],e=WB/2,ch=WCH[k].map(hz);
    var intro=s<4,brk=s>=20&&s<24,mel=(s>=12&&s<20)||s>=24,big=s>=24;
    /* vonós ostinato */
    for(var n=0;n<8;n++){if(brk&&n%2)continue;var v=(n%4===0?1:n%2?0.55:0.75)*(intro?0.55+s*0.12:brk?0.6:1);ost(hz(r+12+WOST[n]),t+n*e,e*0.85,v);}
    if(!intro||s>=2)wpad(ch,t,WBAR+0.3,big?1.25:brk?1.1:0.9);
    if(big||brk)bass(hz(r),t,WB*3.6);
    /* taiko: 1 . . 1 | 1 . 1 . */
    var tk=brk?[1,0,0,0,0.6,0,0,0]:[1,0,0,0.7,0.9,0,0.6,0];if(intro)tk=[1,0,0,0,s>=2?0.7:0,0,0,0];
    tk.forEach(function(x,j){if(x)taiko(t+j*e,x*(big?1.1:1));});
    /* halk indulódob */
    if(!intro&&!brk){[0.55,0.18,0.28,0.18,0.6,0.18,0.45,0.25].forEach(function(x,j){msn(t+j*e,x);});if(k===7){for(var q=0;q<4;q++)msn(t+WB*3+q*WB/4,0.3+q*0.12);}}
    if(s===23){for(var rr=0;rr<16;rr++)msn(t+rr*WB/4,0.15+rr*0.04);}
    if(s===3||s===11||s===23)swell(t+WB*2,WB*2);
    /* kürtdallam */
    if(mel){var tt=t;WMEL[k].forEach(function(m){horn(hz(m[0]),tt,m[1]*WB*0.95,0.075);if(big)horn(hz(m[0]-12),tt,m[1]*WB*0.95,0.04);tt+=m[1]*WB;});}}
  var BB=60/104;
  var RIFF=[[40,40,52,40,43,40,45,47],[40,40,52,40,50,47,45,43],[36,36,48,36,43,36,45,47],[38,38,50,38,45,47,50,52]];
  function bassG(f,t,dur){var o=ac.createOscillator(),o2=ac.createOscillator(),g=ac.createGain(),lp=ac.createBiquadFilter(),sh=ac.createWaveShaper();sh.curve=dcurve(2.2);
    o.type="sawtooth";o2.type="sine";o.frequency.value=f;o2.frequency.value=f/2;lp.type="lowpass";lp.Q.value=2;lp.frequency.setValueAtTime(1400,t);lp.frequency.exponentialRampToValueAtTime(320,t+0.22);
    o.connect(sh);sh.connect(lp);o2.connect(lp);lp.connect(g);g.connect(music);g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.32,t+0.006);g.gain.exponentialRampToValueAtTime(0.09,t+0.16);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
    [o,o2].forEach(function(x){x.start(t);x.stop(t+dur+0.02);});}
  function kick(t,v){var o=ac.createOscillator(),g=ac.createGain();o.type="sine";o.frequency.setValueAtTime(130,t);o.frequency.exponentialRampToValueAtTime(42,t+0.16);o.connect(g);g.connect(music);env(g,t,0.003,0.7*v,0.28,0.25);o.start(t);o.stop(t+0.3);}
  function hat(t,v){var s2=ac.createBufferSource(),g=ac.createGain(),hp=ac.createBiquadFilter();s2.buffer=noiseBuf;hp.type="highpass";hp.frequency.value=7500;s2.connect(hp);hp.connect(g);g.connect(music);env(g,t,0.002,0.08*v,0.05,0.04);s2.start(t,Math.random());s2.stop(t+0.06);}
  var GDIST=null;
  function pchord(root,t,dur,mute,v){if(!GDIST){GDIST=dcurve(40);}var g=ac.createGain(),sh=ac.createWaveShaper(),lp=ac.createBiquadFilter(),hp=ac.createBiquadFilter();sh.curve=GDIST;sh.oversample="2x";
    lp.type="lowpass";lp.frequency.value=mute?1300:3200;hp.type="highpass";hp.frequency.value=95;
    [0,7,12].forEach(function(iv,ix){[-9,9].forEach(function(dt){var o=ac.createOscillator();o.type="sawtooth";o.frequency.value=hz(root+iv);o.detune.value=dt+(ix?0:0);o.connect(sh);o.start(t);o.stop(t+dur+0.05);});});
    sh.connect(lp);lp.connect(hp);hp.connect(g);g.connect(music);g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime((v||0.05),t+0.005);g.gain.exponentialRampToValueAtTime(mute?0.0001:(v||0.05)*0.6,t+(mute?dur:dur*0.7));g.gain.exponentialRampToValueAtTime(0.0001,t+dur+0.04);}
  function crash(t,v){var s3=ac.createBufferSource(),g=ac.createGain(),bp=ac.createBiquadFilter();s3.buffer=noiseBuf;bp.type="highpass";bp.frequency.value=4500;s3.connect(bp);bp.connect(g);g.connect(music);env(g,t,0.003,0.12*(v||1),1.4,1.3);s3.start(t,Math.random());s3.stop(t+1.5);}
  var PCH=[[40,40,40,43],[40,40,38,36],[36,36,38,38],[40,43,45,47]];
  function bassBar(t,i){var sec=i%16,r=RIFF[i%4],e=BB/2,q=BB/4;
    if(sec<8){/* ROCK: basszus-riff + power-akkordok, egyenes dob */
      for(var n=0;n<8;n++){bassG(hz(r[n]),t+n*e,e*0.92);hat(t+n*e,n%2?0.6:1);}
      if(sec>=2){var pc=PCH[i%4];for(var c2=0;c2<4;c2++)pchord(pc[c2],t+c2*BB,BB*0.9,false,0.045);}
      kick(t,1);kick(t+BB*1.5,0.7);kick(t+BB*2,1);snare(t+BB,0.55);snare(t+BB*3,0.6);if(sec%4===0)crash(t,.7);if(i%4===3){snare(t+BB*3.5,0.4);snare(t+BB*3.75,0.5);}}
    else{/* METÁL: tompított lefojtott „chug”-ok, dupla lábdob, cintányér */
      var pat=[1,1,0,1,1,1,0,1,1,0,1,1,1,1,0,1],root=(sec%4===3)?43:40;
      for(var m2=0;m2<16;m2++){kick(t+m2*q,0.75);if(pat[m2])pchord(root-12+12,t+m2*q,q*0.8,true,0.05);if(m2%2===0)bassG(hz(root-12+12-12+12),t+m2*q,q*0.85);}
      if(sec%4===3){pchord(root+5,t+BB*2,BB*0.9,false,0.055);pchord(root+3,t+BB*3,BB*0.9,false,0.055);}
      snare(t+BB,0.7);snare(t+BB*3,0.75);crash(t,1);if(sec%2)crash(t+BB*2,.6);}}
  function barLen(){return MODE==="bass"?BB*4:((MODE==="tense"||MODE==="old")?BARLEN:(MODE==="hymn"?HBAR:WBAR));}
  function scheduleBar(t,i){if(MODE==="tense"){tenseBar(t,i);return;}if(MODE==="bass"){bassBar(t,i);return;}if(MODE==="hymn"){hymnBar(t,i);return;}if(MODE!=="old"){warBar(t,i);return;}var k=i%8;
    pad(CH[k].map(hz),t,BARLEN+0.4);
    bass(hz(BS[k]),t,BEAT*1.8);bass(hz(BS[k]),t+BEAT*2,BEAT*1.8);
    timp(t,k%4===0?1:0.6);timp(t+BEAT*2,0.35);
    snare(t+BEAT*3,0.5);snare(t+BEAT*3.5,0.35);snare(t+BEAT*3.75,0.45);
    if(i>=8||i%2===1){var tt=t;MEL[k].forEach(function(n){brass(hz(n[0]),tt,n[1]*BEAT*0.95);tt+=n[1]*BEAT;});}}
  function tick(){if(!ac)return;while(nextBar<ac.currentTime+1.2){scheduleBar(nextBar,bar++);nextBar+=barLen();}}
  function startMusic(){if(timer||!ac)return;nextBar=ac.currentTime+0.1;timer=setInterval(tick,250);tick();}
  function stopMusic(){if(timer){clearInterval(timer);timer=null;}}
  /* effektek */
  function tone(f,t,dur,type,vol,dest){var o=ac.createOscillator(),g=ac.createGain();o.type=type||"sine";o.frequency.value=f;o.connect(g);g.connect(dest||sfx);env(g,t,0.005,vol||0.3,dur,dur*0.8);o.start(t);o.stop(t+dur+0.05);return o;}
  function piano(f,t,vol){[1,2,3,4].forEach(function(h,i){tone(f*h,t,1.4/(i+1),"sine",(vol||0.25)/(h*h*0.8+0.2));});}
  function boom(vol,lp){var t=ac.currentTime,s=ac.createBufferSource(),g=ac.createGain(),f=ac.createBiquadFilter();s.buffer=noiseBuf;f.type="lowpass";f.frequency.setValueAtTime(lp||700,t);f.frequency.exponentialRampToValueAtTime(90,t+1.6);
    s.connect(f);f.connect(g);g.connect(sfx);env(g,t,0.01,vol,2,1.9);s.start(t);s.stop(t+2.1);
    var o=ac.createOscillator(),og=ac.createGain();o.frequency.setValueAtTime(75,t);o.frequency.exponentialRampToValueAtTime(28,t+0.9);o.connect(og);og.connect(sfx);env(og,t,0.005,vol*0.9,1,0.95);o.start(t);o.stop(t+1.05);}
  /* --- valósághű effekt-építőkockák --- */
  function mkIR(sec){var sr=ac.sampleRate,n=Math.floor(sr*sec),b=ac.createBuffer(2,n,sr);
    for(var c=0;c<2;c++){var d=b.getChannelData(c);for(var i=0;i<n;i++){var t=i/sr;d[i]=t<0.015?0:(Math.random()*2-1)*Math.pow(1-t/sec,2.4)*0.6;}
      [0.11,0.27,0.46,0.83,1.3].forEach(function(e,k){var j=Math.floor((e+c*0.013)*sr),L=Math.floor(sr*0.03);for(var q=0;q<L&&j+q<n;q++)d[j+q]+=(Math.random()*2-1)*(0.8-k*0.13)*(1-q/L);});}
    return b;}
  function dcurve(k){var n=2048,c=new Float32Array(n);for(var i=0;i<n;i++){var x=i*2/n-1;c[i]=(1+k)*x/(1+k*Math.abs(x));}return c;}
  function out(node,wet){node.connect(sfx);if(wet&&revIn){var g=ac.createGain();g.gain.value=wet;node.connect(g);g.connect(revIn);}}
  function nz(t,dur,type,f0,f1,q,peak,a,wet){var s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noiseBuf;s.loop=true;f.type=type;f.frequency.setValueAtTime(f0,t);if(f1)f.frequency.exponentialRampToValueAtTime(f1,t+dur);f.Q.value=q||0.7;
    s.connect(f);f.connect(g);g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+(a||0.004));g.gain.exponentialRampToValueAtTime(0.0001,t+dur);out(g,wet);s.start(t,Math.random()*1.5);s.stop(t+dur+0.05);}
  function sweep(t,f0,f1,dur,peak,type,wet){var o=ac.createOscillator(),g=ac.createGain();o.type=type||"sine";o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);
    g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+0.006);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);o.connect(g);out(g,wet);o.start(t);o.stop(t+dur+0.05);}
  function duck(t,len){if(!CFG.music)return;var v=0.16*CFG.mvol;music.gain.cancelScheduledValues(t);music.gain.setValueAtTime(v,t);music.gain.linearRampToValueAtTime(0.02,t+0.03);music.gain.setValueAtTime(0.02,t+len*0.5);music.gain.linearRampToValueAtTime(v,t+len);}
  var api={
    unlock:function(){if(!CFG.music&&!CFG.sfx)return;var c=ctx();if(!c)return;if(c.state==="suspended")c.resume();if(CFG.music)startMusic();},
    apply:function(){if(!ac){api.unlock();if(!ac)return;}var t=ac.currentTime;
      master.gain.setTargetAtTime(CFG.vol,t,0.05);music.gain.setTargetAtTime(CFG.music?0.16*CFG.mvol:0,t,0.05);sfx.gain.setTargetAtTime(CFG.sfx?0.55*CFG.svol:0,t,0.05);
      if(CFG.music||CFG.sfx){if(ac.state==="suspended")ac.resume();}if(CFG.music)startMusic();else stopMusic();},
    toggle:function(){if(CFG.music||CFG.sfx){CFG._prev={m:CFG.music,s:CFG.sfx};CFG.music=false;CFG.sfx=false;}
      else{var p=CFG._prev||{m:true,s:true};CFG.music=p.m;CFG.sfx=p.s;if(!CFG.music&&!CFG.sfx){CFG.music=true;CFG.sfx=true;}}
      saveCfg();api.apply();return api.isOn();},
    isOn:function(){return CFG.music||CFG.sfx;},
    ok:function(){return CFG.sfx&&ac&&ac.state==="running";},
    lock:function(){if(!api.ok())return;var t=ac.currentTime;tone(hz(N.D3),t,0.4,"triangle",0.12);tone(hz(N.A3),t,0.4,"sine",0.08);tone(hz(N.D4),t+0.02,0.35,"sine",0.1);},
    right:function(){if(!api.ok())return;var t=ac.currentTime;[N.C5,N.E5,N.G5,N.C6].forEach(function(n,i){piano(hz(n),t+i*0.09,0.28);});
      [N.C5,N.E5,N.G5].forEach(function(n){piano(hz(n),t+0.42,0.16);});piano(hz(N.E6),t+0.42,0.18);},
    wrong:function(){if(!api.ok())return;var t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain(),lp=ac.createBiquadFilter();o.type="sawtooth";
      o.frequency.setValueAtTime(220,t);o.frequency.exponentialRampToValueAtTime(98,t+0.7);lp.type="lowpass";lp.frequency.value=700;o.connect(lp);lp.connect(g);g.connect(sfx);env(g,t,0.01,0.22,0.8,0.5);o.start(t);o.stop(t+0.85);
      tone(hz(N.C3),t,0.8,"triangle",0.2);},
    ding:function(){if(!api.ok())return;var t=ac.currentTime;piano(hz(N.G5),t,0.22);piano(hz(N.C6),t+0.08,0.2);},
    chime:function(){if(!api.ok())return;var t=ac.currentTime;[N.E5,N.A5].forEach(function(n,i){tone(hz(n),t+i*0.07,0.5,"sine",0.15);});},
    boom:function(v,lp){if(!api.ok())return;boom(v,lp);},
    mg:function(v){if(!api.ok())return;var t=ac.currentTime,s2=ac.createBufferSource(),g=ac.createGain(),f=ac.createBiquadFilter();s2.buffer=noiseBuf;f.type="bandpass";f.frequency.value=1300;f.Q.value=.7;s2.connect(f);f.connect(g);g.connect(sfx);env(g,t,0.002,v||0.1,0.045,0.035);s2.start(t,Math.random()*1.5);s2.stop(t+0.06);},
    groan:function(p){if(!api.ok())return;p=p||1;var t=ac.currentTime+Math.random()*0.05,o=ac.createOscillator(),g=ac.createGain(),bp=ac.createBiquadFilter(),bp2=ac.createBiquadFilter(),lfo=ac.createOscillator(),lg=ac.createGain();
      o.type="sawtooth";o.frequency.setValueAtTime(150*p,t);o.frequency.linearRampToValueAtTime(175*p,t+0.25);o.frequency.exponentialRampToValueAtTime(62*p,t+1.5);
      lfo.frequency.value=7+Math.random()*4;lg.gain.value=14*p;lfo.connect(lg);lg.connect(o.frequency);
      bp.type="bandpass";bp.frequency.setValueAtTime(800,t);bp.frequency.linearRampToValueAtTime(520,t+1.4);bp.Q.value=4;bp2.type="bandpass";bp2.frequency.value=1250;bp2.Q.value=6;
      o.connect(bp);o.connect(bp2);bp.connect(g);bp2.connect(g);g.connect(sfx);g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.32,t+0.08);g.gain.setValueAtTime(0.28,t+0.7);g.gain.exponentialRampToValueAtTime(0.0001,t+1.6);
      [o,lfo].forEach(function(x){x.start(t);x.stop(t+1.65);});nz(t+0.9,0.8,"bandpass",900,400,1.2,0.05,0.05,0.1);},
    whistle:function(){if(!api.ok())return;var t=ac.currentTime;sweep(t,1500,420,0.85,0.06,"sine",0.2);sweep(t,1520,430,0.85,0.03,"triangle",0.2);},
    mode:function(m){if(MODE===m)return;MODE=m;if(ac&&timer){nextBar=Math.max(ac.currentTime+0.08,Math.min(nextBar,ac.currentTime+0.6));}},
    tock:function(hi){if(!api.ok())return;var t=ac.currentTime;tone(hi?1760:1320,t,0.06,"square",hi?0.12:0.08);tone(hi?880:660,t,0.08,"sine",0.12);},
    servo:function(d,v){if(!api.ok())return;var t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain(),lp=ac.createBiquadFilter();o.type="sawtooth";
      o.frequency.setValueAtTime(140,t);o.frequency.linearRampToValueAtTime(260,t+d*0.3);o.frequency.setValueAtTime(260,t+d*0.7);o.frequency.linearRampToValueAtTime(120,t+d);
      lp.type="lowpass";lp.frequency.value=900;o.connect(lp);lp.connect(g);g.connect(sfx);env(g,t,0.1,0.06*(v||1),d,0.2);o.start(t);o.stop(t+d+0.05);},
    clunk:function(){if(!api.ok())return;var t=ac.currentTime,s=ac.createBufferSource(),g=ac.createGain(),f=ac.createBiquadFilter();s.buffer=noiseBuf;f.type="lowpass";f.frequency.value=600;
      s.connect(f);f.connect(g);g.connect(sfx);env(g,t,0.002,0.35,0.12,0.1);s.start(t,Math.random());s.stop(t+0.15);tone(90,t,0.15,"square",0.12);api.clang(0.1,t,700);},
    ram:function(){if(!api.ok())return;var t=ac.currentTime;api.pneu(0.28,0.2,t);nz(t,0.24,"bandpass",350,1500,0.8,0.32,0.02,0.1);
      api.clang(0.85,t+0.24,330);sweep(t+0.24,150,48,0.3,0.85,"sine",0.15);nz(t+0.24,0.08,"bandpass",900,null,0.8,0.35,0.002,0.2);},
    /* 155 mm-es lövés: csattanás + torzított robbanástest + mély puffanás + torkolatfék + terepvisszhang + hátrasiklás */
    shot:function(){if(!api.ok())return;var t=ac.currentTime+0.004;duck(t,3.2);
      nz(t,0.05,"highpass",1500,null,0.5,1.7,0.0008,0.7);
      var s=ac.createBufferSource(),f=ac.createBiquadFilter(),ws=ac.createWaveShaper(),g=ac.createGain();s.buffer=noiseBuf;s.loop=true;f.type="lowpass";f.frequency.setValueAtTime(5200,t);f.frequency.exponentialRampToValueAtTime(160,t+1.5);
      ws.curve=dcurve(9);s.connect(f);f.connect(ws);ws.connect(g);g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(2.1,t+0.005);g.gain.exponentialRampToValueAtTime(0.7,t+0.22);g.gain.exponentialRampToValueAtTime(0.0001,t+2.4);out(g,1.0);s.start(t,Math.random());s.stop(t+2.5);
      sweep(t,150,36,0.95,2.3,"sine",0.35);sweep(t,300,72,0.4,1.2,"triangle",0.25);sweep(t,95,42,1.8,0.9,"sine",0.6);
      nz(t+0.01,0.4,"bandpass",1100,280,0.9,1.1,0.002,0.8);
      [0.42,1.05,1.75].forEach(function(d,i){nz(t+d,1.3,"lowpass",950-i*220,110,0.7,0.3-i*0.08,0.03,1.0);});
      api.clang(0.22,t+0.08,240);api.pneu(0.9,0.22,t+0.32);},
    /* fémes csattanás (modális szintézis: nem harmonikus felhangok) */
    clang:function(v,at,base){if(!api.ok())return;var t=at||ac.currentTime;v=v||0.5;var b=(base||400)*0.8*(0.94+Math.random()*0.12);
      var lp=ac.createBiquadFilter();lp.type="lowpass";lp.frequency.setValueAtTime(1500,t);lp.frequency.exponentialRampToValueAtTime(500,t+0.25);lp.Q.value=0.5;out(lp,0.3);
      [[1,1],[2.76,.42],[5.40,.16],[8.93,.06],[13.34,.025]].forEach(function(p){var o=ac.createOscillator(),g=ac.createGain();o.type="sine";o.frequency.value=b*p[0];
        g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v*p[1]*0.4,t+0.004);g.gain.exponentialRampToValueAtTime(0.0001,t+0.1+0.32/p[0]);o.connect(g);g.connect(lp);o.start(t);o.stop(t+0.6);});
      nz(t,0.05,"bandpass",700,null,0.8,v*0.45,0.002,0.2);sweep(t,150,50,0.18,v*0.85,"sine",0.1);},
    /* ékzár zárása: nehéz fém + retesz kattanás */
    breech:function(){if(!api.ok())return;var t=ac.currentTime;api.clang(0.6,t,190);nz(t,0.14,"lowpass",800,160,0.7,0.6,0.002,0.2);api.clang(0.18,t+0.11,600);api.pneu(0.22,0.12,t+0.05);},
    /* sűrített levegő: szelep kattanás + sziszegés */
    pneu:function(d,v,at){if(!api.ok())return;var t=at||ac.currentTime;d=d||0.5;v=v||0.3;
      nz(t,0.018,"highpass",3200,null,0.7,v*0.9,0.0008,0);
      var s=ac.createBufferSource(),hp=ac.createBiquadFilter(),bp=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noiseBuf;s.loop=true;hp.type="highpass";hp.frequency.value=1700;bp.type="bandpass";bp.frequency.setValueAtTime(5600,t);bp.frequency.exponentialRampToValueAtTime(2400,t+d);bp.Q.value=0.7;
      s.connect(hp);hp.connect(bp);bp.connect(g);g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v,t+0.012);g.gain.setValueAtTime(v,t+d*0.22);g.gain.exponentialRampToValueAtTime(0.0001,t+d);out(g,0.15);s.start(t,Math.random());s.stop(t+d+0.05);},
    /* nagynyomású kompresszor: motorzúgás dugattyú-lüktetéssel, a végén nyomáskiegyenlítő szelep */
    compressor:function(d){if(!api.ok())return;var t=ac.currentTime;d=d||2.4;
      var o=ac.createOscillator(),o2=ac.createOscillator(),lp=ac.createBiquadFilter(),g=ac.createGain(),am=ac.createOscillator(),ag=ac.createGain();
      o.type="sawtooth";o2.type="square";o.frequency.setValueAtTime(30,t);o.frequency.linearRampToValueAtTime(87,t+0.5);o2.frequency.setValueAtTime(60,t);o2.frequency.linearRampToValueAtTime(174,t+0.5);
      lp.type="lowpass";lp.frequency.value=700;am.frequency.setValueAtTime(10,t);am.frequency.linearRampToValueAtTime(43,t+0.5);ag.gain.value=0.5;
      o.connect(lp);o2.connect(lp);lp.connect(g);am.connect(ag);ag.connect(g.gain);
      g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.16,t+0.4);g.gain.setValueAtTime(0.16,t+d-0.4);g.gain.exponentialRampToValueAtTime(0.0001,t+d);out(g,0.1);
      [o,o2,am].forEach(function(x){x.start(t);x.stop(t+d+0.05);});
      nz(t,d,"bandpass",2400,null,1.2,0.035,0.3,0);api.pneu(0.7,0.25,t+d-0.05);},
    /* felkiáltás: fűrészfog-hang „a” formánsokon, hajlító hangmagassággal */
    scream:function(v){if(!api.ok())return;var t=ac.currentTime+0.05,f0=330+Math.random()*160;v=v||0.25;
      var o=ac.createOscillator(),vib=ac.createOscillator(),vg=ac.createGain(),g=ac.createGain();o.type="sawtooth";
      o.frequency.setValueAtTime(f0*0.8,t);o.frequency.linearRampToValueAtTime(f0*1.3,t+0.12);o.frequency.exponentialRampToValueAtTime(f0*0.5,t+1.0);
      vib.frequency.value=6+Math.random()*3;vg.gain.value=f0*0.05;vib.connect(vg);vg.connect(o.frequency);
      [[760,6,1],[1180,8,.75],[2550,10,.35]].forEach(function(f){var bp=ac.createBiquadFilter(),fg=ac.createGain();bp.type="bandpass";bp.frequency.value=f[0]*(0.9+Math.random()*0.2);bp.Q.value=f[1];fg.gain.value=f[2]*3;o.connect(bp);bp.connect(fg);fg.connect(g);});
      g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v,t+0.06);g.gain.setValueAtTime(v*0.9,t+0.55);g.gain.exponentialRampToValueAtTime(0.0001,t+1.05);out(g,0.55);
      nz(t,0.9,"bandpass",1700,900,1.4,v*0.25,0.05,0.3);[o,vib].forEach(function(x){x.start(t);x.stop(t+1.1);});},
    tick:function(){if(!api.ok())return;tone(1800,ac.currentTime,0.04,"square",0.04);}
  };
  ["pointerdown","keydown"].forEach(function(ev){document.addEventListener(ev,function(){api.unlock();},{capture:true});});
  return api;
})();
function renderSnd(){var b=$("sndBtn"),on=SND.isOn();
  b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/>'+(on?'<path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>':'<path d="M16 9.5l5 5M21 9.5l-5 5"/>')+'</svg>';
  b.setAttribute("aria-pressed",on?"true":"false");b.title=on?"Hang kikapcsolása":"Hang bekapcsolása";if(curSec()==="set")renderSet();}
function swSet(id,v){$(id).setAttribute("aria-checked",v?"true":"false");}
function renderSet(){thSync();renderVer();renderNet();swSet("cfGore",CFG.gore);swSet("cfRank",CFG.rank!==false);swSet("cfNotif",CFG.notif&&window.Notification&&Notification.permission==="granted");Array.prototype.forEach.call($("fzSeg").children,function(b){b.setAttribute("aria-pressed",String(+b.dataset.fz===+CFG.fz));});swSet("cfMusic",CFG.music);swSet("cfSfx",CFG.sfx);swSet("cfBlast",CFG.blasts);$("cfVol").value=Math.round(CFG.vol*100);$("cfVolV").textContent=Math.round(CFG.vol*100)+"%";
  $("nickIn").value=LB.nick();renderStats();
  $("about").textContent="Készítette: Strasszer szkv. · 2026 · PzH Milliomos · "+BANK.length+" kvízkérdés · "+KIS.length+" kisokos-kártya · "+(navigator.onLine?"online":"offline")+". A kérdések és a lépéssor a lövegkezelői tananyagból készültek; a szabályzatot és a vezényszavakat nem helyettesítik.";}
$("cfMusic").addEventListener("click",function(){CFG.music=!CFG.music;saveCfg();SND.apply();renderSnd();renderSet();});
$("cfSfx").addEventListener("click",function(){CFG.sfx=!CFG.sfx;saveCfg();SND.apply();renderSnd();renderSet();if(CFG.sfx)setTimeout(function(){SND.ding();},80);});
$("cfVol").addEventListener("input",function(){CFG.vol=(+this.value)/100;$("cfVolV").textContent=this.value+"%";SND.apply();});
$("cfVol").addEventListener("change",function(){saveCfg();SND.ding();});
[["cfMVol","mvol","cfMVolV"],["cfSVol","svol","cfSVolV"]].forEach(function(x){var e=$(x[0]);e.value=Math.round((CFG[x[1]]==null?1:CFG[x[1]])*100);$(x[2]).textContent=e.value+"%";
  e.addEventListener("input",function(){CFG[x[1]]=(+this.value)/100;$(x[2]).textContent=this.value+"%";SND.apply();});e.addEventListener("change",function(){saveCfg();if(x[1]==="svol")SND.ding();});});
$("cfBat").value=String(store.bat||0);$("cfBat").addEventListener("change",function(){store.bat=+this.value;save(store);LB.last=null;LB.push();toast(store.bat?"Üteg mentve.":"Üteg törölve.");});
Array.prototype.forEach.call($("fzSeg").children,function(b){b.addEventListener("click",function(){CFG.fz=+b.dataset.fz;saveCfg();applyFz();renderSet();});});
$("cfBlast").addEventListener("click",function(){CFG.blasts=!CFG.blasts;saveCfg();renderSet();});
$("cfReset").addEventListener("click",function(){if(!confirm("Biztosan törlöd az összes mentett eredményedet és statisztikádat? A becenév és a beállítások megmaradnak."))return;
  var kr=store.kisRead;store={topics:{}};if(kr)store.kisRead=kr;save(store);LB.last=null;LB.push();renderSet();});
$("sndBtn").addEventListener("click",function(){SND.toggle();renderSnd();});
renderSnd();

/* háttérrobbanások a kezdőlapon */
(function(){var layer=$("blasts");if(!layer)return;
  var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var spots=[[120,262,.55],[300,250,.5],[470,256,.55],[640,236,.6],[860,212,.55],[980,190,.5],[230,320,.85],[560,318,.9],[820,300,.9]];
  function blast(){
    if(CFG.blasts&&!$("home").classList.contains("hide")){
      var s=spots[Math.floor(Math.random()*spots.length)],g=el("g",{transform:"translate("+s[0]+","+s[1]+") scale("+s[2]+")","class":"blast"},layer);
      el("circle",{r:60,fill:"url(#blastG)","class":"bf"},g);
      for(var i=0;i<4;i++) el("circle",{cx:(i-1.5)*18,cy:-20-i*16,r:26+i*6,fill:"#5a5546",opacity:.0,"class":"bs",style:"animation-delay:"+(0.15+i*0.12)+"s"},g);
      setTimeout(function(){g.remove();},4200);
      SND.boom(0.18+0.25*(s[2]-0.5),s[2]>0.8?900:500);
    }
    setTimeout(blast,reduce?9000:2200+Math.random()*3500);
  }
  setTimeout(blast,1200);
})();


/* ===== v1.28 dinamikus főmenü: becsapódó gránátok, visszatüzelő PzH, füst ===== */
(function(){var hs=$("heroSvg");if(!hs)return;
  var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fx=el("g",{id:"heroFx"},hs),drift=el("g",{id:"heroDrift"});var bl=$("blasts");if(bl)bl.parentNode.insertBefore(drift,bl.nextSibling);
  var i=0;Array.prototype.forEach.call(document.querySelectorAll("#home .mgrp,#home .mrow,#home .specs>div,#home .home-update,#home .home-share"),function(n){n.style.setProperty("--i",i++);});
  var HV=true;if(window.IntersectionObserver)new IntersectionObserver(function(es){HV=es[0].isIntersecting;},{threshold:0}).observe(hs);
  function onHome(){var h=$("home");return HV&&h&&!h.classList.contains("hide")&&!document.hidden;}
  function fb(n,o){n.style.transformBox="fill-box";n.style.transformOrigin=o||"center";return n;}
  function R(a,b){return a+Math.random()*(b-a);}
  /* lassan sodródó csatafüst az égen */
  if(!reduce)for(var k=0;k<4;k++){var c=el("ellipse",{cx:0,cy:R(150,330),rx:R(160,260),ry:R(26,46),fill:k%2?"#4b4a3e":"#8d8670",opacity:R(.12,.22)},drift);
    c.animate([{transform:"translateX(-320px)"},{transform:"translateX(1520px)"}],{duration:R(55,95)*1000,iterations:Infinity,delay:-R(0,60)*1000});}
  /* PzH lövés: torkolattűz, füst, hátrarúgás – a nyomjelző indulásával szinkronban */
  function muzzle(){if(!onHome())return;var MX=704,MY=105,A=-21;
    var g=el("g",{transform:"translate("+MX+","+MY+") rotate("+A+")"},fx);
    /* csőszájfék: oldalra-hátra kicsapó lángnyelvek */
    [-1,1].forEach(function(sd){var j=fb(el("path",{d:"M-6 0 Q-14 "+(sd*22)+" -30 "+(sd*44)+" Q-6 "+(sd*30)+" 4 0Z",fill:"#ffd27a",opacity:.95},g),"100% 50%");
      j.animate([{transform:"scale(.1)",opacity:1},{transform:"scale(1)",opacity:1,offset:.35},{transform:"scale(1.3)",opacity:0}],{duration:240,easing:"ease-out",fill:"forwards"});});
    /* torkolattűz előre */
    fb(el("ellipse",{cx:36,cy:0,rx:40,ry:15,fill:"url(#blastG)"},g),"0 50%").animate([{transform:"scale(.2,.4)",opacity:1},{transform:"scale(1.2,1)",opacity:.9,offset:.3},{transform:"scale(1.6,1.3)",opacity:0}],{duration:320,easing:"ease-out",fill:"forwards"});
    fb(el("circle",{cx:8,cy:0,r:12,fill:"#fff7d8"},g)).animate([{transform:"scale(.3)",opacity:1},{transform:"scale(1.4)",opacity:0}],{duration:160,fill:"forwards"});
    /* lökéshullám: táguló gyűrűk */
    [0,90].forEach(function(dl,k){var r=el("circle",{cx:MX,cy:MY,r:14,fill:"none",stroke:k?"rgba(255,245,220,.35)":"rgba(255,245,220,.75)","stroke-width":k?2:3},fx);fb(r);
      r.animate([{transform:"scale(.4)",opacity:1},{transform:"scale("+(k?14:11)+")",opacity:0}],{duration:k?700:520,delay:dl,easing:"cubic-bezier(.1,.7,.3,1)",fill:"forwards"}).onfinish=function(){r.remove();};});
    /* torkolatfüst: nagy, gomolygó felhő a szél irányába */
    for(var j=0;j<11;j++){var p=fb(el("circle",{cx:MX+R(-10,30),cy:MY+R(-12,12),r:R(9,17),fill:j%3?"#b3ab95":"#8d8676",opacity:0},fx));
      p.animate([{transform:"translate(0,0) scale(.3)",opacity:.0},{opacity:.85,offset:.08},{transform:"translate("+R(40,170)+"px,"+R(-70,15)+"px) scale("+R(2.6,4.4)+")",opacity:0}],{duration:R(4200,7000),delay:j*35,easing:"cubic-bezier(.2,.6,.4,1)",fill:"forwards"});setTimeout(p.remove.bind(p),7400);}
    /* nyomáshullám a talajon: porfelverés a cső alatt és a jármű körül */
    for(var d=0;d<14;d++){var x=R(200,820),e=fb(el("ellipse",{cx:x,cy:R(436,452),rx:R(22,48),ry:R(6,10),fill:d%2?"#b9a97e":"#a39469",opacity:0},fx),"50% 100%");
      e.animate([{transform:"scale(.3,.5)",opacity:0},{opacity:.75,offset:.12},{transform:"translate("+R(-30,60)+"px,"+R(-34,-10)+"px) scale(2.6,2.2)",opacity:0}],{duration:R(2200,3600),delay:Math.abs(x-560)*.7,easing:"ease-out",fill:"forwards"});setTimeout(e.remove.bind(e),4400);}
    if(window.HEROPZ)HEROPZ.animate([{transform:"translate(0,0)"},{transform:"translate(-9px,1.5px)",offset:.12},{transform:"translate(1px,0)",offset:.5},{transform:"translate(0,0)"}],{duration:650,easing:"cubic-bezier(.2,.8,.3,1)"});
    hs.animate([{transform:"translate(0,0)"},{transform:"translate(-3px,2px)"},{transform:"translate(2px,-1px)"},{transform:"translate(0,0)"}],{duration:260});
    if(CFG.blasts)SND.boom(.14,1700);setTimeout(function(){g.remove();},800);}
  /* géppuskás a toronyban: folyamatosan lövi a támadó kis drónokat */
  var GUN={px:214,py:214},gun=el("g",{id:"heroGunner"},hs),DR=[],dl=el("g",{},hs),last=0,nextSp=0,fireT=0;
  (function(){var b=el("g",{transform:"translate(206,242)"},gun);
    el("ellipse",{cx:6,cy:0,rx:15,ry:4,fill:"#20231c"},b);
    el("path",{d:"M-5 0 L-6 -24 Q-6 -31 2 -32 L12 -32 Q18 -31 18 -24 L17 0Z",fill:"#55613f",stroke:"#2c3220","stroke-width":1},b);
    el("rect",{x:-6,y:-22,width:24,height:4,fill:"#3d4630"},b);
    el("circle",{cx:6,cy:-38,r:7,fill:"#c99a74"},b);
    el("path",{d:"M-3 -38 Q-3 -48 6 -48 Q15 -48 15 -38 L17 -36 L-5 -36Z",fill:"#46523a"},b);
    el("path",{d:"M4 -26 L16 -30",stroke:"#55613f","stroke-width":5,"stroke-linecap":"round"},b);})();
  var mg=el("g",{transform:"translate("+GUN.px+","+GUN.py+") rotate(-20)"},gun);
  el("rect",{x:-10,y:-3,width:22,height:7,rx:2,fill:"#1f211b"},mg);el("rect",{x:10,y:-1.6,width:26,height:3.2,fill:"#2a2c25"},mg);el("rect",{x:-3,y:4,width:7,height:8,fill:"#2a2c25"},mg);
  el("rect",{x:-18,y:-2,width:9,height:5,rx:1.5,fill:"#3a2c1c"},mg);
  var mf=el("path",{d:"M36 0 L48 -4 L45 0 L48 4Z",fill:"#ffd56a",opacity:0},mg);
  el("rect",{x:212,y:214,width:4,height:30,fill:"#2a2c25"},gun);
  var ang=-20;
  function droneG(){var g=el("g",{},dl),s=R(.8,1.15);var q=el("g",{transform:"scale("+s+")"},g);
    el("path",{d:"M-9 -5 L9 5 M-9 5 L9 -5",stroke:"#1d1f1b","stroke-width":2.2},q);el("rect",{x:-4,y:-3,width:8,height:6,rx:2,fill:"#2b2e28"},q);
    [[-9,-5],[9,-5],[-9,5],[9,5]].forEach(function(c){el("ellipse",{cx:c[0],cy:c[1]-2,rx:6,ry:1.4,fill:"rgba(30,30,30,.45)","class":"rotor"},q);});
    el("circle",{cx:0,cy:0,r:1.2,fill:"#ff3b30"},q);return g;}
  function spawn(){if(DR.length>=4)return;var d={x:R(1210,1290),y:R(35,185),vx:-R(55,105),ph:R(0,6),am:R(6,18),hp:Math.round(R(4,8)),hit:0,g:droneG(),dead:false};DR.push(d);}
  function boomDrone(d){d.dead=true;if(CFG.blasts)SND.boom(.05,1500);var x=d.x,y=d.y;
    fb(el("circle",{cx:x,cy:y,r:16,fill:"url(#blastG)"},fx)).animate([{transform:"scale(.2)",opacity:1},{transform:"scale(1.6)",opacity:0}],{duration:420,fill:"forwards"});
    for(var k=0;k<7;k++){var r=el("rect",{x:x,y:y,width:R(2,4),height:R(2,3),fill:k<3?"#ffbe55":"#1d1f1b"},fx),vx=R(-50,50),h=R(10,40);
      r.animate([{transform:"translate(0,0)",opacity:1},{transform:"translate("+vx*.5+"px,"+(-h)+"px)",offset:.3},{transform:"translate("+vx+"px,"+(440-y)+"px) rotate(400deg)",opacity:.6}],{duration:R(900,1500),easing:"cubic-bezier(.3,0,.8,1)",fill:"forwards"}).onfinish=function(){this.effect.target.remove();};}
    for(var m=0;m<4;m++){var sm=fb(el("circle",{cx:x+R(-6,6),cy:y,r:R(5,8),fill:"#5d584b",opacity:0},fx));sm.animate([{opacity:.7,transform:"scale(.5)"},{opacity:0,transform:"translate("+R(10,40)+"px,"+R(-30,-10)+"px) scale(2.4)"}],{duration:R(1600,2400),fill:"forwards"}).onfinish=function(){this.effect.target.remove();};}
    var g=d.g;g.animate([{transform:"translate("+x+"px,"+y+"px) rotate(0)"},{transform:"translate("+(x-40)+"px,442px) rotate(-260deg)"}],{duration:1100,easing:"cubic-bezier(.5,0,1,1)",fill:"forwards"}).onfinish=function(){g.remove();if(onHome()){var pf=fb(el("circle",{cx:x-40,cy:440,r:10,fill:"#8a8072",opacity:.8},fx));pf.animate([{transform:"scale(.4)",opacity:.8},{transform:"translateY(-14px) scale(2.2)",opacity:0}],{duration:1200,fill:"forwards"}).onfinish=function(){pf.remove();};}};}
  function tracer(tx,ty){var a=ang*Math.PI/180,sx=GUN.px+Math.cos(a)*36,sy=GUN.py+Math.sin(a)*36,ex=tx+R(-8,8),ey=ty+R(-8,8),l=el("line",{x1:sx,y1:sy,x2:sx,y2:sy,stroke:"#ffcf5a","stroke-width":1.8,"stroke-linecap":"round",opacity:.95},fx);
    var t0=performance.now(),dur=Math.hypot(ex-sx,ey-sy)/2.2;(function st(n){var k=Math.min(1,(n-t0)/dur),hx=sx+(ex-sx)*k,hy=sy+(ey-sy)*k,k2=Math.max(0,k-.12),bx=sx+(ex-sx)*k2,by=sy+(ey-sy)*k2;
      l.setAttribute("x1",bx);l.setAttribute("y1",by);l.setAttribute("x2",hx);l.setAttribute("y2",hy);if(k<1)requestAnimationFrame(st);else l.remove();})(t0);return dur;}
  function loop(t){requestAnimationFrame(loop);if(!onHome()||reduce){last=t;return;}var dt=Math.min(.05,(t-(last||t))/1000);last=t;
    if(t>nextSp){spawn();nextSp=t+R(900,2300);}
    var tgt=null;DR.forEach(function(d){if(d.dead)return;d.x+=d.vx*dt;d.ph+=dt*2.2;var y=d.y+Math.sin(d.ph)*d.am;d.cy=y;d.g.setAttribute("transform","translate("+d.x.toFixed(1)+","+y.toFixed(1)+")");
      if(d.x<1120&&(!tgt||d.x<tgt.x))tgt=d;if(d.x<300){boomDrone(d);}});
    DR=DR.filter(function(d){return !d.dead;});
    if(tgt){var want=Math.atan2(tgt.cy-GUN.py,tgt.x-GUN.px)*180/Math.PI;want=Math.max(-70,Math.min(-2,want));ang+=(want-ang)*Math.min(1,dt*9);
      mg.setAttribute("transform","translate("+GUN.px+","+GUN.py+") rotate("+ang.toFixed(1)+")");
      if(t>fireT){fireT=t+R(70,110);var d0=tgt,dd=tracer(d0.x,d0.cy);mf.setAttribute("opacity",1);setTimeout(function(){mf.setAttribute("opacity",0);},40);
        if(CFG.blasts&&SND.mg)SND.mg(.05);setTimeout(function(){if(!d0.dead){d0.hit++;if(d0.hit>=d0.hp)boomDrone(d0);}},dd);}}
    else mf.setAttribute("opacity",0);}
  if(!reduce)requestAnimationFrame(loop);
  var mot=hs.querySelector("animateMotion");if(mot){mot.addEventListener("beginEvent",muzzle);mot.addEventListener("repeatEvent",muzzle);}
  /* becsapódó ellenséges gránát */
  function impact(x,y,s){if(!onHome())return;SND.boom(.35+.35*s,s>1?1500:1000);if(s>1)buzz(30);
    var g=el("g",{transform:"translate("+x+","+y+") scale("+s+")"},fx);
    var cr=el("ellipse",{cx:0,cy:2,rx:44,ry:7,fill:"#17150f",opacity:.85},g);cr.animate([{opacity:.85},{opacity:.85,offset:.6},{opacity:0}],{duration:9000,fill:"forwards"});
    var fl=el("rect",{x:0,y:0,width:1200,height:490,fill:"#ffd89a",opacity:0},fx);fl.animate([{opacity:s>1?.35:.2},{opacity:0}],{duration:380,easing:"ease-out",fill:"forwards"}).onfinish=function(){fl.remove();};
    fb(el("circle",{cy:-20,r:95,fill:"url(#blastG)"},g)).animate([{transform:"scale(.1)",opacity:1},{transform:"scale(1)",opacity:1,offset:.25},{transform:"scale(1.5)",opacity:0}],{duration:1100,easing:"ease-out",fill:"forwards"});
    fb(el("circle",{cy:-14,r:30,fill:"#fff6d2"},g)).animate([{transform:"scale(.2)",opacity:1},{transform:"scale(1.3)",opacity:0}],{duration:320,easing:"ease-out",fill:"forwards"});
    fb(el("ellipse",{rx:20,ry:5,fill:"none",stroke:"#f3e3b0","stroke-width":3},g)).animate([{transform:"scale(1)",opacity:.9},{transform:"scale(7)",opacity:0}],{duration:650,easing:"ease-out",fill:"forwards"});
    fb(el("path",{d:"M-24 0 C-44 -80 -18 -160 0 -215 C18 -160 44 -80 24 0Z",fill:"#4b4334"},g),"50% 100%").animate([{transform:"scale(.3,0)",opacity:1},{transform:"scale(1,1)",opacity:.95,offset:.35},{transform:"scale(1.5,1.1)",opacity:0}],{duration:1300,easing:"ease-out",fill:"forwards"});
    for(var j=0;j<16;j++){var vx=R(-130,130),h=R(60,170),em=j<6,r=em?el("circle",{r:R(1.5,3),fill:"#ffbe55"},g):el("rect",{x:-2,y:-2,width:R(3,7),height:R(3,6),fill:j%2?"#2e2a21":"#5a5040"},g);
      r.animate([{transform:"translate(0,-4px)",opacity:1},{transform:"translate("+vx*.55+"px,"+(-h)+"px)",offset:.45,opacity:1},{transform:"translate("+vx+"px,10px) rotate("+R(-400,400)+"deg)",opacity:em?0:.9}],{duration:R(1000,1600),easing:"cubic-bezier(.25,.6,.45,1)",fill:"forwards"});}
    for(var m=0;m<9;m++){var sm=fb(el("circle",{cx:R(-26,26),cy:-10,r:R(18,32),fill:m%3?"#5d584b":"#3a372f",opacity:0},g));
      sm.animate([{transform:"translate(0,0) scale(.4)",opacity:0},{opacity:.85,offset:.12},{transform:"translate("+R(50,150)+"px,"+R(-230,-130)+"px) scale("+R(2.2,3.4)+")",opacity:0}],{duration:R(4500,6800),delay:m*70,easing:"ease-out",fill:"forwards"});}
    if(s>1)hs.animate([{transform:"translate(0,0)"},{transform:"translate(-5px,4px)"},{transform:"translate(4px,-3px)"},{transform:"translate(-2px,2px)"},{transform:"translate(0,0)"}],{duration:420});
    setTimeout(function(){g.remove();},9500);}
  function incoming(){if(onHome()&&CFG.blasts){var near=Math.random()<.35,x=near?R(120,690):R(780,1170),y=near?R(456,480):R(420,470),s=near?1.2:.75+(y-420)/50*.4;
      var sx=x+R(200,320),sy=-40,ang=Math.atan2(y-sy,x-sx)*180/Math.PI;
      var o=el("g",{},fx),sh=el("g",{transform:"rotate("+ang+")"},o);
      el("line",{x1:-70,y1:0,x2:0,y2:0,stroke:"rgba(255,232,170,.55)","stroke-width":2.5,"stroke-linecap":"round"},sh);el("ellipse",{cx:0,cy:0,rx:7,ry:3,fill:"#26251f"},sh);
      o.animate([{transform:"translate("+sx+"px,"+sy+"px)"},{transform:"translate("+x+"px,"+y+"px)"}],{duration:850,easing:"cubic-bezier(.45,0,1,1)",fill:"forwards"}).onfinish=function(){o.remove();impact(x,y,s);};}
    setTimeout(incoming,reduce?14000:R(4200,8500));}
  setTimeout(incoming,2500);
})();


/* ===== v1.32 TANULÓKÖZPONT: módok, napi kihívás, rangok, jelvények, témakörök, kártyák ===== */
function dayStr(off){var d=new Date();d.setDate(d.getDate()+(off||0));return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
function seedRnd(str){var h=1779033703^str.length;for(var i=0;i<str.length;i++){h=Math.imul(h^str.charCodeAt(i),3432918353);h=h<<13|h>>>19;}return function(){h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);h^=h>>>16;return (h>>>0)/4294967296;};}
function dailyIdx(){var r=seedRnd("pzh-napi-"+dayStr(0)),a=BANK.map(function(_,i){return i;});for(var i=a.length-1;i>0;i--){var j=Math.floor(r()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a.slice(0,5);}
function startDaily(){var done=store.daily&&store.daily.d===dayStr(0);
  newGame({mode:"daily",list:dailyIdx(),keep:true,label:"Napi kihívás",scored:!done});if(done)toast("Ma már teljesítetted ("+store.daily.ok+" / 5) – ez most gyakorló kör.",3500);}
function startExam(){newGame({mode:"exam",total:20,label:"Vizsga"});}
function startMiss(){var l=missIdx();if(!l.length){toast("Nincs hibás kérdésed – szép munka!");return;}newGame({mode:"miss",list:l,label:"Hibáim"});}
function startTopic(t){var l=[];BANK.forEach(function(q,i){if(q.t===t)l.push(i);});newGame({mode:"topic",list:l,label:t});}
function finishMode(how){qtStop();SND.mode("normal");var st=S,ans=st.okN+st.badN,pct=Math.round(st.okN/st.total*100);show("end");
  var badge=st.label,title,sub,score=st.okN+" / "+st.total;
  if(st.mode==="exam"){var pass=st.okN/st.total>=0.8;title=pass?"Megfelelt":"Nem felelt meg";sub=pct+"% · a megfeleléshez 80% kell (legalább "+Math.ceil(st.total*0.8)+" jó válasz).";
    store.examBest=Math.max(store.examBest||0,pct);if(pass)store.examPass=(store.examPass||0)+1;}
  else if(st.mode==="daily"){title=st.okN===5?"Hibátlan nap!":"Napi kihívás kész";
    if(st.scored){var y=dayStr(-1),t=dayStr(0);store.dstreak=store.dlast===y?(store.dstreak||0)+1:(store.dlast===t?(store.dstreak||1):1);store.dlast=t;store.dbest=Math.max(store.dbest||0,store.dstreak);
      store.daily={d:t,ok:st.okN,s:Math.round((Date.now()-st.t0)/1000)};var db=dailyBonus(st.okN);sub="+"+fmt(db)+" jutalompont · sorozat: "+store.dstreak+" nap egymás után. Holnap új kérdések jönnek.";LB.last=null;}
    else sub="Gyakorló kör – a mai eredményed már rögzítve van.";}
  else if(st.mode==="miss"){var left=missIdx().length;title=left?"Még "+left+" hibás kérdés":"Kiürült a Hibáim lista!";sub="Egy kérdés akkor kerül ki, ha háromszor egymás után jól válaszolsz rá.";}
  else {title=pct>=80?"Ez jól megy!":"Még gyakorold";sub=ans+" kérdésre válaszoltál ebben a témakörben.";}
  $("endBadge").textContent=badge;$("endTitle").textContent=title;$("endSub").textContent=sub;$("endScore").textContent=score+" ("+pct+"%)";
  renderReview($("review"),st.missed);endTopics(st);save(store);
  var m=st.mode,lbl=st.label;window.__again=function(){if(m==="exam")startExam();else if(m==="daily")startDaily();else if(m==="miss")startMiss();else startTopic(lbl);};
  S=null;LB.push();renderStats();}

/* ===== v1.39 JUTALOMPONTOK: napi játék-sorozat és napi kihívás ===== */
var BON={dayMax:10,step:100,miles:[[3,300],[7,1000],[14,2000],[30,5000],[60,8000],[100,15000]]};
function bonusAdd(p,why){if(!p)return;store.bonus=(store.bonus||0)+p;store.bonusLog=store.bonusLog||[];store.bonusLog.unshift({d:dayStr(0),p:p,w:why});store.bonusLog=store.bonusLog.slice(0,40);}
/* egyszer naponta: ha ma először fejezel be bármilyen játékot */
function playDay(){var t=dayStr(0);if(store.pDay===t)return 0;var y=dayStr(-1);
  store.pStreak=store.pDay===y?(store.pStreak||0)+1:1;store.pDay=t;store.pBest=Math.max(store.pBest||0,store.pStreak);store.pDays=(store.pDays||0)+1;
  var p=BON.step*Math.min(store.pStreak,BON.dayMax),tot=p;bonusAdd(p,"Napi játék · "+store.pStreak+". nap egymás után");
  BON.miles.forEach(function(m){if(store.pStreak===m[0]){bonusAdd(m[1],m[0]+" napos sorozat");tot+=m[1];}});
  save(store);setTimeout(function(){toast("+"+fmt(tot)+" jutalompont · "+store.pStreak+" napos sorozat"+(store.pStreak<BON.dayMax?" (holnap +"+fmt(BON.step*Math.min(store.pStreak+1,BON.dayMax))+")":""),4200);},900);
  LB.last=null;return tot;}
function dailyBonus(ok){var p=200+100*ok+50*Math.min(store.dstreak||1,10);bonusAdd(p,"Napi kihívás "+ok+"/5"+(store.dstreak>1?" · "+store.dstreak+". nap":""));return p;}
var _show1=show;show=function(id){_show1(id);if(id==="end"||id==="simEnd"||id==="terEnd"||id==="hangarEnd"||id==="htdEnd")setTimeout(function(){if(playDay())LB.push();},50);};
function renderBonus(){var b=$("bonCard");if(!b)return;var t=dayStr(0),y=dayStr(-1),alive=store.pDay===t||store.pDay===y,st=alive?(store.pStreak||0):0,today=store.pDay===t;
  $("bonTot").textContent=fmt(store.bonus||0)+" p";$("bonStreak").textContent=st+" nap";$("bonBest").textContent=(store.pBest||0)+" nap";
  $("bonNext").textContent=today?"Ma már megkaptad. Holnap: +"+fmt(BON.step*Math.min(st+1,BON.dayMax))+" p":(alive?"Játssz ma, és jár: +"+fmt(BON.step*Math.min(st+1,BON.dayMax))+" p":"Játssz ma, és indul a sorozat: +"+fmt(BON.step)+" p");
  var nm=BON.miles.filter(function(m){return m[0]>st;})[0];$("bonMile").textContent=nm?"Következő mérföldkő: "+nm[0]+" nap → +"+fmt(nm[1])+" p":"Minden mérföldkő megvan!";
  var l=$("bonLog");l.innerHTML="";(store.bonusLog||[]).slice(0,8).forEach(function(x){var li=document.createElement("li");li.innerHTML="<b></b><span></span>";li.firstChild.textContent="+"+fmt(x.p);li.lastChild.textContent=x.d.slice(5).replace("-",".")+". · "+x.w;l.appendChild(li);});
  if(!l.children.length)l.innerHTML="<li class='sub'>Még nincs jutalompontod – fejezz be ma egy játékot!</li>";}
/* rendfokozatok a pontok alapján */
var RANKS=[[0,"Honvéd","Hv."],[3000,"Őrvezető","Őrv."],[8000,"Tizedes","Tiz."],[15000,"Szakaszvezető","Szkv."],[25000,"Őrmester","Őrm."],[40000,"Törzsőrmester","Tőrm."],[60000,"Főtörzsőrmester","Ftőrm."],[80000,"Zászlós","Zls."],[100000,"Hadnagy","Hdgy."],[120000,"Főhadnagy","Fhdgy."],[140000,"Százados","Szds."]];
function rankOf(p){p=p||0;var i=0;for(var k=0;k<RANKS.length;k++)if(p>=RANKS[k][0])i=k;var nx=RANKS[i+1];return {i:i,n:RANKS[i][1],a:RANKS[i][2],next:nx?nx[1]:null,need:nx?nx[0]-p:0,prog:nx?(p-RANKS[i][0])/(nx[0]-RANKS[i][0]):1};}
function rankIns(i){var s='<svg viewBox="0 0 40 46" class="ins" aria-hidden="true"><path d="M4 2h32v30L20 44 4 32z" fill="#2a2f22" stroke="currentColor" stroke-width="2"/>';
  if(i>=8){for(var k=0;k<i-7;k++)s+='<path d="M'+(10+k*7)+' 14 l3 -6 l3 6 l-3 6z" fill="currentColor"/>';}
  else if(i===7)s+='<rect x="12" y="12" width="16" height="16" rx="3" fill="none" stroke="currentColor" stroke-width="2.5"/>';
  else for(var c=0;c<i;c++)s+='<path d="M9 '+(8+c*4.2)+' l11 6 l11 -6" fill="none" stroke="currentColor" stroke-width="2.4"/>';
  return s+'</svg>';}
var BADGES=[
 ["first","Első kör","Játssz le egy kvízt.",function(){return (store.games||0)>=1;}],
 ["q50","Félmilliós","Legalább 50 000 pont egy kvízben.",function(){return (store.best||0)>=50000;}],
 ["qwin","PzH-milliomos","Mind az 50 kérdés egy menetben.",function(){return (store.best||0)>=100000;}],
 ["exam","Vizsgázott","Megfelelt a vizsga módban (80%).",function(){return (store.examPass||0)>=1;}],
 ["exam100","Hibátlan vizsga","100% a vizsga módban.",function(){return (store.examBest||0)>=100;}],
 ["seen","Mindent látott","Az összes kvízkérdésre válaszoltál már.",function(){return Object.keys(store.seen||{}).length>=BANK.length;}],
 ["miss","Tiszta lap","Kiürítetted a Hibáim listát legalább 10 kérdéssel.",function(){return (store.missCleared||0)>=10&&!missIdx().length;}],
 ["d3","Három napja","3 napos napi kihívás-sorozat.",function(){return (store.dbest||0)>=3;}],
 ["d7","Egy hét","7 napos napi kihívás-sorozat.",function(){return (store.dbest||0)>=7;}],
 ["sim0","Hibátlan tűzfeladat","Tűzfeladat hiba nélkül.",function(){return store.simBest===0;}],
 ["hg","Lőszerszakértő","Lőszerraktár legalább 4000 ponttal.",function(){return (store.hgBest||0)>=4000;}],
 ["ter","Terepjáró","Terepjárás 8 / 8.",function(){return store.terBest===8;}],
 ["dd","Rendrakó","Lőszertároló hiba nélkül.",function(){return store.ddBest===0;}],
 ["htd","Adatbank","Harcászattechnikai adatok 100%.",function(){return (store.htdBest||0)>=100;}],
 ["kis","Kisokos","Legalább 50 kisokos-kártya elolvasva.",function(){return Object.keys(store.kisRead||{}).length>=50;}],
 ["fc","Kártyamester","100 kártya „tudtam” jelöléssel.",function(){return (store.fcYes||0)>=100;}],
 ["match","Gyors kéz","HTD-párosító 60 mp alatt.",function(){return store.matchBest!=null&&store.matchBest<=60;}]];
function renderStatsPage(){renderBonus();var p=LB.total(),r=rankOf(p),rc=$("rankCard");
  rc.innerHTML='<div class="rkins">'+rankIns(r.i)+'</div><div class="rktx"><span class="k">Rendfokozat</span><b></b><small></small><div class="rkbar"><i></i></div></div>';
  rc.querySelector("b").textContent=r.n;rc.querySelector("small").textContent=fmt(p)+" pont"+(r.next?" · még "+fmt(r.need)+" pont: "+r.next:" · legmagasabb fokozat");rc.querySelector(".rkbar i").style.width=Math.round(r.prog*100)+"%";
  $("stBat").textContent=store.bat?(store.bat===5?"Törzs":store.bat+". üteg"):"";
  var bg=$("badgeGrid");bg.innerHTML="";var got=0;BADGES.forEach(function(b){var on=false;try{on=!!b[3]();}catch(e){}if(on)got++;var d=document.createElement("div");d.className="badge"+(on?" on":"");
    d.innerHTML='<i>'+(on?"★":"☆")+'</i><b></b><small></small>';d.querySelector("b").textContent=b[1];d.querySelector("small").textContent=b[2];bg.appendChild(d);});
  var tl=$("topicList");tl.innerHTML="";var T={};BANK.forEach(function(q){(T[q.t]=T[q.t]||{n:0}).n++;});
  var rows=Object.keys(T).map(function(k){var s2=store.topics[k]||{ok:0,bad:0},n=s2.ok+s2.bad;return {t:k,n:T[k].n,ok:s2.ok,bad:s2.bad,pct:n?Math.round(s2.ok/n*100):null};});
  rows.sort(function(a,b){return (a.pct==null?101:a.pct)-(b.pct==null?101:b.pct);});
  rows.forEach(function(x){var d=document.createElement("div");d.className="trow";d.innerHTML='<div class="tt"><b></b><small></small></div><div class="tbar"><i></i></div><button class="btn ghost small" type="button">Gyakorlás</button>';
    d.querySelector("b").textContent=x.t;d.querySelector("small").textContent=(x.pct==null?"még nem gyakoroltad":x.pct+"% · "+x.ok+" jó, "+x.bad+" hiba")+" · "+x.n+" kérdés";
    var bar=d.querySelector(".tbar i");bar.style.width=(x.pct||0)+"%";bar.className=x.pct==null?"":x.pct>=80?"g":x.pct>=50?"m":"b";
    d.querySelector("button").addEventListener("click",function(){startTopic(x.t);});tl.appendChild(d);});
  var mn=missIdx().length;$("stMiss").textContent="Hibáim gyakorlása ("+mn+")";$("stMiss").disabled=!mn;}
$("stWeak").addEventListener("click",function(){var w=weakest();if(!w){var ks=Object.keys(store.topics);if(!ks.length){toast("Előbb játssz egy kvízt, hogy legyen statisztika.");return;}w=ks[0];}startTopic(w);});
$("stMiss").addEventListener("click",startMiss);
$("mExam").addEventListener("click",startExam);$("mMiss").addEventListener("click",startMiss);$("mDaily").addEventListener("click",startDaily);
$("mStats").addEventListener("click",function(){go("stats");});$("mCards").addEventListener("click",function(){go("cards");});
function renderStartModes(){var n=missIdx().length;$("mMissN").textContent=n?n+" hibás kérdés vár ismétlésre":"Nincs hibás kérdésed";$("mMiss").disabled=!n;
  var dn=store.daily&&store.daily.d===dayStr(0);$("mDailyN").textContent=dn?"Ma kész: "+store.daily.ok+" / 5 · sorozat "+(store.dstreak||1)+" nap":"5 kérdés, mindenkinek ugyanaz";}
/* üteg-ranglista */
function lbBatView(tb){var G={};LB.rows.forEach(function(r){var b=+r.bat;if(!b||!r.nick)return;var g=G[b]||(G[b]={b:b,sum:0,n:0,best:0});g.sum+=r.total||0;g.n++;g.best=Math.max(g.best,r.total||0);});
  var rows=Object.keys(G).map(function(k){return G[k];}).sort(function(a,b){return b.sum-a.sum;});
  var hd=$("lbHead");hd.innerHTML="";["#","Üteg","Összpont","Tagok","Átlag"].forEach(function(h,j){var th=document.createElement("th");th.textContent=h;if(j>=2)th.className="num";hd.appendChild(th);});tb.innerHTML="";
  var me=$("lbMe");me.innerHTML="";var sp=document.createElement("span");sp.textContent=store.bat?"Az üteged: "+(store.bat===5?"Törzs":store.bat+". üteg"):"Állítsd be az ütegedet a Beállításokban, hogy beszámítson.";me.appendChild(sp);
  if(!rows.length){var tr=document.createElement("tr");tr.innerHTML="<td colspan='5' style='color:var(--muted)'>Még nincs ütegre beállított játékos.</td>";tb.appendChild(tr);return;}
  rows.forEach(function(g,i){var tr=document.createElement("tr");if(i<3)tr.className="podium";if(+store.bat===g.b)tr.className+=" me";
    [String(i+1),g.b===5?"Törzs":g.b+". üteg",fmt(g.sum)+" p",String(g.n),fmt(Math.round(g.sum/g.n))+" p"].forEach(function(v,j){var td=document.createElement("td");td.textContent=v;if(j>=2)td.className="num";tr.appendChild(td);});tb.appendChild(tr);});}
/* ===== KÁRTYÁS ISMÉTLŐ (Leitner-dobozok) ===== */
var FC={deck:"quiz",q:[],i:0,flip:false,yes:0,no:0},FCD=[["quiz","Kvízkérdések"],["kis","Kisokos"],["miss","Hibáim"]];
var FCBOX=[0,864e5,3*864e5,7*864e5,14*864e5,30*864e5];
function fcItems(d){if(d==="kis")return KIS.map(function(k){return {k:"k:"+k.t,t:k.c,f:k.t,a:k.b,e:""};});
  var l=d==="miss"?missIdx():BANK.map(function(_,i){return i;});return l.map(function(i){var q=BANK[i];return {k:"q:"+qkey(i),t:q.t,f:q.q,a:q.o[q.a],e:q.e||""};});}
function fcStart(d){if(d)FC.deck=d;store.fc=store.fc||{};var now=Date.now(),it=fcItems(FC.deck).map(function(x){var s2=store.fc[x.k]||{b:0,u:0};x.b=s2.b;x.u=s2.u;return x;});
  var due=it.filter(function(x){return x.u<=now;}),later=it.filter(function(x){return x.u>now;});
  due.sort(function(a,b){return a.b-b.b||Math.random()-.5;});FC.q=due.slice(0,20);if(FC.q.length<20)FC.q=FC.q.concat(shuffle(later).slice(0,20-FC.q.length));
  FC.i=0;FC.yes=0;FC.no=0;var tb=$("fcDecks");tb.innerHTML="";FCD.forEach(function(x){var b=document.createElement("button");b.type="button";b.className="tab"+(x[0]===FC.deck?" on":"");b.textContent=x[1];b.addEventListener("click",function(){fcStart(x[0]);});tb.appendChild(b);});
  $("fcInfo").textContent=due.length+" esedékes kártya ebben a pakliban. Amit tudsz, ritkábban jön elő (1, 3, 7, 14, 30 nap), amit nem, hamar visszatér.";fcShow();}
function fcShow(){var c=FC.q[FC.i],card=$("fcCard");card.classList.remove("flip");FC.flip=false;
  if(!c){$("fcTopic").textContent="Kész";$("fcQ").textContent=FC.q.length?"Kör vége: "+FC.yes+" tudtam, "+FC.no+" nem tudtam.":"Ebben a pakliban nincs kártya.";$("fcA").textContent="";$("fcE").textContent="";$("fcProg").textContent="";
    $("fcYes").textContent="Új kör";$("fcNo").classList.add("hide");return;}
  $("fcYes").textContent="✓ Tudtam";$("fcNo").classList.remove("hide");$("fcTopic").textContent=c.t||"";$("fcQ").textContent=c.f;$("fcA").textContent=c.a;$("fcE").textContent=c.e&&c.e!==c.a?c.e:"";$("fcProg").textContent=(FC.i+1)+" / "+FC.q.length;}
function fcRate(ok){var c=FC.q[FC.i];if(!c){fcStart();return;}if(!FC.flip){$("fcCard").classList.add("flip");FC.flip=true;if(!ok)return;}
  var s2=store.fc[c.k]||{b:0,u:0};if(ok){s2.b=Math.min(5,s2.b+1);FC.yes++;store.fcYes=(store.fcYes||0)+1;}else{s2.b=0;FC.no++;FC.q.push(c);}s2.u=Date.now()+FCBOX[s2.b];store.fc[c.k]=s2;save(store);FC.i++;fcShow();}
$("fcCard").addEventListener("click",function(){FC.flip=!FC.flip;this.classList.toggle("flip",FC.flip);});
$("fcYes").addEventListener("click",function(){fcRate(true);});$("fcNo").addEventListener("click",function(){fcRate(false);});
function qstatHit(i,right){if(window.qsHit)try{qsHit(i,right);}catch(e){}}
var _route0=route;route=function(t){if(t==="daily")return startDaily();if(t==="stats"){show("stats");renderStatsPage();window.scrollTo(0,0);return;}if(t==="cards"){show("cards");fcStart();return;}if(t==="start"){_route0(t);renderStartModes();return;}return _route0(t);};

/* ===== HTD-PÁROSÍTÓ (időre) ===== */
var MT=null;
function mtVal(it){var v=it[2][0],t=(Math.abs(v)>=1000?fmt(v):String(v).replace(".",","));return t+(it[3]?" "+it[3]:"");}
function startMatch(){var pool=shuffle(HTD_DATA.slice()),rounds=[],used={};
  for(var r=0;r<3;r++){var rd=[];while(rd.length<6&&pool.length){var it=pool.shift(),v=mtVal(it);if(used[v])continue;used[v]=1;rd.push(it);}rounds.push(rd);}
  MT={rounds:rounds,r:0,t0:performance.now(),pen:0,sel:null,left:0,iv:null,errs:0};show("match");$("mtAgain").classList.add("hide");mtRound();
  clearInterval(MT.iv);MT.iv=setInterval(mtTick,100);}
function mtTick(){if(!MT||$("match").classList.contains("hide")){if(MT)clearInterval(MT.iv);return;}var t=(performance.now()-MT.t0)/1000+MT.pen;$("mtClock").textContent=t.toFixed(1).replace(".",",")+" mp";}
function mtRound(){var rd=MT.rounds[MT.r],L=$("mtL"),R=$("mtR");L.innerHTML="";R.innerHTML="";MT.left=rd.length;MT.sel=null;
  $("mtSub").textContent=(MT.r+1)+". kör / 3 · koppints egy megnevezésre, majd az értékére. Hibánként +5 mp.";
  rd.forEach(function(it,i){var b=document.createElement("button");b.type="button";b.className="mt";b.dataset.k=i;b.innerHTML="<small></small><b></b>";b.querySelector("small").textContent=it[0];b.querySelector("b").textContent=it[1];b.addEventListener("click",function(){mtPick(b,"L");});L.appendChild(b);});
  shuffle(rd.map(function(_,i){return i;})).forEach(function(i){var b=document.createElement("button");b.type="button";b.className="mt v";b.dataset.k=i;b.textContent=mtVal(rd[i]);b.addEventListener("click",function(){mtPick(b,"R");});R.appendChild(b);});}
function mtPick(b,side){if(b.classList.contains("done"))return;
  if(!MT.sel||MT.sel.side===side){if(MT.sel)MT.sel.b.classList.remove("on");MT.sel={b:b,side:side};b.classList.add("on");SND.tick&&SND.tick();return;}
  var a=MT.sel.b;MT.sel=null;a.classList.remove("on");
  if(a.dataset.k===b.dataset.k){[a,b].forEach(function(x){x.classList.add("done");});SND.ding();MT.left--;
    if(!MT.left){if(MT.r<2){MT.r++;setTimeout(mtRound,450);}else mtEnd();}}
  else{MT.pen+=5;MT.errs++;SND.wrong();buzz(60);[a,b].forEach(function(x){x.classList.remove("bad");void x.offsetWidth;x.classList.add("bad");});}}
function mtEnd(){clearInterval(MT.iv);var t=Math.round(((performance.now()-MT.t0)/1000+MT.pen)*10)/10,best=store.matchBest;
  if(best==null||t<best){store.matchBest=t;save(store);}
  $("mtSub").textContent="Kész! Idő: "+String(t).replace(".",",")+" mp ("+MT.errs+" hiba, +"+MT.pen+" mp). Legjobb: "+String(store.matchBest).replace(".",",")+" mp"+(best==null||t<best?" – új rekord!":"");
  $("mtL").innerHTML="";$("mtR").innerHTML="";$("mtAgain").classList.remove("hide");SND.right();}
$("mtAgain").addEventListener("click",startMatch);$("htdMatchBtn").addEventListener("click",startMatch);
/* ===== ÖSSZES KÉRDÉS ===== */
var QA={f:"Mind"},QORIG=BANK.map(function(q){return {q:q.q,o:q.o.slice(),e:q.e};}),QEK="pzhQE1";
function qeLoad(){try{return JSON.parse(localStorage.getItem(QEK)||"{}")||{};}catch(e){return {};}}
function qeSave(m){try{localStorage.setItem(QEK,JSON.stringify(m));}catch(e){}}
/* közös (Firestore) módosítások: qedits/{id}; id = az eredeti kérdés szövegének hash-e */
function qid(t){var h1=5381,h2=52711;for(var i=0;i<t.length;i++){var c=t.charCodeAt(i);h1=((h1*33)^c)>>>0;h2=((h2*31)+c)>>>0;}return "q"+h1.toString(36)+h2.toString(36);}
var QE={fs:null,ed:false,remote:{},unsub:null};try{QE.remote=JSON.parse(localStorage.getItem("pzhQER")||"{}")||{};QE.ed=localStorage.getItem("pzhQEed")==="1";}catch(e){}
async function qeFs(){if(QE.fs)return QE.fs;if(!window.PZH_FIREBASE||!navigator.onLine||CFG.offline)return null;
  var B="https://www.gstatic.com/firebasejs/10.12.2/";
  if(!window.firebase){await LB.loadScript(B+"firebase-app-compat.js");await LB.loadScript(B+"firebase-auth-compat.js");await LB.loadScript(B+"firebase-firestore-compat.js");}
  if(!firebase.apps.length)firebase.initializeApp(window.PZH_FIREBASE);
  if(!firebase.auth().currentUser)await firebase.auth().signInAnonymously();QE.fs=firebase.firestore();return QE.fs;}
async function qeSync(){try{var fs=await qeFs();if(!fs||QE.unsub)return;
  fs.collection("qadds").onSnapshot(function(sn){var m={};sn.forEach(function(d){m[d.id]=d.data();});QE.adds=m;try{localStorage.setItem("pzhQEA",JSON.stringify(m));}catch(e){}
    qaddApply();qeApply();if(!$("qall").classList.contains("hide")&&!document.querySelector(".qaedit:not(.qanew)"))renderQall();},function(){});
  QE.unsub=fs.collection("qedits").onSnapshot(function(sn){var m={};sn.forEach(function(d){m[d.id]=d.data();});QE.remote=m;try{localStorage.setItem("pzhQER",JSON.stringify(m));}catch(e){}
    qeApply();if(!$("qall").classList.contains("hide")&&!document.querySelector(".qaedit:not(.qanew)"))renderQall();},function(){});}catch(e){}}
async function qeClaim(code){var fs=await qeFs();if(!fs)return false;var uid=firebase.auth().currentUser.uid;
  try{var d=await fs.doc("editors/"+uid).get();if(d.exists){QE.ed=true;try{localStorage.setItem("pzhQEed","1");}catch(e){}return true;}}catch(e){}
  var c=code||prompt("Kód:");if(!c)return false;
  try{await fs.doc("editors/"+uid).set({k:c.trim(),at:new Date().toISOString()});QE.ed=true;try{localStorage.setItem("pzhQEed","1");}catch(e){}
    var loc=qeLoad();for(var k in loc){var i=QORIG.findIndex(function(o){return o.q===k;});if(i>=0){await fs.doc("qedits/"+qid(k)).set({q:loc[k].q,o:loc[k].o,e:loc[k].e||"",at:new Date().toISOString()});}}qeSave({});
    return true;}catch(e){if(!code)toast("Hibás kód.");return false;}}
function qeApply(){var m=qeLoad();BANK.forEach(function(q,i){var o=QORIG[i];if(!o||o._add)return;var x=m[o.q]||QE.remote[qid(o.q)];if(x){q.q=x.q||o.q;q.o=(x.o&&x.o.length===o.o.length)?x.o.slice():o.o.slice();q.e=x.e!=null?x.e:o.e;}else{q.q=o.q;q.o=o.o.slice();q.e=o.e;}});}
/* parancsnok által felvett új kérdések: qadds/{id} – mindenkinél a kérdésbank végére kerülnek */
var QBASE=BANK.length;QE.adds={};try{QE.adds=JSON.parse(localStorage.getItem("pzhQEA")||"{}")||{};}catch(e){}
function qaddApply(){BANK.length=QBASE;QORIG.length=QBASE;
  Object.keys(QE.adds).sort(function(a,b){return String(QE.adds[a].at||"").localeCompare(String(QE.adds[b].at||""));}).forEach(function(id){var x=QE.adds[id];if(!x||!x.q||!x.o||x.o.length<2)return;
    var q={q:x.q,o:x.o.slice(),a:x.a||0,d:x.d||2,t:x.t||"Parancsnoki",e:x.e||"",r:"Parancsnoki kérdés",_add:id};BANK.push(q);QORIG.push({q:q.q,o:q.o.slice(),e:q.e,_add:id});});}
qaddApply();
qeApply();
function renderQall(){var f=$("qaFilters");f.innerHTML="";var tops=["Mind"];BANK.forEach(function(q){if(tops.indexOf(q.t)<0)tops.push(q.t);});
  tops.forEach(function(c){var n=c==="Mind"?BANK.length:BANK.filter(function(q){return q.t===c;}).length;var b=document.createElement("button");b.type="button";b.className="tab"+(c===QA.f?" on":"");
    b.textContent=c;var sm=document.createElement("small");sm.textContent=n;b.appendChild(sm);b.addEventListener("click",function(){QA.f=c;renderQall();});f.appendChild(b);});
  var qs=($("qaQ").value||"").trim().toLowerCase(),ex=$("qaExp").checked,L=$("qaList");L.innerHTML="";var cnt=0,m=qeLoad();
  BANK.forEach(function(q,i){if(QA.f!=="Mind"&&q.t!==QA.f)return;if(qs&&(q.q+" "+q.o.join(" ")+" "+(q.e||"")+" "+q.t).toLowerCase().indexOf(qs)<0)return;cnt++;
    var li=document.createElement("li");li.className="qacard"+((QORIG[i]._add||m[QORIG[i].q]||QE.remote[qid(QORIG[i].q)])?" ed":"")+(QORIG[i]._add?" added":"");li.dataset.i=i;
    var hd=document.createElement("div");hd.className="qah";hd.innerHTML='<span class="qan"></span><span class="k"></span><span class="qad"></span>';
    hd.children[0].textContent="#"+(i+1);hd.children[1].textContent=q.t;hd.children[2].textContent="★★★".slice(0,q.d||1);li.appendChild(hd);
    var h=document.createElement("h3");h.textContent=q.q;li.appendChild(h);
    var ul=document.createElement("ul");ul.className="qaopts";q.o.forEach(function(o,j){var x=document.createElement("li");x.className=j===q.a?"ok":"";x.textContent=(j===q.a?"✓ ":"")+o;ul.appendChild(x);});li.appendChild(ul);
    if(ex&&q.e){var p=document.createElement("p");p.className="qae";p.textContent=q.e;li.appendChild(p);if(q.r){var r=document.createElement("small");r.className="qar";r.textContent=q.r;li.appendChild(r);}}
    L.appendChild(li);});
  $("qaCount").textContent=cnt+" / "+BANK.length+" kérdés";var hn=$("qaEdHint");if(hn)hn.classList.toggle("hide",!QE.ed);$("qaAdd").classList.toggle("hide",!(QE.ed&&window.PZH_FIREBASE));
  if(!cnt){var p2=document.createElement("p");p2.className="sub";p2.textContent="Nincs találat.";L.appendChild(p2);}}
$("qallBtn").addEventListener("click",function(){show("qall");renderQall();window.scrollTo(0,0);});
$("qaPlay").addEventListener("click",function(){$("startBtn").click();});
$("qaQ").addEventListener("input",renderQall);$("qaExp").addEventListener("change",renderQall);
/* hosszú nyomás (3 mp) */
function longPress(root,sel,fn){var T=null,x0=0,y0=0,tg=null;
  function stop(){clearTimeout(T);T=null;tg=null;}
  root.addEventListener("pointerdown",function(e){var t=e.target.closest(sel);if(!t||e.target.closest(".qaedit"))return;tg=t;x0=e.clientX;y0=e.clientY;clearTimeout(T);T=setTimeout(function(){var k=tg;stop();if(k){try{navigator.vibrate&&navigator.vibrate(30);}catch(_){}fn(k);}},3000);});
  root.addEventListener("pointermove",function(e){if(T&&(Math.abs(e.clientX-x0)>12||Math.abs(e.clientY-y0)>12))stop();});
  ["pointerup","pointercancel","pointerleave"].forEach(function(ev){root.addEventListener(ev,stop);});
  root.addEventListener("contextmenu",function(e){if(e.target.closest(sel))e.preventDefault();});}
longPress($("qaList"),".qacard",async function(li){li=document.querySelector('.qacard[data-i="'+li.dataset.i+'"]')||li;if(li.querySelector(".qaedit"))return;var i=+li.dataset.i,q=BANK[i];
  var shared=!!window.PZH_FIREBASE;if(shared&&!QE.ed){if(!navigator.onLine||CFG.offline){toast("Ehhez hálózat kell.");return;}if(!(await qeClaim()))return;li=document.querySelector('.qacard[data-i="'+i+'"]');if(!li||li.querySelector(".qaedit"))return;}
  var f=document.createElement("div");f.className="qaedit";
  function ta(lbl,val,cls){var w=document.createElement("label");w.className="qael "+(cls||"");var s=document.createElement("span");s.textContent=lbl;var t=document.createElement("textarea");t.value=val;t.rows=Math.min(5,Math.max(2,Math.ceil(val.length/42)));w.appendChild(s);w.appendChild(t);f.appendChild(w);return t;}
  var tq=ta("Kérdés",q.q),to=q.o.map(function(o,j){return ta((j===q.a?"✓ Helyes válasz":"Válasz "+"ABC"[j]),o,j===q.a?"ok":"");}),te=ta("Magyarázat",q.e||"");
  var r=document.createElement("div");r.className="row2";var bR=document.createElement("button");bR.type="button";bR.className="btn ghost small";bR.textContent=QORIG[i]._add?"Törlés":"Eredeti";
  var bC=document.createElement("button");bC.type="button";bC.className="btn ghost small";bC.textContent="Mégse";var bS=document.createElement("button");bS.type="button";bS.className="btn small";bS.textContent="Mentés";
  r.appendChild(bR);r.appendChild(bC);r.appendChild(bS);f.appendChild(r);li.appendChild(f);tq.focus();
  bC.addEventListener("click",function(){f.remove();});
  async function put(x){var o=QORIG[i],id=qid(o.q);
    if(o._add){if(!x&&!confirm("Biztosan törlöd ezt a kérdést mindenkinél?"))return;try{var fs0=await qeFs();if(!fs0)throw 0;
        if(x)await fs0.doc("qadds/"+o._add).set(Object.assign({},QE.adds[o._add],{q:x.q,o:x.o,e:x.e}));else await fs0.doc("qadds/"+o._add).delete();toast(x?"Mentve – mindenkinél frissül.":"Törölve.");}
      catch(e){toast("Mentés nem sikerült"+(e&&e.code?" ("+e.code+")":"")+".");}return;}
    if(shared){try{var fs=await qeFs();if(!fs)throw 0;if(x)await fs.doc("qedits/"+id).set({q:x.q,o:x.o,e:x.e,at:new Date().toISOString()});else await fs.doc("qedits/"+id).delete();
        if(x)QE.remote[id]=x;else delete QE.remote[id];toast("Mentve – mindenkinél frissül.");}
      catch(e){toast("Mentés nem sikerült"+(e&&e.code?" ("+e.code+")":"")+".");return;}}
    else{var m=qeLoad();if(x)m[o.q]=x;else delete m[o.q];qeSave(m);}
    qeApply();renderQall();}
  bR.addEventListener("click",function(){put(null);});
  bS.addEventListener("click",function(){var nq=tq.value.trim(),no=to.map(function(t){return t.value.trim();});if(!nq||no.some(function(x){return !x;}))return;
    var o=QORIG[i];if(nq===o.q&&no.join("\n")===o.o.join("\n")&&te.value.trim()===(o.e||""))put(null);else put({q:nq,o:no,e:te.value.trim()});});});
setTimeout(qeSync,2500);
function qaHash(){if(location.hash==="#kerdesek"){show("qall");renderQall();window.scrollTo(0,0);}}
/* parancsnoki link: ./#pk=KULCS – a készülék azonnal szerkesztő lesz, kód beírása nélkül */
async function pkLink(){var m=location.hash.match(/^#pk=([^&]+)/);if(!m)return false;var code=decodeURIComponent(m[1]);
  var toQ=/&q\b/.test(location.hash);try{history.replaceState(null,"",location.pathname+location.search+(toQ?"#kerdesek":""));}catch(e){}if(toQ)qaHash();else show("home");
  if(QE.ed){pkBar();toast("Parancsnoki mód aktív.");renderQall();return true;}
  if(!window.PZH_FIREBASE){return true;}
  if(!navigator.onLine||CFG.offline){toast("A parancsnoki mód bekapcsolásához hálózat kell.");return true;}
  var ok=await qeClaim(code);toast(ok?"Parancsnoki mód bekapcsolva.":"A parancsnoki link érvénytelen.",3500);pkBar();renderQall();return true;}
function pkBar(){var b=$("pkBar");if(!b)return;b.classList.toggle("hide",!QE.ed);$("pkVer").textContent="v"+APP_VERSION;
  var a=$("pkApp");if(a&&window.dlStandalone)a.classList.toggle("hide",!(QE.ed&&window.PWA&&!dlStandalone()&&(dlIsIOS()||dlIsAndroid())));}
$("pkQ").addEventListener("click",function(){show("qall");renderQall();window.scrollTo(0,0);});
$("pkUpd").addEventListener("click",function(){var h=$("homeUpdate");if(h)h.click();toast("Frissítés keresése…");});
pkBar();

/* ===== v1.36 TELEPÍTŐ VARÁZSLÓ + halasztott mélylink (QR és link ugyanaz) ===== */
var DLGO={h:["home","Főmenü"],k:["start","Milliomos kvíz"],n:["daily","Napi kihívás"],t:["sim","Tűzfeladat"],r:["hangar","Lőszerraktár"],s:["dd","Lőszertároló"],j:["ter","Terepjárás"],o:["kis","Kisokos"],a:["htd","HTD adatok"]};
var DL={key:"app-deeplink",ttl:48*3600e3,bip:null,d:null,step:"ask",hist:[],os:null,shGo:"h"};
window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();DL.bip=e;if(!$("wiz").classList.contains("hide")&&DL.step==="android")wzRender();});
window.addEventListener("appinstalled",function(){DL.bip=null;if(!$("wiz").classList.contains("hide"))wzGo("done");});
function dlStandalone(){try{return window.navigator.standalone===true||matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches||matchMedia("(display-mode: minimal-ui)").matches;}catch(e){return false;}}
function dlUA(){return navigator.userAgent||"";}
function dlIsIOS(){var u=dlUA();return /iPhone|iPad|iPod/.test(u)||(/Macintosh/.test(u)&&navigator.maxTouchPoints>1);}
function dlIsAndroid(){return /Android/i.test(dlUA());}
function dlInApp(){return /FBAN|FBAV|FB_IAB|Instagram|Messenger|Viber|Line\/|Telegram|WhatsApp|; wv\)/.test(dlUA());}
function dlIOSSafari(){var u=dlUA();return dlIsIOS()&&/Safari/.test(u)&&!/CriOS|FxiOS|EdgiOS|OPiOS|GSA\//.test(u)&&!dlInApp();}
/* kód: Crockford base32, 5-ös csoportok */
var B32="0123456789ABCDEFGHJKMNPQRSTVWXYZ";
function b32enc(str){var by=new TextEncoder().encode(str),bits=0,val=0,out="";for(var i=0;i<by.length;i++){val=(val<<8)|by[i];bits+=8;while(bits>=5){out+=B32[(val>>>(bits-5))&31];bits-=5;}}if(bits>0)out+=B32[(val<<(5-bits))&31];return out.replace(/(.{5})(?=.)/g,"$1-");}
function b32dec(code){var c=String(code||"").toUpperCase().replace(/O/g,"0").replace(/[IL]/g,"1").replace(/[^0-9A-Z]/g,""),bits=0,val=0,out=[];
  for(var i=0;i<c.length;i++){var k=B32.indexOf(c[i]);if(k<0)return null;val=((val<<5)|k)&0xffff;bits+=5;if(bits>=8){out.push((val>>>(bits-8))&255);bits-=8;}}
  try{return new TextDecoder("utf-8",{fatal:true}).decode(new Uint8Array(out));}catch(e){return null;}}
function dlMake(go,b,nick){return b32enc((go||"h")+String(+b||0).slice(0,1)+String(nick||"").slice(0,24));}
function dlParseM(code){var s=b32dec(code);if(!s||s.length<2||!DLGO[s[0]]||!/[0-9]/.test(s[1]))return null;return {go:s[0],b:+s[1],ref:s.slice(2)};}
function dlShareCode(){var inv=$("shInv")&&$("shInv").checked;return dlMake(DL.shGo,inv?(store.bat||0):0,inv?LB.nick():"");}
/* mélylink kiolvasása az URL-ből: ?m=KÓD vagy ?pk=KULCS / #pk=KULCS */
function dlFrom(href){try{var u=new URL(href,location.href),sp=u.searchParams,h=u.hash||"";
    if(sp.get("m")){var m=dlParseM(sp.get("m"));if(m)return {m:sp.get("m").toUpperCase(),p:m};}
    var pk=sp.get("pk"),q=sp.has("q");if(!pk){var hm=h.match(/^#pk=([^&]+)/);if(hm){pk=decodeURIComponent(hm[1]);q=/&q\b/.test(h);}}
    if(pk)return {pk:pk,q:q};}catch(e){}return null;}
function dlFromInput(t){t=String(t||"").trim();if(!t)return null;if(/^https?:|[?#]/.test(t))return dlFrom(t);var p=dlParseM(t);return p?{m:t.toUpperCase(),p:p}:null;}
function dlQuery(d){return d.m?"?m="+encodeURIComponent(d.m):"?pk="+encodeURIComponent(d.pk)+(d.q?"&q=1":"");}
function dlSave(d){try{localStorage.setItem(DL.key,JSON.stringify({q:dlQuery(d),exp:Date.now()+DL.ttl}));}catch(e){}}
function dlLoad(){try{var o=JSON.parse(localStorage.getItem(DL.key)||"null");if(!o)return null;if(!(o.exp>Date.now())){localStorage.removeItem(DL.key);return null;}return dlFrom(o.q);}catch(e){return null;}}
function dlClear(){try{localStorage.removeItem(DL.key);}catch(e){}}
function dlStrip(){if(dlIsIOS()&&!dlStandalone())return;try{history.replaceState(null,"",location.pathname+(location.hash==="#kerdesek"?location.hash:""));}catch(e){}}
/* iPhone: a Főképernyő-ikon indító címe vigye a paramétereket */
function dlIosManifest(d){if(!dlIsIOS()||!PWA)return;var l=document.querySelector('link[rel="manifest"]');var base=dlBase();if(!base||!/^https?:/.test(base))return;
  var man={name:"PzH Milliomos",short_name:"PzH Milliomos",description:"PzH 2000 kezelői felkészítő. Készítette: Strasszer szkv., 2026.",start_url:base+dlQuery(d),scope:base,display:"standalone",background_color:"#0a0c0b",theme_color:"#0a0c0b",lang:"hu",
    icons:[{src:base+"icon-192.png",sizes:"192x192",type:"image/png"},{src:base+"icon-512.png",sizes:"512x512",type:"image/png",purpose:"any maskable"}]};
  if(!l){l=document.createElement("link");l.rel="manifest";document.head.appendChild(l);}l.href="data:application/manifest+json,"+encodeURIComponent(JSON.stringify(man));}
/* a cél alkalmazása */
async function pkActivate(code,toQ){if(toQ){show("qall");renderQall();window.scrollTo(0,0);}else show("home");
  if(QE.ed){try{localStorage.setItem("pzhPK",code);}catch(e){}pkBar();toast("Parancsnoki mód aktív.");renderQall();return true;}
  if(!window.PZH_FIREBASE){return true;}
  if(!navigator.onLine||CFG.offline){toast("A parancsnoki mód bekapcsolásához hálózat kell.");return true;}
  var ok=await qeClaim(code);if(ok){try{localStorage.setItem("pzhPK",code);}catch(e){}}toast(ok?"Parancsnoki mód bekapcsolva.":"A parancsnoki link érvénytelen.",3500);pkBar();renderQall();
  if(ok&&PWA&&!dlStandalone()&&(dlIsIOS()||dlIsAndroid()))setTimeout(function(){toast("Böngészőben fut. Teljes képernyős apphoz: PK sáv › 📲 Appként.",4500);},3800);return true;}
function dlApply(d){if(!d)return false;
  if(d.pk){pkActivate(d.pk,d.q);dlStrip();return true;}
  var p=d.p||dlParseM(d.m);if(!p){toast("Érvénytelen kód.");return false;}
  if(p.b&&!store.bat){store.bat=p.b;save(store);var cb=$("cfBat");if(cb)cb.value=String(p.b);LB.last=null;LB.push();}
  if(p.ref&&p.ref!==LB.nick())toast(p.ref+" hívott meg"+(p.b?" – "+(p.b===5?"Törzs":p.b+". üteg"):"")+". Jó gyakorlást!",3500);
  var g=DLGO[p.go]||DLGO.h;dlStrip();if(g[0]==="home")show("home");else if(g[0]==="sim")route("sim");else go(g[0]);
  store.dlSeen=1;save(store);var dc=$("dlCard");if(dc)dc.classList.add("hide");return true;}
function dlUseInput(id){var d=dlFromInput($(id).value);if(!d){toast("Ebből nem tudok kódot kiolvasni. Másold be a teljes linket vagy a kódot.");return;}$(id).value="";dlClear();dlApply(d);}
$("dlGo").addEventListener("click",function(){dlUseInput("dlIn");});$("dlGo2").addEventListener("click",function(){dlUseInput("dlIn2");});
$("dlIn").addEventListener("keydown",function(e){if(e.key==="Enter")dlUseInput("dlIn");});$("dlIn2").addEventListener("keydown",function(e){if(e.key==="Enter")dlUseInput("dlIn2");});
$("dlX").addEventListener("click",function(){store.dlSeen=1;save(store);$("dlCard").classList.add("hide");});
/* megosztás: cél-választó */
(function(){var c=$("shGo");Object.keys(DLGO).forEach(function(k){var b=document.createElement("button");b.type="button";b.className="shgob"+(k===DL.shGo?" on":"");b.textContent=DLGO[k][1];
  b.addEventListener("click",function(){DL.shGo=k;Array.prototype.forEach.call(c.children,function(x){x.classList.toggle("on",x===b);});renderShare();});c.appendChild(b);});
  $("shInv").addEventListener("change",renderShare);
  $("shCodeCopy").addEventListener("click",function(){dlCopy(dlShareCode(),this);});})();
async function dlCopy(txt,btn){try{if(navigator.clipboard&&navigator.clipboard.writeText)await navigator.clipboard.writeText(txt);else throw 0;if(btn){var o=btn.textContent;btn.textContent="Másolva ✓";setTimeout(function(){btn.textContent=o;},1600);}toast("Másolva.");}
  catch(e){prompt("Másold ki:",txt);}}
/* ---- varázsló ---- */
function wzLink(){return dlBase()+dlQuery(DL.d);}
function wzOpen(d){DL.d=d;DL.hist=[];DL.os=dlIsIOS()?"ios":(dlIsAndroid()?"android":null);
  var inv=$("wzInv"),p=d.p;inv.textContent=d.pk?"Parancsnoki link":p?((p.ref?p.ref+" meghívott":"Meghívó")+(p.b?" · "+(p.b===5?"Törzs":p.b+". üteg"):"")+" · Cél: "+(DLGO[p.go]||DLGO.h)[1]):"";
  $("wzCodeL").textContent=d.pk?"Link":"Kód";$("wzCode").textContent=d.pk?"parancsnoki":d.m;
  $("wiz").classList.remove("hide");document.body.classList.add("wzon");DL.inst=false;wzGo("ask",true);
  try{if(navigator.getInstalledRelatedApps)navigator.getInstalledRelatedApps().then(function(l){if(l&&l.length){DL.inst=true;if(DL.step==="ask")wzRender();}}).catch(function(){});}catch(e){}}
function wzGo(st,first){if(!first)DL.hist.push(DL.step);DL.step=st;wzRender();}
function wzBtn(txt,cls,fn){var b=document.createElement("button");b.type="button";b.className="btn wzbig "+(cls||"");b.innerHTML=txt;b.addEventListener("click",fn);return b;}
function wzP(html){var p=document.createElement("p");p.className="wzp";p.innerHTML=html;return p;}
var SHAREIC='<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5"/><path d="M6 11H5v10h14V11h-1"/></svg>';
function wzRender(){var st=DL.step,B=$("wzBody"),T=$("wzT");B.innerHTML="";$("wzArrow").classList.add("hide");$("wzBack").style.visibility=DL.hist.length?"visible":"hidden";
  var lab={ask:"1 / 3",os:"2 / 3",android:"3 / 3",ios:"3 / 3",done:"Kész"};$("wzStep").textContent=lab[st]||"";
  if(st==="ask"&&DL.inst){T.textContent="✅ Már telepítve van";B.appendChild(wzP("Nyisd meg a kezdőképernyőn a <b>PzH Milliomos</b> ikont – ott folytatódik, ahová a link mutat."));}
  else if(st==="ask"){T.textContent="📲 Telepíted az appot?";B.appendChild(wzP("Telepítve teljes képernyőn, ikonról és net nélkül is fut. Utána rögtön oda visz, ahová a link mutat."));
    B.appendChild(wzBtn("Igen, telepítem","",function(){wzGo("os");}));}
  else if(st==="os"){T.textContent="Milyen telefonod van?";var g=document.createElement("div");g.className="wzos";
    [["android","🤖 Android"],["ios","🍎 iPhone"]].forEach(function(o){var b=wzBtn(o[1]+(DL.os===o[0]?"<small>ez a telefonod</small>":""),"ghost"+(DL.os===o[0]?" wzdet":""),function(){wzGo(o[0]);});g.appendChild(b);});B.appendChild(g);}
  else if(st==="android"){T.textContent="Telepítés Androidon";
    if(dlInApp()){B.appendChild(wzP("Ebből az üzenetküldőből nem lehet telepíteni. Nyisd meg Chrome-ban – ott folytatódik."));
      var a=document.createElement("a");a.className="btn wzbig";a.textContent="🌐 Megnyitás Chrome-ban";var u=new URL(wzLink());a.href="intent://"+u.host+u.pathname+u.search+"#Intent;scheme=https;package=com.android.chrome;end";B.appendChild(a);}
    else if(DL.bip){B.appendChild(wzBtn("📲 Telepítés most","",async function(){var e=DL.bip;try{e.prompt();var ch=await e.userChoice;if(ch&&ch.outcome==="accepted"){DL.bip=null;wzGo("done");}}catch(err){wzRender();}}));
      B.appendChild(wzP("A felugró ablakban válaszd a <b>Telepítés</b> gombot."));}
    else{var ol=document.createElement("ol");ol.className="wzsteps";
      ['<b>Chrome:</b> jobb fent <b>⋮</b> menü › <b>Alkalmazás telepítése</b> (vagy „Hozzáadás a kezdőképernyőhöz”)','<b>Samsung Internet:</b> lent <b>≡</b> menü › <b>Oldal hozzáadása</b> › <b>Kezdőképernyő</b>','Nyisd meg az új ikont – ott folytatódik.'].forEach(function(t){var li=document.createElement("li");li.innerHTML="<span>"+t+"</span>";ol.appendChild(li);});B.appendChild(ol);}}
  else if(st==="ios"){T.textContent="Telepítés iPhone-on";
    if(!dlIOSSafari()){B.appendChild(wzP("iPhone-on csak a <b>Safari</b> tud appot a Főképernyőre tenni. Másold ki a linket, és nyisd meg Safariban."));
      B.appendChild(wzBtn("🔗 Link másolása Safarihoz","",function(){dlCopy(wzLink(),this);}));}
    else{var ol2=document.createElement("ol");ol2.className="wzsteps";
      ['Koppints alul a <b>Megosztás</b> gombra '+SHAREIC,'Görgess le: <b>Főképernyőhöz adás</b> <span class="ic plus">＋</span>','Jobb fent: <b>Hozzáadás</b> (a <b>Megnyitás webappként</b> kapcsoló legyen bekapcsolva)','Nyisd meg az új ikont – ott folytatódik.'].forEach(function(t){var li=document.createElement("li");li.innerHTML="<span>"+t+"</span>";ol2.appendChild(li);});B.appendChild(ol2);
      $("wzArrow").classList.remove("hide");}}
  else if(st==="done"){T.textContent="✅ Telepítve";B.appendChild(wzP("Nyisd meg a kezdőképernyőn az <b>PzH Milliomos</b> ikont – ott folytatódik."));}
  var f=$("wiz").querySelector(".wzbig")||$("wzSkip");try{f.focus({preventScroll:true});}catch(e){}}
function wzClose(){setTimeout(function(){if(window.bnavSync)bnavSync();},0);$("wiz").classList.add("hide");document.body.classList.remove("wzon");$("wzArrow").classList.add("hide");}
$("wzBack").addEventListener("click",function(){if(!DL.hist.length)return;DL.step=DL.hist.pop();wzRender();});
$("wzSkip").addEventListener("click",function(){try{sessionStorage.setItem("pzhWizSkip","1");}catch(e){}wzClose();dlClear();dlApply(DL.d);});
$("wzCopy").addEventListener("click",function(){dlCopy(DL.d&&DL.d.m?DL.d.m:wzLink(),this);});
/* indulás */
function dlBoot(){var d=dlFrom(location.href);
  if(dlStandalone()){if(d){dlClear();dlApply(d);return;}var s=dlLoad();dlClear();if(s){dlApply(s);return;}qaHash();if(!store.dlSeen){var dc=$("dlCard");if(dc)dc.classList.remove("hide");}return;}
  if(!d){qaHash();return;}
  if(!PWA){dlApply(d);return;}
  dlSave(d);dlIosManifest(d);
  var skip=false;try{skip=sessionStorage.getItem("pzhWizSkip")==="1";}catch(e){}
  if(skip){dlClear();dlApply(d);return;}
  wzOpen(d);}
setTimeout(dlBoot,400);window.addEventListener("hashchange",function(){var d=dlFrom(location.href);if(d&&d.pk){dlApply(d);return;}qaHash();});
window.addEventListener("online",function(){qeSync();});
longPress($("qall"),"#qaTitle",function(){var m=qeLoad(),n=Object.keys(m).length,txt=JSON.stringify(m,null,1);
  try{navigator.clipboard.writeText(txt).then(function(){toast(n+" módosítás a vágólapon.");},function(){prompt("Másold ki:",txt);});}catch(e){prompt("Másold ki:",txt);}});

/* ===== PARANCSNOKI: új kérdés, hibastatisztika, heti összesítő ===== */
$("qaAdd").addEventListener("click",function(){var f=$("qaNew");if(!f.classList.contains("hide")){f.classList.add("hide");return;}f.innerHTML="";f.classList.remove("hide");
  var tops=[];BANK.forEach(function(q){if(tops.indexOf(q.t)<0)tops.push(q.t);});if(tops.indexOf("Parancsnoki")<0)tops.push("Parancsnoki");
  function row(lbl,el,cls){var w=document.createElement("label");w.className="qael "+(cls||"");var sp=document.createElement("span");sp.textContent=lbl;w.appendChild(sp);w.appendChild(el);f.appendChild(w);return el;}
  function ta(v){var t=document.createElement("textarea");t.rows=2;t.value=v||"";return t;}
  var sT=document.createElement("select");tops.forEach(function(t){var o=document.createElement("option");o.value=t;o.textContent=t;sT.appendChild(o);});row("Témakör",sT);
  var sD=document.createElement("select");[["1","Könnyű"],["2","Közepes"],["3","Nehéz"]].forEach(function(x){var o=document.createElement("option");o.value=x[0];o.textContent=x[1];sD.appendChild(o);});sD.value="2";row("Nehézség",sD);
  var tq=row("Kérdés",ta()),ta1=row("✓ Helyes válasz",ta(),"ok"),tb=row("Rossz válasz B",ta()),tc=row("Rossz válasz C",ta()),te=row("Magyarázat (hibás válasz után látszik)",ta());
  var r=document.createElement("div");r.className="row2";var bC=document.createElement("button");bC.type="button";bC.className="btn ghost small";bC.textContent="Mégse";var bS=document.createElement("button");bS.type="button";bS.className="btn small";bS.textContent="Felvétel mindenkinek";
  r.appendChild(bC);r.appendChild(bS);f.appendChild(r);tq.focus();bC.addEventListener("click",function(){f.classList.add("hide");});
  bS.addEventListener("click",async function(){var q=tq.value.trim(),o=[ta1.value.trim(),tb.value.trim(),tc.value.trim()];if(!q||o.some(function(x){return !x;})){toast("A kérdés és mind a három válasz kell.");return;}
    bS.disabled=true;try{var fs=await qeFs();if(!fs)throw 0;await fs.collection("qadds").add({q:q,o:o,a:0,d:+sD.value,t:sT.value,e:te.value.trim(),at:new Date().toISOString()});f.classList.add("hide");toast("Felvéve – mindenkinél megjelenik.");}
    catch(e){bS.disabled=false;toast("Nem sikerült"+(e&&e.code?" ("+e.code+")":"")+".");}});});
/* névtelen hibastatisztika: qstats/{kérdés-azonosító} {n: válaszok, w: hibák} – kötegelve küldve */
var QS={pend:{},t:null};
function qsHit(i,right){if(!window.PZH_FIREBASE||CFG.offline)return;var k=qkey(i),p=QS.pend[k]||(QS.pend[k]={n:0,w:0});p.n++;if(!right)p.w++;clearTimeout(QS.t);QS.t=setTimeout(qsFlush,8000);}
async function qsFlush(){var P=QS.pend,ks=Object.keys(P);QS.pend={};if(!ks.length)return;
  function back(){ks.forEach(function(k){var p=QS.pend[k]||(QS.pend[k]={n:0,w:0});p.n+=P[k].n;p.w+=P[k].w;});}
  try{var fs=await qeFs();if(!fs){back();return;}var inc=firebase.firestore.FieldValue.increment,b=fs.batch();
    ks.forEach(function(k){b.set(fs.doc("qstats/"+k),{n:inc(Math.min(50,P[k].n)),w:inc(Math.min(50,P[k].w))},{merge:true});});await b.commit();}catch(e){back();}}
document.addEventListener("visibilitychange",function(){if(document.visibilityState==="hidden")qsFlush();});
async function renderPkStat(){var wk=wkStr();$("psWeek").textContent=wk.replace("-W"," · ")+". hét";
  var rows=(LB.rows||[]).filter(function(r){return r.nick;}),act=rows.filter(function(r){return r.wk===wk&&r.wkn>0;}).sort(function(a,b){return b.wkn-a.wkn;});
  var sumQ=act.reduce(function(a,r){return a+(r.wkn||0);},0);
  var C=$("psCards");C.innerHTML="";[[String(act.length),"aktív játékos a héten"],[fmt(sumQ),"megválaszolt kérdés a héten"],[String(rows.length),"játékos a ranglistán"],[String(BANK.length),"kérdés a bankban"]].forEach(function(x){var d=document.createElement("div");d.innerHTML="<b></b><span class='k'></span>";d.firstChild.textContent=x[0];d.lastChild.textContent=x[1];C.appendChild(d);});
  var G={};act.forEach(function(r){var b=+r.bat||0;var g=G[b]||(G[b]={n:0,q:0});g.n++;g.q+=r.wkn||0;});
  var bt=$("psBat");bt.innerHTML="";Object.keys(G).sort(function(a,b){return G[b].q-G[a].q;}).forEach(function(b){var d=document.createElement("div");d.className="psrow";d.innerHTML="<b></b><span></span>";d.firstChild.textContent=+b===0?"Üteg nélkül":(+b===5?"Törzs":b+". üteg");d.lastChild.textContent=G[b].n+" fő · "+fmt(G[b].q)+" kérdés";bt.appendChild(d);});
  if(!bt.childNodes.length)bt.innerHTML="<p class='sub'>Ezen a héten még nincs adat.</p>";
  var al=$("psAct");al.innerHTML="";act.slice(0,10).forEach(function(r){var li=document.createElement("li");li.textContent=rankOf(r.total||0).a+" "+r.nick+" – "+r.wkn+" kérdés";al.appendChild(li);});
  var ml=$("psMiss"),tp=$("psTop");ml.innerHTML="<li class='sub'>Betöltés…</li>";tp.innerHTML="";
  try{var fs=await qeFs();if(!fs)throw 0;var sn=await fs.collection("qstats").get(),M={};sn.forEach(function(d){M[d.id]=d.data();});
    var map={};BANK.forEach(function(q,i){map[qkey(i)]=i;});var L=[],T={};
    Object.keys(M).forEach(function(k){var i=map[k],x=M[k];if(i==null||!x.n)return;var q=BANK[i];var t=T[q.t]||(T[q.t]={n:0,w:0});t.n+=x.n;t.w+=x.w||0;if(x.n>=3)L.push({i:i,n:x.n,w:x.w||0,r:(x.w||0)/x.n});});
    L.sort(function(a,b){return b.r-a.r||b.n-a.n;});ml.innerHTML="";PKS.miss=L.slice(0,15);
    PKS.miss.forEach(function(x){var q=BANK[x.i],li=document.createElement("li");li.innerHTML="<b></b><small></small><small class='ok'></small>";li.children[0].textContent=q.q;
      li.children[1].textContent=q.t+" · "+Math.round(x.r*100)+"% hibás ("+x.w+" / "+x.n+")";li.children[2].textContent="✓ "+q.o[q.a];ml.appendChild(li);});
    if(!L.length)ml.innerHTML="<li class='sub'>Még kevés az adat – néhány kvíz után megtelik.</li>";
    PKS.top=Object.keys(T).map(function(k){return {t:k,n:T[k].n,r:T[k].w/T[k].n};}).filter(function(x){return x.n>=5;}).sort(function(a,b){return b.r-a.r;}).slice(0,6);
    PKS.top.forEach(function(x){var d=document.createElement("div");d.className="psrow";d.innerHTML="<b></b><span></span><div class='tbar'><i></i></div>";d.children[0].textContent=x.t;d.children[1].textContent=Math.round(x.r*100)+"% hibás · "+x.n+" válasz";
      var bar=d.querySelector("i");bar.style.width=Math.round(x.r*100)+"%";bar.className=x.r>.4?"b":x.r>.2?"m":"g";tp.appendChild(d);});
    if(!PKS.top.length)tp.innerHTML="<p class='sub'>Még kevés az adat.</p>";}
  catch(e){ml.innerHTML="<li class='sub'>A statisztika csak hálózaton, parancsnoki módban érhető el.</li>";}
  PKS.week=wk;PKS.act=act;PKS.sumQ=sumQ;PKS.G=G;}
var PKS={};
$("psShare").addEventListener("click",function(){var t="PzH Milliomos – heti összesítő ("+(PKS.week||wkStr())+")\n"+(PKS.act?PKS.act.length:0)+" aktív játékos, "+fmt(PKS.sumQ||0)+" megválaszolt kérdés.\n";
  if(PKS.top&&PKS.top.length)t+="\nLeggyengébb témakörök:\n"+PKS.top.map(function(x){return "• "+x.t+" – "+Math.round(x.r*100)+"% hibás";}).join("\n")+"\n";
  if(PKS.miss&&PKS.miss.length)t+="\nÁtveendő kérdések:\n"+PKS.miss.slice(0,8).map(function(x){var q=BANK[x.i];return "• "+q.q+" → "+q.o[q.a]+" ("+Math.round(x.r*100)+"% hibás)";}).join("\n")+"\n";
  if(navigator.share){navigator.share({title:"PzH Milliomos – heti összesítő",text:t}).catch(function(){});}else{try{navigator.clipboard.writeText(t).then(function(){toast("Vágólapra másolva.");});}catch(e){prompt("Másold ki:",t);}}});
$("pkS").addEventListener("click",function(){show("pkstat");renderPkStat();window.scrollTo(0,0);});


/* ===== v1.35 Üzenek az adminnak: kérdés-jelzés közös adatbázisba ===== */
var REPR=[["ans","Rossz a megjelölt helyes válasz"],["multi","Több jó válasz is lehet"],["unclear","Nem egyértelmű a kérdés"],["typo","Elírás, helyesírási hiba"],["old","Elavult / eltér a tananyagtól"],["expl","Hibás vagy hiányos magyarázat"],["level","Túl nehéz vagy túl könnyű"],["good","Jó kérdés, maradjon!"]];
var REP={cur:null,sel:[],paused:0,sent:{}};
function repLoadQ(){try{return JSON.parse(localStorage.getItem("pzhRepQ")||"[]")||[];}catch(e){return [];}}
function repSaveQ(a){try{localStorage.setItem("pzhRepQ",JSON.stringify(a.slice(-20)));}catch(e){}}
function repDay(){var d=dayStr(0),o;try{o=JSON.parse(localStorage.getItem("pzhRepD")||"{}");}catch(e){o={};}if(o.d!==d)o={d:d,n:0};return o;}
function repOpen(){if(!S||!S.qs)return;var cur=S.qs[S.lv],q=cur.q,k=qid((QORIG[cur.i]||q).q);
  if(REP.sent[k]){toast("Erről a kérdésről már üzentél. Köszönjük!");return;}
  if(repDay().n>=15){toast("Ma már 15 jelzést küldtél – holnap újra lehet.");return;}
  REP.cur={k:k,q:q.q,a:q.o[q.a]};REP.sel=[];
  if(QT.t){REP.paused=Math.max(0,QT.end-performance.now());qtStop();}else REP.paused=0;
  $("repQ").textContent="„"+q.q+"”";$("repTx").value="";$("repCnt").textContent="0/120";$("repMsg").textContent=LB.nick()?"Küldő: "+LB.nick():"Nincs beceneved – névtelenül megy el.";$("repMsg").className="repmsg";
  var c=$("repChips");c.innerHTML="";REPR.forEach(function(r){var b=document.createElement("button");b.type="button";b.className="repchip"+(r[0]==="good"?" good":"");b.textContent=r[1];b.setAttribute("aria-pressed","false");
    b.addEventListener("click",function(){var i=REP.sel.indexOf(r[0]);if(i>=0)REP.sel.splice(i,1);else{if(REP.sel.length>=4)return;REP.sel.push(r[0]);}b.classList.toggle("on",i<0);b.setAttribute("aria-pressed",String(i<0));$("repSend").disabled=!REP.sel.length;});c.appendChild(b);});
  $("repSend").disabled=true;$("repModal").classList.remove("hide");$("repNo").focus();}
function repClose(){$("repModal").classList.add("hide");if(REP.paused&&S&&!S.locked&&curSec()==="game"){QT.end=performance.now()+REP.paused;QT.t=setInterval(qtTick,100);qtTick();}REP.paused=0;}
async function repPush(item){var fs=null;try{fs=await qeFs();}catch(e){}if(!fs)return false;var uid=firebase.auth().currentUser&&firebase.auth().currentUser.uid;if(!uid)return false;
  try{await fs.doc("reports/"+uid+"_"+item.qk).set(item);return true;}catch(e){return e&&e.code==="permission-denied"?"denied":false;}}
async function repFlush(){var q=repLoadQ();if(!q.length||!navigator.onLine||CFG.offline)return;var left=[];for(var i=0;i<q.length;i++){var r=await repPush(q[i]);if(r===false)left.push(q[i]);}repSaveQ(left);}
$("repBtn").addEventListener("click",repOpen);
$("repNo").addEventListener("click",repClose);
$("repTx").addEventListener("input",function(){$("repCnt").textContent=this.value.length+"/120";});
$("repSend").addEventListener("click",async function(){if(!REP.cur||!REP.sel.length)return;var b=this;b.disabled=true;
  var item={qk:REP.cur.k,q:REP.cur.q.slice(0,200),a:String(REP.cur.a).slice(0,100),r:REP.sel.slice(0,4),t:$("repTx").value.trim().replace(/\s+/g," ").slice(0,120),n:(LB.nick()||"").slice(0,24),at:new Date().toISOString(),v:String(APP_VERSION).slice(0,12)};
  var d=repDay();d.n++;try{localStorage.setItem("pzhRepD",JSON.stringify(d));}catch(e){}REP.sent[item.qk]=1;$("repBtn").classList.add("sent");
  $("repMsg").textContent="Küldés…";var ok=(navigator.onLine&&!CFG.offline)?await repPush(item):false;
  if(ok===true){$("repMsg").textContent="✓ Elküldve. Köszönjük, az admin megnézi!";}
  else if(ok==="denied"){$("repMsg").textContent="A jelzést most nem sikerült elküldeni (jogosultság). Szólj az adminnak.";$("repMsg").className="repmsg warn";}
  else{var q=repLoadQ();q.push(item);repSaveQ(q);$("repMsg").textContent="Nincs kapcsolat – elmentettem, és hálózatkor automatikusan elküldöm.";$("repMsg").className="repmsg warn";}
  setTimeout(repClose,1300);});
window.addEventListener("online",function(){setTimeout(repFlush,2500);});setTimeout(repFlush,8000);
/* admin: jelzések listája (csak parancsnoki módban olvasható) */
async function renderReports(){var L=$("rpList");L.innerHTML="<p class='sub'>Betöltés…</p>";$("rpCount").textContent="";
  try{var fs=await qeFs();if(!fs)throw 0;var sn=await fs.collection("reports").orderBy("at","desc").limit(300).get(),G={},n=0;
    sn.forEach(function(d){var x=d.data();x._id=d.id;n++;var g=G[x.qk]||(G[x.qk]={k:x.qk,q:x.q,a:x.a,list:[],cnt:{},last:""});g.list.push(x);(x.r||[]).forEach(function(r){g.cnt[r]=(g.cnt[r]||0)+1;});if(x.at>g.last)g.last=x.at;});
    var arr=Object.keys(G).map(function(k){return G[k];}).sort(function(a,b){return b.list.length-a.list.length||b.last.localeCompare(a.last);});
    $("rpCount").textContent=n+" jelzés · "+arr.length+" kérdés";L.innerHTML="";
    if(!arr.length){L.innerHTML="<p class='sub'>Nincs nyitott jelzés.</p>";return;}
    var RN={};REPR.forEach(function(r){RN[r[0]]=r[1];});
    arr.forEach(function(g){var c=document.createElement("div");c.className="rpcard";
      var h=document.createElement("b");h.textContent=g.q;c.appendChild(h);
      var a=document.createElement("small");a.className="ok";a.textContent="Jelenlegi helyes válasz: "+g.a;c.appendChild(a);
      var t=document.createElement("div");t.className="rptags";Object.keys(g.cnt).sort(function(x,y){return g.cnt[y]-g.cnt[x];}).forEach(function(r){var s=document.createElement("span");s.className=r==="good"?"good":"";s.textContent=(RN[r]||r)+" ×"+g.cnt[r];t.appendChild(s);});c.appendChild(t);
      g.list.forEach(function(x){if(!x.t&&!x.n)return;var m=document.createElement("small");m.textContent=(x.n||"névtelen")+" · "+String(x.at||"").slice(0,10)+(x.t?": „"+x.t+"”":"");c.appendChild(m);});
      var row=document.createElement("div");row.className="row2";
      var e=document.createElement("button");e.className="btn ghost small";e.type="button";e.textContent="✎ Kérdés javítása";e.addEventListener("click",function(){show("qall");$("qaQ").value=g.q.slice(0,40);$("qaQ").dispatchEvent(new Event("input"));window.scrollTo(0,0);});
      var ok=document.createElement("button");ok.className="btn small";ok.type="button";ok.textContent="✓ Megoldva ("+g.list.length+")";
      ok.addEventListener("click",async function(){ok.disabled=true;try{for(var i=0;i<g.list.length;i++)await fs.doc("reports/"+g.list[i]._id).delete();c.remove();toast("Jelzés lezárva.");}catch(err){ok.disabled=false;toast("Nem sikerült törölni.");}});
      row.appendChild(e);row.appendChild(ok);c.appendChild(row);L.appendChild(c);});}
  catch(e){L.innerHTML="<p class='sub'>A jelzések csak hálózaton, parancsnoki módban érhetők el.</p>";}}
$("pkR").addEventListener("click",function(){show("reports");renderReports();window.scrollTo(0,0);});
$("rpReload").addEventListener("click",renderReports);
$("pkShare").addEventListener("click",function(){DL.shMode="pk";show("share");renderShare();window.scrollTo(0,0);});
$("pkApp").addEventListener("click",function(){var k="";try{k=localStorage.getItem("pzhPK")||"";}catch(e){}var d=k?{pk:k,q:false}:{m:dlMake("h",0,""),p:{go:"h",b:0,ref:""}};
  try{sessionStorage.removeItem("pzhWizSkip");}catch(e){}dlSave(d);dlIosManifest(d);wzOpen(d);});

/* ===== v1.40 főmenü: gyors indítás, alsó navigációs sáv ===== */
var BNAV_HIDE=["game","sim","hangar","dd","ter","htd","qall","cards","match"];
function bnavSync(){var c=curSec(),n=$("bnav");if(!n)return;var hid=BNAV_HIDE.indexOf(c)>=0||!$("wiz").classList.contains("hide");n.classList.toggle("off",hid);document.body.classList.toggle("bnavon",!hid);
  var t=TABOF[c]||c;Array.prototype.forEach.call(n.children,function(b){var on=b.dataset.tab===t||(b.dataset.tab==="start"&&(c==="end"||c==="game"))||(b.dataset.tab==="sim"&&/^sim/.test(c));b.classList.toggle("on",on);if(on)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current");});}
Array.prototype.forEach.call(document.querySelectorAll("#bnav button"),function(b){b.addEventListener("click",function(){go(b.dataset.tab);});});
var _show3=show;show=function(id){_show3(id);bnavSync();if(id==="home")quickSync();};
function quickSync(){try{$("qkQuiz").textContent=store.best?"Legjobb: "+fmt(store.best)+" p":"50 kérdés, 3 élet";
  var dn=store.daily&&store.daily.d===dayStr(0),alive=store.dlast===dayStr(0)||store.dlast===dayStr(-1);
  $("qkDaily").textContent=dn?"Ma kész ✓ "+store.daily.ok+"/5":(alive&&store.dstreak?"Sorozat: "+store.dstreak+" nap – ne szakítsd meg!":"5 kérdés, jutalompont");$("qkDailyB").classList.toggle("done",!!dn);$("qkDailyB").classList.toggle("hot",!dn);
  $("qkSim").textContent=store.simBest!=null?"Legjobb: "+store.simBest+" hiba":"Lépésről lépésre";}catch(e){}}
$("menuUpd").addEventListener("click",function(){var h=$("homeUpdate");if(h)h.click();});
(function(){var s=$("homeUpdateStatus"),m=$("menuUpdS");if(s&&m&&window.MutationObserver){new MutationObserver(function(){m.textContent=s.textContent;}).observe(s,{childList:true,characterData:true,subtree:true});m.textContent=s.textContent;}})();
setTimeout(function(){quickSync();bnavSync();},300);

/* ===== v1.42.3 tűzfeladat: a kérdés és a válaszok görgetés nélkül férjenek ki minden kijelzőn ===== */
var SFIT={busy:false,raf:0};
function simFit(){var sb=$("stepBox"),svg=$("simSvg");if(!sb||!svg||$("sim").classList.contains("hide")||SFIT.busy)return;SFIT.busy=true;
  try{var base=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--fz"))||1.2,oldH=svg.style.height;
    sb.style.removeProperty("--fz");svg.style.removeProperty("height");
    var port=innerWidth<900&&innerHeight>=innerWidth,H=svg.getBoundingClientRect().height,minH=Math.max(130,innerHeight*0.18),k=1;
    function over(){return sb.scrollHeight>sb.clientHeight+2;}
    for(var i=0;i<24&&over();i++){
      if(k>0.9){k=+(k-0.04).toFixed(2);sb.style.setProperty("--fz",(base*k).toFixed(3));}
      else if(port&&H>minH){H=Math.max(minH,H*0.94);svg.style.setProperty("height",H.toFixed(0)+"px","important");}
      else if(k>0.66){k=+(k-0.03).toFixed(2);sb.style.setProperty("--fz",(base*k).toFixed(3));}
      else break;}
    /* ha maradt hely, a kép visszanő, amennyire lehet */
    if(port&&svg.style.height){var H0=parseFloat(getComputedStyle(svg).height);svg.style.removeProperty("height");var full=svg.getBoundingClientRect().height;svg.style.setProperty("height",H0+"px","important");
      var slack=sb.clientHeight-sb.scrollHeight;if(slack>6){var nh=Math.min(full,H0+slack-4);svg.style.setProperty("height",nh.toFixed(0)+"px","important");if(over())svg.style.setProperty("height",H0+"px","important");}}
    if(svg.style.height!==oldH&&window.camRefresh)setTimeout(function(){camRefresh(true);},0);
  }finally{SFIT.busy=false;}}
function simFitSoon(){cancelAnimationFrame(SFIT.raf);SFIT.raf=requestAnimationFrame(function(){SFIT.raf=requestAnimationFrame(simFit);});}
if(window.MutationObserver)new MutationObserver(simFitSoon).observe($("stepBox"),{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:["class"]});
window.addEventListener("resize",simFitSoon);window.addEventListener("orientationchange",function(){setTimeout(simFitSoon,300);});
var _show4=show;show=function(id){_show4(id);if(id==="sim")setTimeout(simFitSoon,120);};
/* ===== TŰZFELADAT: szerepek, lépésgyakorló, körülmények ===== */
var ROLES=[["all","Teljes kezelés"],["pk","Lövegparancsnok"],["ir","Irányzó"],["tk","Töltőkezelő"]];
var WX=[["day","☀ Nappal"],["night","☾ Éjszaka"],["nv","◉ Éjjellátó"],["rain","☂ Eső"],["fog","≋ Köd"]];
function chips(host,list,cur,cb){host.innerHTML="";list.forEach(function(x){var b=document.createElement("button");b.type="button";b.className="tab"+(x[0]===cur?" on":"");b.textContent=x[1];b.addEventListener("click",function(){cb(x[0]);});host.appendChild(b);});}
function renderSimStart(){chips($("simRole"),ROLES,CFG.simRole||"all",function(v){CFG.simRole=v;saveCfg();renderSimStart();});
  var n=STEPS.filter(function(st){SIM.role=CFG.simRole||"all";SIM.only=null;return simMine(st);}).length;
  $("simRoleTx").textContent=(CFG.simRole||"all")==="all"?"Mind a 20 lépés a tiéd.":n+" lépés a tiéd, a többit a kezelőszemélyzet végzi – közben figyeld, mi történik.";
  chips($("simWx"),WX,CFG.wx||"day",function(v){CFG.wx=v;saveCfg();renderSimStart();applyWx();});$("simVoice").checked=!!CFG.voice;}
$("simVoice").addEventListener("change",function(){CFG.voice=this.checked;saveCfg();if(this.checked)speakHu("Tűzparancs felolvasása bekapcsolva.");});
function weakSteps(){var E=store.simStepErr||{},N=store.simStepN||{};return STEPS.map(function(st){var e=E[st.t]||0,n=Math.max(N[st.t]||0,e);return {t:st.t,e:e,n:n,r:n?e/n:0};});}
$("simPracBtn").addEventListener("click",function(){var box=$("simPrac");box.classList.toggle("hide");if(box.classList.contains("hide"))return;
  var W=weakSteps(),any=W.some(function(x){return x.e>0;}),L=$("simPracL");L.innerHTML="";
  $("simPracTx").textContent=any?"A gyakran elrontott lépések előre ki vannak jelölve. A többit a kezelőszemélyzet gyorsan lejátssza, hogy a löveg állapota valósághű maradjon.":"Még nincs elrontott lépésed – jelöld ki, melyik lépéseket gyakorolnád.";
  STEPS.forEach(function(st,i){var x=W[i],lb=document.createElement("label");lb.className="chk pr";var c=document.createElement("input");c.type="checkbox";c.value=st.t;c.checked=x.e>0;
    var sp=document.createElement("span");sp.textContent=(i+1)+". "+st.t+(x.e?" – "+x.e+" hiba":"");lb.appendChild(c);lb.appendChild(sp);L.appendChild(lb);});});
$("simPracGo").addEventListener("click",function(){var only=[].slice.call(document.querySelectorAll("#simPracL input:checked")).map(function(c){return c.value;});
  if(!only.length){toast("Jelölj ki legalább egy lépést.");return;}startSim({only:only,role:"all"});});
function finishSimPrac(){clkStop();var tm=CLK.el;SIM.run++;show("simEnd");var e=SIM.errors,mine=STEPS.filter(simMine).length;
  $("simEndScore").textContent=(e===0?"Hibátlan":e+" hiba")+" · "+mine+" saját lépés";
  $("simEndTime").textContent="Idő: "+clkFmt(tm)+" – gyakorló kör, nem számít a ranglistába.";
  $("simEndSub").textContent=SIM.mode==="prac"?"Lépésgyakorló: "+mine+" kijelölt lépés. Ami most elsőre ment, az ritkábban kerül elő.":"Szerep: "+ROLES.filter(function(r){return r[0]===SIM.role;})[0][1]+". A saját lépéseidből "+(mine-e)+" ment elsőre.";
  renderReview($("simReview"),SIM.missed);wakeOff();save(store);}
/* körülmények: éjszaka, éjjellátó, eső, köd – a tűzfeladat és a lőszerraktár jelenetére */
function applyWx(){var w=CFG.wx||"day";["scene","hgScene"].forEach(function(id){var n=$(id);if(!n)return;WX.forEach(function(x){n.classList.remove("wx-"+x[0]);});n.classList.add("wx-"+w);
    if(!n.querySelector(".wxov")){var o=document.createElement("div");o.className="wxov";o.setAttribute("aria-hidden","true");n.appendChild(o);}});
  var hb=$("hgWx");if(hb)hb.textContent=WX.filter(function(x){return x[0]===w;})[0][1];}
$("hgWx").addEventListener("click",function(){var i=WX.findIndex(function(x){return x[0]===(CFG.wx||"day");});CFG.wx=WX[(i+1)%WX.length][0];saveCfg();applyWx();});
$("hgHelp").addEventListener("click",function(){CFG.hgHelp=CFG.hgHelp===false;saveCfg();this.setAttribute("aria-pressed",String(CFG.hgHelp!==false));this.textContent="Súgó: "+(CFG.hgHelp!==false?"BE":"KI (vizsga)");TT.shown=-1;ttRender(false);});
(function(){var h=$("hgHelp");h.setAttribute("aria-pressed",String(CFG.hgHelp!==false));h.textContent="Súgó: "+(CFG.hgHelp!==false?"BE":"KI (vizsga)");})();
applyWx();
var _show0=show;show=function(id){_show0(id);if(window.hgMiniSync)setTimeout(hgMiniSync,30);if(id==="simStart")renderSimStart();if(id==="hangar"||id==="sim")applyWx();};
/* ===== VERZIÓ, FRISSÍTÉS, OFFLINE ===== */
var PWA=!!window.PZH_PWA,FILEMODE=location.protocol==="file:",UPD={remote:null};
function toast(t,ms){var n=$("toast");n.textContent=t;n.classList.remove("hide");clearTimeout(toast.h);toast.h=setTimeout(function(){n.classList.add("hide");},ms||3200);}
function cmpVer(a,b){a=String(a).split(".").map(Number);b=String(b).split(".").map(Number);for(var i=0;i<3;i++){var d=(a[i]||0)-(b[i]||0);if(d)return d>0?1:-1;}return 0;}
function setUpdMsg(t){var n=$("updMsg");if(n)n.textContent=t;}
async function offReady(){if(!PWA||!window.caches)return false;try{var h=await caches.match("index.html")||await caches.match("./");return !!h;}catch(e){return false;}}
async function renderNet(){var off=isOff();$("netChip").classList.toggle("hide",!off);
  $("netChip").textContent=CFG.offline?"OFFLINE MÓD":"OFFLINE";
  if(curSec()!=="set")return;
  swSet("cfOffline",CFG.offline);
  $("netState").textContent=!navigator.onLine?"Nincs hálózat – a játék offline fut.":CFG.offline?"Van hálózat, de az offline mód be van kapcsolva.":"Online"+(LB.db?" · a ranglista élő.":".");
  var os=$("offState"),sb=$("offSave");
  if(FILEMODE){os.textContent="Önálló fájlként fut: teljesen offline, nincs mit letölteni.";sb.classList.add("hide");return;}
  if(!PWA){os.textContent="A claude.ai-s linkhez nincs offline tárolás. Offline használathoz nyisd meg a telepíthető (Verceles) változatot, és add hozzá a kezdőképernyőhöz.";sb.classList.add("hide");return;}
  var ok=await offReady();os.textContent=ok?"Kész ✓ – a játék internet nélkül is elindul ezen a készüléken.":"Még nincs letöltve. Nyomd meg a Letöltés gombot, amíg van hálózat.";
  sb.classList.toggle("hide",false);sb.textContent=ok?"Újra letöltés":"Letöltés";}
async function saveOffline(){if(!navigator.onLine){toast("Letöltéshez hálózat kell.");return;}
  try{var c=await caches.open("pzh-milliomos-"+APP_VERSION);
    await c.addAll(["./","index.html","firebase-config.js","manifest.webmanifest","icon-192.png","icon-512.png"].concat(ASSETS));
    var ext=Array.prototype.map.call(document.querySelectorAll('link[rel=stylesheet][href^="http"],script[src^="http"]'),function(n){return n.href||n.src;});
    await Promise.all(ext.map(function(u){return fetch(u,{mode:"no-cors"}).then(function(r){return c.put(u,r);}).catch(function(){});}));
    toast("Letöltve: a játék offline is indul.");}catch(e){toast("A letöltés nem sikerült.");}
  renderNet();}
function renderVer(){$("verTxt").textContent="Verzió "+APP_VERSION+" · "+APP_DATE;$("verFoot").textContent="v"+APP_VERSION;
  var ul=$("chlog");ul.innerHTML="";CHANGELOG.slice(0,4).forEach(function(c){var li=document.createElement("li");li.innerHTML="<b></b> ";li.firstChild.textContent=c[0]+":";li.appendChild(document.createTextNode(c[1]));ul.appendChild(li);});
  if(!$("updMsg").textContent)setUpdMsg(UPD.remote&&cmpVer(UPD.remote,APP_VERSION)>0?"Új verzió érhető el: "+UPD.remote:"");}
function showUpd(v){$("updTxt").textContent="Új verzió érhető el: "+v+" (most: "+APP_VERSION+")";$("updBar").classList.remove("hide");setHomeUpdateStatus("Új verzió érhető el: "+v);}
function setHomeUpdateStatus(t){var n=$("homeUpdateStatus");if(n)n.textContent=t;}
function setUpdateBusy(b,label){var a=$("homeUpdate"),s=$("updCheck"),g=$("updGo");if(a){a.disabled=b;a.innerHTML=b?'<span aria-hidden="true">↻</span> Keresés…':'<span aria-hidden="true">↻</span> Keresés';}if(s)s.disabled=b;if(g)g.disabled=b;}
async function checkUpdate(manual){
  if(FILEMODE){if(manual){setUpdMsg("Önálló fájl: új verzióhoz a frissített fájlt kell letölteni.");setHomeUpdateStatus("Fájlként fut: töltsd le az új csomagot.");}return false;}
  if(!navigator.onLine||CFG.offline){if(manual){var m=CFG.offline?"Kapcsold ki az offline módot a frissítéshez.":"Nincs hálózat. Csatlakozz az internethez.";setUpdMsg(m);setHomeUpdateStatus(m);}return false;}
  if(manual){setUpdMsg("Frissítés ellenőrzése…");setHomeUpdateStatus("Frissítés ellenőrzése…");}
  try{var r=await fetch("./version.json?t="+Date.now(),{cache:"no-store",headers:{"Cache-Control":"no-cache"}});if(!r.ok)throw new Error("version.json HTTP "+r.status);var j=await r.json();if(!j||!j.version)throw new Error("Hiányzó verziószám");UPD.remote=j.version;
    if(cmpVer(j.version,APP_VERSION)>0){showUpd(j.version);setUpdMsg("Új verzió érhető el: "+j.version);setHomeUpdateStatus("Új verzió érhető el: "+j.version+" · koppints a Frissítés gombra.");if(CFG.notif&&document.hidden&&window.Notification&&Notification.permission==="granted"){try{(await navigator.serviceWorker.ready).showNotification("PzH Milliomos – új verzió: "+j.version,{body:j.notes||"Koppints a frissítéshez.",icon:"icon-192.png",tag:"pzh-update"});}catch(e){}}return true;}
    if(manual){setUpdMsg("A legfrissebb verziót használod ✓");setHomeUpdateStatus("Naprakész · v"+APP_VERSION);}
    return false;
  }catch(e){if(manual){setUpdMsg("Nem sikerült ellenőrizni. Ellenőrizd a tárhelyen a version.json fájlt.");setHomeUpdateStatus("Nem sikerült ellenőrizni · próbáld újra.");}return false;}}
async function doUpdate(){
  if(FILEMODE){toast("Önálló fájlból nem frissíthető. Töltsd le az új ZIP-et.");setHomeUpdateStatus("Töltsd le az új ZIP-et, majd cseréld le a fájlt.");return;}
  if(!navigator.onLine||CFG.offline){var msg=CFG.offline?"Kapcsold ki az offline módot a frissítéshez.":"Frissítéshez internetkapcsolat kell.";toast(msg);setHomeUpdateStatus(msg);return;}
  if(busy()&&!confirm("Folyamatban lévő játék van. Frissítsek most? Az aktuális menet elveszhet."))return;
  setUpdateBusy(true);setHomeUpdateStatus("Frissítés ellenőrzése…");
  try{
    // Előbb ellenőrizzük a közzétett verziót; a gomb akkor is újraellenőrzi a SW-t, ha nincs verzióváltás.
    var r=await fetch("./version.json?t="+Date.now(),{cache:"no-store",headers:{"Cache-Control":"no-cache"}});
    if(!r.ok)throw new Error("version.json nem érhető el (HTTP "+r.status+")");
    var j=await r.json();if(!j.version)throw new Error("Hiányzó verziószám");UPD.remote=j.version;
    if("serviceWorker" in navigator){
      var reg=await navigator.serviceWorker.getRegistration();
      if(reg){await reg.update();if(reg.waiting){await primePage(j.version);window.__pzhUpdating=false;reg.waiting.postMessage("SKIP_WAITING");setHomeUpdateStatus("Új verzió aktiválása…");setTimeout(function(){location.reload();},2500);return;}
        if(reg.installing){setHomeUpdateStatus("Új verzió letöltése…");await new Promise(function(resolve,reject){var w=reg.installing;var timer=setTimeout(function(){reject(new Error("A frissítés időtúllépés miatt leállt."));},15000);w.addEventListener("statechange",function(){if(w.state==="installed"||w.state==="activated"){clearTimeout(timer);resolve();}else if(w.state==="redundant"){clearTimeout(timer);reject(new Error("A frissítés telepítése sikertelen."));}});});}
      }
    }
    setHomeUpdateStatus("Új verzió letöltése…");
    await primePage(j.version);
    setHomeUpdateStatus("Friss verzió betöltve · újraindítás…");
    window.__pzhUpdating=true;setTimeout(function(){location.reload();},300);
  }catch(e){setUpdateBusy(false);var t="Frissítés nem sikerült: "+(e&&e.message?e.message:"hálózati hiba");setUpdMsg(t);setHomeUpdateStatus(t);toast("Frissítés nem sikerült. Ellenőrizd a tárhely fájljait.");}
}
$("updGo").addEventListener("click",doUpdate);
$("updCheck").addEventListener("click",async function(){var newer=await checkUpdate(true);if(newer)showUpd(UPD.remote);});
$("homeUpdate").addEventListener("click",async function(){setUpdateBusy(true);try{var newer=await checkUpdate(true);if(newer){setUpdateBusy(false);setHomeUpdateStatus("Új verzió: "+UPD.remote+" · telepítés indul…");await doUpdate();}else{setHomeUpdateStatus("Naprakész · v"+APP_VERSION);setUpdateBusy(false);}}catch(e){setUpdateBusy(false);setHomeUpdateStatus("Nem sikerült frissíteni. Ellenőrizd az internetet és a tárhelyet.");}});
var SW_HAD=!!(navigator.serviceWorker&&navigator.serviceWorker.controller);
navigator.serviceWorker&&navigator.serviceWorker.addEventListener("controllerchange",function(){if(!SW_HAD&&!window.__pzhUpdating){SW_HAD=true;return;}if(window.__pzhUpdating)return;if(busy()){showUpd(UPD.remote||"új");return;}window.__pzhUpdating=true;location.reload();});
/* friss oldal előtöltése a gyorsítótárakba: így az újraindítás biztosan az új verziót nyitja */
async function primePage(ver){try{var fr=await fetch("./?v="+encodeURIComponent(ver||"")+"&t="+Date.now(),{cache:"reload"});if(!fr.ok)return false;
  var txt=await fr.clone().text();var good=!ver||txt.indexOf(ver)>=0;
  if(window.caches){var ks=await caches.keys();for(var i=0;i<ks.length;i++){if(ks[i].indexOf("pzh-milliomos-")!==0)continue;var c=await caches.open(ks[i]);
    var h={headers:{"Content-Type":"text/html; charset=utf-8"}};await c.put("./",new Response(txt,h));await c.put("index.html",new Response(txt,h));
    /* az új oldalhoz tartozó app.css / data.js / app.js is kerüljön a tárba, különben hálózat nélkül nem indulna */
    var as=(txt.match(/(?:href|src)="(?:app\.css|data\.js|app\.js)\?v=[^"]+"/g)||[]).map(function(x){return x.replace(/^[^"]+"|"$/g,"");});
    for(var k=0;k<as.length;k++){try{if(!(await c.match(as[k])))await c.add(as[k]);}catch(e){good=false;}}}}
  return good;}catch(e){return false;}}
/* automatikus frissítés indításkor és visszatéréskor (ha nincs folyamatban játék) */
function autoUpd(){var v=UPD.remote;if(!v)return;var k="pzhAuto"+v;try{if(sessionStorage.getItem(k))return;sessionStorage.setItem(k,"1");}catch(e){}
  if(busy()){showUpd(v);return;}toast("Új verzió ("+v+") telepítése…",2500);doUpdate();}
var LASTCHK=Date.now();
document.addEventListener("visibilitychange",function(){if(document.visibilityState!=="visible"||Date.now()-LASTCHK<5*60e3)return;LASTCHK=Date.now();
  checkUpdate(false).then(function(n){if(n)autoUpd();});if(navigator.serviceWorker)navigator.serviceWorker.getRegistration().then(function(r){if(r)r.update().catch(function(){});});});
function lbRetry(){if(CFG.offline||CFG.rank===false)return;if(!LB.db){LB.init();return;}if(LB.want||LB.lastRes==="err"){LB.want=false;LB.last=null;LB.push();}}
window.addEventListener("online",lbRetry);document.addEventListener("visibilitychange",function(){if(document.visibilityState==="visible")setTimeout(lbRetry,1500);});
$("offSave").addEventListener("click",saveOffline);
$("netChip").addEventListener("click",function(){route("set");});
$("cfOffline").addEventListener("click",function(){CFG.offline=!CFG.offline;saveCfg();
  try{if(window.firebase&&firebase.apps&&firebase.apps.length){var f=firebase.firestore();CFG.offline?f.disableNetwork():f.enableNetwork();}}catch(e){}
  if(CFG.offline){toast("Offline mód bekapcsolva.");LB.status("Offline mód bekapcsolva: a ranglista szünetel. Az eredményeid a készüléken gyűlnek, és visszakapcsoláskor feltöltődnek.");}
  else{toast("Offline mód kikapcsolva.");LB.status("");LB.last=null;LB.init();}
  renderNet();LB.renderView();});
window.addEventListener("offline",function(){toast("Nincs hálózat – a játék offline tovább fut.");renderNet();LB.renderView();});
window.addEventListener("online",function(){renderNet();if(!CFG.offline){toast("Újra online.");LB.last=null;LB.init();checkUpdate(false);}});
renderVer();renderNet();setTimeout(function(){checkUpdate(false).then(function(n){if(n)autoUpd();});},1500);


/* ===== ÉRTESÍTÉS FRISSÍTÉSRŐL =====
   1) Android (telepített app): háttérben időnként megnézi a version.json-t és értesít (periodic background sync) – szerver nélkül.
   2) Mindenki (Android + iPhone a Főképernyőről + gép): Firebase Cloud Messaging – a Firebase konzolból egy kampánnyal mindenkinek kiküldhető. */
function notifMsg(t){var n=$("notifState");if(n)n.textContent=t;}
async function ensureMessaging(){var B="https://www.gstatic.com/firebasejs/10.12.2/";
  if(!window.firebase)await LB.loadScript(B+"firebase-app-compat.js");if(!firebase.apps.length)firebase.initializeApp(window.PZH_FIREBASE);
  if(!firebase.messaging)await LB.loadScript(B+"firebase-messaging-compat.js");return firebase.messaging();}
function hasVapid(){return !!(window.PZH_FIREBASE&&window.PZH_VAPID&&!/IDE_/.test(window.PZH_VAPID));}
async function notifSetup(silent){var parts=[];
  try{var reg=await navigator.serviceWorker.ready;
    try{if(reg.periodicSync){var ps=await navigator.permissions.query({name:"periodic-background-sync"});if(ps.state==="granted"){await reg.periodicSync.register("pzh-update",{minInterval:6*3600*1000});parts.push("automatikus ellenőrzés");}}}catch(e){}
    if(hasVapid()&&!isOff()){try{var m=await ensureMessaging();var tok=await m.getToken({vapidKey:window.PZH_VAPID,serviceWorkerRegistration:reg});if(tok){parts.push("push");
        m.onMessage(function(p){var n=p&&p.notification||{};toast((n.title||"PzH Milliomos")+(n.body?" – "+n.body:""),5000);checkUpdate(false);});}}catch(e){if(!silent)console.warn(e);}}}catch(e){}
  notifMsg(parts.length?"Bekapcsolva ("+parts.join(" + ")+").":"Bekapcsolva: az app megnyitásakor jelez."+(hasVapid()?"":" (A mindenkinek szóló push-hoz a VAPID-kulcs kell a firebase-config.js-be.)"));}
async function notifEnable(){
  var ios=/iP(hone|ad|od)/.test(navigator.userAgent),standalone=window.navigator.standalone||(window.matchMedia&&matchMedia("(display-mode: standalone)").matches);
  if(!PWA){notifMsg("Értesítés csak a telepített (Verceles) változatban működik.");return false;}
  if(ios&&!standalone){notifMsg("iPhone-on előbb add hozzá a Főképernyőhöz (Megosztás → Hozzáadás a Főképernyőhöz), és onnan nyisd meg.");return false;}
  if(!("Notification" in window)||!("serviceWorker" in navigator)){notifMsg("Ez a böngésző nem támogatja az értesítést.");return false;}
  var p=await Notification.requestPermission();if(p!=="granted"){notifMsg("Az értesítés le van tiltva a böngésző/telefon beállításaiban.");return false;}
  await notifSetup(false);return true;}
$("cfNotif").addEventListener("click",async function(){if(CFG.notif&&window.Notification&&Notification.permission==="granted"){CFG.notif=false;saveCfg();notifMsg("Kikapcsolva.");renderSet();
    try{var reg=await navigator.serviceWorker.ready;if(reg.periodicSync)await reg.periodicSync.unregister("pzh-update");if(hasVapid()){var m=await ensureMessaging();await m.deleteToken();}}catch(e){}return;}
  var ok=await notifEnable();CFG.notif=ok;saveCfg();renderSet();if(ok){try{(await navigator.serviceWorker.ready).showNotification("PzH Milliomos",{body:"Értesítés bekapcsolva – szólunk, ha frissítés érkezik.",icon:"icon-192.png",tag:"pzh-test"});}catch(e){}}});
$("cfGore").addEventListener("click",function(){CFG.gore=!CFG.gore;saveCfg();renderSet();});
$("cfRank").addEventListener("click",function(){CFG.rank=CFG.rank===false;saveCfg();renderSet();applyRankVis();
  if(CFG.rank===false){LB.remove();toast("Ranglista kikapcsolva: az eredményeid lekerültek a közös listáról.");}else{LB.last=null;LB.push(true);toast("Ranglista bekapcsolva.");}});
function applyRankVis(){var on=CFG.rank!==false;var t=$("lbTab");if(t)t.classList.toggle("off",!on);if(!on&&window.drawer)drawer(false);
  Array.prototype.forEach.call(document.querySelectorAll('[data-go="rank"]'),function(b){b.classList.toggle("hide",!on);});}
applyRankVis();
if(CFG.notif&&PWA&&window.Notification&&Notification.permission==="granted")setTimeout(function(){notifSetup(true);},3000);

/* rezgés a válaszokra (Androidon; iOS a webes rezgést nem támogatja) */
(function(){var r=SND.right,w=SND.wrong;SND.right=function(){buzz(18);r();};SND.wrong=function(){buzz([40,50,40]);w();};})();
/* fejléc magassága CSS-változóba – a tűzfeladat pontosan kitölti a képernyőt */
(function(){var tb=document.querySelector(".topbar");function upd(){document.documentElement.style.setProperty("--tbh",Math.round(tb.getBoundingClientRect().height)+"px");}
  upd();if(window.ResizeObserver)new ResizeObserver(upd).observe(tb);window.addEventListener("resize",upd);window.addEventListener("orientationchange",function(){setTimeout(upd,250);});})();
/* tűzfeladat: pontos magasság a tényleges felső pozícióból, hogy ne az egész oldal görögjön */
function fitSim(){var s=$("sim");if(!s||s.classList.contains("hide"))return;if(window.scrollY)window.scrollTo(0,0);var t=Math.round(s.getBoundingClientRect().top+window.scrollY);document.documentElement.style.setProperty("--simTop",t+"px");}
window.addEventListener("resize",function(){fitSim();});window.addEventListener("orientationchange",function(){setTimeout(fitSim,300);});
/* rendszer-sávok színe a tényleges témához (Android: állapotsor + navigációs sáv) */
function syncBars(){var bg=getComputedStyle(document.documentElement).getPropertyValue("--bg").trim()||"#0a0c0b";
  document.querySelectorAll('meta[name="theme-color"]').forEach(function(m){m.setAttribute("content",bg);});
  if(!document.querySelector('meta[name="theme-color"]')){var m=document.createElement("meta");m.name="theme-color";m.content=bg;document.head.appendChild(m);}}
applyTheme();Array.prototype.forEach.call($("thSeg").children,function(b){b.addEventListener("click",function(){CFG.theme=b.dataset.th;saveCfg();applyTheme();thSync();});});
if(window.matchMedia)try{matchMedia("(prefers-color-scheme: dark)").addEventListener("change",syncBars);}catch(e){}
/* K2JS-BEGIN */
/* ===== v1.44 Kisokos 2 – adatok: szótár, igaz/hamis, helyszínek ===== */
var K2_GLOSS=[
 ["NATO","NATO","Észak-atlanti Szerződés Szervezete. A 155 mm-es lőszerek és csövek közös szabványai NATO-megállapodásokon alapulnak, ezért lőhetnek a tagországok egymás lőszerével."],
 ["GPS","GPS","Műholdas helymeghatározás. A löveg navigációja és az irányított lövedékek (Excalibur, PGK) is erre épülnek."],
 ["L52","L52","Kaliberhossz: a cső hossza az űrméret 52-szerese, 155 mm × 52 ≈ 8 m. A PzH 2000 csöve L52-es."],
 ["L39","L39","Régebbi, 39 kaliberhosszú cső (155 mm × 39 ≈ 6 m). Rövidebb csőben kisebb a kezdősebesség és a lőtávolság."],
 ["MRSI","MRSI","Multiple Rounds Simultaneous Impact: egyetlen löveg több lövése különböző szögekkel és töltetekkel úgy repül, hogy egyszerre csapódjon be."],
 ["TOT","TOT","Time on Target: több löveg vagy üteg lövései ugyanabban a pillanatban érnek célba."],
 ["RAP","RAP","Rocket Assisted Projectile: rakéta-póthajtású lövedék. A fenekében lévő kis rakétamotor a röppályán gyorsítja tovább."],
 ["Base Bleed","Base Bleed|\\bBB\\b","Fenékgáz-generátor. A lövedék mögötti ritkított teret gázzal tölti fel, így kisebb a fenékellenállás és nagyobb a lőtávolság."],
 ["V-LAP","V-LAP","Velocity-enhanced Long-range Artillery Projectile: rakéta-póthajtás és Base Bleed egy lövedékben (pl. M2005)."],
 ["IM","\\bIM\\b","Insensitive Munition: érzéketlen lőszer. Tűz, repesz vagy találat esetén sokkal kevésbé hajlamos a nem kívánt robbanásra."],
 ["V0","\\bV0\\b|\\bv0\\b","Csőtorkolati kezdősebesség. A cső kopásával csökken, ezért mérik (V0-mérő), és a tűzvezetés ezzel korrigál."],
 ["HE","\\bHE\\b","High Explosive: repesz-romboló gránát, a tüzérség alap lőszere."],
 ["SMK","\\bSMK\\b","Füstlőszer (smoke) jelölése: ködfal képzésére, takarásra."],
 ["ILLUM","ILLUM","Világító lőszer: ejtőernyős fényforrással világítja meg a terepet."],
 ["TP","\\bTP\\b","Gyakorló lőszer (target practice) jelölése."],
 ["DPICM","DPICM","Dual-Purpose Improved Conventional Munition: kettős hatású, kazettás lőszer, sok kis töltettel."],
 ["UXO","UXO","Unexploded Ordnance: fel nem robbant lőszer. Megközelíteni, mozgatni tilos, jelenteni kell."],
 ["CBRN","CBRN","Vegyi, biológiai, radiológiai és nukleáris (védelem). Magyar megfelelője az ABV."],
 ["ABV","\\bABV\\b","Atom-, biológiai és vegyi (védelem). A páncélozott jármű túlnyomásos szűrőrendszere véd ellene."],
 ["TNT","\\bTNT\\b","Trinitrotoluol, robbanóanyag. Robbanóerő összehasonlításának mértékegységeként is használják."],
 ["KMW","\\bKMW\\b","Krauss-Maffei Wegmann, a PzH 2000 fő gyártója. Ma a KNDS cégcsoport része."],
 ["KNDS","KNDS","A német KMW és a francia Nexter közös vállalata."],
 ["MTU","\\bMTU\\b","A PzH 2000 dízelmotorjának gyártója."],
 ["PGK","\\bPGK\\b","Precision Guidance Kit: a gyújtó helyére csavarható irányítókészlet, amely GPS-szel pontosítja a hagyományos gránátot."],
 ["Excalibur","Excalibur|M982","GPS-irányítású 155 mm-es lövedék (M982). Néhány méteres pontossággal csapódik be nagy távolságon is."],
 ["RCH 155","RCH ?155","Kerekes alvázú, távirányítású toronnyal szerelt 155 mm-es löveg."],
 ["SP70","SP70","Kudarcba fulladt német–brit–olasz önjáró löveg-projekt. Tanulságaiból is született a PzH 2000."],
 ["M109","M109","Amerikai lánctalpas önjáró tarack, sok NATO-ország régebbi lövege."],
 ["M777","M777","Amerikai könnyű, vontatott 155 mm-es tarack. A titán alkatrészek miatt helikopterrel is szállítható."],
 ["CAESAR","CAESAR","Francia, teherautó-alvázra épített 155 mm-es löveg."],
 ["D-20","D-20","Szovjet 152 mm-es vontatott ágyútarack."],
 ["D-30","D-30","Szovjet 122 mm-es vontatott tarack."],
 ["MGRS","MGRS","Military Grid Reference System: a NATO katonai koordinátarendszere, négyzetháló-azonosítóval és méterben."],
 ["PzH","Panzerhaubitze","Panzerhaubitze: németül páncélozott (önjáró) tarack."],
 ["Vonás","vonás","Szögmérték: a teljes kör 6400 vonás (NATO). 1 vonás kb. 1 m oldaleltérés 1 km-en."],
 ["Deriváció","derivác","A pörgő lövedék oldalirányú sodródása. Jobbos huzagolásnál jobbra, nagy távolságon több tíz méter."],
 ["Coriolis-hatás","Coriolis","A Föld forgása miatti eltérés. Az északi féltekén a becsapódást jobbra tolja, nagy távolságon számít."],
 ["Huzag","huzag","Csavarvonalú vájat a cső belsejében. A vezetőgyűrű belepréselődik, és a lövedék forgásba jön. A PzH 2000 csövében 60 jobbos huzag van."],
 ["Vezetőgyűrű","vezetőgyűrű","Lágy fém (rendszerint réz) gyűrű a gránáton. Tömít a lőporgáz ellen, és a huzagokba vágódva forgat."],
 ["Űrméret","űrméret","A cső belső átmérője, a PzH 2000-nél 155 mm."],
 ["Töltőűr","töltetűr|töltőűr","A cső hátsó része, ahová a gránát és a töltet kerül. A közös szabvány szerint 23 liter."],
 ["Csőszájfék","csőszájfék","A cső végén lévő többkamrás szerkezet. Oldalra tereli a lőporgázt, és csökkenti a hátrarúgást."],
 ["Hátrasiklás","hátrasikl","A cső lövéskori hátramozgása a fékszerkezetekben. Normál hátrasiklás: 700 mm."],
 ["Szögcsoport","szögcsoport","Alsó (lapos) és felső (meredek) csőemelkedés-tartomány. Ugyanarra a távolságra mindkettővel lehet lőni."],
 ["Lőelem","lőelem","Az irány (oldalszög), a csőemelkedés, a töltet és a gyújtóbeállítás együtt. Ezek határozzák meg a becsapódást."],
 ["Meteo-üzenet","meteo","Magassági rétegenkénti szél-, hőmérséklet- és légnyomásadat a tűzvezetés számára."],
 ["Szórási ellipszis","szórási ellipszis","Az azonos lőelemekkel lőtt becsapódások területe. Távolság irányban hosszabb, mint oldalirányban."],
 ["Shoot and scoot","shoot and scoot","„Lőj és tűnj el”: a löveg gyorsan tüzel, majd azonnal állást vált, mielőtt az ellentüzérség válaszolna."],
 ["Ellentüzérség","ellentüzérség","Az ellenség tüzérségének felderítése és lefogása, gyakran tüzérségi radar alapján."],
 ["Közelségi gyújtó","közelségi","Radarral méri a talaj távolságát, és a levegőben robbantja a gránátot (DM84: 6 vagy 12 m)."],
 ["Moduláris töltet","DM72|DM92|modul","Hajtótöltet modulokból (DM72/DM92). Annyit töltenek be, amennyi a távolsághoz kell. A PzH 2000-ben 288 modul fér el."],
 ["Boat Tail","Boat Tail|csónakfar","Elkeskenyedő lövedékfar. Kisebb a légellenállása."],
 ["Belövés","belövés","A régi eljárás: az első lövésekből javították a lőelemeket. Ma pontos adatokkal rögtön hatásra lehet tüzelni."],
 ["Tűzgyorsaság","tűzgyorsaság","A PzH 2000-nél: 3 lövés 10 mp alatt, 8 lövés 1 perc alatt, 20 lövés 3 perc alatt."]
];
/* Igaz vagy hamis – a Kisokos-kártyák tényeiből. [állítás, igaz?, magyarázat, kártya címe] */
var K2_TF=[
 ["A Base Bleed a lövedék fenekében lévő gázgenerátorral csökkenti a fenékellenállást.",1,"Igaz: a gáz kitölti a lövedék mögötti ritkított teret.","Mi az a Base Bleed (fenékgáz-generátor)?"],
 ["A Base Bleed gránátot a röppályán rakétamotor gyorsítja.",0,"Hamis: az a rakéta-póthajtás (RAP). A Base Bleed csak a fenékellenállást csökkenti.","Rakéta-póthajtás (RAP)"],
 ["A NATO-ban a teljes kör 6400 vonás.",1,"Igaz: ezért lehet 1 vonás ≈ 1 m / 1 km közelítéssel számolni.","Vonás: a tüzér szögmértéke"],
 ["10 km-en 1 vonás hiba kb. 100 m oldaleltérést okoz.",0,"Hamis: kb. 10 m-t. 1 vonás ≈ 1 m 1 km-en.","Vonás: a tüzér szögmértéke"],
 ["Melegebb hajtótöltettel a gránát rövidebbre repül.",0,"Hamis: melegebb töltettel nagyobb a kezdősebesség, messzebbre repül.","Meleg töltet messzebbre lő"],
 ["Az L52 azt jelenti, hogy a cső 52-szer olyan hosszú, mint az űrmérete.",1,"Igaz: 155 mm × 52 ≈ 8 m.","L52: milyen hosszú a cső?"],
 ["A vezetőgyűrű egyszerre tömít és forgat.",1,"Igaz: nem engedi előre a lőporgázt, és a huzagokba vágódva pörgeti a lövedéket.","A vezetőgyűrű kettős feladata"],
 ["A jobbos huzagolású csőből kilőtt lövedék balra sodródik.",0,"Hamis: jobbra. Ez a deriváció.","Derivációs eltérés"],
 ["Az északi féltekén a Coriolis-hatás a becsapódást jobbra tolja.",1,"Igaz: 30–40 km-en már a számítás része.","A Föld forgása is beleszól"],
 ["Egy adott távolságra két csőemelkedéssel is el lehet találni a célt.",1,"Igaz: alsó és felső szögcsoporttal.","Két szög, ugyanaz a távolság"],
 ["A felső szögcsoportban rövidebb a repülési idő.",0,"Hamis: a meredek röppályán hosszabb a repülési idő.","Két szög, ugyanaz a távolság"],
 ["A szórási ellipszis oldalirányban hosszabb, mint távolság irányban.",0,"Hamis: távolság irányban hosszabb.","A szórási ellipszis"],
 ["A DM84 közelségi gyújtó 6 vagy 12 m magasan robbantja a gránátot.",1,"Igaz: a repeszek felülről, nagy területen hullanak.","Közelségi gyújtó: robbanás a levegőben"],
 ["MRSI: több löveg lövései egyszerre csapódnak be.",0,"Hamis: MRSI-nél egyetlen löveg lövései csapódnak be egyszerre. Több löveggel ez a TOT.","MRSI: több lövés, egyszerre csapódik be"],
 ["A PzH 2000 1 perc alatt 8 lövést tud leadni.",1,"Igaz: 3 lövés 10 mp, 8 lövés 1 perc, 20 lövés 3 perc alatt.",""],
 ["A PzH 2000 lőszertárolójában 60 gránát fér el.",1,"Igaz: 60 gránát és 288 töltetmodul.",""],
 ["A Párizs-ágyú kb. 120 km-ről lőtte Párizst.",1,"Igaz: a lövedék kb. 40 km magasan, a sztratoszférán át repült.","A Párizs-ágyú (1918)"],
 ["A Dicke Bertha 80 cm-es vasúti löveg volt.",0,"Hamis: a Dicke Bertha 42 cm-es mozsár. A 80 cm-es vasúti löveg a Schwerer Gustav.","Dicke Bertha, a „Kövér Berta”"],
 ["A Schwerer Gustav egy lövedéke kb. 7 tonnás volt.",1,"Igaz: 1942-ben Szevasztopol erődjeit lőtte.","Schwerer Gustav: a legnagyobb harcban használt löveg"],
 ["Napóleon tüzértisztként kezdte a pályáját.",1,"Igaz: első hírnevét Toulon ostrománál szerezte.","Napóleon, a tüzértiszt"],
 ["A tüzérek ünnepe Szent Borbála napja, december 4.",1,"Igaz: Szent Borbála a tüzérek védőszentje.","Szent Borbála, a tüzérek védőszentje"],
 ["Magyarország 2018-ban 24 PzH 2000-et rendelt.",1,"Igaz: a tatai 25. Klapka György Lövészdandárhoz kerültek.","A magyar PzH 2000-ek"],
 ["A tatai lövészdandár névadója Bem József.",0,"Hamis: Klapka György, Komárom várának 1849-es parancsnoka.","Klapka György és Komárom vára"],
 ["A PzH 2000 2019-ben kb. 67 km-re lőtt Dél-Afrikában.",1,"Igaz: M2005 V-LAP lövedékkel, az Alkantpan lőtéren.","67 km egy csőtüzérségi lövegből"],
 ["A V0-mérő a lövedék csőtorkolati kezdősebességét méri.",1,"Igaz: a mért értékkel korrigál a tűzvezetés.","Mit mér a V0-mérő?"],
 ["A cső kopásával a kezdősebesség nő.",0,"Hamis: csökken, mert a kopott csőben rosszabbul tömít a lövedék.","Csőkopás"],
 ["A hővédő burkolat a cső egyenetlen melegedése miatti elhajlás ellen véd.",1,"Igaz: pár ezred fok elhajlás is méteres hibát ad 30 km-en.","Miért kell hővédő burkolat a csőre?"],
 ["Friss meteo nélkül egy 30 km-es lövésnél akár több száz méter is lehet a hiba.",1,"Igaz: ezért kell a rétegenkénti meteorológiai üzenet.","Mit tud a meteo-üzenet?"],
 ["Az IM lőszer tűzre és találatra kevésbé hajlamos a nem kívánt robbanásra.",1,"Igaz: biztonságosabb a tárolás, a szállítás és a személyzet is.","Mi az IM (érzéketlen) lőszer?"],
 ["A 30 km-re kilőtt gránát kevesebb mint 10 másodpercig repül.",0,"Hamis: fél percnél is tovább van a levegőben.","Repülési idő"],
 ["A „shoot and scoot” lényege: tüzelés, majd gyors állásváltás.",1,"Igaz: mielőtt az ellentüzérség válaszolna.","Automatizált, kevés kezelős lövegek"],
 ["Excalibur gránátokkal 48 km-en kb. 1 m-es átlagos eltérést mértek.",1,"Igaz: 9 és 48 km között minden lövés 3 m-en belül volt.","1 méteres pontosság 48 km-en"],
 ["Az M2005 V-LAP rakéta-póthajtást és Base Bleedet is használ.",1,"Igaz: ettől 54–67 km a lőtávolsága a PzH 2000-ből.","Rakéta-póthajtás (RAP)"],
 ["A tűzhenger a gyalogság mögött haladó tüzérségi tűz volt.",0,"Hamis: a gyalogság előtt gördült, a gyalogosok szorosan mögötte haladtak.","Tűzhenger az első világháborúban"],
 ["Bem József katonái „Bem apónak” hívták a tábornokot.",1,"Igaz: az 1848–49-es szabadságharcban az erdélyi hadsereget vezette.","Bem apó, a tüzér"],
 ["Több töltetmodul nagyobb kezdősebességet és távolabbi becsapódást ad.",1,"Igaz: ezért moduláris a hajtótöltet.","Miért moduláris a hajtótöltet?"],
 ["A PzH 2000 oldalirányban a teljes körben (6400 vonás) irányozható.",1,"Igaz: a torony körbefordul.",""],
 ["Pontos helyzettel, friss meteóval és mért V0-val belövés nélkül is lehet rögtön hatásra tüzelni.",1,"Igaz: így az első gránátok már a célba csapódnak.","Belövés nélkül, rögtön hatásra"],
 ["A pörgő lövedék pörgettyűként stabilan, orral előre repül.",1,"Igaz: a huzagok adják a pörgést.","Miért pörög a lövedék?"],
 ["A 155/52-es közös szabvány 23 literes töltőűrt rögzít.",1,"Igaz: ezért lőhet a PzH 2000 más gyártók lőszerével is.","A 155/52 közös szabvány"]
];
/* Térkép: [név, szélesség, hosszúság, keresőminta] */
var K2_PLACES=[
 ["Párizs",48.86,2.35,"Párizs"],["Liège",50.63,5.57,"Liège"],["Namur",50.47,4.87,"Namur"],["Szevasztopol",44.6,33.52,"Szevasztopol"],
 ["Toulon",43.12,5.93,"Toulon"],["Komárom",47.74,18.12,"Komárom|komárom"],["Tata",47.65,18.32,"\\bTatá|\\bTata\\b|tatai"],["Verdun",49.16,5.38,"Verdun"],
 ["Somme",50.0,2.65,"Somme"],["Valmy",49.08,4.77,"Valmy"],["Waterloo",50.68,4.41,"Waterloo"],["Austerlitz",49.15,16.88,"Austerlitz"],
 ["Sztálingrád",48.71,44.51,"Sztálingrád"],["Leningrád",59.94,30.31,"Leningrád"],["Doberdó, Isonzó",45.88,13.58,"Doberd|Isonz"],["Przemyśl",49.78,22.77,"Przemy"],
 ["Kurszk",51.73,36.19,"Kurszk"],["Berlin",52.52,13.4,"Berlin"],["Budapest",47.5,19.04,"Buda"],["Pákozd",47.21,18.55,"Pákozd"],["Isaszeg",47.53,19.4,"Isaszeg"],
 ["Konstantinápoly",41.01,28.98,"Konstantinápoly"],["Nándorfehérvár",44.82,20.46,"Nándorfehérvár"],["Mohács",45.99,18.68,"Mohács"],["Szigetvár",46.05,17.8,"Szigetvár"],
 ["Gorlice",49.65,21.16,"Gorlice"],["Caporetto",46.25,13.58,"Caporetto"],["Várpalota",47.2,18.14,"Várpalot"],["Diósgyőr",48.1,20.69,"Diósgyőr"],["Esztergom",47.79,18.74,"Esztergom"],
 ["Ukrajna",50.45,30.52,"Ukrajn"],["Hollandia",52.1,5.3,"Hollandi|holland"],["Görögország",39.0,22.0,"Görögorsz"],["Olaszország",42.5,12.5,"Olaszorsz"],
 ["Litvánia",55.2,23.9,"Litváni"],["Horvátország",45.5,16.0,"Horvátorsz"],["Németország",51.0,10.0,"Németorsz"],
 ["Gettysburg",39.83,-77.23,"Gettysburg"],["Port Arthur",38.81,121.26,"Port Arthur"],["El-Alamein",30.83,28.95,"Alamein"],["Alkantpan (Dél-Afrika)",-29.9,22.3,"Alkantpan|dél-afrikai|Dél-Afrik"],
 ["Afganisztán",31.6,65.7,"Afganiszt"],["Katar",25.3,51.2,"Katar"],["Korea",37.5,127.5,"Kore"],["Vietnam",16.0,107.0,"Vietnam"],["Falkland-szigetek",-51.7,-59.0,"Falkland"]
];
var K2_MAP={"eu":{"d":"M590,62L596,62L602,66L599,67L592,72L585,72L582,79L579,80L582,74L577,71L579,68L577,65L584,65L585,63L590,62ZM611,661L617,660L616,662L619,663L620,666L627,664L640,667L644,666L645,672L655,667L653,674L628,677L626,673L622,671L607,668L607,661L608,662L609,658L611,661ZM604,572L606,576L616,580L619,591L624,594L623,598L618,594L615,587L608,586L607,583L599,575L594,575L601,570L604,572ZM798,660L788,667L790,675L784,676L779,682L773,683L772,686L770,684L762,682L760,673L761,674L766,670L770,670L771,665L783,666L798,660ZM528,82L523,86L523,91L525,94L517,100L515,104L511,106L514,102L511,97L511,89L518,82L523,82L525,80L528,82ZM414,135L413,139L409,141L407,144L411,148L405,151L404,161L401,162L397,151L391,150L386,137L392,136L394,131L397,131L398,137L400,138L402,133L401,131L407,127L414,128L414,135ZM380,140L383,147L382,152L376,154L368,152L366,142L380,140ZM248,551L254,551L254,553L250,561L247,563L242,561L240,557L237,559L235,556L244,548L249,546L248,551ZM362,522L365,532L362,538L363,545L361,567L352,565L350,572L345,573L341,566L340,559L343,549L340,547L342,538L337,528L337,523L342,524L346,522L355,513L362,519L361,521L362,522ZM359,472L361,489L354,509L347,504L349,501L346,499L346,495L344,495L346,491L344,489L345,486L343,484L348,478L353,474L356,475L357,467L359,468L359,472ZM466,591L458,611L461,622L458,631L447,628L441,620L437,620L424,611L415,608L411,602L413,596L416,592L419,596L424,592L427,592L435,598L447,596L452,593L458,593L465,590L467,590L466,591ZM138,64L137,70L123,79L122,82L125,83L120,89L133,85L157,86L160,88L162,92L147,115L135,120L142,119L146,122L146,123L134,129L127,127L140,131L147,129L155,132L164,141L171,163L181,169L191,179L189,181L195,192L188,189L181,189L188,190L198,199L199,204L194,210L198,213L203,209L212,209L222,214L224,221L221,231L215,234L215,238L214,239L206,241L209,242L209,245L200,248L209,250L218,250L218,255L211,258L210,262L197,266L189,264L179,266L168,262L170,264L166,266L157,267L159,269L157,270L150,270L140,267L133,269L128,279L119,275L110,278L103,285L98,283L94,284L94,282L107,272L113,265L114,260L118,259L119,255L138,254L150,240L135,250L130,249L125,244L119,245L121,242L116,240L107,243L102,240L101,237L102,235L119,226L123,220L121,218L121,210L111,213L118,204L126,200L133,199L139,201L137,197L139,197L142,200L145,200L142,199L139,194L142,189L140,188L140,184L142,183L143,178L137,178L130,170L132,162L140,157L131,157L124,161L118,160L114,162L108,160L107,164L105,162L102,156L104,156L111,143L107,138L107,133L109,131L113,131L108,128L109,126L101,133L101,128L104,125L98,130L99,134L95,146L92,147L93,140L96,135L94,135L95,128L102,110L94,116L85,111L92,108L90,106L95,101L95,98L91,93L95,90L92,86L95,81L103,81L98,76L99,72L105,71L104,68L105,63L110,65L114,63L115,65L136,61L139,61L138,64ZM67,154L71,151L85,150L93,161L90,165L95,165L97,169L97,170L93,167L94,172L95,172L95,175L91,176L87,180L84,179L85,181L82,182L85,193L87,210L84,220L80,225L82,227L72,230L71,227L70,229L61,231L52,238L45,237L46,240L38,244L20,247L26,242L15,244L25,237L16,240L12,239L11,237L19,230L11,230L11,228L15,226L22,227L19,223L24,219L39,216L35,214L32,217L25,217L19,219L26,213L30,205L36,202L26,202L24,199L20,199L21,197L16,197L15,193L22,192L19,191L19,189L25,187L25,185L19,185L20,179L19,180L18,177L16,178L16,176L25,174L30,174L33,176L35,174L43,175L42,173L49,169L50,165L45,166L39,164L46,159L48,152L57,151L57,149L58,149L60,153L59,157L62,155L61,149L65,148L65,146L71,150L67,152L67,154ZM-2965,-207L-2945,-201L-2939,-197L-2943,-199L-2942,-196L-2932,-193L-2931,-189L-2926,-191L-2934,-196L-2922,-189L-2923,-188L-2917,-188L-2883,-173L-2881,-167L-2884,-165L-2877,-167L-2875,-165L-2876,-158L-2873,-150L-2876,-146L-2868,-144L-2867,-139L-2861,-142L-2861,-136L-2856,-141L-2864,-146L-2860,-150L-2861,-154L-2869,-158L-2854,-160L-2845,-158L-2848,-153L-2847,-152L-2845,-152L-2845,-156L-2834,-155L-2842,-157L-2821,-154L-2798,-139L-2800,-136L-2795,-137L-2794,-134L-2786,-134L-2785,-131L-2786,-130L-2792,-130L-2799,-126L-2799,-121L-2801,-120L-2814,-125L-2809,-120L-2809,-117L-2823,-117L-2832,-121L-2838,-122L-2831,-117L-2832,-116L-2829,-116L-2830,-111L-2836,-110L-2830,-109L-2828,-105L-2835,-101L-2843,-100L-2839,-98L-2840,-94L-2833,-92L-2831,-89L-2838,-89L-2840,-92L-2841,-87L-2845,-85L-2849,-87L-2848,-92L-2853,-87L-2855,-87L-2870,-97L-2885,-99L-2892,-104L-2892,-110L-2896,-116L-2913,-120L-2921,-117L-2937,-117L-2939,-119L-2939,-123L-2944,-126L-2946,-131L-2943,-130L-2939,-140L-2945,-135L-2949,-136L-2950,-140L-2953,-137L-2953,-134L-2958,-133L-2959,-135L-2961,-127L-2954,-120L-2954,-117L-2960,-109L-2965,-106L3348,-105L3341,-99L3325,-94L3311,-97L3301,-104L3296,-106L3287,-105L3299,-104L3302,-100L3299,-98L3282,-103L3277,-100L3255,-96L3275,-98L3282,-101L3285,-100L3287,-96L3283,-93L3290,-96L3295,-94L3305,-98L3306,-97L3306,-89L3310,-86L3317,-84L3320,-87L3324,-81L3324,-78L3327,-77L3328,-74L3329,-69L3324,-67L3327,-66L3329,-62L3330,-66L3332,-61L3339,-57L3340,-54L3338,-52L3343,-46L3342,-42L3336,-38L3335,-34L3316,-40L3303,-42L3304,-46L3299,-46L3298,-43L3301,-41L3293,-39L3286,-35L3258,-25L3255,-21L3248,-21L3242,-18L3239,-19L3230,-11L3226,-12L3226,-8L3223,-8L3221,-5L3217,-4L3217,-2L3186,15L3182,27L3175,24L3169,15L3162,10L3148,11L3127,15L3110,30L3109,30L3108,26L3111,13L3089,23L3087,30L3078,24L3072,29L3073,26L3066,25L3061,29L3058,34L3057,44L3054,49L3052,49L3052,52L3038,66L3034,76L3036,80L3042,84L3042,85L3047,79L3057,83L3056,87L3049,95L3048,98L3049,109L3051,111L3057,112L3059,124L3053,129L3050,128L3046,124L3053,116L3047,117L3044,119L3044,123L3037,127L3030,143L3031,150L3037,162L3029,168L3023,168L3020,166L3014,168L3001,177L2997,187L3000,204L2993,202L2982,206L2978,210L2975,206L2973,207L2972,209L2976,211L2973,217L2974,224L2967,239L2943,260L2939,250L2936,220L2932,211L2922,151L2925,128L2930,112L2945,96L2947,92L2944,84L2945,83L2955,83L2959,77L2970,78L2986,64L2997,49L3031,22L3036,14L3052,6L3059,5L3065,2L3062,-1L3070,-9L3067,-12L3071,-18L3074,-34L3081,-38L3091,-36L3091,-38L3095,-38L3078,-44L3058,-40L3053,-23L3053,-21L3057,-18L3054,-15L3053,-14L3050,-18L3042,-17L3013,6L3003,9L3007,-1L2996,1L2999,-3L2998,-8L3004,-17L3005,-23L2992,-19L2986,-24L2966,-20L2956,-21L2949,-18L2942,-12L2941,-7L2931,0L2925,8L2912,16L2900,30L2897,38L2899,40L2905,38L2912,40L2915,43L2915,47L2907,48L2903,46L2895,50L2889,46L2884,46L2882,50L2879,50L2874,54L2865,51L2861,54L2848,55L2844,50L2851,48L2860,48L2864,46L2863,45L2856,44L2848,37L2843,37L2839,40L2833,39L2836,37L2818,32L2808,36L2811,39L2803,38L2803,42L2806,42L2806,45L2802,45L2798,45L2794,41L2787,42L2781,45L2764,40L2759,46L2755,47L2750,42L2747,41L2717,41L2711,43L2705,42L2694,46L2685,52L2677,61L2663,70L2657,83L2649,86L2646,90L2626,105L2609,126L2566,157L2566,163L2576,167L2593,166L2592,187L2599,186L2601,181L2598,178L2599,177L2603,174L2608,174L2602,179L2611,183L2601,194L2613,192L2618,189L2621,184L2623,183L2624,186L2618,194L2622,194L2626,185L2626,173L2637,177L2646,175L2652,180L2655,187L2661,192L2673,200L2674,203L2670,207L2664,205L2671,212L2671,219L2669,222L2675,229L2673,236L2665,244L2658,265L2657,271L2659,282L2660,283L2657,288L2658,296L2655,308L2656,312L2651,327L2638,340L2632,354L2624,362L2620,375L2609,394L2593,411L2581,429L2577,432L2570,446L2564,454L2544,469L2529,475L2521,471L2514,470L2514,459L2508,465L2506,465L2509,460L2505,461L2494,477L2486,476L2488,480L2486,485L2482,485L2478,489L2469,501L2469,523L2462,526L2458,532L2451,537L2448,542L2438,545L2431,551L2430,561L2428,561L2428,566L2435,569L2444,579L2463,622L2463,648L2466,648L2466,650L2460,670L2456,672L2448,672L2446,678L2440,677L2439,674L2434,676L2432,678L2434,682L2432,683L2430,679L2428,680L2429,685L2427,689L2424,687L2425,681L2419,690L2417,688L2413,693L2412,688L2408,684L2413,683L2412,681L2414,680L2411,680L2409,671L2414,660L2412,658L2417,652L2413,645L2412,631L2407,631L2406,629L2412,623L2417,624L2419,628L2421,625L2417,618L2417,615L2413,604L2415,603L2410,600L2406,604L2404,601L2399,598L2392,604L2391,601L2386,599L2390,595L2381,594L2384,591L2387,583L2396,579L2389,576L2393,564L2392,558L2382,551L2380,555L2378,551L2375,548L2375,545L2370,549L2364,550L2362,548L2361,551L2348,556L2339,562L2333,570L2328,571L2327,575L2319,578L2318,573L2328,568L2327,565L2330,561L2321,561L2321,557L2325,555L2325,549L2330,546L2338,532L2336,527L2331,523L2330,520L2329,523L2319,522L2307,539L2291,548L2288,552L2285,561L2280,566L2274,567L2268,569L2264,565L2259,568L2255,579L2257,586L2263,592L2273,595L2277,594L2280,596L2282,605L2281,606L2280,615L2283,618L2289,620L2294,619L2296,614L2304,607L2303,605L2311,601L2327,611L2333,612L2334,609L2339,613L2345,613L2341,621L2342,625L2339,627L2336,624L2332,624L2317,633L2312,633L2314,638L2311,638L2309,646L2305,648L2304,643L2301,644L2300,646L2303,649L2288,667L2284,679L2284,682L2287,682L2303,694L2313,727L2313,736L2322,742L2323,748L2329,753L2331,758L2331,761L2328,760L2322,757L2315,756L2312,752L2307,750L2299,755L2302,755L2307,752L2311,753L2312,758L2327,771L2331,781L2323,784L2316,790L2313,796L2306,795L2302,799L2307,797L2309,801L2320,797L2328,805L2335,808L2325,818L2331,815L2333,818L2332,827L2328,824L2325,825L2324,827L2328,832L2325,833L2327,835L2324,840L2327,849L2325,848L2321,851L2320,848L2318,848L2315,856L2311,857L2313,860L2309,868L2309,872L2303,880L2300,891L2296,893L2295,887L2293,890L2291,888L2296,900L2289,907L2283,906L2287,910L2292,909L2290,919L2292,925L2284,923L2286,929L2280,929L2279,936L2274,939L2276,941L2275,945L2268,946L2265,944L2263,948L2260,948L2261,950L2264,951L2264,954L2257,965L2254,965L2252,971L2251,968L2247,972L2244,970L2243,975L2239,977L2240,979L2238,982L2236,988L2232,987L2225,992L2222,990L2219,994L2214,991L2208,997L2204,993L2203,999L2199,997L2198,999L2199,1002L2198,1005L2191,1002L2193,999L2186,990L2186,983L2185,984L2183,988L2181,989L2185,997L2185,1007L2178,1011L2177,1007L2175,1015L2172,1014L2168,1018L2164,1013L2165,1018L2163,1019L2157,1016L2151,1024L2146,1026L2141,1025L2140,1027L2136,1028L2133,1033L2130,1030L2126,1040L2126,1042L2129,1043L2128,1047L2132,1051L2129,1057L2122,1057L2121,1054L2122,1053L2117,1041L2117,1035L2122,1026L2119,1024L2117,1025L2114,1021L2115,1025L2107,1027L2107,1023L2101,1022L2098,1015L2096,1015L2097,1022L2093,1021L2092,1024L2084,1026L2077,1031L2076,1037L2073,1040L2065,1038L2066,1045L2062,1051L2062,1057L2056,1065L2052,1066L2046,1091L2051,1103L2061,1118L2061,1124L2059,1123L2085,1160L2088,1160L2102,1184L2111,1224L2110,1239L2113,1247L2113,1257L2111,1253L2109,1255L2111,1262L2109,1261L2110,1273L2109,1272L2109,1279L2106,1283L2105,1289L2102,1290L2093,1300L2089,1301L2088,1305L2075,1314L2070,1307L2069,1314L2065,1310L2063,1312L2066,1313L2066,1316L2061,1316L2066,1321L2063,1328L2055,1318L2063,1333L2059,1336L2050,1324L2055,1335L2056,1340L2044,1348L2037,1360L2031,1361L2033,1357L2032,1355L2032,1334L2033,1329L2037,1327L2036,1322L2032,1319L2029,1320L2022,1310L2015,1307L2012,1311L2010,1310L2009,1307L2013,1301L2009,1294L2006,1300L2003,1300L2002,1286L1993,1267L1992,1269L1987,1262L1986,1264L1978,1254L1973,1256L1963,1255L1964,1235L1958,1231L1948,1237L1949,1245L1947,1254L1947,1268L1933,1316L1934,1343L1937,1345L1944,1343L1947,1361L1950,1365L1950,1363L1952,1369L1957,1396L1955,1395L1954,1388L1952,1388L1953,1383L1952,1382L1950,1383L1950,1386L1955,1397L1958,1397L1965,1406L1974,1406L1979,1416L1984,1422L1988,1423L1992,1432L2003,1447L2008,1463L2006,1486L2008,1508L2014,1517L2017,1525L2023,1545L2021,1548L2017,1542L2017,1546L2012,1546L2008,1549L2006,1544L1995,1536L1970,1509L1970,1499L1960,1481L1961,1479L1958,1470L1953,1428L1949,1417L1942,1405L1942,1399L1940,1396L1940,1393L1936,1392L1934,1386L1931,1383L1931,1379L1926,1375L1925,1369L1922,1367L1920,1371L1918,1370L1917,1356L1925,1319L1922,1323L1921,1321L1920,1307L1924,1299L1925,1283L1928,1279L1926,1278L1923,1279L1925,1266L1923,1266L1924,1263L1922,1242L1917,1227L1916,1222L1915,1229L1914,1228L1914,1216L1911,1203L1913,1203L1909,1198L1907,1172L1905,1168L1907,1154L1901,1155L1898,1140L1892,1132L1893,1142L1891,1150L1885,1155L1880,1148L1883,1157L1873,1164L1872,1169L1866,1176L1865,1175L1866,1166L1863,1173L1859,1173L1858,1164L1857,1167L1854,1171L1854,1155L1850,1166L1846,1168L1847,1155L1852,1128L1845,1097L1846,1097L1843,1093L1843,1083L1841,1093L1837,1090L1833,1081L1835,1080L1839,1084L1842,1079L1835,1070L1837,1067L1829,1063L1827,1063L1827,1068L1825,1063L1826,1060L1825,1060L1826,1055L1822,1060L1823,1056L1820,1050L1820,1057L1812,1044L1808,1034L1805,1003L1803,1005L1798,990L1793,996L1789,997L1783,984L1783,971L1782,976L1777,975L1782,980L1782,983L1780,985L1782,989L1780,993L1783,1003L1776,1017L1773,1016L1776,1008L1771,1012L1770,1010L1772,1000L1770,1002L1769,1013L1764,1019L1763,1005L1763,1015L1761,1020L1757,1018L1755,1010L1755,1014L1753,1014L1755,1022L1753,1022L1752,1019L1750,1023L1750,1012L1748,1009L1747,1021L1745,1023L1742,1019L1741,1022L1739,1022L1738,1021L1740,1009L1736,1003L1736,1006L1740,1009L1736,1017L1731,1022L1721,1026L1717,1032L1719,1046L1715,1056L1708,1064L1706,1063L1707,1065L1706,1067L1694,1072L1693,1072L1693,1067L1689,1071L1687,1075L1691,1073L1692,1074L1680,1087L1669,1109L1661,1115L1653,1127L1638,1140L1636,1154L1627,1160L1619,1160L1614,1175L1611,1174L1610,1172L1608,1171L1602,1176L1597,1192L1600,1208L1598,1215L1602,1234L1599,1228L1598,1230L1603,1237L1601,1254L1594,1272L1591,1290L1593,1289L1594,1291L1594,1316L1584,1317L1578,1335L1579,1341L1586,1345L1579,1343L1569,1347L1565,1353L1562,1366L1553,1374L1545,1368L1536,1353L1532,1338L1531,1326L1533,1336L1534,1336L1532,1326L1530,1323L1521,1289L1512,1271L1508,1258L1498,1207L1490,1192L1488,1184L1490,1184L1487,1179L1488,1177L1486,1176L1480,1156L1471,1100L1474,1090L1473,1086L1471,1091L1470,1088L1470,1083L1473,1083L1470,1081L1468,1069L1472,1047L1470,1035L1467,1029L1469,1026L1467,1027L1476,1019L1466,1020L1468,1013L1465,1013L1466,1008L1470,1006L1459,1006L1461,1008L1461,1010L1457,1017L1460,1020L1461,1025L1456,1034L1439,1045L1434,1045L1430,1043L1422,1034L1403,1005L1404,1001L1408,1005L1424,998L1430,987L1430,984L1427,988L1423,988L1415,993L1408,991L1400,985L1393,972L1400,964L1390,971L1389,964L1388,967L1383,963L1380,966L1380,963L1378,964L1374,956L1371,941L1363,938L1363,929L1358,920L1355,919L1353,922L1359,923L1329,927L1327,930L1317,924L1315,926L1308,925L1307,929L1292,928L1286,931L1284,929L1279,931L1273,930L1270,932L1257,927L1255,923L1253,927L1239,924L1236,922L1229,924L1225,920L1214,919L1209,917L1207,918L1206,916L1199,914L1194,888L1188,879L1182,878L1178,879L1169,883L1165,889L1163,888L1156,894L1152,895L1145,891L1135,890L1131,884L1117,874L1114,867L1106,861L1098,860L1093,853L1089,838L1085,833L1086,829L1082,827L1082,820L1073,807L1071,800L1062,804L1053,796L1053,795L1057,794L1057,793L1053,792L1050,804L1043,806L1038,804L1035,805L1038,816L1035,815L1030,821L1036,822L1049,859L1049,864L1057,870L1056,871L1060,878L1073,892L1070,891L1074,901L1073,906L1071,906L1083,938L1084,940L1085,938L1083,924L1088,909L1092,905L1097,911L1096,921L1098,933L1095,943L1092,945L1095,947L1093,952L1097,953L1098,952L1101,954L1102,960L1107,961L1117,957L1137,959L1143,956L1147,953L1153,940L1174,914L1178,903L1183,900L1181,918L1182,934L1187,948L1197,963L1216,970L1221,970L1224,973L1236,995L1243,999L1243,1005L1235,1026L1226,1036L1219,1054L1214,1053L1215,1049L1214,1049L1208,1058L1206,1073L1207,1090L1196,1093L1190,1097L1187,1101L1185,1112L1182,1117L1166,1120L1162,1127L1163,1134L1159,1141L1154,1143L1150,1142L1142,1142L1134,1149L1128,1150L1115,1156L1109,1164L1109,1177L1093,1188L1059,1204L1053,1208L1047,1219L1040,1220L1035,1219L1025,1229L1014,1234L994,1237L989,1244L985,1246L983,1251L978,1252L976,1251L971,1255L964,1256L958,1253L956,1254L951,1239L952,1228L949,1220L946,1196L945,1191L941,1188L942,1186L944,1187L944,1186L942,1177L945,1167L944,1157L935,1131L924,1116L916,1099L908,1071L896,1058L890,1054L882,1039L879,1030L880,1025L877,1016L878,997L868,968L858,956L852,953L845,939L847,936L845,927L810,856L802,853L800,855L807,816L802,824L796,856L793,863L785,856L776,842L774,831L767,817L764,806L763,807L761,814L765,822L766,833L782,859L782,867L787,878L789,892L810,948L821,962L817,963L816,966L819,988L823,993L829,996L839,1010L841,1023L847,1036L847,1037L845,1036L845,1039L846,1061L850,1095L858,1102L863,1110L865,1109L870,1115L876,1131L882,1170L886,1180L891,1191L892,1182L898,1194L904,1196L909,1201L915,1204L924,1221L934,1231L937,1241L939,1240L944,1250L947,1251L947,1249L949,1251L954,1263L953,1271L944,1279L941,1284L939,1283L939,1285L950,1283L955,1289L962,1304L970,1312L981,1313L997,1302L1010,1305L1025,1294L1035,1295L1045,1290L1054,1291L1072,1284L1084,1273L1092,1277L1089,1289L1090,1307L1088,1313L1091,1312L1091,1310L1094,1312L1094,1314L1091,1313L1087,1315L1085,1339L1072,1371L1068,1377L1064,1390L1057,1408L1053,1423L1035,1467L1001,1519L981,1537L960,1561L929,1609L919,1632L914,1635L912,1634L911,1637L910,1636L909,1646L906,1650L902,1650L899,1654L897,1668L892,1677L886,1700L881,1705L874,1741L875,1748L887,1766L882,1779L882,1786L883,1785L885,1787L885,1792L883,1803L885,1816L888,1822L890,1843L902,1853L905,1861L903,1863L905,1865L902,1878L904,1895L903,1908L905,1912L902,1920L905,1921L905,1950L907,1953L906,1961L907,1958L909,1959L909,1968L906,1976L905,1985L894,2005L891,2007L892,2010L881,2020L879,2024L862,2031L851,2040L841,2051L832,2071L829,2070L829,2073L827,2073L822,2077L806,2098L801,2095L803,2098L802,2115L807,2124L812,2146L813,2165L814,2167L815,2158L817,2163L817,2180L814,2199L814,2203L817,2202L815,2211L807,2224L778,2240L768,2250L765,2259L769,2266L771,2261L770,2280L761,2324L743,2346L719,2397L682,2442L660,2459L646,2460L642,2467L632,2466L629,2471L625,2471L609,2466L601,2469L589,2467L583,2468L575,2476L561,2476L553,2478L544,2487L537,2486L532,2482L532,2479L528,2476L523,2476L522,2469L518,2469L517,2475L515,2471L516,2459L506,2436L508,2433L511,2434L514,2428L512,2408L497,2374L487,2337L482,2327L469,2310L462,2295L458,2279L459,2272L456,2267L453,2234L447,2212L446,2180L448,2176L447,2167L429,2127L424,2108L412,2075L404,2063L400,2051L399,1995L404,1987L413,1933L419,1922L421,1915L428,1909L433,1899L436,1871L421,1819L427,1809L428,1801L419,1771L418,1764L408,1743L422,1736L419,1736L411,1740L408,1735L407,1722L400,1702L375,1662L364,1649L369,1650L362,1645L356,1633L359,1635L359,1633L356,1631L352,1618L356,1626L360,1624L356,1623L357,1618L354,1620L352,1617L346,1599L348,1602L350,1602L356,1593L357,1575L359,1580L365,1583L365,1580L368,1579L364,1579L360,1576L357,1569L360,1566L362,1569L361,1556L358,1554L365,1534L368,1504L363,1492L364,1490L362,1490L361,1485L362,1483L364,1484L362,1481L363,1478L359,1478L358,1482L351,1477L349,1466L345,1462L345,1466L343,1466L343,1460L341,1460L338,1456L338,1465L327,1466L325,1463L324,1465L321,1466L317,1461L319,1467L314,1470L312,1461L313,1470L309,1471L308,1468L308,1471L303,1472L303,1469L302,1472L300,1472L291,1463L289,1458L287,1445L290,1442L287,1444L284,1440L289,1438L286,1436L284,1438L283,1437L278,1427L271,1419L254,1417L258,1412L253,1414L251,1418L233,1419L216,1424L212,1427L210,1433L198,1434L179,1448L167,1453L158,1460L151,1456L136,1451L140,1451L137,1449L138,1445L134,1451L123,1446L117,1446L112,1448L122,1448L107,1450L100,1448L99,1450L104,1451L89,1454L61,1471L48,1465L33,1453L13,1426L4,1420L3,1416L-5,1410L-13,1400L-26,1392L-26,1382L-30,1383L-32,1381L-34,1372L-38,1370L-40,1365L-40,1363L-37,1365L-33,1360L-38,1361L-39,1354L-36,1353L-40,1350L-40,1346L-43,1339L-45,1336L-47,1336L-47,1326L-49,1327L-53,1320L-60,1318L-63,1310L-63,1304L-64,1306L-66,1300L-68,1299L-70,1303L-71,1294L-74,1297L-74,1294L-77,1293L-78,1285L-71,1283L-74,1280L-77,1282L-79,1278L-77,1276L-74,1276L-72,1273L-78,1274L-85,1278L-87,1278L-86,1274L-90,1274L-93,1271L-92,1266L-95,1267L-101,1260L-95,1256L-98,1254L-101,1256L-102,1237L-101,1235L-99,1234L-97,1238L-95,1239L-91,1239L-91,1236L-78,1234L-90,1235L-95,1237L-101,1223L-99,1219L-102,1220L-108,1204L-111,1201L-113,1203L-115,1201L-108,1196L-98,1175L-96,1153L-88,1119L-91,1090L-97,1081L-93,1077L-95,1078L-91,1059L-95,1048L-97,1046L-98,1049L-99,1048L-103,1036L-105,1037L-106,1044L-107,1042L-104,1015L-94,997L-91,984L-84,966L-87,969L-86,965L-69,942L-67,924L-60,902L-45,890L-38,866L-34,859L-17,853L-10,849L-1,838L9,829L14,821L23,802L24,793L20,786L21,768L29,751L31,738L44,720L72,702L82,681L89,655L98,651L100,652L99,656L101,659L112,670L117,671L128,668L133,670L137,669L141,664L143,672L159,673L170,666L177,658L185,653L192,653L198,645L215,636L238,633L245,629L255,628L259,626L276,626L286,632L299,627L307,621L315,625L320,624L319,621L323,622L332,627L348,623L353,618L363,614L366,615L365,620L366,617L372,618L374,629L376,630L385,622L387,621L388,626L377,642L379,652L386,659L388,669L381,683L370,695L369,700L374,708L376,710L381,709L381,714L384,713L385,711L391,719L390,721L400,725L408,731L417,732L426,729L441,734L448,740L459,743L462,749L465,762L469,768L476,772L487,773L506,781L525,797L531,797L537,794L544,784L547,777L543,758L546,747L555,738L574,728L582,729L598,737L598,744L602,747L610,749L616,753L629,753L636,765L647,763L663,767L671,769L684,776L693,778L703,783L709,781L718,773L723,772L726,767L735,764L729,768L737,767L738,763L746,767L752,765L757,770L752,766L750,771L755,773L756,776L759,774L759,771L765,777L774,775L775,777L784,775L793,771L798,764L818,695L824,687L823,676L824,669L820,660L824,649L821,641L828,632L828,628L825,625L814,634L802,628L784,644L768,648L761,644L755,635L741,628L731,627L727,642L723,641L714,645L706,641L701,631L699,632L690,628L686,632L685,633L686,630L676,631L675,630L684,627L688,622L671,624L672,620L676,619L676,617L670,613L668,606L671,604L671,598L654,590L656,588L657,581L659,583L661,588L662,586L664,587L669,585L665,585L663,579L667,574L663,572L664,568L661,564L665,557L651,559L652,545L662,535L672,533L675,537L679,537L682,535L680,533L682,532L684,533L684,536L702,535L698,531L701,529L717,526L708,524L704,521L703,519L704,514L741,516L745,511L760,500L777,493L803,494L807,492L810,493L809,496L812,500L817,503L825,502L828,508L832,512L838,510L843,514L866,521L885,517L891,520L899,520L920,508L925,501L926,494L920,474L892,455L872,434L863,430L857,423L851,423L846,416L836,411L841,408L837,406L840,404L846,408L853,406L853,401L858,389L860,388L861,391L863,387L868,387L861,379L858,379L856,373L864,371L868,372L867,368L882,362L881,357L871,360L869,360L873,357L870,357L863,361L852,362L848,366L843,367L838,371L834,370L829,372L822,373L808,387L812,382L811,378L804,384L807,397L815,407L822,405L825,406L828,404L835,405L831,414L822,415L819,413L815,413L809,421L802,420L798,423L794,427L788,431L780,427L783,418L782,413L770,406L765,407L763,405L784,391L782,387L779,388L775,385L763,387L751,382L751,381L754,380L755,378L747,375L761,377L765,373L761,375L755,373L750,358L753,365L752,373L746,372L747,369L744,373L733,375L731,383L723,393L713,397L715,406L712,419L703,422L703,416L701,416L698,427L700,426L696,434L694,454L692,457L687,457L683,463L682,474L675,481L684,492L684,497L688,505L703,513L701,519L698,520L687,517L683,519L675,520L671,527L663,532L653,543L654,537L663,529L651,529L647,523L633,519L628,523L622,521L615,526L610,526L612,534L618,537L620,541L613,536L609,537L613,542L613,546L608,539L604,538L605,543L608,546L603,545L602,540L595,535L595,530L590,532L589,544L602,567L599,569L599,564L595,563L595,567L596,570L598,570L589,575L601,580L608,588L613,590L615,603L614,606L606,596L597,600L600,607L603,608L605,611L599,614L595,610L593,608L592,609L599,637L592,628L590,629L588,637L580,622L578,623L577,630L574,627L572,621L573,613L564,600L568,592L573,593L576,589L594,598L595,598L595,596L600,594L586,586L585,588L578,586L570,589L567,584L567,587L563,587L557,574L560,573L563,574L564,570L558,571L549,563L541,544L535,540L532,535L534,535L532,528L536,499L530,495L520,482L518,482L506,473L492,467L495,467L504,471L490,457L481,453L473,454L473,450L459,437L458,435L464,434L456,426L454,413L448,408L444,407L438,420L436,420L432,413L430,403L435,399L432,395L429,397L425,395L422,399L408,404L407,409L413,416L410,421L408,420L408,423L410,436L416,442L431,453L439,475L448,487L459,495L477,496L476,500L472,503L472,506L508,528L517,540L515,550L510,547L506,538L500,537L494,532L490,533L485,542L483,552L493,561L494,571L484,576L483,587L479,591L475,599L469,599L468,596L467,593L472,585L472,581L477,577L477,573L468,545L461,543L455,539L455,533L452,528L445,530L447,526L444,524L439,524L434,513L422,512L415,507L397,486L391,482L388,483L389,479L381,469L377,468L378,462L372,443L356,433L347,430L343,432L333,445L320,449L311,458L308,462L300,465L288,461L286,458L282,458L282,456L276,458L267,455L264,452L250,462L246,472L251,486L249,487L250,495L230,512L211,518L206,524L209,526L203,529L187,558L189,570L196,577L184,589L179,603L180,607L170,609L164,613L156,629L150,627L144,631L116,630L111,636L102,638L99,646L94,648L87,644L83,634L81,633L80,630L84,625L81,627L72,618L73,616L71,618L62,619L56,623L42,620L35,622L38,612L37,586L41,586L39,584L31,586L31,580L35,578L36,571L39,569L36,571L33,578L29,579L27,576L28,562L32,557L38,542L37,539L41,526L39,501L37,499L39,495L37,495L37,491L40,486L38,486L40,483L38,477L34,478L36,473L31,468L32,463L37,459L43,459L48,456L48,452L58,447L69,453L90,451L114,457L130,454L140,458L143,456L152,459L158,458L164,456L167,453L171,427L174,423L173,422L171,424L174,402L178,406L183,415L179,403L172,397L172,395L175,396L173,381L162,376L156,367L158,363L154,359L156,357L162,358L158,355L149,355L150,351L144,350L144,347L139,347L125,342L117,342L115,338L111,336L117,333L113,330L119,330L110,328L110,324L136,316L140,317L146,324L150,321L157,321L158,322L160,319L161,321L169,321L166,317L165,306L160,294L171,294L173,301L190,304L200,300L195,298L196,293L218,283L221,279L221,266L224,261L236,258L253,249L267,250L256,248L254,246L259,244L268,247L263,244L266,244L262,239L264,236L272,226L277,209L282,209L290,201L299,197L313,196L319,200L317,198L319,191L327,190L333,190L337,196L339,192L342,194L342,197L344,185L355,185L361,192L365,193L356,185L350,184L349,175L345,174L345,171L350,170L350,168L345,161L343,152L345,152L345,147L344,145L336,140L336,114L345,117L349,111L352,109L354,112L355,104L353,103L351,103L347,111L342,113L338,110L344,101L358,99L368,89L379,85L376,88L378,98L374,104L373,114L377,116L383,116L385,118L382,124L378,125L375,123L372,133L367,134L369,136L361,143L363,149L359,155L363,156L364,161L369,164L369,167L366,169L371,169L372,171L375,170L381,174L386,172L387,174L383,180L383,181L393,183L400,178L405,177L414,170L422,171L429,178L434,178L438,187L449,191L448,186L437,185L436,178L445,184L477,174L483,167L496,163L510,160L514,160L522,164L516,162L520,171L523,172L533,172L541,165L543,158L551,157L556,153L562,145L563,140L562,147L554,156L559,158L565,157L566,144L562,135L562,113L563,108L568,103L569,95L574,89L589,85L599,95L602,102L608,105L613,104L621,97L619,84L623,69L620,68L616,71L610,69L605,61L608,57L605,57L604,54L605,47L615,44L615,42L621,40L639,38L640,35L660,38L666,40L682,41L685,38L685,32L690,34L693,30L701,30L704,26L722,28L714,21L703,21L696,16L693,12L695,13L696,10L693,8L675,14L670,12L658,15L659,10L656,15L648,14L650,17L645,19L643,17L625,23L622,25L605,26L597,31L600,25L595,20L592,24L587,25L589,16L576,13L576,11L572,12L569,10L568,1L571,-13L570,-14L572,-15L566,-26L567,-33L564,-37L563,-42L570,-53L573,-53L571,-57L585,-60L583,-63L585,-63L585,-65L586,-65L588,-69L607,-79L624,-99L631,-101L637,-100L636,-103L638,-104L636,-108L638,-116L626,-121L624,-124L625,-126L621,-124L609,-125L598,-123L592,-126L588,-124L586,-126L583,-119L578,-118L577,-115L571,-114L572,-111L569,-112L571,-107L564,-99L571,-90L562,-82L557,-74L542,-68L539,-64L535,-65L535,-63L533,-64L527,-58L523,-59L524,-57L519,-57L518,-54L514,-52L518,-52L517,-49L512,-46L507,-49L508,-45L507,-43L509,-42L503,-38L498,-39L499,-35L502,-32L500,-30L498,-22L499,-18L495,-19L494,-15L496,8L501,9L503,12L508,11L512,15L519,19L518,22L523,24L526,32L508,43L511,44L519,42L520,43L516,44L514,49L491,61L477,61L488,63L490,65L485,67L487,72L486,80L484,80L483,83L485,91L482,97L483,102L474,124L471,127L467,125L452,126L452,129L448,129L442,134L445,142L442,145L435,145L427,147L419,145L421,136L412,122L418,123L415,118L419,118L419,114L411,106L404,92L403,93L401,86L399,85L398,79L394,75L394,69L390,68L389,52L389,50L393,50L383,47L380,42L379,32L378,37L375,38L376,45L372,52L366,53L361,49L362,53L356,56L358,57L357,58L336,74L324,77L316,77L314,74L311,76L308,75L310,71L299,68L291,62L290,59L291,52L300,55L305,52L300,53L296,49L297,44L306,38L287,48L284,48L285,37L289,33L294,35L302,31L295,31L293,30L299,24L301,20L307,15L307,22L311,15L316,13L301,17L296,24L283,35L284,24L293,23L286,21L283,14L292,8L285,11L283,9L281,-1L312,-4L316,1L316,-2L326,-5L323,-6L322,-8L324,-11L321,-5L319,-4L310,-5L309,-8L305,-3L286,-3L283,-5L281,-11L287,-13L279,-18L279,-23L289,-23L299,-20L311,-23L285,-24L282,-27L283,-30L287,-30L290,-34L297,-37L300,-35L308,-37L310,-38L301,-37L304,-42L315,-42L324,-40L328,-41L325,-42L325,-43L335,-45L311,-45L315,-50L326,-55L335,-54L344,-48L336,-56L338,-59L344,-61L344,-63L340,-65L345,-68L353,-67L352,-65L354,-64L357,-67L363,-68L369,-62L372,-64L382,-64L381,-68L392,-73L389,-75L393,-79L387,-78L384,-76L387,-74L385,-72L369,-65L367,-65L364,-70L361,-70L362,-73L378,-89L395,-97L397,-99L396,-99L391,-97L395,-103L406,-108L409,-106L416,-109L420,-113L411,-109L406,-111L406,-113L416,-127L422,-129L417,-132L433,-135L439,-138L423,-136L422,-141L425,-146L432,-150L438,-150L433,-153L441,-159L463,-161L446,-163L456,-171L463,-168L467,-165L468,-169L460,-171L462,-176L454,-173L452,-173L453,-177L458,-181L467,-180L462,-184L474,-188L479,-179L478,-182L481,-184L478,-185L477,-190L481,-192L490,-191L501,-193L499,-194L484,-194L483,-196L485,-198L498,-203L504,-210L511,-212L510,-216L513,-220L524,-216L520,-220L526,-222L530,-227L538,-229L538,-219L543,-229L550,-232L550,-224L546,-217L552,-222L557,-221L553,-226L555,-231L564,-231L566,-234L569,-234L579,-229L576,-235L568,-240L583,-242L585,-241L591,-243L595,-242L597,-236L603,-233L602,-236L603,-240L615,-246L621,-252L619,-255L627,-260L636,-256L639,-257L645,-255L636,-248L631,-239L632,-236L639,-240L640,-242L658,-257L661,-258L662,-256L659,-251L660,-250L659,-244L666,-247L672,-255L676,-255L671,-257L673,-260L677,-262L687,-261L691,-259L691,-256L682,-251L689,-251L688,-240L695,-253L699,-256L704,-256L715,-250L720,-252L723,-250L723,-248L730,-247L736,-244L736,-241L724,-237L698,-237L698,-236L712,-233L714,-227L721,-226L723,-230L727,-226L728,-228L732,-228L745,-226L751,-229L754,-229L754,-232L772,-226L770,-223L757,-225L756,-224L761,-220L772,-220L772,-217L780,-219L778,-212L774,-210L780,-211L784,-216L807,-213L812,-215L822,-213L855,-200L867,-191L874,-190L887,-184L892,-183L891,-186L901,-177L912,-174L915,-163L919,-161L916,-151L897,-138L871,-132L858,-132L842,-137L816,-140L804,-146L798,-144L797,-147L775,-152L769,-156L771,-158L753,-160L763,-156L763,-154L770,-149L775,-147L776,-144L783,-141L778,-138L791,-136L802,-129L803,-124L800,-117L797,-114L804,-103L804,-99L806,-97L805,-96L805,-92L808,-89L815,-87L818,-88L827,-83L831,-78L850,-73L859,-77L861,-80L859,-86L855,-88L845,-88L835,-98L834,-102L838,-104L840,-108L845,-109L851,-107L860,-101L867,-100L890,-93L896,-98L903,-98L900,-104L891,-113L892,-119L901,-123L907,-129L921,-133L934,-143L940,-141L951,-141L959,-136L957,-133L962,-134L967,-130L967,-136L973,-147L972,-154L970,-158L961,-162L969,-182L968,-188L968,-190L953,-199L966,-196L984,-197L998,-194L1012,-181L1012,-178L992,-175L981,-167L992,-161L998,-153L1009,-151L1029,-155L1033,-168L1033,-171L1050,-173L1048,-179L1055,-178L1085,-191L1105,-196L1110,-194L1108,-191L1112,-191L1118,-194L1115,-197L1111,-198L1137,-208L1149,-208L1137,-205L1140,-204L1136,-198L1139,-193L1129,-191L1127,-189L1140,-188L1149,-189L1153,-187L1155,-187L1157,-191L1165,-196L1176,-199L1195,-196L1214,-205L1215,-203L1217,-206L1229,-208L1235,-201L1230,-198L1230,-193L1241,-191L1244,-194L1244,-200L1254,-201L1262,-207L1261,-211L1257,-211L1249,-223L1262,-230L1305,-225L1319,-222L1332,-216L1332,-214L1368,-204L1381,-195L1392,-190L1395,-191L1401,-196L1406,-206L1395,-207L1388,-214L1386,-220L1379,-223L1370,-226L1367,-222L1365,-227L1367,-234L1370,-234L1373,-236L1371,-239L1373,-253L1371,-255L1363,-255L1363,-257L1366,-261L1362,-262L1367,-267L1378,-270L1391,-277L1397,-286L1404,-303L1410,-310L1416,-311L1415,-309L1416,-309L1447,-309L1470,-304L1466,-286L1461,-278L1455,-274L1454,-272L1458,-268L1466,-264L1469,-259L1468,-246L1464,-241L1467,-228L1466,-207L1470,-203L1483,-197L1484,-194L1476,-186L1475,-176L1467,-171L1453,-156L1450,-154L1445,-155L1448,-148L1434,-143L1428,-145L1433,-149L1426,-148L1419,-152L1404,-150L1407,-145L1421,-140L1427,-139L1445,-139L1457,-136L1462,-138L1463,-144L1488,-156L1493,-167L1505,-176L1504,-184L1498,-193L1501,-201L1511,-204L1534,-207L1548,-194L1547,-176L1557,-171L1578,-171L1554,-175L1553,-182L1556,-187L1561,-188L1555,-205L1526,-214L1516,-214L1506,-210L1491,-211L1487,-213L1489,-219L1484,-226L1484,-229L1488,-238L1497,-249L1484,-265L1475,-271L1485,-282L1509,-289L1511,-297L1505,-307L1511,-308L1515,-306L1519,-301L1522,-293L1514,-285L1513,-281L1518,-277L1517,-274L1514,-271L1515,-269L1522,-267L1539,-265L1543,-263L1544,-264L1554,-264L1567,-258L1579,-258L1580,-260L1570,-260L1565,-267L1552,-268L1534,-274L1527,-283L1542,-286L1554,-281L1565,-283L1566,-284L1562,-288L1553,-287L1552,-290L1561,-294L1570,-296L1586,-295L1610,-288L1611,-285L1626,-278L1651,-278L1653,-277L1649,-271L1637,-266L1636,-260L1637,-255L1634,-249L1635,-244L1642,-257L1647,-258L1649,-257L1650,-249L1644,-239L1647,-236L1651,-236L1650,-241L1658,-243L1662,-248L1652,-262L1659,-274L1658,-277L1653,-282L1643,-284L1633,-292L1616,-296L1611,-298L1608,-304L1611,-310L1605,-314L1604,-318L1603,-321L1607,-324L1607,-326L1680,-331L1692,-331L1695,-333L1717,-335L1720,-333L1698,-323L1699,-320L1714,-314L1701,-321L1701,-323L1708,-326L1721,-328L1729,-333L1723,-334L1712,-344L1702,-346L1709,-349L1718,-346L1723,-347L1709,-353L1698,-354L1700,-357L1703,-356L1705,-359L1713,-355L1720,-358L1728,-364L1718,-365L1719,-368L1731,-367L1775,-379L1798,-380L1843,-387L1845,-388L1832,-387L1828,-388L1823,-387L1824,-391L1826,-390L1829,-392L1836,-391L1852,-393L1870,-393L1879,-392L1871,-387L1886,-390L1888,-389L1886,-387L1901,-390L1903,-389L1907,-391L1924,-396L1943,-390L1938,-384L1939,-384L1945,-388L1944,-393L1926,-402L1928,-403L1962,-403L1975,-401L1977,-402L1964,-404L1967,-408L1964,-411L1965,-415L1993,-429L2018,-434L2048,-429L2054,-426L2042,-422L2021,-418L2046,-418L2049,-415L2069,-416L2078,-413L2064,-404L2059,-405L2060,-403L2083,-403L2091,-409L2142,-408L2157,-404L2160,-402L2157,-399L2163,-401L2169,-399L2172,-393L2169,-391L2177,-393L2178,-394L2175,-396L2180,-396L2185,-387L2190,-387L2185,-378L2182,-381L2166,-385L2175,-378L2180,-379L2188,-375L2186,-371L2174,-364L2120,-346L2121,-344L2119,-342L2107,-338L2091,-330L2075,-328L2065,-320L2056,-320L2047,-311L2038,-306L2048,-307L2061,-315L2083,-316L2107,-321L2111,-324L2120,-324L2136,-329L2138,-331L2135,-332L2124,-330L2118,-331L2117,-332L2120,-336L2127,-338L2141,-336L2143,-339L2150,-338L2144,-337L2147,-333L2160,-330L2172,-331L2174,-333L2173,-337L2176,-335L2183,-328L2178,-323L2184,-321L2184,-313L2178,-307L2178,-306L2181,-303L2187,-302L2179,-306L2185,-313L2185,-318L2191,-321L2185,-323L2184,-325L2194,-327L2207,-327L2216,-330L2271,-327L2280,-324L2271,-324L2271,-318L2294,-311L2329,-311L2343,-308L2347,-309L2342,-311L2343,-312L2354,-310L2362,-317L2357,-323L2358,-328L2365,-328L2369,-330L2378,-331L2397,-325L2396,-323L2408,-326L2410,-325L2409,-322L2413,-320L2422,-326L2434,-324L2444,-320L2443,-318L2449,-318L2454,-317L2455,-314L2458,-314L2449,-309L2456,-308L2461,-304L2446,-299L2461,-297L2463,-294L2463,-290L2461,-288L2455,-288L2434,-296L2455,-279L2458,-281L2458,-284L2460,-283L2464,-279L2453,-277L2459,-275L2469,-263L2483,-257L2487,-259L2492,-253L2499,-255L2509,-266L2509,-269L2513,-276L2520,-284L2529,-275L2538,-271L2556,-270L2571,-275L2581,-276L2599,-270L2613,-263L2611,-266L2620,-268L2613,-270L2618,-275L2623,-274L2628,-276L2635,-271L2649,-272L2644,-278L2644,-283L2638,-284L2643,-286L2646,-289L2652,-291L2642,-291L2635,-290L2634,-294L2642,-298L2657,-298L2668,-301L2666,-304L2661,-307L2663,-309L2685,-304L2711,-304L2759,-297L2759,-295L2733,-295L2722,-292L2724,-291L2769,-293L2765,-289L2756,-284L2754,-284L2758,-289L2750,-291L2748,-287L2750,-284L2738,-284L2737,-279L2740,-278L2756,-281L2777,-294L2797,-294L2816,-290L2824,-285L2825,-283L2808,-280L2806,-278L2816,-277L2826,-273L2835,-273L2836,-271L2826,-266L2842,-269L2852,-267L2861,-260L2855,-259L2869,-255L2891,-257L2928,-262L2955,-262L2977,-258L2989,-254L2998,-247L3000,-242L2995,-230L2997,-228L3016,-223L3018,-210L3024,-205L3020,-199L3015,-196L3019,-196L3027,-205L3027,-218L3038,-224L3056,-226L3069,-227L3079,-224L3121,-221L3134,-227L3138,-227L3143,-223L3146,-215L3163,-210L3169,-202L3185,-203L3193,-209L3193,-211L3186,-223L3178,-224L3184,-230L3184,-236L3220,-233L3233,-229L3236,-232L3259,-230L3279,-231L3297,-224L3331,-218L3332,-215L3338,-214L3349,-208L-2965,-207ZM297,196L292,196L297,196ZM286,198L291,196L286,198ZM485,467L495,470L489,470L485,467ZM495,464L486,464L480,462L495,464ZM487,460L482,460L482,457L488,458L489,459L487,460ZM755,384L747,383L746,380L748,382L755,384ZM595,56L588,60L586,55L580,53L587,53L590,50L595,52L597,56L595,56ZM603,64L598,62L599,60L602,61L603,64ZM681,651L679,650L679,645L683,640L688,638L686,647L681,651ZM670,663L669,664L668,663L668,660L671,654L670,663ZM666,630L670,626L673,627L666,630ZM641,624L640,625L638,621L641,618L641,624ZM636,621L635,623L633,622L636,619L636,621ZM664,602L668,605L664,606L659,604L664,602ZM650,609L651,607L655,606L650,609ZM647,629L645,629L649,625L650,626L647,629ZM620,608L619,609L619,608L621,605L620,608ZM622,614L622,611L622,614ZM631,603L631,605L626,598L631,600L631,603ZM636,608L634,609L632,606L636,608ZM651,591L649,593L647,591L649,588L646,582L652,583L651,591ZM656,563L660,570L658,569L659,571L657,572L651,569L654,566L650,569L646,566L652,561L656,563ZM626,576L624,577L623,572L626,576ZM644,534L642,535L639,533L642,532L644,534ZM639,546L638,550L636,548L635,550L633,549L633,545L637,546L639,544L639,546ZM628,529L625,530L623,528L625,525L628,526L628,529ZM649,542L643,542L648,539L649,542ZM116,177L112,180L109,180L115,171L117,175L116,177ZM103,144L99,143L100,137L102,138L103,144ZM92,121L82,122L85,117L82,114L86,113L92,117L92,121ZM85,132L87,138L82,140L83,136L79,138L80,135L85,132ZM88,135L86,133L89,130L89,129L93,127L88,135ZM175,13L173,10L174,7L176,8L175,13ZM170,12L173,15L175,14L170,29L170,22L164,19L169,17L168,14L165,13L169,10L170,12ZM137,57L135,58L133,54L137,57ZM119,199L122,200L121,201L116,204L113,201L113,198L117,197L119,199ZM148,46L146,46L147,44L151,44L148,46ZM139,51L144,52L144,54L135,53L136,48L139,49L139,51ZM145,47L144,48L140,43L145,47ZM84,68L82,73L78,75L81,76L80,77L70,84L69,83L73,80L69,78L70,77L69,73L75,73L74,70L84,65L84,68ZM85,91L85,96L93,97L89,103L87,99L82,99L80,95L74,92L81,87L85,91ZM67,86L69,88L67,90L61,88L67,86ZM66,101L63,100L63,94L65,94L66,101ZM18,184L13,182L18,182L18,184ZM544,17L548,19L547,21L545,21L544,24L539,23L538,19L541,20L541,16L544,17ZM529,80L529,82L527,80L529,78L532,79L529,80ZM483,122L481,123L481,122L481,115L493,95L483,122ZM458,155L451,153L452,148L458,152L458,155ZM434,172L433,174L429,173L428,175L424,173L425,165L428,164L433,167L431,170L434,172ZM413,157L406,158L408,154L413,157ZM392,159L399,161L399,164L394,165L387,162L387,157L392,159ZM377,160L372,157L377,160ZM369,159L365,158L365,154L369,159ZM381,162L379,160L385,152L381,162ZM379,135L378,135L378,130L380,133L379,135ZM391,171L386,170L387,168L391,171ZM387,97L384,97L387,95L389,95L387,97ZM339,161L339,158L341,154L340,158L344,159L339,161ZM172,392L172,394L169,388L172,392ZM174,268L171,270L166,268L170,266L174,268ZM279,206L277,208L276,207L279,203L279,206ZM375,471L376,475L371,474L371,472L375,471ZM268,549L261,546L261,544L267,544L268,549ZM218,573L218,575L215,574L215,572L217,569L220,568L221,570L218,573ZM449,653L446,654L445,650L449,653ZM453,416L451,417L446,413L449,410L453,416ZM459,433L452,423L459,433ZM459,443L454,437L459,443ZM447,424L444,418L444,411L447,416L447,424ZM502,473L504,475L497,473L502,473ZM555,587L557,595L553,594L552,591L550,592L554,585L555,587ZM559,602L561,605L558,606L555,601L556,599L559,602ZM556,581L554,582L556,575L556,581ZM557,589L555,585L557,589ZM545,560L546,561L542,559L538,551L541,550L543,551L541,554L543,559L545,560ZM597,644L595,643L596,639L598,643L597,644ZM262,240L264,243L262,243L258,241L262,240ZM582,16L586,18L584,19L585,22L580,19L582,16ZM569,12L567,14L565,10L569,12ZM282,18L282,21L280,20L280,14L282,18Z","hu":"M581,327L583,327L585,331L589,334L592,335L594,339L590,344L584,345L579,350L579,353L573,362L570,371L567,375L566,379L562,383L557,383L555,386L553,385L548,387L537,385L530,390L528,389L525,391L520,392L516,395L505,395L502,392L497,390L489,381L483,376L479,367L475,367L478,364L482,363L481,353L485,352L486,350L485,348L481,346L484,344L487,346L492,345L492,342L494,337L497,338L505,343L522,343L523,337L535,335L537,332L542,334L550,330L552,324L559,323L563,324L569,323L574,329L581,327Z","b":[-11,46,34,61],"W":1000,"H":701},"wo":{"d":"M312,371L319,373L318,375L314,374L311,376L308,375L299,373L293,368L302,371L305,368L307,367L309,367L312,371ZM337,363L340,364L339,365L335,366L334,365L331,366L330,365L337,363ZM695,359L691,359L691,356L696,357L695,359ZM904,334L907,335L912,334L911,341L910,340L908,342L906,342L902,335L902,334L904,334ZM981,334L981,336L983,334L984,336L980,341L981,343L976,344L974,348L970,350L963,349L964,346L974,340L978,334L980,333L981,334ZM985,321L987,324L987,322L989,325L991,326L996,325L994,329L992,329L989,335L987,337L985,335L987,333L986,332L983,330L985,328L985,324L980,316L984,318L985,321ZM964,282L963,282L960,280L956,276L964,282ZM995,268L996,270L993,270L994,268L995,268ZM0,266L996,267L996,266L998,265L1,264L0,266ZM964,261L965,264L963,263L963,260L964,261ZM639,257L640,263L639,264L639,263L638,263L638,267L632,286L631,289L626,291L622,290L620,283L621,279L622,279L624,274L622,268L623,265L629,264L633,260L633,258L634,258L637,253L639,257ZM899,258L900,260L902,259L904,261L907,273L913,277L916,282L919,282L919,285L925,290L925,293L925,296L927,298L925,306L918,320L917,325L912,326L906,329L902,327L903,326L899,328L891,326L888,321L884,319L885,318L884,316L883,318L880,318L883,314L883,312L878,317L876,316L873,311L865,308L850,310L845,312L843,315L833,315L828,318L824,318L820,315L820,314L821,313L821,308L815,293L816,294L815,291L817,293L815,288L817,280L817,283L818,281L824,278L836,275L840,270L840,268L842,265L843,268L844,267L843,266L844,265L845,265L845,263L849,259L853,258L857,261L860,261L859,260L863,255L868,253L868,252L866,251L868,251L876,254L879,253L880,254L878,257L876,261L889,269L891,268L894,262L893,258L895,250L896,249L897,251L899,258ZM950,249L951,250L949,250L948,248L950,249ZM835,248L830,246L833,246L835,248ZM947,247L944,247L944,245L947,247ZM949,246L946,243L949,246ZM846,248L843,248L844,245L847,244L854,243L847,246L846,248ZM827,242L831,244L824,245L827,242ZM841,242L841,244L833,244L833,243L835,242L837,243L841,242ZM944,243L939,240L944,243ZM802,238L807,239L808,237L821,243L818,244L801,241L793,239L795,236L798,236L802,238ZM874,237L873,239L874,235L874,237ZM933,238L931,238L929,234L933,238ZM922,235L917,237L912,235L916,235L917,233L917,235L919,235L921,233L921,231L923,231L922,235ZM853,229L852,230L850,228L853,229ZM862,228L863,230L855,229L856,227L862,228ZM925,232L925,233L923,230L919,227L919,226L923,228L925,232ZM873,223L873,227L876,229L879,226L884,224L902,230L906,235L910,236L911,238L908,238L909,240L913,245L915,245L915,246L919,248L919,249L911,248L906,242L902,241L898,242L898,245L896,246L892,245L889,243L886,242L882,243L885,240L883,234L871,229L869,231L869,229L867,227L871,226L867,226L863,222L868,220L873,223ZM848,215L846,218L844,219L834,219L833,221L836,223L843,221L842,222L841,222L838,225L840,228L842,234L841,235L840,234L841,232L838,233L837,232L838,231L836,229L836,227L834,228L835,235L832,234L832,229L830,227L833,218L836,216L841,217L848,215ZM857,216L857,219L856,218L856,222L854,216L854,214L855,213L857,216ZM794,236L791,236L785,231L776,219L774,214L765,204L771,205L780,213L782,213L788,219L787,221L790,222L791,226L793,226L795,228L794,236ZM827,214L831,217L827,217L826,222L824,223L823,231L822,230L819,231L818,229L815,228L811,229L810,228L806,228L806,224L803,221L803,216L805,214L809,214L809,212L814,211L824,200L827,202L831,204L826,210L828,213L827,214ZM851,196L851,199L851,202L850,199L848,200L849,202L848,204L845,202L844,200L845,199L843,197L839,200L839,199L840,197L843,195L844,196L849,194L848,192L851,193L851,196ZM726,202L723,203L722,200L721,196L723,192L727,198L726,202ZM844,190L842,194L840,192L842,189L843,189L843,190L845,188L844,190ZM829,193L825,196L832,187L832,190L829,193ZM839,186L842,187L839,190L839,186ZM849,185L849,188L847,187L848,190L847,191L845,187L847,187L847,186L845,184L849,185ZM838,183L837,185L834,181L838,183ZM837,167L840,167L840,171L838,175L838,179L844,181L845,184L841,181L841,182L839,181L835,180L836,178L835,178L835,179L834,177L833,173L834,174L835,167L837,167ZM318,168L313,169L313,168L318,168ZM286,169L282,168L286,168L288,169L286,169ZM298,163L306,164L310,167L309,168L304,167L302,170L299,168L295,169L293,167L299,167L298,165L296,164L298,163ZM806,167L804,168L802,167L802,165L808,163L808,164L806,167ZM68,166L67,166L67,162L70,164L68,166ZM279,155L280,156L282,156L290,161L294,162L284,163L286,162L283,161L281,159L273,157L272,156L273,156L264,158L267,155L271,154L279,155ZM285,153L282,150L283,148L285,153ZM837,155L835,158L834,153L837,148L839,149L837,155ZM284,145L281,145L281,144L284,145ZM286,145L286,147L284,143L286,145ZM874,123L873,126L872,125L869,127L868,127L869,124L874,123ZM596,119L592,122L590,121L596,119ZM566,119L573,120L569,121L565,120L566,119ZM543,112L542,116L535,114L535,112L543,112ZM526,103L527,105L527,109L524,110L523,104L526,103ZM892,115L890,121L881,122L877,125L875,124L875,122L864,124L867,126L865,131L863,132L862,131L862,128L859,126L868,120L877,119L880,114L882,116L887,112L890,103L893,103L894,107L894,109L892,112L892,115ZM527,101L526,103L524,100L526,98L527,101ZM900,95L902,96L904,95L904,98L900,98L898,101L893,99L892,102L889,102L888,100L890,97L893,97L894,91L900,95ZM323,88L328,89L325,90L322,89L321,88L322,87L323,88ZM328,81L321,79L325,80L328,81ZM157,83L151,82L147,79L144,79L143,77L151,78L157,83ZM344,77L342,79L344,78L346,79L345,80L351,81L351,83L353,82L354,86L353,88L350,88L349,85L346,87L344,87L346,86L344,85L335,85L337,84L335,83L341,77L345,74L346,74L344,77ZM131,67L134,67L133,70L136,73L130,69L130,67L131,67ZM899,77L902,82L898,81L896,85L899,88L899,90L897,88L895,90L895,76L893,73L894,69L896,68L895,67L896,66L899,77ZM481,72L476,74L472,74L475,71L473,68L479,64L481,64L484,66L481,72ZM535,63L534,65L530,62L534,62L535,63ZM75,59L72,60L70,58L76,57L77,57L75,59ZM492,54L489,57L495,57L491,62L494,62L497,66L499,66L501,70L505,71L503,74L504,75L502,77L492,77L485,79L484,78L491,75L486,74L485,73L488,72L487,71L487,69L491,69L492,68L490,66L487,65L486,62L484,64L484,61L483,60L486,54L492,54ZM40,51L35,50L40,50L40,51ZM280,45L279,46L277,45L278,44L280,45ZM273,43L269,45L267,44L269,42L273,43ZM23,40L31,41L29,42L23,41L23,40ZM263,35L264,36L265,36L277,40L275,41L269,39L262,42L261,40L258,41L260,39L261,34L263,35ZM460,32L459,34L462,36L459,38L448,41L437,39L440,38L433,37L438,36L438,35L432,35L434,33L439,33L443,34L447,33L451,34L455,32L460,32ZM289,31L286,31L285,29L287,28L289,27L291,28L291,30L289,31ZM0,25L14,30L14,32L16,33L15,31L23,31L28,34L21,35L21,38L20,39L11,37L11,36L5,35L3,34L4,33L0,34L2,35L0,37L1000,37L993,38L998,42L998,44L993,44L982,46L973,51L969,49L962,51L961,50L958,51L954,51L950,56L950,57L953,57L953,61L950,62L949,64L950,65L945,67L945,70L940,70L940,73L936,76L932,64L933,60L936,57L940,56L955,47L957,43L953,44L952,46L945,49L943,46L935,47L928,51L931,53L920,54L920,52L916,52L913,53L895,53L875,65L880,66L881,68L884,68L886,67L889,67L893,70L893,72L891,75L889,83L884,89L875,97L871,99L867,98L861,101L860,104L854,108L854,109L857,111L860,116L859,121L851,123L850,116L852,116L850,113L848,113L846,112L848,108L845,107L836,110L839,106L838,104L831,109L828,109L826,110L828,112L830,113L830,114L833,115L836,113L840,114L840,115L836,116L831,121L834,123L839,130L839,132L837,133L839,135L838,140L836,140L830,150L822,155L817,157L816,156L808,159L807,162L805,162L805,159L801,158L794,164L794,166L802,176L804,182L803,187L792,195L791,193L792,191L787,189L785,185L780,184L780,182L778,182L776,193L777,193L779,198L786,204L790,216L788,216L782,212L778,201L774,196L773,197L774,187L770,172L765,175L762,174L762,168L760,164L757,161L754,155L751,155L751,158L747,157L747,158L742,159L742,161L740,163L736,165L728,171L728,173L723,175L722,190L720,190L719,192L720,193L717,194L715,197L713,194L707,178L704,174L702,159L696,161L692,157L693,156L693,155L687,152L684,148L671,149L659,147L658,143L657,143L652,145L643,141L639,135L633,135L636,141L639,144L641,150L642,146L643,147L643,150L644,152L650,151L657,145L657,149L658,151L663,153L666,157L662,162L661,162L660,166L654,170L654,171L646,173L645,175L635,180L627,182L625,184L621,184L618,177L618,172L614,165L609,159L607,153L604,151L598,140L596,140L597,136L594,142L590,135L595,146L599,152L599,154L602,157L604,167L607,169L609,175L620,184L619,186L624,190L642,185L642,189L637,200L633,207L612,227L609,232L608,238L610,239L609,243L612,250L613,261L610,266L604,269L597,275L596,277L599,281L598,287L590,292L591,293L589,300L578,311L572,315L563,315L554,317L551,315L550,311L551,308L542,295L540,281L533,270L533,264L535,257L538,253L538,249L536,245L537,243L533,233L524,222L527,211L526,209L524,206L516,207L512,202L505,202L495,206L487,205L479,207L475,206L465,199L459,189L454,185L454,181L451,178L454,174L455,168L455,163L453,160L453,158L458,150L460,145L465,140L468,140L473,135L473,132L474,128L481,123L484,119L494,120L504,116L523,115L526,114L528,115L528,116L531,116L529,117L530,119L530,121L528,123L529,124L542,129L544,131L553,134L556,132L556,129L560,127L570,131L580,133L586,131L589,132L589,131L594,132L596,131L600,122L600,119L599,117L600,116L596,116L595,117L590,118L588,116L585,116L582,118L577,116L573,112L574,110L573,108L576,106L580,106L581,103L587,104L593,101L598,101L607,104L612,104L616,101L615,99L602,92L606,89L605,88L609,86L597,89L597,91L601,91L601,92L594,95L593,94L593,93L590,92L593,90L592,90L588,89L588,88L585,88L582,93L580,93L577,100L578,102L581,103L580,104L577,104L573,106L572,105L569,104L566,105L568,106L566,107L563,106L565,109L564,110L567,112L567,113L564,113L565,114L563,114L564,117L562,117L560,116L559,112L554,106L554,102L544,97L541,93L540,92L539,93L538,92L539,91L537,91L534,92L535,95L542,101L544,101L544,103L551,106L551,107L547,106L546,107L548,108L547,110L545,113L544,113L545,110L543,107L534,102L529,99L528,96L525,95L518,98L513,97L509,98L508,102L502,104L499,109L500,110L494,116L488,116L485,118L482,115L475,116L475,112L474,110L476,105L474,98L478,96L495,97L496,96L497,90L492,86L488,84L487,82L496,83L495,79L497,81L504,78L505,76L511,74L513,70L520,68L523,69L524,67L523,63L522,60L524,59L529,57L528,59L530,61L527,63L528,66L530,66L530,67L535,66L539,68L549,65L555,66L555,65L559,64L559,60L560,58L563,57L565,59L567,59L568,55L565,55L565,53L578,52L581,51L578,49L564,51L559,49L560,46L558,43L560,42L571,36L570,35L566,34L562,35L559,36L559,38L550,43L548,47L552,50L550,54L547,54L544,62L541,61L539,64L536,64L529,52L523,55L520,56L516,55L514,45L516,43L529,38L541,29L553,23L564,22L568,20L578,19L587,21L583,22L586,24L589,23L612,28L614,30L614,32L611,33L607,34L592,32L597,34L597,38L603,40L603,38L601,37L603,36L610,38L612,37L610,35L617,32L622,34L624,32L621,30L623,28L621,27L628,27L630,29L627,29L627,31L629,32L633,31L634,29L649,26L651,26L649,28L663,26L667,27L670,25L667,24L668,23L676,24L690,28L692,26L689,24L686,24L687,23L685,20L690,17L692,14L702,15L702,16L700,19L702,21L702,25L705,27L698,33L701,33L708,29L707,27L708,25L705,25L704,24L707,21L703,18L708,17L707,15L710,16L709,19L712,19L711,17L715,16L721,16L726,18L724,15L724,12L741,11L739,10L742,8L759,5L769,6L780,4L783,2L790,1L795,2L791,2L797,3L798,4L809,4L817,6L816,8L804,11L814,11L815,13L821,12L842,14L842,12L853,12L857,14L858,16L857,17L865,20L867,17L872,19L889,18L887,16L890,14L915,16L925,20L942,20L944,21L944,23L947,24L966,24L971,26L974,25L972,23L973,22L996,24L0,25ZM636,103L640,106L638,106L636,110L637,114L641,116L650,115L650,110L648,109L648,107L646,107L647,104L652,104L649,101L647,102L647,104L646,99L643,98L640,94L642,94L643,92L647,92L647,88L642,87L636,89L630,94L632,97L632,98L636,103ZM234,25L233,26L223,24L227,22L234,25ZM0,18L1000,20L0,18ZM0,18L7,19L0,20L0,18ZM248,24L248,27L252,25L256,26L255,28L257,30L262,26L262,23L270,23L274,25L274,26L272,28L274,29L274,31L268,33L262,32L257,37L254,39L250,39L248,40L248,42L245,43L241,45L238,48L237,54L241,54L244,59L248,58L264,64L271,64L272,70L274,73L278,75L280,74L282,72L280,67L278,66L283,64L287,60L285,56L282,54L285,51L283,44L295,44L302,47L307,48L308,54L312,56L316,54L321,50L329,59L328,61L341,66L342,68L345,70L345,73L333,78L316,78L310,81L302,88L305,87L309,84L319,81L322,82L319,84L321,89L325,91L329,90L332,87L332,89L334,90L318,97L316,97L316,94L321,92L314,92L314,93L305,96L304,98L303,100L306,102L295,104L300,104L295,105L294,108L292,110L290,108L292,111L289,115L290,113L288,109L288,112L286,112L288,113L290,119L288,121L280,125L274,131L274,135L278,144L277,148L275,148L273,147L270,141L270,137L266,135L264,136L260,134L252,134L251,134L252,137L250,137L245,136L239,136L232,140L230,142L230,147L228,156L233,165L238,168L244,167L248,165L249,160L258,159L259,161L257,164L256,168L255,167L255,173L253,175L264,174L268,176L269,179L267,188L272,194L274,195L279,192L287,195L290,193L290,189L292,188L296,188L301,184L302,185L302,187L300,187L301,190L300,192L301,194L302,194L303,192L302,188L305,187L306,185L311,190L316,189L320,191L321,189L328,189L326,190L327,191L331,193L331,195L336,197L338,200L341,203L350,203L357,207L360,214L361,214L361,216L359,219L360,220L365,220L365,223L367,221L375,224L377,225L376,227L379,226L389,227L397,233L401,234L404,240L402,245L393,256L391,270L386,281L383,284L376,285L368,289L365,292L364,300L351,316L347,318L344,317L338,315L338,316L341,319L341,320L342,322L342,323L340,327L335,328L327,328L327,334L326,335L319,335L320,338L321,338L323,338L324,339L319,342L318,346L313,347L312,349L318,352L317,355L313,356L312,360L308,362L311,366L307,366L303,368L303,371L298,370L292,366L290,356L291,353L294,351L290,350L293,348L293,343L297,344L298,338L296,338L295,341L294,341L297,330L296,324L297,324L302,310L301,300L303,297L305,275L305,271L301,268L289,260L278,240L274,237L275,235L274,233L278,227L278,226L277,227L275,226L275,222L278,217L281,215L282,212L284,212L286,208L285,208L285,200L283,198L283,196L279,194L276,197L278,198L275,199L275,197L268,196L268,194L264,191L264,192L262,191L262,188L256,183L257,183L257,182L254,182L247,180L237,174L232,175L213,168L207,163L206,162L208,159L205,155L197,147L196,145L188,138L186,132L184,131L181,130L181,135L190,144L193,151L196,154L194,155L188,150L188,146L180,141L182,141L183,139L179,136L174,126L171,124L165,122L154,106L154,99L156,91L154,84L158,84L159,87L159,82L146,76L144,74L145,72L141,71L141,69L133,63L133,61L129,59L128,56L120,56L111,52L100,51L91,48L88,49L89,51L79,53L79,49L82,48L82,47L72,52L74,54L72,56L66,58L60,62L42,66L62,57L64,54L58,55L55,53L50,54L50,52L49,51L45,51L41,49L41,48L39,46L43,42L47,42L53,40L51,38L53,37L48,38L42,38L38,37L33,35L43,32L45,32L45,34L51,33L37,27L38,26L47,24L50,22L65,19L71,21L101,22L121,26L127,24L131,24L139,22L141,23L144,21L151,24L154,22L155,24L163,23L180,26L184,27L180,28L195,28L198,30L201,28L198,27L200,26L205,26L210,28L218,29L227,29L226,27L229,26L233,27L233,30L235,28L237,28L238,25L232,22L232,19L236,17L242,19L246,22L243,23L248,24ZM183,14L181,15L188,14L192,16L195,14L197,15L199,18L201,17L199,14L204,14L207,15L210,20L220,22L219,24L215,24L216,25L215,26L206,25L185,27L184,25L177,25L174,23L188,21L172,21L171,20L177,19L168,18L173,15L180,13L183,14ZM210,13L207,15L203,13L210,13ZM288,14L279,15L275,13L277,12L283,12L288,14ZM260,14L262,15L264,13L271,12L276,15L276,17L284,15L294,18L294,19L299,18L311,22L314,25L309,26L320,29L324,31L328,31L327,33L322,37L315,33L311,33L311,35L319,38L320,41L319,43L309,40L316,45L303,42L299,41L300,40L292,37L292,38L284,39L282,38L284,36L295,35L294,34L298,30L297,29L286,26L288,25L281,22L274,23L254,21L251,20L254,19L250,19L249,16L254,13L262,12L260,14ZM221,12L230,12L230,13L228,14L232,15L231,18L224,19L215,15L221,15L218,13L221,12ZM899,13L889,13L895,12L899,13ZM241,15L238,17L235,17L233,13L237,11L249,12L241,15ZM165,19L158,20L150,17L156,12L153,10L173,11L179,13L169,15L165,17L165,19ZM919,8L915,9L906,8L907,7L919,8ZM240,8L238,10L231,9L237,7L240,8ZM903,7L901,9L886,10L880,8L882,6L886,5L903,7ZM226,4L229,5L227,8L223,9L220,8L220,7L215,7L215,5L226,4ZM199,5L201,6L206,6L206,7L205,8L184,10L184,9L189,8L173,8L179,4L197,7L193,4L196,3L198,4L199,5ZM660,20L649,20L648,19L643,18L643,17L646,16L646,15L651,12L649,12L655,9L655,8L684,3L689,3L691,4L662,10L654,16L655,18L660,20ZM237,3L246,3L248,4L247,5L252,7L275,6L278,9L272,10L255,10L243,9L242,6L239,5L230,4L231,2L237,3ZM177,1L177,3L175,4L163,6L159,5L169,1L177,1ZM239,1L232,0L239,1ZM194,1L189,2L185,1L191,0L195,0L194,1ZM569,0L562,2L558,1L559,0L558,-1L564,-1L569,0ZM234,0L227,0L226,-2L235,-1L234,0ZM222,-1L223,0L208,-1L211,-2L207,-3L207,-4L220,-2L222,-1ZM792,-1L776,0L781,-3L784,-4L793,-2L792,-1ZM551,-5L560,-3L553,-2L551,0L549,1L548,3L544,3L538,2L541,1L531,-2L529,-5L547,-6L551,-5ZM310,-14L323,-14L328,-12L312,-10L318,-10L307,-7L302,-5L286,-4L290,-3L288,-3L291,-1L278,2L284,3L276,5L251,4L251,3L256,2L255,0L264,1L256,-1L264,-4L259,-6L268,-6L273,-7L257,-7L246,-11L263,-13L269,-12L271,-14L280,-14L310,-14ZM425,-16L442,-13L413,-11L431,-11L436,-12L439,-10L436,-9L456,-11L465,-10L466,-9L444,-6L451,-6L445,-2L445,1L449,3L440,4L445,5L446,8L443,8L446,10L440,11L443,12L442,13L435,13L438,15L438,16L433,15L431,16L439,18L440,21L435,21L429,18L430,20L427,22L438,22L423,27L412,28L405,32L389,35L387,37L386,41L381,43L382,45L380,50L376,51L371,48L366,48L357,40L355,36L351,33L352,31L350,30L353,27L357,26L359,23L352,25L348,24L349,20L357,21L350,18L345,18L348,15L341,9L337,8L337,7L330,5L310,5L302,3L315,2L296,0L297,-1L317,-4L319,-5L311,-6L327,-9L326,-11L341,-12L353,-11L360,-12L376,-10L370,-12L370,-13L379,-15L425,-16Z","b":[-180,180,-60,78],"W":1000,"H":388}};
/* ===== v1.44 KISOKOS 2: nézetek, szótár, interaktív kártyák, játék, idővonal, térkép, hallgatás, zsebkönyv, heti kártya ===== */
(function(){
"use strict";
function h(tag,cls,txt,par){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function btn(cls,txt,par,fn){var b=h("button",cls,txt,par);b.type="button";if(fn)b.addEventListener("click",fn);return b;}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function nf(x){return String(x).replace(".",",");}
function sv(){try{save(store);}catch(e){}}
function lsGet(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d;}catch(e){return d;}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
var U=false,WSPLIT=/[^a-záéíóöőúüű\d]+/,SSPLIT=/\n+|\.\s+(?=[A-ZÁÉÍÓÖŐÚÜŰ„])/;
try{WSPLIT=new RegExp("[^\\p{L}\\d]+","u");U=true;}catch(e){}
try{SSPLIT=new RegExp("(?<=[.!?…])\\s+|\\n+");}catch(e){}

/* ---------- 1. kártyák: szabálykártyák a tananyagból + parancsnok által jóváhagyott kártyák ---------- */
var RULE_T={"Biztonság":"Biztonsági szabályok","Tűzoltó":"Tűzoltó berendezés","EÜ":"Egészségügy","Üzemeltetés":"Üzemeltetés","Okmányok":"Okmányok","Vezetés":"Vezetés"};
(function(){var G={},order=[];
  BANK.forEach(function(q){if(!RULE_T[q.t]||!q.e)return;var key=q.r||q.t;if(!G[key]){G[key]={t:q.t,r:key,list:[]};order.push(key);}G[key].list.push(q.e.trim());});
  order.forEach(function(key){var g=G[key],n=Math.ceil(g.list.length/6),name=String(g.r).replace(/^\d+\.\s*/,"").replace(/\s*\([^)]*\)\s*$/,"");
    for(var p=0;p<n;p++){var part=g.list.slice(p*6,p*6+6);
      KIS.push({c:"Szabályok",t:name+(n>1?" – "+(p+1)+". rész":""),b:part.map(function(x){return "• "+x;}).join("\n"),src:"Tananyag: "+g.r});}});
})();
var KADD=lsGet("pzhKA",{});
function applyAdds(){for(var i=KIS.length-1;i>=0;i--)if(KIS[i].add)KIS.splice(i,1);
  Object.keys(KADD).sort(function(a,b){return String(KADD[a].at).localeCompare(String(KADD[b].at));}).forEach(function(id){var x=KADD[id];if(x&&x.t&&x.b)KIS.push({c:x.c||"Tudásmorzsa",t:x.t,b:x.b,add:id,by:x.by||""});});
  KMAP=null;MIDX=null;}
var KMAP=null;
function kmap(){if(KMAP)return KMAP;KMAP={};KIS.forEach(function(k){if(!KMAP[k.t])KMAP[k.t]=k;});return KMAP;}
function cardOf(t){return kmap()[String(t||"").replace(/^Tudtad\? · /,"")]||null;}
applyAdds();
if(KISC.indexOf("Szabályok")<0)KISC.splice(KISC.indexOf("Naptár")+1,0,"Szabályok");
if(KISC.indexOf("Kedvencek")<0)KISC.splice(1,0,"Kedvencek");
function favs(){return store.kisFav||(store.kisFav={});}

/* ---------- 2. kapcsolat: kérdés ↔ kártya (kulcsszó-egyezés) ---------- */
var STOP={};("a az és is egy nem hogy van volt mint vagy ezt ezért csak már még meg ami amely akkor után alatt között szerint minden több kell lehet amit ahol mert sem ha de pedig mely mely ezek azok itt ott ilyen olyan mikor milyen mennyi hány kb ki mi mit melyik után előtt pzh 2000 löveg lövegnek lövegben mekkora milyen mennyi melyik hogyan miért mikor között szerint tananyag lehet kell vannak található történik során általános esetén esetben értéke képes rendszer rendszerek szolgál része részei tartozik amikor hány hányas ezért közben alapján alatt óta").split(" ").forEach(function(w){STOP[w]=1;});
function toks(s){var out={};String(s).replace(/[0-9A-Z][0-9A-Z\-]*[0-9][0-9A-Z]*|[A-Z]{2,}[0-9A-Z]*/g,function(m){if(/[A-Z]/.test(m)&&m.length>=2)out["#"+m]=3;return " ";});
  String(s).toLowerCase().split(WSPLIT).forEach(function(w){if(w.length<4||STOP[w]||/^\d+$/.test(w))return;var st=w.slice(0,6);if(STOP[st])return;out[st]=Math.max(out[st]||0,1);});return out;}
var MIDX=null;
function midx(){if(MIDX)return MIDX;var df={},docs=[];KIS.forEach(function(k){if(k.c==="Naptár"||k.c==="Poén")return;var t=toks(k.t),b=toks(k.b),v={};
    for(var x in b)v[x]=b[x];for(x in t)v[x]=(v[x]||0)+2*t[x];docs.push({k:k,v:v});for(x in v)df[x]=(df[x]||0)+1;});
  var N=docs.length;MIDX={docs:docs,idf:function(x){return Math.log(1+N/(df[x]||N));}};return MIDX;}
function related(text,n,min,flt){var I=midx(),q=toks(text),res=[];
  I.docs.forEach(function(d){if(flt&&!flt(d.k))return;var s=0,m=0,c=0;for(var x in q)if(d.v[x]){s+=q[x]*d.v[x]*I.idf(x);m++;if(x.charAt(0)==="#"&&x!=="#NATO"&&x!=="#GPS")c++;}if(s>0&&(m>=2||c))res.push({k:d.k,s:s});});
  res.sort(function(a,b){return b.s-a.s;});var seen={};return res.filter(function(r){if(seen[r.k.t])return false;seen[r.k.t]=1;return r.s>=(min||6);}).slice(0,n||2).map(function(r){return r.k;});}
window.k2Related=related;var K2_MIN=10;
/* a kvíz magyarázatához: „Bővebben a Kisokosban” */
window.k2Link=function(ex,q){try{if(!ex||!q)return;var old=ex.querySelector(".k2rel");if(old)old.remove();
  var r=related(q.q+" "+(q.e||"")+" "+(q.o?q.o[q.a]:"")+" "+q.t,2,K2_MIN,function(k){return k.c!=="Szabályok"||!!RULE_T[q.t];});if(!r.length)return;
  var box=h("div","k2rel",null,ex);h("span","k","📖 Bővebben a Kisokosban",box);
  r.forEach(function(k){btn("k2rl",k.t,box,function(){openCard(k.t,k.b,k.c+" · Kisokos");kisRd()[k.t]=1;sv();});});}catch(e){}};

/* ---------- 3. szótár: koppintható rövidítések a kártyák szövegében ---------- */
var GL=K2_GLOSS.map(function(g){var re=null;try{re=new RegExp("("+g[1]+")",U?"u":"");}catch(e){}return {t:g[0],re:re,d:g[2]};});
function glossify(node,text){node.textContent="";var parts=[{s:text}],used={};
  GL.forEach(function(g){if(!g.re)return;for(var i=0;i<parts.length;i++){var p=parts[i];if(p.g||used[g.t])continue;var m=g.re.exec(p.s);if(!m||!m[0])continue;
      var a=p.s.slice(0,m.index),b=p.s.slice(m.index+m[0].length);parts.splice(i,1,{s:a},{s:m[0],g:g},{s:b});used[g.t]=1;break;}});
  parts.forEach(function(p){if(!p.s)return;if(!p.g){node.appendChild(document.createTextNode(p.s));return;}
    var b=btn("glt",p.s,node,function(e){e.stopPropagation();glShow(p.g,b);});b.setAttribute("aria-label",p.s+" – magyarázat");});}
function glShow(g,anchor){var pop=$("glPop");pop.innerHTML="";h("b",null,g.t,pop);h("span",null,g.d,pop);btn("ibtn glx","✕",pop,function(){pop.classList.add("hide");});
  pop.classList.remove("hide");var card=pop.parentNode,r=anchor.getBoundingClientRect(),c=card.getBoundingClientRect();
  pop.style.top=(r.bottom-c.top+card.scrollTop+6)+"px";store.glSeen=store.glSeen||{};store.glSeen[g.t]=1;sv();}

/* ---------- 4. interaktív kártyák (egyszerűsített, szemléltető modellek) ---------- */
var G0=9.81,VMAX=Math.sqrt(30000*G0);
function svgBox(par,w,hh){var s=document.createElementNS(SVGNS,"svg");s.setAttribute("viewBox","0 0 "+w+" "+hh);s.setAttribute("class","kwsvg");s.setAttribute("role","img");par.appendChild(s);return s;}
function slider(par,label,min,max,step,val,fmtf,fn){var row=h("label","kwrow",null,par),l=h("span",null,label,row),o=h("b",null,"",row),i=h("input",null,null,row);
  i.type="range";i.min=min;i.max=max;i.step=step;i.value=val;function u(){o.textContent=fmtf(+i.value);fn(+i.value);}i.addEventListener("input",u);setTimeout(u,0);return i;}
function note(par,t){h("p","kwnote",t,par);}
function clear(s){while(s.firstChild)s.removeChild(s.firstChild);}
var WIDGETS={
 "Két szög, ugyanaz a távolság":function(box){var s=svgBox(box,320,170),out=h("p","kwout",null,box);
  slider(box,"Távolság",4,30,0.5,18,function(v){return nf(v)+" km";},function(km){clear(s);var R=km*1000,x0=14,y0=150,sc=290/30000;
    el("line",{x1:x0,y1:y0,x2:310,y2:y0,stroke:"var(--line)","stroke-width":2},s);
    var a1=0.5*Math.asin(Math.min(1,R*G0/(VMAX*VMAX))),a2=Math.PI/2-a1,res=[];
    [[a1,"var(--gold)"],[a2,"var(--ok)"]].forEach(function(z){var a=z[0],T=2*VMAX*Math.sin(a)/G0,d="",mx=0;
      for(var i=0;i<=40;i++){var t=T*i/40,x=VMAX*Math.cos(a)*t,y=VMAX*Math.sin(a)*t-G0*t*t/2;mx=Math.max(mx,y);d+=(i?"L":"M")+(x0+x*sc).toFixed(1)+","+(y0-y*sc*0.9).toFixed(1);}
      el("path",{d:d,fill:"none",stroke:z[1],"stroke-width":2.5},s);res.push({a:a,T:T,h:mx});});
    el("circle",{cx:x0+R*sc,cy:y0,r:4,fill:"var(--bad)"},s);
    out.textContent="Alsó szögcsoport: "+nf((res[0].a*180/Math.PI).toFixed(1))+"° ("+Math.round(res[0].a/(2*Math.PI)*6400)+" vonás), repülési idő ≈ "+Math.round(res[0].T)+" mp. Felső szögcsoport: "+nf((res[1].a*180/Math.PI).toFixed(1))+"° ("+Math.round(res[1].a/(2*Math.PI)*6400)+" vonás), ≈ "+Math.round(res[1].T)+" mp, csúcsmagasság ≈ "+nf((res[1].h/1000).toFixed(1))+" km.";});
  note(box,"Szemléltető modell légellenállás nélkül, 30 km-es legnagyobb lőtávolsággal. A valós lőelemeket a tűzvezető rendszer számolja.");},
 "Vonás: a tüzér szögmértéke":function(box){var s=svgBox(box,320,150),out=h("p","kwout",null,box),st={d:10,m:5};
  function draw(){clear(s);var a=st.m/6400*2*Math.PI,exact=st.d*1000*Math.tan(a),L=290,ang=Math.min(a*8,0.6);
   el("line",{x1:15,y1:120,x2:15+L,y2:120,stroke:"var(--gold)","stroke-width":2},s);
   el("line",{x1:15,y1:120,x2:15+L*Math.cos(ang),y2:120-L*Math.sin(ang),stroke:"var(--bad)","stroke-width":2,"stroke-dasharray":"5 4"},s);
   el("text",{x:20,y:142,fill:"var(--muted)","font-size":11},s,"löveg");el("text",{x:250,y:142,fill:"var(--muted)","font-size":11},s,nf(st.d)+" km");
   el("text",{x:150,y:40,fill:"var(--muted)","font-size":10},s,"(a szög a láthatóság kedvéért nagyítva)");
   out.textContent=st.m+" vonás hiba "+nf(st.d)+" km-en ≈ "+Math.round(exact)+" m oldaleltérés (közelítés: "+nf(st.d)+" × "+st.m+" = "+Math.round(st.d*st.m)+" m).";}
  slider(box,"Távolság",1,40,1,10,function(v){return v+" km";},function(v){st.d=v;draw();});
  slider(box,"Szöghiba",1,20,1,5,function(v){return v+" vonás";},function(v){st.m=v;draw();});
  note(box,"Ökölszabály: 1 vonás ≈ 1 m oldaleltérés 1 km-en. A teljes kör 6400 vonás.");},
 "Meleg töltet messzebbre lő":function(box){var s=svgBox(box,320,90),out=h("p","kwout",null,box);
  slider(box,"Töltethőmérséklet",-30,50,1,21,function(v){return v+" °C";},function(T){clear(s);var dv=0.001*(T-21),dR=30000*((1+dv)*(1+dv)-1);
   el("line",{x1:10,y1:60,x2:310,y2:60,stroke:"var(--line)","stroke-width":2},s);
   var x=160+dR/2000*140;el("line",{x1:160,y1:45,x2:160,y2:75,stroke:"var(--muted)","stroke-width":1,"stroke-dasharray":"3 3"},s);
   el("text",{x:132,y:88,fill:"var(--muted)","font-size":10},s,"21 °C-on");
   el("circle",{cx:Math.max(12,Math.min(308,x)),cy:60,r:6,fill:T>21?"var(--bad)":"var(--ok)"},s);
   out.textContent=(T===21?"Alapállapot: 30 km.":"Kb. "+(dR>0?"+":"−")+Math.abs(Math.round(dR))+" m egy 30 km-es lövésnél ("+(dv>0?"+":"−")+nf(Math.abs(dv*100).toFixed(1))+" % kezdősebesség).");});
  note(box,"Szemléltető modell: kb. 0,1 % kezdősebesség-változás °C-onként, légellenállás nélkül. A valós korrekciót a lőtáblázat és a tűzvezetés adja.");},
 "A szórási ellipszis":function(box){var s=svgBox(box,320,200),out=h("p","kwout",null,box),st={d:20};
  function gauss(){var u=1-Math.random(),v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v);}
  function fire(){clear(s);var sr=st.d*4,sd=st.d*1.3,sc=60/(sr*2.2),cx=160,cy=100,inn=0;
   el("ellipse",{cx:cx,cy:cy,rx:sd*2*sc,ry:sr*2*sc,fill:"none",stroke:"var(--gold)","stroke-width":1.5,"stroke-dasharray":"4 3"},s);
   el("line",{x1:cx,y1:10,x2:cx,y2:190,stroke:"var(--line)"},s);el("line",{x1:20,y1:cy,x2:300,y2:cy,stroke:"var(--line)"},s);
   el("text",{x:cx+4,y:20,fill:"var(--muted)","font-size":10},s,"távolság ↑");
   for(var i=0;i<20;i++){var x=gauss()*sd,y=gauss()*sr;if((x*x)/(4*sd*sd)+(y*y)/(4*sr*sr)<=1)inn++;el("circle",{cx:cx+x*sc,cy:cy-y*sc,r:3.2,fill:"var(--bad)",opacity:.85},s);}
   out.textContent="20 lövés "+st.d+" km-en: "+inn+" esett a szaggatott ellipszisen belül. Az ellipszis távolságban kb. "+Math.round(sr*4)+" m, oldalban kb. "+Math.round(sd*4)+" m.";}
  slider(box,"Távolság",5,40,1,20,function(v){return v+" km";},function(v){st.d=v;fire();});
  btn("btn small","Új sorozat (20 lövés)",box,fire);
  note(box,"Szemléltető modell, véletlen becsapódásokkal. A valós szórási értékeket a lőtáblázat tartalmazza.");},
 "L52: milyen hosszú a cső?":function(box){var s=svgBox(box,320,130),out=h("p","kwout",null,box);
  slider(box,"Kaliberhossz",20,60,1,52,function(v){return "L"+v;},function(L){clear(s);var sc=280/9.3;
   [[39,"L39",30],[L,"L"+L,70]].forEach(function(z){var m=155*z[0]/1000;el("rect",{x:20,y:z[2],width:m*sc,height:10,rx:3,fill:z[0]===52?"var(--gold)":"var(--sil)"},s);
     el("text",{x:22,y:z[2]-4,fill:"var(--muted)","font-size":11},s,z[1]+" = "+nf(m.toFixed(2))+" m");});
   el("rect",{x:290,y:58,width:5,height:1.8*sc,fill:"var(--ok)"},s);el("text",{x:262,y:52,fill:"var(--muted)","font-size":10},s,"1,8 m");
   out.textContent="155 mm × "+L+" = "+nf((155*L/1000).toFixed(2))+" m. A PzH 2000 L52-es csöve a tananyag szerint 8060 mm.";});
  note(box,"A zöld oszlop egy 1,8 m magas ember a méretarányhoz.");},
 "Repülési idő":function(box){var out=h("p","kwout",null,box),st={d:20,v:30};
  function u(){var a=0.5*Math.asin(Math.min(1,st.d*1000*G0/(VMAX*VMAX))),T=2*VMAX*Math.sin(a)/G0*1.35,m=st.v/3.6*T;
   out.textContent="Repülési idő ≈ "+Math.round(T)+" mp. Ennyi idő alatt egy "+st.v+" km/h-val haladó jármű ≈ "+Math.round(m)+" m-t tesz meg.";}
  slider(box,"Távolság",5,30,1,20,function(v){return v+" km";},function(v){st.d=v;u();});
  slider(box,"Cél sebessége",5,70,5,30,function(v){return v+" km/h";},function(v){st.v=v;u();});
  note(box,"Szemléltető becslés (alsó szögcsoport, légellenállással megnyújtott idő). Ezért nehéz mozgó célra lőni irányított lövedék nélkül.");}
};
function k2W(key){var w=$("cmW");w.innerHTML="";w.classList.add("hide");if(!WIDGETS[key])return;w.classList.remove("hide");h("span","k","▶ Próbáld ki",w);try{WIDGETS[key](w);}catch(e){w.classList.add("hide");}}

/* ---------- 5. kártya-modal bővítése: szótár, kedvenc, felolvasás, interaktív rész, gyorsteszt ---------- */
var _openCard=openCard;
openCard=function(t,b,ref){_openCard(t,b,ref);try{enhance(t,b);}catch(e){}};
window.openCard=openCard;
function enhance(t,b){var k=cardOf(t),key=k?k.t:null;$("glPop").classList.add("hide");glossify($("cmB"),b);
  if(k&&k.src&&!/Tananyag/.test($("cmR").textContent))$("cmR").textContent+=" · "+k.src;
  if(k&&k.by)$("cmR").textContent+=" · Beküldte: "+k.by;
  k2W(key);var tl=$("cmTools");tl.innerHTML="";
  if(k){var on=!!favs()[key],f=btn("cmt"+(on?" on":""),on?"★ Kedvenc":"☆ Kedvencekhez",tl,function(){var F=favs();if(F[key])delete F[key];else F[key]=1;sv();var o=!!F[key];f.classList.toggle("on",o);f.textContent=o?"★ Kedvenc":"☆ Kedvencekhez";});
    if(!kisRd()[key]){store.kisNew=(store.kisNew||0)+1;var R=store.kisRecent||(store.kisRecent=[]);if(R.indexOf(key)<0)R.push(key);store.kisRecent=R.slice(-12);sv();}}
  if(window.speechSynthesis)btn("cmt","🔊 Felolvasás",tl,function(){LS.stop();say([t.replace(/^Tudtad\? · /,""),b]);});
  if((store.kisNew||0)>=5&&(store.kisRecent||[]).length>=3)btn("cmt hot","✎ Gyorsteszt: 3 kérdés az utoljára olvasottakból",tl,function(){$("cardModal").classList.add("hide");miniTest();});}
var _closeCard=closeCard;closeCard=function(){LS.stopIfCard();_closeCard();};
$("cmClose").removeEventListener("click",_closeCard);$("cmClose").addEventListener("click",closeCard);

/* ---------- felolvasás (mondatonként, hogy hosszú szöveg se akadjon meg) ---------- */
function huVoice(){try{return (speechSynthesis.getVoices()||[]).filter(function(x){return /^hu/i.test(x.lang);})[0]||null;}catch(e){return null;}}
function say(texts,done,rate){try{speechSynthesis.cancel();}catch(e){}if(!window.speechSynthesis){if(done)done();return;}
  var parts=[];texts.forEach(function(t){String(t).replace(/•/g,"").split(SSPLIT).forEach(function(p){p=(p||"").trim();if(p)parts.push(p);});});
  var i=0,v=huVoice(),gen=say.gen=(say.gen||0)+1;function nx(){if(gen!==say.gen)return;if(i>=parts.length){if(done)done();return;}var u=new SpeechSynthesisUtterance(parts[i++]);u.lang="hu-HU";if(v)u.voice=v;u.rate=rate||1;u.pitch=0.9;
    u.onend=function(){setTimeout(nx,120);};u.onerror=function(){if(gen===say.gen&&done)done();};speechSynthesis.speak(u);}nx();}

/* ---------- 6. Kisokos oldal: nézetek ---------- */
var VIEWS=[["cards","Kártyák"],["col","Gyűjtemény"],["play","Játék"],["int","Interaktív"],["gl","Szótár"],["num","Számok"],["time","Idővonal"],["map","Térkép"],["listen","Hallgatás"],["book","Zsebkönyv"]];
var kv=store.kisView||"cards";
function renderViews(){var v=$("kisViews");v.innerHTML="";VIEWS.forEach(function(x){var b=btn("tab"+(x[0]===kv?" on":""),x[1],v,function(){kv=x[0];store.kisView=kv;sv();renderKis();});b.setAttribute("role","tab");b.setAttribute("aria-selected",String(x[0]===kv));});}
var _renderKis=renderKis;
renderKis=function(){renderViews();renderWeek();VIEWS.forEach(function(x){var n=$("kv"+x[0]);if(n)n.classList.toggle("hide",x[0]!==kv);});
  if(kv==="cards")renderCards();else if(VR[kv])VR[kv]($("kv"+kv));};
window.renderKis=renderKis;window.k2View=function(v){kv=v;store.kisView=v;if(curSec()!=="kis")show("kis");renderKis();};
function renderCards(){var f=$("kisFilters"),rd=kisRd(),F=favs();f.innerHTML="";
  KISC.forEach(function(c){var n=c==="Mind"?KIS.length:c==="Kedvencek"?Object.keys(F).filter(function(t){return kmap()[t];}).length:KIS.filter(function(k){return k.c===c;}).length;
    if(c==="Kedvencek"&&!n&&kisF!=="Kedvencek")return;var b=btn("tab"+(c===kisF?" on":""),c==="Kedvencek"?"★ Kedvencek":c,f,function(){kisF=c;renderKis();});var sm=h("small",null,String(n),b);});
  var q=($("kisQ").value||"").trim().toLowerCase(),un=$("kisUnread").checked;
  kisList=KIS.filter(function(k){return (kisF==="Mind"||(kisF==="Kedvencek"?F[k.t]:k.c===kisF))&&(!un||!rd[k.t])&&(!q||(k.t+" "+k.b+" "+k.c).toLowerCase().indexOf(q)>=0);});
  var g=$("kisGrid");g.innerHTML="";
  if(!kisList.length)h("p","sub",un?"Ebben a szűrésben mindent elolvastál.":"Nincs találat.",g);
  var frag=document.createDocumentFragment(),lim=Math.min(kisList.length,K2.lim||60);
  kisList.slice(0,lim).forEach(function(k,i){var a=btn("panel kcard"+(rd[k.t]?" read":"")+(k.c==="Legenda"?" rare":"")+(WIDGETS[k.t]?" inter":""),null,frag,function(){openKis(i);});
    var kk=h("span","k",k.c,a);if(k.c==="Legenda")h("span","rr","★ ritka",kk);if(WIDGETS[k.t])h("span","ri","▶ interaktív",kk);if(F[k.t])h("span","rf","★",kk);if(rd[k.t])h("span","rd","✓ olvasva",kk);
    h("h3",null,k.t,a);h("p",null,k.b,a);});
  g.appendChild(frag);
  if(kisList.length>lim)btn("btn ghost kmore","Még "+Math.min(60,kisList.length-lim)+" kártya ("+(kisList.length-lim)+" van hátra)",g,function(){K2.lim=lim+60;renderCards();});
  $("kisProg").textContent="Olvasva: "+Object.keys(rd).filter(function(t){return kmap()[t];}).length+" / "+KIS.length;}
var K2={lim:60};
$("kisQ").addEventListener("input",function(){K2.lim=60;});
var VR={};

/* Gyűjtemény */
VR.col=function(n){n.innerHTML="";var rd=kisRd();
  var top=h("div","kcolhead",null,n),tot=KIS.filter(function(k){return rd[k.t];}).length;
  h("b",null,tot+" / "+KIS.length+" kártya",top);var bar=h("div","kbar",null,top);h("i",null,null,bar).style.width=Math.round(tot/KIS.length*100)+"%";
  var g=h("div","kcol",null,n);
  KISC.forEach(function(c){if(c==="Mind"||c==="Kedvencek")return;var L=KIS.filter(function(k){return k.c===c;});if(!L.length)return;var r=L.filter(function(k){return rd[k.t];}).length,full=r===L.length;
    var t=btn("kct"+(full?" full":"")+(c==="Legenda"?" rare":""),null,g,function(){kv="cards";kisF=c;$("kisUnread").checked=!full;store.kisView=kv;renderKis();});
    h("span","k",full?"✓ teljes":c==="Legenda"?"★ ritka sorozat":"gyűjtés",t);h("b",null,c,t);h("small",null,r+" / "+L.length,t);var b2=h("div","kbar",null,t);h("i",null,null,b2).style.width=Math.round(r/L.length*100)+"%";});
  /* saját gyenge témakör → ajánlott kártyák */
  var T=store.topics||{},w=Object.keys(T).map(function(k){var x=T[k],n2=(x.ok||0)+(x.bad||0);return {t:k,n:n2,r:n2?(x.bad||0)/n2:0};}).filter(function(x){return x.n>=4&&x.r>0;}).sort(function(a,b){return b.r-a.r;}).slice(0,2);
  if(w.length){h("h3",null,"Neked ajánlott",n);h("p","sub","A kvízben ezekben a témakörökben hibázol a legtöbbet. Ezek a kártyák segítenek:",n);
    w.forEach(function(x){var qs=BANK.filter(function(q){return q.t===x.t;}).map(function(q){return q.q+" "+q.e;}).join(" ");var rel=related(x.t+" "+qs,4,4);
      var box=h("div","krec",null,n);h("b",null,x.t+" · "+Math.round(x.r*100)+"% hibás",box);
      if(!rel.length)h("small","sub","Ehhez a témakörhöz nincs külön kártya – a Szabályok és a Technika témakör segíthet.",box);
      rel.forEach(function(k){btn("k2rl",k.t,box,function(){openCard(k.t,k.b,k.c);kisRd()[k.t]=1;sv();});});});}
  /* gyakori hibák: a Hibáim lista tanulságai */
  var mi=[];try{mi=missIdx();}catch(e){}
  h("h3",null,"Gyakori hibáid és tanulságaik",n);
  if(!mi.length)h("p","sub","Még nincs elrontott kérdésed a Hibáim listában. Ha hibázol a kvízben, itt látod a helyes választ és a hozzá tartozó kártyát.",n);
  mi.slice(0,8).forEach(function(i){var q=BANK[i],d=h("div","krec",null,n);h("b",null,q.q,d);h("small","ok","✓ "+q.o[q.a],d);if(q.e)h("small",null,q.e,d);
    related(q.q+" "+q.e,1,7).forEach(function(k){btn("k2rl","📖 "+k.t,d,function(){openCard(k.t,k.b,k.c);kisRd()[k.t]=1;sv();});});});
  h("h3",null,"Kisokos-jelvények",n);var bg=h("div","badges",null,n);
  BADGES.filter(function(b){return /^kis|^tf|^kmt|^gl/.test(b[0]);}).forEach(function(b){var on=false;try{on=!!b[3]();}catch(e){}var d=h("div","badge"+(on?" on":""),null,bg);h("b",null,(on?"✓ ":"")+b[1],d);h("small",null,b[2],d);});};

/* Szótár */
VR.gl=function(n){if(n.dataset.ok)return;n.dataset.ok=1;n.innerHTML="";h("p","sub","Rövidítések és szakkifejezések. A kártyák szövegében is koppinthatók: a pontozott aláhúzás jelzi őket.",n);
  var i=h("input","kfind",null,n);i.type="search";i.placeholder="Keresés a szótárban…";var L=h("dl","kgl",null,n);
  function r(){var q=i.value.trim().toLowerCase();L.innerHTML="";K2_GLOSS.slice().sort(function(a,b){return a[0].localeCompare(b[0],"hu");}).forEach(function(g){if(q&&(g[0]+" "+g[2]).toLowerCase().indexOf(q)<0)return;var d=h("div",null,null,L);h("dt",null,g[0],d);h("dd",null,g[2],d);});
    if(!L.childNodes.length)h("p","sub","Nincs találat.",L);}
  i.addEventListener("input",r);r();};

/* Számok */
VR.num=function(n){if(n.dataset.ok)return;n.dataset.ok=1;n.innerHTML="";h("p","sub","A PzH 2000 legfontosabb adatai a tananyagból, ugyanazok, mint a HTD adatpróbában.",n);
  var i=h("input","kfind",null,n);i.type="search";i.placeholder="Keresés (pl. tömeg, nyomás, lőtávolság)…";var box=h("div","knum",null,n);
  btn("btn ghost small","Gyakorlás: HTD adatpróba ›",n,function(){go("htd");});
  function r(){var q=i.value.trim().toLowerCase(),G={},ord=[];box.innerHTML="";
    HTD_DATA.forEach(function(x){if(q&&(x[0]+" "+x[1]).toLowerCase().indexOf(q)<0)return;if(!G[x[0]]){G[x[0]]=[];ord.push(x[0]);}G[x[0]].push(x);});
    ord.forEach(function(g){var t=h("table","ktab",null,box);var cap=h("caption",null,g,t);G[g].forEach(function(x){var tr=h("tr",null,null,t);h("th",null,x[1].replace(/\?$/,""),tr);h("td",null,x[2].map(function(v){return Number(v).toLocaleString("hu-HU");}).join(" / ")+(x[3]?" "+x[3]:""),tr);});});
    if(!ord.length)h("p","sub","Nincs találat.",box);}
  i.addEventListener("input",r);r();};

/* Interaktív */
VR.int=function(n){n.innerHTML="";h("p","sub","Kártyák, amelyeken csúszkával kipróbálhatod, mi történik. Egyszerűsített, szemléltető modellek.",n);var g=h("div","kgrid",null,n);
  Object.keys(WIDGETS).forEach(function(t){var k=kmap()[t];if(!k)return;var a=btn("panel kcard inter",null,g,function(){openCard(k.t,k.b,k.c+" · interaktív");kisRd()[k.t]=1;sv();});h("span","k","▶ "+k.c,a);h("h3",null,k.t,a);h("p",null,k.b,a);});};

/* Idővonal */
var YRE=/(?:^|[^\dA-Za-z\-])(1[2-9]\d\d|20[0-4]\d)(?![\d,]|\s?(?:m|km|kg|mm|db|t|l|fő|lövés)\b)/;function yearOf(k){var m=YRE.exec(k.t)||YRE.exec(k.b.slice(0,140));return m?+m[1]:null;}
var TL_C={"Történelem":1,"PzH-történet":1,"Legenda":1,"Magyar vonatkozás":1,"Rekord":1,"Naptár":1,"Jövő":1,"Lőszer":1,"Technika":1};
var tlF="Mind";
VR.time=function(n){n.innerHTML="";var fs=h("div","tabs ksub",null,n);
  ["Mind","Magyar vonatkozás","PzH-történet","Történelem","Legenda","Naptár nélkül"].forEach(function(c){btn("tab"+(c===tlF?" on":""),c,fs,function(){tlF=c;VR.time(n);});});
  var L=KIS.filter(function(k){return TL_C[k.c];}).map(function(k){return {k:k,y:yearOf(k)};}).filter(function(x){return x.y&&(tlF==="Mind"||(tlF==="Naptár nélkül"?x.k.c!=="Naptár":x.k.c===tlF||(tlF==="Magyar vonatkozás"&&/magyar|Magyar|Buda|Komárom|Tata/.test(x.k.t+x.k.b.slice(0,160)))));});
  L.sort(function(a,b){return a.y-b.y;});var tl=h("ol","ktl",null,n),cen=null,rd=kisRd();
  L.forEach(function(x){var c=Math.floor(x.y/100)+1;if(c!==cen){cen=c;h("li","ktlc",c+". század",tl);}
    var li=h("li",null,null,tl),b=btn("ktli"+(rd[x.k.t]?" read":""),null,li,function(){openCard(x.k.t,x.k.b,x.k.c+" · "+x.y);kisRd()[x.k.t]=1;sv();b.classList.add("read");});
    h("b",null,String(x.y),b);h("span",null,x.k.t.replace(/^[^·]*· /,""),b);h("small",null,x.k.c,b);});
  if(!L.length)h("p","sub","Nincs évszámos kártya ebben a szűrésben.",n);};

/* Térkép */
var mapV="eu",mapSel=null;
function mapHits(){if(mapHits.c)return mapHits.c;mapHits.c=K2_PLACES.map(function(p){var re=new RegExp(p[3]);return {p:p,ks:KIS.filter(function(k){return re.test(k.t+" "+k.b);})};}).filter(function(x){return x.ks.length;});return mapHits.c;}
VR.map=function(n){n.innerHTML="";var fs=h("div","tabs ksub",null,n);[["eu","Európa"],["wo","Világ"]].forEach(function(x){btn("tab"+(x[0]===mapV?" on":""),x[0]==="eu"?"Európa":"Világ",fs,function(){mapV=x[0];VR.map(n);});});
  var M=K2_MAP[mapV],b=M.b,s=svgBox(n,M.W,M.H);s.classList.add("kmap");
  el("rect",{x:0,y:0,width:M.W,height:M.H,fill:"var(--panel2)"},s);el("path",{d:M.d,fill:"var(--cut2)",stroke:"var(--line)","stroke-width":1},s);
  if(M.hu)el("path",{d:M.hu,fill:"color-mix(in srgb,var(--gold) 35%,var(--cut2))",stroke:"var(--gold)","stroke-width":1.2},s);
  var list=h("div","kmaplist",null,n);
  function pick(x){mapSel=x.p[0];list.innerHTML="";h("h3",null,"📍 "+x.p[0]+" · "+x.ks.length+" kártya",list);x.ks.forEach(function(k){btn("k2rl",k.t,list,function(){openCard(k.t,k.b,k.c+" · "+x.p[0]);kisRd()[k.t]=1;sv();});});
    Array.prototype.forEach.call(s.querySelectorAll(".kpin"),function(c){c.classList.toggle("on",c.dataset.n===mapSel);});}
  var pts=mapHits().filter(function(x){return x.p[2]>=b[0]&&x.p[2]<=b[1]&&x.p[1]>=b[2]&&x.p[1]<=b[3];});
  var zk=M.W/Math.max(280,Math.min(900,(n.clientWidth||600)));pts.sort(function(p1,p2){return p2.ks.length-p1.ks.length;});
  pts.forEach(function(x){var X=(x.p[2]-b[0])/(b[1]-b[0])*M.W,Y=(b[3]-x.p[1])/(b[3]-b[2])*M.H,r=Math.min(13,7+x.ks.length*0.8)*zk;
    var g=el("g",{"class":"kpin","data-n":x.p[0],tabindex:0,role:"button","aria-label":x.p[0]+", "+x.ks.length+" kártya"},s);
    el("circle",{cx:X,cy:Y,r:r,fill:"var(--gold)",opacity:.85,stroke:"var(--bg)","stroke-width":2},g);
    el("text",{x:X,y:Y+4*zk,"text-anchor":"middle","font-size":11*zk,"font-weight":700,fill:"var(--gold-ink)","pointer-events":"none"},g,String(x.ks.length));
    g.addEventListener("click",function(){pick(x);});g.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();pick(x);}});});
  h("p","sub",mapV==="eu"?"Koppints egy pontra: a szám a helyszínhez kapcsolódó kártyák száma. Magyarország kiemelve.":"A világtérképen az Európán kívüli helyszínek is látszanak.",list);
  var ch=h("div","kwchips kplaces",null,n);pts.slice().sort(function(p1,p2){return p1.p[0].localeCompare(p2.p[0],"hu");}).forEach(function(x){btn("",x.p[0]+" · "+x.ks.length,ch,function(){pick(x);list.scrollIntoView({behavior:"smooth",block:"nearest"});});});
  var cur=pts.filter(function(x){return x.p[0]===mapSel;})[0];if(cur)pick(cur);};

/* Hallgatás */
var LS={on:false,i:0,list:[],c:"Tudásmorzsa",rate:1,wl:null,card:false,
  stop:function(){LS.on=false;try{speechSynthesis.cancel();}catch(e){}LS.wake(false);LS.ui();},
  stopIfCard:function(){if(!LS.on)try{speechSynthesis.cancel();}catch(e){}},
  wake:function(on){try{if(on&&navigator.wakeLock&&!LS.wl)navigator.wakeLock.request("screen").then(function(w){LS.wl=w;}).catch(function(){});if(!on&&LS.wl){LS.wl.release();LS.wl=null;}}catch(e){}},
  play:function(){if(!window.speechSynthesis){toast("Ezen a készüléken nincs felolvasás.");return;}LS.on=true;LS.wake(true);LS.next(0);},
  next:function(d){if(!LS.on)return;LS.i=Math.max(0,Math.min(LS.list.length-1,LS.i+d));var k=LS.list[LS.i];if(!k){LS.stop();return;}LS.ui();
    say([k.t.replace(/^[^·]*· /,""),k.b],function(){if(!LS.on)return;kisRd()[k.t]=1;sv();if(LS.i>=LS.list.length-1){LS.stop();toast("Vége a témakörnek.");return;}LS.i++;setTimeout(function(){LS.next(0);},700);},LS.rate);},
  ui:function(){var n=$("kvlisten");if(!n||!n.dataset.ok)return;var k=LS.list[LS.i];n.querySelector(".lsnow b").textContent=k?k.t:"–";n.querySelector(".lsnow small").textContent=k?(LS.i+1)+" / "+LS.list.length+" · "+k.c:"";
    n.querySelector(".lsplay").textContent=LS.on?"■ Megállítás":"▶ Lejátszás";}};
VR.listen=function(n){if(!n.dataset.ok){n.dataset.ok=1;n.innerHTML="";h("p","sub","Egy egész témakört felolvas, kártyáról kártyára – menet közben, szállításkor is hallgathatod. A felolvasott kártyák olvasottnak számítanak.",n);
    var row=h("div","kistools",null,n),sel=h("select","ksel",null,row);KISC.forEach(function(c){if(c==="Kedvencek"&&!Object.keys(favs()).length)return;var o=h("option",null,c==="Kedvencek"?"★ Kedvencek":c,sel);o.value=c;});sel.value=LS.c;
    var un=h("label","chk",null,row),cb=h("input",null,null,un);cb.type="checkbox";cb.checked=true;un.appendChild(document.createTextNode(" csak olvasatlan"));
    var sp=h("select","ksel",null,row);[["0.85","Lassú"],["1","Normál"],["1.2","Gyors"]].forEach(function(x){var o=h("option",null,x[1],sp);o.value=x[0];});sp.value=String(LS.rate);
    function build(){var rd=kisRd(),F=favs();LS.c=sel.value;LS.list=KIS.filter(function(k){return (LS.c==="Mind"||(LS.c==="Kedvencek"?F[k.t]:k.c===LS.c))&&(!cb.checked||!rd[k.t]);});LS.i=0;LS.ui();}
    sel.addEventListener("change",function(){LS.stop();build();});cb.addEventListener("change",function(){LS.stop();build();});sp.addEventListener("change",function(){LS.rate=+sp.value;});
    var now=h("div","panel lsnow",null,n);h("span","k","Most szól",now);h("b",null,"–",now);h("small",null,"",now);
    var ctl=h("div","row2",null,n);btn("btn ghost","‹ Előző",ctl,function(){if(LS.on){try{speechSynthesis.cancel();}catch(e){}LS.next(-1);}else{LS.i=Math.max(0,LS.i-1);LS.ui();}});
    btn("btn lsplay","▶ Lejátszás",ctl,function(){if(LS.on)LS.stop();else{if(!LS.list.length)build();LS.play();}});
    btn("btn ghost","Következő ›",ctl,function(){if(LS.on){try{speechSynthesis.cancel();}catch(e){}LS.next(1);}else{LS.i=Math.min(LS.list.length-1,LS.i+1);LS.ui();}});
    h("p","kwnote",window.speechSynthesis?"Tipp: lejátszás közben ébren tartjuk a kijelzőt, ha a telefon engedi. Lezárt képernyővel nem minden telefon olvas tovább.":"Ez a böngésző nem tud felolvasni.",n);
    build();}LS.ui();};

/* Zsebkönyv (nyomtatás A6-ra) */
VR.book=function(n){if(n.dataset.ok)return;n.dataset.ok=1;n.innerHTML="";h("p","sub","Válassz témakört, és nyomtasd ki A6-os zsebkönyvnek, vagy mentsd PDF-be (a nyomtatási ablakban: „Mentés PDF-ként”).",n);
  var row=h("div","kistools",null,n),sel=h("select","ksel",null,row);
  [["Kedvencek","★ Kedvenceim"],["Olvasott","Amit már elolvastam"]].concat(KISC.filter(function(c){return c!=="Kedvencek";}).map(function(c){return [c,c];})).forEach(function(x){var o=h("option",null,x[1],sel);o.value=x[0];});
  var info=h("p","sub",null,n);
  function pick(){var c=sel.value,rd=kisRd(),F=favs();return KIS.filter(function(k){return c==="Mind"||(c==="Kedvencek"?F[k.t]:c==="Olvasott"?rd[k.t]:k.c===c);});}
  function upd(){var L=pick();info.textContent=L.length+" kártya, kb. "+Math.max(1,Math.ceil(L.length/2.5))+" A6-os oldal.";}
  if(!Object.keys(favs()).length)sel.value="Tudásmorzsa";sel.addEventListener("change",upd);upd();
  btn("btn","🖨 Nyomtatás / PDF",row,function(){var L=pick();if(!L.length){toast("Ebben a válogatásban nincs kártya.");return;}
    var P=$("kPrint");P.innerHTML="";var cv=h("div","kpcover",null,P);h("b",null,"PzH Kisokos",cv);h("span",null,sel.options[sel.selectedIndex].text+" · "+L.length+" kártya",cv);h("small",null,"PzH Milliomos · "+new Date().toLocaleDateString("hu-HU"),cv);
    L.forEach(function(k){var a=h("article",null,null,P);h("small",null,k.c,a);h("h3",null,k.t,a);h("p",null,k.b,a);if(k.src)h("small",null,k.src,a);});
    document.body.classList.add("kprinting");setTimeout(function(){window.print();},60);});};
window.addEventListener("afterprint",function(){document.body.classList.remove("kprinting");});

/* ---------- 7. Játék: igaz vagy hamis + gyorsteszt ---------- */
function tfPool(){var P=K2_TF.map(function(x){return {s:x[0],a:!!x[1],e:x[2],k:x[3]};});
  HTD_DATA.forEach(function(x){var v=x[2][0];if(typeof v!=="number"||x[2].length>1)return;var lab=x[1].replace(/\?$/,"");var tr=Math.random()<0.5,w=v;
    if(!tr){var f=[0.5,0.7,1.3,1.5,2][Math.floor(Math.random()*5)];w=Math.abs(v)<20?Math.round(v*f*10)/10:Math.round(v*f);if(w===v)w=v+(v<0?-10:Math.max(1,Math.round(Math.abs(v)*0.25)));}
    P.push({s:"PzH 2000 – "+x[0]+": "+lab+(/\?$/.test(x[1])?" → ":" = ")+Number(w).toLocaleString("hu-HU")+(x[3]?" "+x[3]:""),a:tr,e:(tr?"Igaz":"Hamis")+": a tananyag szerint "+Number(v).toLocaleString("hu-HU")+(x[3]?" "+x[3]:"")+".",k:""});});
  return shuffle(P);}
var TF=null;
function k2Modal(){var m=$("k2Modal");m.classList.remove("hide");return m.querySelector(".k2body");}
function k2Close(){$("k2Modal").classList.add("hide");if(TF){clearInterval(TF.iv);TF=null;}if(curSec()==="kis")renderKis();}
$("k2Modal").addEventListener("click",function(e){if(e.target===this)k2Close();});
VR.play=function(n){n.innerHTML="";var g=h("div","kplay",null,n);
  var a=btn("panel kpl",null,g,tfStart);h("span","k","60 másodperc",a);h("b",null,"Igaz vagy hamis?",a);h("small",null,"Húzd jobbra, ha igaz, balra, ha hamis – vagy koppints a gombokra. Jó válaszonként 20 jutalompont.",a);
  h("small","kbest","Legjobb: "+(store.tfBest||0)+" jó válasz",a);
  var b=btn("panel kpl",null,g,function(){if((store.kisRecent||[]).length<3){toast("Előbb olvass el legalább 3 kártyát.");return;}miniTest();});h("span","k","3 kérdés",b);h("b",null,"Gyorsteszt",b);
  h("small",null,"Az utoljára elolvasott kártyáidból: melyik kártyáról szól a leírás? Jó válaszonként 100 jutalompont.",b);h("small","kbest",(store.kisNew||0)+" új kártya az utolsó teszt óta",b);};
function tfStart(){var body=k2Modal(),P=tfPool(),st=TF={i:0,ok:0,bad:0,end:Date.now()+60000,P:P,lock:false};body.innerHTML="";
  var hd=h("div","ddhead",null,body),cl=h("span","k tfclock","60",hd),sc=h("span","k","0 jó · 0 hiba",hd);
  var card=h("div","tfcard",null,body),tx=h("p","tfs",null,card),fb=h("p","tffb",null,body);
  var row=h("div","row2 tfbtns",null,body);btn("btn ghost tfno","✕ Hamis",row,function(){ans(false);});btn("btn tfyes","✓ Igaz",row,function(){ans(true);});
  btn("btn ghost small","Kilépés",body,k2Close);
  function paint(){var q=st.P[st.i%st.P.length];tx.textContent=q.s;card.style.transform="";card.className="tfcard";}
  function ans(v){if(st.lock||TF!==st)return;var q=st.P[st.i%st.P.length],ok=v===q.a;st.lock=true;
    if(ok){st.ok++;try{SND.right();}catch(e){}}else{st.bad++;try{SND.wrong();}catch(e){}}
    card.classList.add(v?"goR":"goL",ok?"ok":"bad");fb.textContent=(ok?"✓ ":"✕ ")+q.e;fb.className="tffb "+(ok?"ok":"bad");
    if(q.k&&kmap()[q.k]){var l=btn("k2rl","📖 "+q.k,fb,function(){var k=kmap()[q.k];openCard(k.t,k.b,k.c);});}
    sc.textContent=st.ok+" jó · "+st.bad+" hiba";setTimeout(function(){if(TF!==st)return;st.i++;st.lock=false;paint();},ok?550:1500);}
  var sx=null;card.addEventListener("pointerdown",function(e){sx=e.clientX;try{card.setPointerCapture(e.pointerId);}catch(er){}});
  card.addEventListener("pointermove",function(e){if(sx==null||st.lock)return;var dx=e.clientX-sx;card.style.transform="translateX("+dx+"px) rotate("+dx/20+"deg)";card.classList.toggle("hintR",dx>40);card.classList.toggle("hintL",dx<-40);});
  card.addEventListener("pointerup",function(e){if(sx==null)return;var dx=e.clientX-sx;sx=null;if(Math.abs(dx)>80)ans(dx>0);else{card.style.transform="";card.classList.remove("hintR","hintL");}});
  document.addEventListener("keydown",function kd(e){if(TF!==st){document.removeEventListener("keydown",kd);return;}if(e.key==="ArrowRight")ans(true);if(e.key==="ArrowLeft")ans(false);});
  st.iv=setInterval(function(){if(TF!==st)return;var left=Math.max(0,Math.ceil((st.end-Date.now())/1000));cl.textContent=left;cl.classList.toggle("warn",left<=10);if(!left)tfEnd(st,body);},250);paint();}
function tfEnd(st,body){clearInterval(st.iv);TF=null;var p=Math.min(st.ok,40)*20;if(p){bonusAdd(p,"Igaz vagy hamis · "+st.ok+" jó");}var nb=st.ok>(store.tfBest||0);if(nb)store.tfBest=st.ok;sv();
  try{if(LB&&LB.push)LB.push();}catch(e){}
  body.innerHTML="";h("span","k","Igaz vagy hamis? – vége",body);h("h2",null,st.ok+" jó válasz",body);h("p","sub",st.bad+" hiba · +"+p+" jutalompont"+(nb?" · új egyéni csúcs!":""),body);
  var r=h("div","row2",null,body);btn("btn ghost","Bezárás",r,k2Close);btn("btn","Új menet",r,tfStart);}
function mask(s,t){var w=String(t).replace(/\(.*?\)/g,"").split(/[\s,:–„”"·-]+/).filter(function(x){return x.length>=4&&!STOP[x.toLowerCase()];});
  w.forEach(function(x){var st=x.slice(0,Math.max(4,x.length-2)).replace(/[.*+?^${}()|[\]\\]/g,"\\$&");s=s.replace(new RegExp(st+"\\S*","gi"),"▁▁▁");});return s;}
function miniTest(){var R=(store.kisRecent||[]).map(function(t){return kmap()[t];}).filter(Boolean),qs=shuffle(R.slice()).slice(0,3),body=k2Modal(),st={i:0,ok:0};body.innerHTML="";
  function q(){body.innerHTML="";if(st.i>=qs.length)return end();var k=qs[st.i],pool=shuffle(KIS.filter(function(x){return x.t!==k.t&&x.c===k.c;})).slice(0,2);
    if(pool.length<2)pool=pool.concat(shuffle(KIS.filter(function(x){return x.t!==k.t&&pool.indexOf(x)<0;})).slice(0,2-pool.length));
    var opts=shuffle([k].concat(pool));h("span","k","Gyorsteszt · "+(st.i+1)+" / "+qs.length,body);h("h3",null,"Melyik kártyáról szól?",body);
    var sn=mask(k.b.length>260?k.b.slice(0,258).replace(/\s+\S*$/,"")+"…":k.b,k.t);h("p","tfs mt",sn,body);var ans=h("div","answers",null,body),fb=h("p","tffb",null,body);
    opts.forEach(function(o,j){var b=btn("ans",null,ans,function(){Array.prototype.forEach.call(ans.children,function(c){c.disabled=true;});var ok=o===k;if(ok){st.ok++;b.classList.add("ok");try{SND.right();}catch(e){}}else{b.classList.add("bad");ans.children[opts.indexOf(k)].classList.add("ok");try{SND.wrong();}catch(e){}}
        fb.textContent=ok?"✓ Helyes!":"✕ A helyes: "+k.t;fb.className="tffb "+(ok?"ok":"bad");var n2=btn("btn",st.i<qs.length-1?"Következő ›":"Eredmény",body,function(){st.i++;q();});n2.focus();});
      var inn=h("span","in",null,b);h("span","l","ABC"[j],inn);h("span","t",o.t,inn);});}
  function end(){var p=st.ok*100;if(p)bonusAdd(p,"Kisokos gyorsteszt "+st.ok+"/"+qs.length);store.kisNew=0;store.kmtN=(store.kmtN||0)+1;if(st.ok===qs.length)store.kmtPerfect=(store.kmtPerfect||0)+1;sv();try{if(LB&&LB.push)LB.push();}catch(e){}
    h("span","k","Gyorsteszt vége",body);h("h2",null,st.ok+" / "+qs.length,body);h("p","sub","+"+p+" jutalompont. Olvass el újabb 5 kártyát a következő tesztért.",body);var r=h("div","row2",null,body);btn("btn ghost","Bezárás",r,k2Close);btn("btn","Tovább olvasok",r,function(){k2Close();kv="cards";renderKis();});}
  q();}
window.k2MiniTest=miniTest;window.k2Close=k2Close;

/* jelvények */
BADGES.push(
 ["kis200","Kisokos-tudós","Legalább 200 kisokos-kártya elolvasva.",function(){return Object.keys(store.kisRead||{}).length>=200;}],
 ["kisCat","Témakör-mester","Egy Kisokos-témakör minden kártyája elolvasva.",function(){var rd=store.kisRead||{};return KISC.some(function(c){if(c==="Mind"||c==="Kedvencek")return false;var L=KIS.filter(function(k){return k.c===c;});return L.length&&L.every(function(k){return rd[k.t];});});}],
 ["kisLeg","Legendagyűjtő","Minden ★ ritka Legenda-kártya elolvasva.",function(){var rd=store.kisRead||{};return KIS.filter(function(k){return k.c==="Legenda";}).every(function(k){return rd[k.t];});}],
 ["tf","Igazmondó","Igaz vagy hamis?: legalább 20 jó válasz egy menetben.",function(){return (store.tfBest||0)>=20;}],
 ["kmt","Figyelmes olvasó","Hibátlan Kisokos-gyorsteszt.",function(){return (store.kmtPerfect||0)>=1;}],
 ["gl","Szótárforgató","Legalább 15 szakkifejezés megnézve a kártyákban.",function(){return Object.keys(store.glSeen||{}).length>=15;}]);

/* ---------- 8. heti kártya, kártyajavaslat (Firebase) ---------- */
var WK=lsGet("pzhKW",null),WST=lsGet("pzhKWS",{});
function wkCard(){return WK&&WK.t&&WK.wk===wkStr()?cardOf(WK.t):null;}
function wkQuestion(k){var best=null,bs=0,I=midx(),kv2=toks(k.t+" "+k.b);BANK.forEach(function(q,i){var v=toks(q.q+" "+q.e),s=0;for(var x in v)if(kv2[x])s+=v[x]*kv2[x]*I.idf(x);if(s>bs){bs=s;best=i;}});return bs>=8?best:null;}
function wkMine(){var s=store.kisWk||{};return s.wk===wkStr()&&s.t===(WK&&WK.t)?s:{wk:wkStr(),t:WK&&WK.t,r:0,s:0};}
async function wkPush(){var s=wkMine();try{var fs=await qeFs();if(!fs)return;var uid=firebase.auth().currentUser&&firebase.auth().currentUser.uid;if(!uid)return;
  await fs.doc("kisweekst/"+uid).set({n:(LB.nick()||"").slice(0,24),wk:s.wk,t:String(s.t||"").slice(0,200),r:s.r?1:0,s:s.s?1:0,at:new Date().toISOString()});wkStat();}catch(e){}}
function renderWeek(){var n=$("kisWeek"),k=wkCard();if(!n)return;if(!k){n.classList.add("hide");return;}n.classList.remove("hide");n.innerHTML="";var me=wkMine();
  h("span","k","⚑ A hét kártyája · "+wkStr().replace("-W",". év ")+". hét",n);h("b",null,k.t,n);if(WK.n)h("small",null,"Parancsnok: „"+WK.n+"”",n);
  var row=h("div","row2",null,n);btn("btn small"+(me.r?" ghost":""),me.r?"✓ Elolvastad":"Elolvasom",row,function(){openCard(k.t,k.b,k.c+" · a hét kártyája");kisRd()[k.t]=1;var s=wkMine();s.r=1;store.kisWk=s;sv();wkPush();renderWeek();});
  var qi=wkQuestion(k);if(qi!=null)btn("btn small"+(me.s?" ghost":""),me.s?"✓ Megoldottad":"Heti kérdés",row,function(){wkAsk(k,qi);});
  var st=WST&&WST.wk===wkStr()?WST:null;if(st)h("small","kwst","Az ütegből elolvasta: "+st.r+" fő · megoldotta: "+st.s+" fő",n);}
function wkAsk(k,qi){var q=BANK[qi],body=k2Modal(),ord=shuffle(q.o.map(function(_,i){return i;}));body.innerHTML="";h("span","k","A hét kérdése · "+k.t,body);h("h3",null,q.q,body);
  var ans=h("div","answers",null,body),fb=h("p","tffb",null,body);
  ord.forEach(function(oi,j){var b=btn("ans",null,ans,function(){Array.prototype.forEach.call(ans.children,function(c){c.disabled=true;});var ok=oi===q.a;b.classList.add(ok?"ok":"bad");if(!ok)ans.children[ord.indexOf(q.a)].classList.add("ok");
      fb.textContent=(ok?"✓ Helyes! ":"✕ Nem ez. ")+(q.e||"");fb.className="tffb "+(ok?"ok":"bad");var s=wkMine();s.r=1;if(ok&&!s.s){s.s=1;bonusAdd(300,"A hét kérdése");}store.kisWk=s;sv();wkPush();
      var r=h("div","row2",null,body);btn("btn ghost","Bezárás",r,k2Close);if(!ok)btn("btn","Elolvasom a kártyát",r,function(){k2Close();openCard(k.t,k.b,k.c);});});
    var inn=h("span","in",null,b);h("span","l","ABC"[j],inn);h("span","t",q.o[oi],inn);});
  btn("btn ghost small","Mégse",body,k2Close);}
async function wkSync(){try{var fs=await qeFs();if(!fs)return;
  fs.doc("kisweek/cur").onSnapshot(function(d){var x=d.exists?d.data():null;var nw=x&&x.t&&(!WK||WK.t!==x.t||WK.wk!==x.wk);WK=x;lsSet("pzhKW",x);if(nw&&x.wk===wkStr())toast("⚑ Új heti kártya a Kisokosban: "+x.t,4500);if(curSec()==="kis")renderWeek();},function(){});
  fs.collection("kisadds").onSnapshot(function(sn){var m={};sn.forEach(function(d){m[d.id]=d.data();});KADD=m;lsSet("pzhKA",m);applyAdds();mapHits.c=null;},function(){});
  await wkStat();}catch(e){}}
async function wkStat(){try{var fs=await qeFs();if(!fs)return;var sn=await fs.collection("kisweekst").where("wk","==",wkStr()).get(),r=0,s=0,L=[];sn.forEach(function(d){var x=d.data();if(WK&&x.t!==WK.t)return;if(x.r)r++;if(x.s)s++;L.push(x);});WST={wk:wkStr(),r:r,s:s,L:L};lsSet("pzhKWS",WST);
  if(curSec()==="kis")renderWeek();renderWkRank();}catch(e){}}
function renderWkRank(){var n=$("kwRank");if(!n)return;var k=wkCard();if(!k||!WST||!WST.L||WST.wk!==wkStr()){n.classList.add("hide");return;}n.classList.remove("hide");n.innerHTML="";
  h("span","k","⚑ A hét kártyája: "+k.t,n);var L=WST.L.filter(function(x){return x.n&&(x.r||x.s);}).sort(function(a,b){return (b.s-a.s)||(b.r-a.r)||String(a.n).localeCompare(String(b.n),"hu");});
  if(!L.length){h("small",null,"Még senki nem olvasta el – légy az első!",n);return;}var u=h("div","kwchips",null,n);L.slice(0,40).forEach(function(x){h("span",x.s?"ok":"",(x.s?"✓✓ ":"✓ ")+x.n,u);});
  h("small",null,"✓ elolvasta · ✓✓ a heti kérdést is megoldotta",n);}
setTimeout(wkSync,4000);window.addEventListener("online",function(){setTimeout(wkSync,3000);});
var _route=route;route=function(t){_route(t);if(t==="rank")renderWkRank();};window.route=route;

/* kártyajavaslat beküldése (bárki) */
function sugOpen(){var body=k2Modal();body.innerHTML="";h("span","k","Kártyajavaslat",body);h("h3",null,"Tudsz egy jó tudásmorzsát?",body);
  h("p","sub","Küldd be. A parancsnok átnézi, és ha jóváhagyja, a beceneveddel együtt mindenkinél megjelenik a Kisokosban.",body);
  var c=h("select","ksel",null,body);KISC.forEach(function(x){if(x==="Mind"||x==="Kedvencek"||x==="Naptár"||x==="Szabályok")return;var o=h("option",null,x,c);o.value=x;});
  var t=h("input","kfind",null,body);t.placeholder="Cím (max. 80 karakter)";t.maxLength=80;var b=h("textarea","kfind",null,body);b.rows=5;b.maxLength=600;b.placeholder="A kártya szövege (max. 600 karakter). Írd le a forrást is, ha tudod.";
  var m=h("p","repmsg",LB.nick()?"Beküldő: "+LB.nick():"Nincs beceneved – névtelenül megy.",body),r=h("div","row2",null,body);btn("btn ghost","Mégse",r,k2Close);
  var s=btn("btn","Beküldés",r,async function(){var T=t.value.trim(),B=b.value.trim();if(T.length<4||B.length<20){m.textContent="Adj meg címet és legalább 20 karakter szöveget.";m.className="repmsg warn";return;}
    var d=repDay();if(d.n>=15){m.textContent="Ma már elég jelzést küldtél – holnap újra lehet.";return;}s.disabled=true;m.textContent="Küldés…";
    var item={c:c.value,t:T.slice(0,80),b:B.slice(0,600),n:(LB.nick()||"").slice(0,24),at:new Date().toISOString(),v:String(APP_VERSION).slice(0,12)};
    try{var fs=await qeFs();if(!fs)throw 0;var uid=firebase.auth().currentUser.uid;await fs.doc("kissug/"+uid+"_k"+Date.now().toString(36)).set(item);d.n++;lsSet("pzhRepD",d);m.textContent="✓ Elküldve. Köszönjük!";m.className="repmsg";setTimeout(k2Close,1300);}
    catch(e){s.disabled=false;m.textContent="Most nem sikerült elküldeni (nincs kapcsolat vagy nincs még bekapcsolva). Próbáld később.";m.className="repmsg warn";}});t.focus();}
window.k2Suggest=sugOpen;

/* ---------- 9. parancsnoki Kisokos-nézet ---------- */
async function renderPkKis(){var n=$("pkkisBody");n.innerHTML="";var fs=null;try{fs=await qeFs();}catch(e){}
  if(!fs){h("p","sub","A parancsnoki Kisokos csak hálózaton érhető el.",n);return;}
  /* heti kártya */
  var w=h("div","pkbox",null,n);h("h3",null,"⚑ A hét kártyája",w);var k=wkCard();
  h("p","sub",k?"Most kitűzve: „"+k.t+"”"+(WK.n?" – „"+WK.n+"”":""):"Ezen a héten nincs kitűzött kártya.",w);
  if(k&&WST&&WST.L){var st=h("div","kwchips",null,w);WST.L.forEach(function(x){h("span",x.s?"ok":"",(x.s?"✓✓ ":"✓ ")+(x.n||"névtelen"),st);});h("small",null,"Elolvasta: "+WST.r+" · megoldotta a heti kérdést: "+WST.s,w);}
  var nt=h("input","kfind",null,w);nt.placeholder="Üzenet a kártyához (nem kötelező, max. 120 karakter)";nt.maxLength=120;
  var q=h("input","kfind",null,w);q.type="search";q.placeholder="Kártya keresése a kitűzéshez…";var res=h("div","pkres",null,w);
  async function pin(card){try{await fs.doc("kisweek/cur").set({t:card.t,n:nt.value.trim().slice(0,120),wk:wkStr(),at:new Date().toISOString()});toast("Kitűzve: "+card.t);setTimeout(renderPkKis,600);}catch(e){toast("Nem sikerült (jogosultság?).");}}
  q.addEventListener("input",function(){var s=q.value.trim().toLowerCase();res.innerHTML="";if(s.length<2)return;KIS.filter(function(x){return (x.t+" "+x.b).toLowerCase().indexOf(s)>=0;}).slice(0,8).forEach(function(c){var r=h("div","psrow",null,res);h("b",null,c.t,r);btn("btn small","Kitűzés",r,function(){pin(c);});});});
  if(k)btn("btn ghost small","Levétel",w,async function(){try{await fs.doc("kisweek/cur").delete();toast("Levéve.");setTimeout(renderPkKis,600);}catch(e){toast("Nem sikerült.");}});
  /* témakör-hiány */
  var t=h("div","pkbox",null,n);h("h3",null,"Gyenge témakörök → ajánlott kártyák",t);var tl=h("div",null,"Betöltés…",t);
  try{var sn=await fs.collection("qstats").get(),M={},T={};sn.forEach(function(d){M[d.id]=d.data();});BANK.forEach(function(qq,i){var x=M[qkey(i)];if(!x||!x.n)return;var g=T[qq.t]||(T[qq.t]={n:0,w:0,qs:[]});g.n+=x.n;g.w+=x.w||0;if((x.w||0)/x.n>0.3)g.qs.push(qq.q+" "+qq.e);});
    var L=Object.keys(T).map(function(x){return {t:x,n:T[x].n,r:T[x].w/T[x].n,qs:T[x].qs};}).filter(function(x){return x.n>=5;}).sort(function(a,b){return b.r-a.r;}).slice(0,4);tl.textContent="";
    if(!L.length)h("p","sub","Még kevés az adat.",tl);
    L.forEach(function(x){var d=h("div","krec",null,tl);h("b",null,x.t+" · "+Math.round(x.r*100)+"% hibás ("+x.n+" válasz)",d);var rel=related(x.t+" "+x.qs.join(" "),3,4);
      if(!rel.length)h("small",null,"Nincs hozzá illő kártya – érdemes javasolt kártyát felvenni.",d);
      rel.forEach(function(c){var r=h("div","psrow",null,d);btn("k2rl",c.t,r,function(){openCard(c.t,c.b,c.c);});btn("btn small","Kitűzés",r,function(){pin(c);});});});}
  catch(e){tl.textContent="A statisztika most nem érhető el.";}
  /* javaslatok */
  var s=h("div","pkbox",null,n);h("h3",null,"Beküldött kártyajavaslatok",s);var sl=h("div",null,"Betöltés…",s);
  try{var ss=await fs.collection("kissug").orderBy("at","desc").limit(100).get();sl.textContent="";if(ss.empty)h("p","sub","Nincs új javaslat.",sl);
    ss.forEach(function(d){var x=d.data(),c=h("div","rpcard",null,sl),cs=h("select","ksel",null,c);KISC.forEach(function(y){if(y==="Mind"||y==="Kedvencek")return;var o=h("option",null,y,cs);o.value=y;});cs.value=x.c||"Tudásmorzsa";
      var ti=h("input","kfind",null,c);ti.value=x.t||"";ti.maxLength=80;var bi=h("textarea","kfind",null,c);bi.rows=4;bi.value=x.b||"";bi.maxLength=600;h("small",null,(x.n||"névtelen")+" · "+String(x.at||"").slice(0,10),c);
      var r=h("div","row2",null,c);btn("btn ghost small","✕ Elvetés",r,async function(){try{await fs.doc("kissug/"+d.id).delete();c.remove();}catch(e){toast("Nem sikerült.");}});
      btn("btn small","✓ Jóváhagyás",r,async function(){try{await fs.doc("kisadds/"+d.id).set({c:cs.value,t:ti.value.trim().slice(0,80),b:bi.value.trim().slice(0,600),by:(x.n||"").slice(0,24),at:new Date().toISOString()});await fs.doc("kissug/"+d.id).delete();c.remove();toast("Jóváhagyva – mindenkinél megjelenik.");}catch(e){toast("Nem sikerült.");}});});}
  catch(e){sl.textContent="A javaslatok csak parancsnoki módban olvashatók.";}
  /* jóváhagyott kártyák */
  var a=h("div","pkbox",null,n);h("h3",null,"Jóváhagyott, beküldött kártyák",a);var ids=Object.keys(KADD);if(!ids.length)h("p","sub","Még nincs.",a);
  ids.forEach(function(id){var x=KADD[id],r=h("div","psrow",null,a);h("b",null,x.t+" · "+(x.by||"névtelen"),r);btn("btn ghost small","Törlés",r,async function(){if(!confirm("Törlöd mindenkinél: „"+x.t+"”?"))return;try{await fs.doc("kisadds/"+id).delete();r.remove();}catch(e){toast("Nem sikerült.");}});});}
if(SECTIONS.indexOf("pkkis")<0)SECTIONS.push("pkkis");
var pkK=$("pkK");if(pkK)pkK.addEventListener("click",function(){show("pkkis");renderPkKis();window.scrollTo(0,0);});
var sb=$("kisSug");if(sb)sb.addEventListener("click",sugOpen);
})();

/* K2JS-END */show("home");renderStats();
