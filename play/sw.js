/* Kube – service worker, versjon 7d6c2f60888d */
const BASE = "/play/";
// Navnet inneholder stien, så flere apper på samme domene (for eksempel github.io) ikke rydder hverandres lager.
const PREFIX = 'kube:' + BASE + ':';
const CACHE = PREFIX + '7d6c2f60888d';
const FILES = ["/play/index.html","/play/manifest.webmanifest","/play/icons/icon-192.png","/play/icons/maskable-192.png","/play/icons/apple-touch-icon.png","/play/icons/favicon-32.png","/play/assets/AboutSheet-DZqA6f9t.js","/play/assets/actions-Dnlt4rFn.js","/play/assets/bandRoom-DHbze7A2.js","/play/assets/bests-C5rNaKAv.js","/play/assets/board-DpkqHtcY.js","/play/assets/cheat-D9yFaCLB.css","/play/assets/clouds-C5OtG5hg.webp","/play/assets/cockpit-29RA0TnQ.css","/play/assets/cockpit-CDb1B-ba.js","/play/assets/contract-DwJsU_9h.js","/play/assets/controls-CUbJd5L2.js","/play/assets/core-6Fox2abY.js","/play/assets/cube-iSAOp81T.js","/play/assets/debug-e29s2OK3.js","/play/assets/download-CmO0QBqH.js","/play/assets/duel-CuuhWITX.css","/play/assets/DuelLayers-B3SDnry0.js","/play/assets/earth-BoicE0Fe.js","/play/assets/earth-CvNxVQs_.webp","/play/assets/earthDownload-CdgDYMMu.js","/play/assets/earthLevels-CSK8qppi.js","/play/assets/earthTextures-Bw0YS96s.js","/play/assets/environment-RGSLz0PD.js","/play/assets/facelets-CtRHj3-H.js","/play/assets/FailedBody-DJQ3-0Z1.js","/play/assets/features-D4dUVg3H.js","/play/assets/FeedbackSheet-CLDqtwhj.js","/play/assets/follow-Ddvbzzn5.js","/play/assets/forest-CMhpwogQ.js","/play/assets/format-CTS1eswI.js","/play/assets/frame-BVWJ_ivi.js","/play/assets/gps-CdJJ24lq.css","/play/assets/GpsScreen-DmD7lzgU.js","/play/assets/GpsScreen-DtP78DDB.css","/play/assets/GuideCheck-SjqI01yP.js","/play/assets/helpShowsEdit-3TrHwG2e.js","/play/assets/identity-C-wlmO54.js","/play/assets/index-CbjFc9Mc.css","/play/assets/index-Dv5o4IIq.js","/play/assets/jetbrains-mono-latin-500-normal-BWZEU5yA.woff2","/play/assets/jetbrains-mono-latin-ext-500-normal-Cut-4mMH.woff2","/play/assets/JoinScreen-CrQHPrAe.js","/play/assets/keyHints-06D0FPgV.js","/play/assets/keys-BMdKzqYR.js","/play/assets/KTX2Loader-DPFYyMVZ.js","/play/assets/lang-DyXZ4AgC.js","/play/assets/leave-D9zlyQdL.js","/play/assets/listName-DNSj1NLi.js","/play/assets/marks-DhD57rME.js","/play/assets/messages.nb-L3ilIEBD.js","/play/assets/migrations-GyIKsqe5.js","/play/assets/MovePad-q7KtqyIy.css","/play/assets/MovePad-zLS-1rld.js","/play/assets/MoveSigns-BSx5_hy0.js","/play/assets/moveText-BJI-1Pr_.js","/play/assets/MyReplay-TkQW93Xc.js","/play/assets/name-DwzOVzEQ.js","/play/assets/notation-CaTfMHiJ.js","/play/assets/ocean-BssS_n0n.js","/play/assets/orientation-Be_D1Qwf.js","/play/assets/paint-WRqGw6Vd.js","/play/assets/pending-DWK4JNKQ.js","/play/assets/place-CAVSwQem.js","/play/assets/placeCache-Bils8dln.js","/play/assets/plan-C3jIFBD1.js","/play/assets/PlayHelpRow-CtDPMgWT.js","/play/assets/playPlan-CapbV7Bf.js","/play/assets/prefs-DjBNJ4rd.js","/play/assets/preload-helper-6DGb1DyC.js","/play/assets/ranked-B9k0c_cG.css","/play/assets/ranked-boOLdKGb.js","/play/assets/rankedFlow-BLf84A6N.js","/play/assets/RankedScreen-CzG-3vCZ.js","/play/assets/rankedSession-DlPmx9W_.js","/play/assets/rankedTwo-BhkkfomK.js","/play/assets/react-CFYXFdqO.js","/play/assets/realStart-Dks3f_cr.js","/play/assets/Recipe-BkzF2M3x.js","/play/assets/recognize-CmBWoua2.js","/play/assets/replay-ChvWIbxr.js","/play/assets/replayDb-C6U2CxT7.js","/play/assets/replayLog-P6fIxFcG.js","/play/assets/replays-DGzIv5PR.js","/play/assets/rolldown-runtime-XKyaHtl9.js","/play/assets/roundFlow-BPWc2QHH.js","/play/assets/roundMachine-SINHa2aT.js","/play/assets/rounds-Bk2NBpDt.js","/play/assets/RoundScreen-COT7dNDO.css","/play/assets/RoundScreen-DJ3sXySf.js","/play/assets/roundView-BEebz825.js","/play/assets/rules-DJUn4HCk.js","/play/assets/rules2-D1EqYLSe.js","/play/assets/Say-CdXbMfxF.js","/play/assets/scan-CCvwulkd.js","/play/assets/ScanExperience-FNQ-IiWk.js","/play/assets/ScanScreen-B9dNscmG.js","/play/assets/ScanScreen-Db4HH_G0.css","/play/assets/scene-D8UxfVka.js","/play/assets/schibsted-grotesk-latin-500-normal-rf9C4Thp.woff2","/play/assets/schibsted-grotesk-latin-600-normal-Czv9Obfv.woff2","/play/assets/schibsted-grotesk-latin-700-normal-BkH0uJ1o.woff2","/play/assets/schibsted-grotesk-latin-800-normal-CIaq-TR1.woff2","/play/assets/schibsted-grotesk-latin-ext-500-normal-Ch1izu81.woff2","/play/assets/schibsted-grotesk-latin-ext-600-normal-C5pQPdUJ.woff2","/play/assets/schibsted-grotesk-latin-ext-700-normal-o210KhU4.woff2","/play/assets/schibsted-grotesk-latin-ext-800-normal-CZWJQj-F.woff2","/play/assets/scrambler-C5ttbS3a.js","/play/assets/scrambler.worker-BdiG_Bnn.js","/play/assets/scrambles-CrqoVZ9q.js","/play/assets/ScrambleSheet-Cx4Eggx9.js","/play/assets/ScramblesSheet-NPj4E8bP.js","/play/assets/ScrambleSteps-6jyJVimS.css","/play/assets/ScrambleSteps-CDdIibGx.js","/play/assets/ScrambleView-CU1QdZNA.js","/play/assets/sea-CiXG2hjt.webp","/play/assets/SettingsSheet-DcVWs751.js","/play/assets/shareCard-DLa4z_G0.js","/play/assets/ShareSheet-BGwxV3Hk.js","/play/assets/ShareSheet-D_a5F9BZ.css","/play/assets/Sheets-Wzzc-buu.js","/play/assets/shell-CJWZtMIw.js","/play/assets/sky-rhsY4L5v.js","/play/assets/SkyRecords-IbUs8Zj5.js","/play/assets/SkyRecords-QaFRfK0L.css","/play/assets/slices-DZrzc4lX.js","/play/assets/SmartCubeMount-BJgvdU62.js","/play/assets/SmartCubeMount-DNSu9C-J.css","/play/assets/SmartOffer-Bg5MZJkP.css","/play/assets/SmartOffer-qH19nxxz.js","/play/assets/snapshot-BGI3xl9P.js","/play/assets/SolveSheet-gAJx2tuI.js","/play/assets/store-BORVno_4.js","/play/assets/t-D69sKcuM.js","/play/assets/terrain.worker-CqBzxqHc.js","/play/assets/terrainCache-us76TUyH.js","/play/assets/text-BCK7wiZu.js","/play/assets/text-CrgvKOxV.js","/play/assets/three-DTSqHtj7.js","/play/assets/tokens-CVRN3UQW.js","/play/assets/version-B3W-bLGF.js","/play/assets/viewControl-CZKd9sAy.js","/play/assets/WatchLayer-Bc55KKRV.css","/play/assets/WatchLayer-DpIKBCBP.js","/play/assets/wipeFlow-ByY-4M2C.js","/play/assets/wiping-C43ZGAKh.js","/play/assets/World-AtxJRkp5.js","/play/assets/World-BfnFrXhW.css","/play/assets/worldHint-_vQIgNxi.js","/play/assets/WorldLeagues-ClA58qud.css","/play/assets/WorldLeagues-Du-OsoOa.js","/play/assets/WorldLink-worP2g23.js","/play/assets/worldModel-EpL0sCF3.js","/play/assets/worldNav-CDOJPRm4.js","/play/assets/WorldWatch-BsunR57V.js","/play/icons/monochrome-432.png","/play/leaderboard-rules.html","/play/privacy.html"];
// Sidene i bygget som ikke er appen (for eksempel personvern.html eller lisenser.txt), som stier i adressen.
const PAGES = ["/play/leaderboard-rules.html","/play/lisenser.txt","/play/privacy.html"];
const ENTRY = "/play/assets/index-Dv5o4IIq.js";
// Alle filene i bygget (uten steder/, som har sitt eget lager), som stier i adressen. Bare disse svarer service workeren på fra lageret, og bare disse lagres.
const KNOWN = new Set(["/play/assets/AboutSheet-DZqA6f9t.js","/play/assets/DuelLayers-B3SDnry0.js","/play/assets/FailedBody-DJQ3-0Z1.js","/play/assets/FeedbackSheet-CLDqtwhj.js","/play/assets/GpsScreen-DmD7lzgU.js","/play/assets/GpsScreen-DtP78DDB.css","/play/assets/GuideCheck-SjqI01yP.js","/play/assets/JoinScreen-CrQHPrAe.js","/play/assets/KTX2Loader-DPFYyMVZ.js","/play/assets/MovePad-q7KtqyIy.css","/play/assets/MovePad-zLS-1rld.js","/play/assets/MoveSigns-BSx5_hy0.js","/play/assets/MyReplay-TkQW93Xc.js","/play/assets/PlayHelpRow-CtDPMgWT.js","/play/assets/RankedScreen-CzG-3vCZ.js","/play/assets/Recipe-BkzF2M3x.js","/play/assets/RoundScreen-COT7dNDO.css","/play/assets/RoundScreen-DJ3sXySf.js","/play/assets/Say-CdXbMfxF.js","/play/assets/ScanExperience-FNQ-IiWk.js","/play/assets/ScanScreen-B9dNscmG.js","/play/assets/ScanScreen-Db4HH_G0.css","/play/assets/ScrambleSheet-Cx4Eggx9.js","/play/assets/ScrambleSteps-6jyJVimS.css","/play/assets/ScrambleSteps-CDdIibGx.js","/play/assets/ScrambleView-CU1QdZNA.js","/play/assets/ScramblesSheet-NPj4E8bP.js","/play/assets/SettingsSheet-DcVWs751.js","/play/assets/ShareSheet-BGwxV3Hk.js","/play/assets/ShareSheet-D_a5F9BZ.css","/play/assets/Sheets-Wzzc-buu.js","/play/assets/SkyRecords-IbUs8Zj5.js","/play/assets/SkyRecords-QaFRfK0L.css","/play/assets/SmartCubeMount-BJgvdU62.js","/play/assets/SmartCubeMount-DNSu9C-J.css","/play/assets/SmartOffer-Bg5MZJkP.css","/play/assets/SmartOffer-qH19nxxz.js","/play/assets/SolveSheet-gAJx2tuI.js","/play/assets/WatchLayer-Bc55KKRV.css","/play/assets/WatchLayer-DpIKBCBP.js","/play/assets/World-AtxJRkp5.js","/play/assets/World-BfnFrXhW.css","/play/assets/WorldLeagues-ClA58qud.css","/play/assets/WorldLeagues-Du-OsoOa.js","/play/assets/WorldLink-worP2g23.js","/play/assets/WorldWatch-BsunR57V.js","/play/assets/actions-Dnlt4rFn.js","/play/assets/bandRoom-DHbze7A2.js","/play/assets/bests-C5rNaKAv.js","/play/assets/board-DpkqHtcY.js","/play/assets/cheat-D9yFaCLB.css","/play/assets/clouds-C5OtG5hg.webp","/play/assets/cockpit-29RA0TnQ.css","/play/assets/cockpit-CDb1B-ba.js","/play/assets/contract-DwJsU_9h.js","/play/assets/controls-CUbJd5L2.js","/play/assets/core-6Fox2abY.js","/play/assets/cube-iSAOp81T.js","/play/assets/debug-e29s2OK3.js","/play/assets/download-CmO0QBqH.js","/play/assets/duel-CuuhWITX.css","/play/assets/earth-BoicE0Fe.js","/play/assets/earth-CvNxVQs_.webp","/play/assets/earthDownload-CdgDYMMu.js","/play/assets/earthLevels-CSK8qppi.js","/play/assets/earthTextures-Bw0YS96s.js","/play/assets/environment-RGSLz0PD.js","/play/assets/facelets-CtRHj3-H.js","/play/assets/features-D4dUVg3H.js","/play/assets/follow-Ddvbzzn5.js","/play/assets/forest-CMhpwogQ.js","/play/assets/format-CTS1eswI.js","/play/assets/frame-BVWJ_ivi.js","/play/assets/gps-CdJJ24lq.css","/play/assets/helpShowsEdit-3TrHwG2e.js","/play/assets/identity-C-wlmO54.js","/play/assets/index-CbjFc9Mc.css","/play/assets/index-Dv5o4IIq.js","/play/assets/jetbrains-mono-cyrillic-500-normal-DJqRU3vO.woff","/play/assets/jetbrains-mono-cyrillic-500-normal-DmUKJPL_.woff2","/play/assets/jetbrains-mono-greek-500-normal-D7SFKleX.woff","/play/assets/jetbrains-mono-greek-500-normal-JpySY46c.woff2","/play/assets/jetbrains-mono-latin-500-normal-BWZEU5yA.woff2","/play/assets/jetbrains-mono-latin-500-normal-CJOVTJB7.woff","/play/assets/jetbrains-mono-latin-ext-500-normal-Cut-4mMH.woff2","/play/assets/jetbrains-mono-latin-ext-500-normal-ckzbgY84.woff","/play/assets/jetbrains-mono-vietnamese-500-normal-DNRqzVM1.woff","/play/assets/keyHints-06D0FPgV.js","/play/assets/keys-BMdKzqYR.js","/play/assets/lang-DyXZ4AgC.js","/play/assets/leave-D9zlyQdL.js","/play/assets/listName-DNSj1NLi.js","/play/assets/marks-DhD57rME.js","/play/assets/messages.nb-L3ilIEBD.js","/play/assets/migrations-GyIKsqe5.js","/play/assets/moveText-BJI-1Pr_.js","/play/assets/name-DwzOVzEQ.js","/play/assets/notation-CaTfMHiJ.js","/play/assets/ocean-BssS_n0n.js","/play/assets/orientation-Be_D1Qwf.js","/play/assets/paint-WRqGw6Vd.js","/play/assets/pending-DWK4JNKQ.js","/play/assets/place-CAVSwQem.js","/play/assets/placeCache-Bils8dln.js","/play/assets/plan-C3jIFBD1.js","/play/assets/playPlan-CapbV7Bf.js","/play/assets/prefs-DjBNJ4rd.js","/play/assets/preload-helper-6DGb1DyC.js","/play/assets/ranked-B9k0c_cG.css","/play/assets/ranked-boOLdKGb.js","/play/assets/rankedFlow-BLf84A6N.js","/play/assets/rankedSession-DlPmx9W_.js","/play/assets/rankedTwo-BhkkfomK.js","/play/assets/react-CFYXFdqO.js","/play/assets/realStart-Dks3f_cr.js","/play/assets/recognize-CmBWoua2.js","/play/assets/replay-ChvWIbxr.js","/play/assets/replayDb-C6U2CxT7.js","/play/assets/replayLog-P6fIxFcG.js","/play/assets/replays-DGzIv5PR.js","/play/assets/rolldown-runtime-XKyaHtl9.js","/play/assets/roundFlow-BPWc2QHH.js","/play/assets/roundMachine-SINHa2aT.js","/play/assets/roundView-BEebz825.js","/play/assets/rounds-Bk2NBpDt.js","/play/assets/rules-DJUn4HCk.js","/play/assets/rules2-D1EqYLSe.js","/play/assets/scan-CCvwulkd.js","/play/assets/scene-D8UxfVka.js","/play/assets/schibsted-grotesk-latin-500-normal-Ba39e-CX.woff","/play/assets/schibsted-grotesk-latin-500-normal-rf9C4Thp.woff2","/play/assets/schibsted-grotesk-latin-600-normal-BieE9YjJ.woff","/play/assets/schibsted-grotesk-latin-600-normal-Czv9Obfv.woff2","/play/assets/schibsted-grotesk-latin-700-normal-BkH0uJ1o.woff2","/play/assets/schibsted-grotesk-latin-700-normal-Dz-okVa0.woff","/play/assets/schibsted-grotesk-latin-800-normal-CIaq-TR1.woff2","/play/assets/schibsted-grotesk-latin-800-normal-Dl5-MP1T.woff","/play/assets/schibsted-grotesk-latin-ext-500-normal-BjmYCtCC.woff","/play/assets/schibsted-grotesk-latin-ext-500-normal-Ch1izu81.woff2","/play/assets/schibsted-grotesk-latin-ext-600-normal-C5pQPdUJ.woff2","/play/assets/schibsted-grotesk-latin-ext-600-normal-DQsnXf5q.woff","/play/assets/schibsted-grotesk-latin-ext-700-normal-DDW2aNyx.woff","/play/assets/schibsted-grotesk-latin-ext-700-normal-o210KhU4.woff2","/play/assets/schibsted-grotesk-latin-ext-800-normal-CZWJQj-F.woff2","/play/assets/schibsted-grotesk-latin-ext-800-normal-DS3YHxa9.woff","/play/assets/scrambler-C5ttbS3a.js","/play/assets/scrambler.worker-BdiG_Bnn.js","/play/assets/scrambles-CrqoVZ9q.js","/play/assets/sea-CiXG2hjt.webp","/play/assets/shareCard-DLa4z_G0.js","/play/assets/shell-CJWZtMIw.js","/play/assets/sky-rhsY4L5v.js","/play/assets/slices-DZrzc4lX.js","/play/assets/snapshot-BGI3xl9P.js","/play/assets/store-BORVno_4.js","/play/assets/t-D69sKcuM.js","/play/assets/terrain.worker-CqBzxqHc.js","/play/assets/terrainCache-us76TUyH.js","/play/assets/text-BCK7wiZu.js","/play/assets/text-CrgvKOxV.js","/play/assets/three-DTSqHtj7.js","/play/assets/tokens-CVRN3UQW.js","/play/assets/version-B3W-bLGF.js","/play/assets/viewControl-CZKd9sAy.js","/play/assets/wipeFlow-ByY-4M2C.js","/play/assets/wiping-C43ZGAKh.js","/play/assets/worldHint-_vQIgNxi.js","/play/assets/worldModel-EpL0sCF3.js","/play/assets/worldNav-CDOJPRm4.js","/play/icons/apple-touch-icon.png","/play/icons/favicon-32.png","/play/icons/favicon-64.png","/play/icons/icon-1024.png","/play/icons/icon-192.png","/play/icons/icon-512.png","/play/icons/maskable-192.png","/play/icons/maskable-512.png","/play/icons/monochrome-432.png","/play/index.html","/play/leaderboard-rules.html","/play/lisenser.txt","/play/manifest.webmanifest","/play/privacy.html","/play/screenshots/bred.jpg","/play/screenshots/telefon.jpg","/play/splash/splash-1125x2436.png","/play/splash/splash-1170x2532.png","/play/splash/splash-1179x2556.png","/play/splash/splash-1206x2622.png","/play/splash/splash-1284x2778.png","/play/splash/splash-1290x2796.png","/play/splash/splash-1320x2868.png","/play/splash/splash-750x1334.png","/play/splash/splash-828x1792.png"]);
// Filene med innholdet i navnet.
const ASSETS = BASE + 'assets/';
// Bildene til stedene som lastes ned (jorda, sted-jorda.md 2.4): et eget, varig lager. Navnet begynner ikke med PREFIX («kube:»), ellers sletter activate det ved hver oppdatering, og 10 MB måtte lastes ned på nytt.
// Appen rydder gamle versjoner selv (src/engine/world/placeCache.ts) og sletter lageret i «Delete all data».
const PLACES_CACHE = 'kube-steder:' + BASE;
const PLACES_DIR = BASE + 'steder/';

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      // Lagrene fra tidligere versjoner. Bare lagrene til denne appen (PREFIX): andre apper på samme domene har sine egne.
      const older = (await caches.keys()).filter((k) => k.startsWith(PREFIX) && k !== CACHE);
      const previous = async (url) => {
        for (const name of older) {
          const hit = await caches.match(url, { cacheName: name });
          if (hit) return hit;
        }
        return null;
      };
      const responses = await Promise.all(
        FILES.map(async (url) => {
          const hashed = url.startsWith(ASSETS);
          const kept = hashed ? await previous(url) : null;
          if (kept) return [url, kept];
          const res = await fetch(hashed ? new Request(url) : new Request(url, { cache: 'reload' }));
          if (!res.ok) throw new Error('Mangler ' + url + ' (' + res.status + ')');
          return [url, res];
        }),
      );
      const index = responses.find(([url]) => url === BASE + 'index.html');
      // Svarer serveren eller et mellomlager med en eldre side, avbrytes installasjonen og den gamle versjonen blir stående.
      if (index && ENTRY && !(await index[1].clone().text()).includes(ENTRY.slice(BASE.length))) throw new Error('Utdatert index.html');
      const cache = await caches.open(CACHE);
      await Promise.all(responses.map(([url, res]) => cache.put(url, res)));
    })(),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

// Så lenge den nye versjonen venter før den ser om siden som ba den ta over, fortsatt finnes (ms). Nettleseren tar selv over når siden er lukket: 23-96 ms i 150 runder på en rask PC (25.11.2026, Chromium 151).
// Ventingen må være lengre enn det, og en treg telefon er ikke målt, så 500 (Wing 25.11.2026). 150, 250 og 500 ms ga alle 0 blanke sider av 50, mot 28 av 50 uten ventingen.
const SKIP_WAIT_MS = 500;

self.addEventListener('message', (event) => {
  if (event.data === 'skipWaiting') {
    const from = event.source && event.source.id;
    // Kan ikke nettleseren si om siden finnes (clients.get mangler, avvises eller svarer ikke), tar den nye versjonen over som før: «Update» skal aldri bli død.
    if (typeof self.clients.get !== 'function') return void self.skipWaiting();
    event.waitUntil(
      new Promise((resolve) => setTimeout(resolve, SKIP_WAIT_MS))
        .then(() => !from || Promise.race([self.clients.get(from), new Promise((resolve) => setTimeout(resolve, 1000, true))]))
        .catch(() => true)
        .then((alive) => void (alive && self.skipWaiting())),
    );
  }
  // Siden spør hvilken startfil denne versjonen har: er det den siden alt kjører, tar den over med en gang, uten omlasting (main.tsx).
  if (event.data === 'entry' && event.ports && event.ports[0]) event.ports[0].postMessage(ENTRY);
});

// Fra lageret først, ellers fra nettet. Det som hentes, lagres under key til neste gang, også uten nett.
function cachedOrFetched(key, req) {
  return caches.match(key, { cacheName: CACHE }).then(
    (hit) =>
      hit ||
      fetch(req).then((res) => {
        if (res.ok && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(key, copy));
        }
        return res;
      }),
  );
}

// Bildene til stedene: fra lageret først, ellers fra nettet og så lagret til neste gang, også uten nett. Feiler nettet første gang, feiler henting (appen viser meldingen).
function placeFetched(req) {
  return caches.open(PLACES_CACHE).then((cache) =>
    cache.match(req).then(
      (hit) =>
        hit ||
        fetch(req).then((res) => {
          if (res.ok && res.status === 200 && res.type !== 'opaque') cache.put(req, res.clone());
          return res;
        }),
    ),
  );
}

// Siden en adresse viser til, også uten «.html», slik vertene serverer den (/personvern gir personvern.html).
function pageFor(path) {
  if (PAGES.includes(path)) return path;
  if (PAGES.includes(path + '.html')) return path + '.html';
  return null;
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || !url.pathname.startsWith(BASE)) return;
  if (req.mode === 'navigate') {
    // En side i bygget, for eksempel personvern.html eller lisenser.txt, vises som seg selv.
    const page = pageFor(url.pathname);
    if (page) {
      event.respondWith(cachedOrFetched(page, req));
      return;
    }
    // Alle andre sidebesøk er appen: den lagrede index.html med en gang, uten å vente på nettet. Første gang, uten noe lagret, fra nettet.
    event.respondWith(caches.match(BASE + 'index.html', { cacheName: CACHE }).then((hit) => hit || fetch(req)));
    return;
  }
  if (url.pathname.startsWith(PLACES_DIR)) {
    event.respondWith(placeFetched(req));
    return;
  }
  // Bare filene i bygget, uten «?», svares fra lageret og lagres. Alt annet går til nettet som om service workeren ikke var der.
  if (url.search || !KNOWN.has(url.pathname)) return;
  event.respondWith(cachedOrFetched(req, req));
});
