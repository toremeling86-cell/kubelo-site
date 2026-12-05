/* Kube – service worker, versjon 773cab2f229c */
const BASE = "/play/";
// Navnet inneholder stien, så flere apper på samme domene (for eksempel github.io) ikke rydder hverandres lager.
const PREFIX = 'kube:' + BASE + ':';
const CACHE = PREFIX + '773cab2f229c';
const FILES = ["/play/index.html","/play/manifest.webmanifest","/play/icons/icon-192.png","/play/icons/maskable-192.png","/play/icons/apple-touch-icon.png","/play/icons/favicon-32.png","/play/assets/AboutSheet-BgUVOCWR.js","/play/assets/actions-DQUCn3-n.js","/play/assets/bandRoom-DOES7nAJ.js","/play/assets/bests-DHPMMucI.js","/play/assets/board-B9NROEte.js","/play/assets/cheat-D9yFaCLB.css","/play/assets/clouds-C5OtG5hg.webp","/play/assets/cockpit-29RA0TnQ.css","/play/assets/cockpit-CRCMgvWE.js","/play/assets/contract-DwJsU_9h.js","/play/assets/controls-DY8IjTa0.js","/play/assets/core-6Fox2abY.js","/play/assets/cube-iSAOp81T.js","/play/assets/debug-e29s2OK3.js","/play/assets/download-CmO0QBqH.js","/play/assets/duel-CuuhWITX.css","/play/assets/DuelLayers-BV1gNjFV.js","/play/assets/earth-CvNxVQs_.webp","/play/assets/earth-CvpIyS-H.js","/play/assets/earthDownload-Kb8WfzK0.js","/play/assets/earthLevels-CSK8qppi.js","/play/assets/earthTextures-BMn3trwT.js","/play/assets/environment-CQvEdt1d.js","/play/assets/facelets-CtRHj3-H.js","/play/assets/FailedBody-8aDucp_z.js","/play/assets/features-D4dUVg3H.js","/play/assets/FeedbackSheet-qmZH0OgE.js","/play/assets/follow-ZLDDS95n.js","/play/assets/forest-D68Bxaqq.js","/play/assets/format-CT6fbooV.js","/play/assets/frame-BVWJ_ivi.js","/play/assets/frameTime-jUiMf6Vt.js","/play/assets/gps-CdJJ24lq.css","/play/assets/GpsScreen-Dg2aKKmd.js","/play/assets/GpsScreen-DtP78DDB.css","/play/assets/GuideCheck-DwHf37aZ.js","/play/assets/helpShowsEdit-DBTyM5oi.js","/play/assets/identity-C-wlmO54.js","/play/assets/index-BWRaH68W.css","/play/assets/index-D27VUDK6.js","/play/assets/jetbrains-mono-latin-500-normal-BWZEU5yA.woff2","/play/assets/jetbrains-mono-latin-ext-500-normal-Cut-4mMH.woff2","/play/assets/JoinScreen-DTE3s0EC.js","/play/assets/keyHints-06D0FPgV.js","/play/assets/keys-BMdKzqYR.js","/play/assets/KTX2Loader-ByiqbxeH.js","/play/assets/lang-DyXZ4AgC.js","/play/assets/lantern-BK0VVV2X.js","/play/assets/lazyDebug-dBCu4mmC.js","/play/assets/leave-W35MEPZk.js","/play/assets/legacyLooks-CoWBEvx-.js","/play/assets/listen-pyZw7ec5.js","/play/assets/listName-CrvBFvSE.js","/play/assets/lookColors-DPp3Z3Du.js","/play/assets/looks-nBzBcM18.js","/play/assets/marks-DhD57rME.js","/play/assets/measure-DQkCV5ok.js","/play/assets/messages.nb-BMDNYnGy.js","/play/assets/migrations-CqLXANnM.js","/play/assets/MovePad-CdjkPhbO.js","/play/assets/MovePad-q7KtqyIy.css","/play/assets/MoveSigns-BSx5_hy0.js","/play/assets/moveText-BJI-1Pr_.js","/play/assets/MyReplay-B6A9SE4q.js","/play/assets/name-DwzOVzEQ.js","/play/assets/notation-CaTfMHiJ.js","/play/assets/ocean-fKNgDhZU.js","/play/assets/orientation-B-U0aCyU.js","/play/assets/paint-NrpNeYTe.js","/play/assets/pending-CeDeLcbR.js","/play/assets/place-BwP5FIXz.js","/play/assets/placeCache-Bils8dln.js","/play/assets/plan-C3jIFBD1.js","/play/assets/PlayHelpRow-pz-zIySj.js","/play/assets/playPlan-CapbV7Bf.js","/play/assets/precompile-DPZwKZPA.js","/play/assets/prefs-DjBNJ4rd.js","/play/assets/preload-helper-6DGb1DyC.js","/play/assets/ranked-DAlcpVJa.css","/play/assets/ranked-vR76nBOS.js","/play/assets/rankedFlow-B3S5tydG.js","/play/assets/RankedScreen-C8gjsMmI.js","/play/assets/rankedSession-kQzZahpv.js","/play/assets/rankedTwo-CIvvFsEU.js","/play/assets/react-CFYXFdqO.js","/play/assets/realStart-DkYuOIn9.js","/play/assets/Recipe-Cwgq3QZj.js","/play/assets/recognize-CmBWoua2.js","/play/assets/replay-ChvWIbxr.js","/play/assets/replayDb-C6U2CxT7.js","/play/assets/replayLog-P6fIxFcG.js","/play/assets/replays-CZyVxpxW.js","/play/assets/rolldown-runtime-XKyaHtl9.js","/play/assets/roundFlow-BL9CzFSj.js","/play/assets/roundMachine-BnDd3vHg.js","/play/assets/rounds-Bk2NBpDt.js","/play/assets/RoundScreen-0en99k33.js","/play/assets/RoundScreen-MJYmJz-x.css","/play/assets/roundView-BiQvIrZH.js","/play/assets/rules-DJUn4HCk.js","/play/assets/rules2-D1EqYLSe.js","/play/assets/Say-UAX-jGtM.js","/play/assets/scan-CCvwulkd.js","/play/assets/ScanExperience-DKx0vtl0.js","/play/assets/ScanScreen-Db4HH_G0.css","/play/assets/ScanScreen-YaNMQ2KG.js","/play/assets/scene-ULXH28wE.js","/play/assets/schibsted-grotesk-latin-500-normal-rf9C4Thp.woff2","/play/assets/schibsted-grotesk-latin-600-normal-Czv9Obfv.woff2","/play/assets/schibsted-grotesk-latin-700-normal-BkH0uJ1o.woff2","/play/assets/schibsted-grotesk-latin-800-normal-CIaq-TR1.woff2","/play/assets/schibsted-grotesk-latin-ext-500-normal-Ch1izu81.woff2","/play/assets/schibsted-grotesk-latin-ext-600-normal-C5pQPdUJ.woff2","/play/assets/schibsted-grotesk-latin-ext-700-normal-o210KhU4.woff2","/play/assets/schibsted-grotesk-latin-ext-800-normal-CZWJQj-F.woff2","/play/assets/scrambler-C5ttbS3a.js","/play/assets/scrambler.worker-BdiG_Bnn.js","/play/assets/scrambles-ZaTfaPaa.js","/play/assets/ScrambleSheet-B0IIVhhA.js","/play/assets/ScramblesSheet-D8AI-3YR.js","/play/assets/ScrambleSteps-6jyJVimS.css","/play/assets/ScrambleSteps-BWswcNuE.js","/play/assets/ScrambleView-DpUSEUJR.js","/play/assets/sea-CiXG2hjt.webp","/play/assets/SettingsSheet-EYfn_ZBA.js","/play/assets/shareCard-DAyOlnpO.js","/play/assets/ShareSheet-C3dJvlR8.js","/play/assets/ShareSheet-D_a5F9BZ.css","/play/assets/Sheets-GtmtImiG.js","/play/assets/shell-CJWZtMIw.js","/play/assets/sky-DH0IOF_4.js","/play/assets/SkyRecords-BROv-0dr.js","/play/assets/SkyRecords-CXmR6mK2.css","/play/assets/slices-DZrzc4lX.js","/play/assets/SmartCubeMount-C05gDuFq.js","/play/assets/SmartCubeMount-DNSu9C-J.css","/play/assets/SmartOffer-4z38H0F-.js","/play/assets/SmartOffer-Bg5MZJkP.css","/play/assets/snapshot-TQ0KwNoP.js","/play/assets/SolveSheet-bdSgdKCO.js","/play/assets/soundKit-03-sSh2j.js","/play/assets/soundProfiles-P1M56CQL.js","/play/assets/stein-atlas-DIHe4h0B.webp","/play/assets/stein-MdlV_WPL.js","/play/assets/stopt-BmINEaBJ.js","/play/assets/store-Bj_loXii.js","/play/assets/studioRig-D3o7HlsV.js","/play/assets/t-uj0sglQ4.js","/play/assets/terrain.worker-CqBzxqHc.js","/play/assets/terrainCache-us76TUyH.js","/play/assets/text-BCK7wiZu.js","/play/assets/text-BST2aj7k.js","/play/assets/three-DU1byTKr.js","/play/assets/tokens-CVRN3UQW.js","/play/assets/version-CHotYVrF.js","/play/assets/viewControl-99dV3DP2.js","/play/assets/WatchLayer-Cya7HU9f.js","/play/assets/WatchLayer-D-2zwwoR.css","/play/assets/wipeFlow-Cmg89Vip.js","/play/assets/wiping-C43ZGAKh.js","/play/assets/World-PugRag0c.js","/play/assets/World-zOsguwo0.css","/play/assets/worldHint-_vQIgNxi.js","/play/assets/WorldLeagues-BZQboRIt.js","/play/assets/WorldLeagues-C0wej4nd.css","/play/assets/WorldLink-23aih5lm.js","/play/assets/worldModel-C6knXwy5.js","/play/assets/worldNav-lhsFNk4K.js","/play/assets/WorldWatch-k8T6RaT9.js","/play/icons/monochrome-432.png","/play/leaderboard-rules.html","/play/privacy.html"];
// Sidene i bygget som ikke er appen (for eksempel personvern.html eller lisenser.txt), som stier i adressen.
const PAGES = ["/play/leaderboard-rules.html","/play/lisenser.txt","/play/privacy.html"];
const ENTRY = "/play/assets/index-D27VUDK6.js";
// Alle filene i bygget (uten steder/, som har sitt eget lager), som stier i adressen. Bare disse svarer service workeren på fra lageret, og bare disse lagres.
const KNOWN = new Set(["/play/assets/AboutSheet-BgUVOCWR.js","/play/assets/DuelLayers-BV1gNjFV.js","/play/assets/FailedBody-8aDucp_z.js","/play/assets/FeedbackSheet-qmZH0OgE.js","/play/assets/GpsScreen-Dg2aKKmd.js","/play/assets/GpsScreen-DtP78DDB.css","/play/assets/GuideCheck-DwHf37aZ.js","/play/assets/JoinScreen-DTE3s0EC.js","/play/assets/KTX2Loader-ByiqbxeH.js","/play/assets/MovePad-CdjkPhbO.js","/play/assets/MovePad-q7KtqyIy.css","/play/assets/MoveSigns-BSx5_hy0.js","/play/assets/MyReplay-B6A9SE4q.js","/play/assets/PlayHelpRow-pz-zIySj.js","/play/assets/RankedScreen-C8gjsMmI.js","/play/assets/Recipe-Cwgq3QZj.js","/play/assets/RoundScreen-0en99k33.js","/play/assets/RoundScreen-MJYmJz-x.css","/play/assets/Say-UAX-jGtM.js","/play/assets/ScanExperience-DKx0vtl0.js","/play/assets/ScanScreen-Db4HH_G0.css","/play/assets/ScanScreen-YaNMQ2KG.js","/play/assets/ScrambleSheet-B0IIVhhA.js","/play/assets/ScrambleSteps-6jyJVimS.css","/play/assets/ScrambleSteps-BWswcNuE.js","/play/assets/ScrambleView-DpUSEUJR.js","/play/assets/ScramblesSheet-D8AI-3YR.js","/play/assets/SettingsSheet-EYfn_ZBA.js","/play/assets/ShareSheet-C3dJvlR8.js","/play/assets/ShareSheet-D_a5F9BZ.css","/play/assets/Sheets-GtmtImiG.js","/play/assets/SkyRecords-BROv-0dr.js","/play/assets/SkyRecords-CXmR6mK2.css","/play/assets/SmartCubeMount-C05gDuFq.js","/play/assets/SmartCubeMount-DNSu9C-J.css","/play/assets/SmartOffer-4z38H0F-.js","/play/assets/SmartOffer-Bg5MZJkP.css","/play/assets/SolveSheet-bdSgdKCO.js","/play/assets/WatchLayer-Cya7HU9f.js","/play/assets/WatchLayer-D-2zwwoR.css","/play/assets/World-PugRag0c.js","/play/assets/World-zOsguwo0.css","/play/assets/WorldLeagues-BZQboRIt.js","/play/assets/WorldLeagues-C0wej4nd.css","/play/assets/WorldLink-23aih5lm.js","/play/assets/WorldWatch-k8T6RaT9.js","/play/assets/actions-DQUCn3-n.js","/play/assets/bandRoom-DOES7nAJ.js","/play/assets/bests-DHPMMucI.js","/play/assets/board-B9NROEte.js","/play/assets/cheat-D9yFaCLB.css","/play/assets/clouds-C5OtG5hg.webp","/play/assets/cockpit-29RA0TnQ.css","/play/assets/cockpit-CRCMgvWE.js","/play/assets/contract-DwJsU_9h.js","/play/assets/controls-DY8IjTa0.js","/play/assets/core-6Fox2abY.js","/play/assets/cube-iSAOp81T.js","/play/assets/debug-e29s2OK3.js","/play/assets/download-CmO0QBqH.js","/play/assets/duel-CuuhWITX.css","/play/assets/earth-CvNxVQs_.webp","/play/assets/earth-CvpIyS-H.js","/play/assets/earthDownload-Kb8WfzK0.js","/play/assets/earthLevels-CSK8qppi.js","/play/assets/earthTextures-BMn3trwT.js","/play/assets/environment-CQvEdt1d.js","/play/assets/facelets-CtRHj3-H.js","/play/assets/features-D4dUVg3H.js","/play/assets/follow-ZLDDS95n.js","/play/assets/forest-D68Bxaqq.js","/play/assets/format-CT6fbooV.js","/play/assets/frame-BVWJ_ivi.js","/play/assets/frameTime-jUiMf6Vt.js","/play/assets/gps-CdJJ24lq.css","/play/assets/helpShowsEdit-DBTyM5oi.js","/play/assets/identity-C-wlmO54.js","/play/assets/index-BWRaH68W.css","/play/assets/index-D27VUDK6.js","/play/assets/jetbrains-mono-cyrillic-500-normal-DJqRU3vO.woff","/play/assets/jetbrains-mono-cyrillic-500-normal-DmUKJPL_.woff2","/play/assets/jetbrains-mono-greek-500-normal-D7SFKleX.woff","/play/assets/jetbrains-mono-greek-500-normal-JpySY46c.woff2","/play/assets/jetbrains-mono-latin-500-normal-BWZEU5yA.woff2","/play/assets/jetbrains-mono-latin-500-normal-CJOVTJB7.woff","/play/assets/jetbrains-mono-latin-ext-500-normal-Cut-4mMH.woff2","/play/assets/jetbrains-mono-latin-ext-500-normal-ckzbgY84.woff","/play/assets/jetbrains-mono-vietnamese-500-normal-DNRqzVM1.woff","/play/assets/keyHints-06D0FPgV.js","/play/assets/keys-BMdKzqYR.js","/play/assets/lang-DyXZ4AgC.js","/play/assets/lantern-BK0VVV2X.js","/play/assets/lazyDebug-dBCu4mmC.js","/play/assets/leave-W35MEPZk.js","/play/assets/legacyLooks-CoWBEvx-.js","/play/assets/listName-CrvBFvSE.js","/play/assets/listen-pyZw7ec5.js","/play/assets/lookColors-DPp3Z3Du.js","/play/assets/looks-nBzBcM18.js","/play/assets/marks-DhD57rME.js","/play/assets/measure-DQkCV5ok.js","/play/assets/messages.nb-BMDNYnGy.js","/play/assets/migrations-CqLXANnM.js","/play/assets/moveText-BJI-1Pr_.js","/play/assets/name-DwzOVzEQ.js","/play/assets/notation-CaTfMHiJ.js","/play/assets/ocean-fKNgDhZU.js","/play/assets/orientation-B-U0aCyU.js","/play/assets/paint-NrpNeYTe.js","/play/assets/pending-CeDeLcbR.js","/play/assets/place-BwP5FIXz.js","/play/assets/placeCache-Bils8dln.js","/play/assets/plan-C3jIFBD1.js","/play/assets/playPlan-CapbV7Bf.js","/play/assets/precompile-DPZwKZPA.js","/play/assets/prefs-DjBNJ4rd.js","/play/assets/preload-helper-6DGb1DyC.js","/play/assets/ranked-DAlcpVJa.css","/play/assets/ranked-vR76nBOS.js","/play/assets/rankedFlow-B3S5tydG.js","/play/assets/rankedSession-kQzZahpv.js","/play/assets/rankedTwo-CIvvFsEU.js","/play/assets/react-CFYXFdqO.js","/play/assets/realStart-DkYuOIn9.js","/play/assets/recognize-CmBWoua2.js","/play/assets/replay-ChvWIbxr.js","/play/assets/replayDb-C6U2CxT7.js","/play/assets/replayLog-P6fIxFcG.js","/play/assets/replays-CZyVxpxW.js","/play/assets/rolldown-runtime-XKyaHtl9.js","/play/assets/roundFlow-BL9CzFSj.js","/play/assets/roundMachine-BnDd3vHg.js","/play/assets/roundView-BiQvIrZH.js","/play/assets/rounds-Bk2NBpDt.js","/play/assets/rules-DJUn4HCk.js","/play/assets/rules2-D1EqYLSe.js","/play/assets/scan-CCvwulkd.js","/play/assets/scene-ULXH28wE.js","/play/assets/schibsted-grotesk-latin-500-normal-Ba39e-CX.woff","/play/assets/schibsted-grotesk-latin-500-normal-rf9C4Thp.woff2","/play/assets/schibsted-grotesk-latin-600-normal-BieE9YjJ.woff","/play/assets/schibsted-grotesk-latin-600-normal-Czv9Obfv.woff2","/play/assets/schibsted-grotesk-latin-700-normal-BkH0uJ1o.woff2","/play/assets/schibsted-grotesk-latin-700-normal-Dz-okVa0.woff","/play/assets/schibsted-grotesk-latin-800-normal-CIaq-TR1.woff2","/play/assets/schibsted-grotesk-latin-800-normal-Dl5-MP1T.woff","/play/assets/schibsted-grotesk-latin-ext-500-normal-BjmYCtCC.woff","/play/assets/schibsted-grotesk-latin-ext-500-normal-Ch1izu81.woff2","/play/assets/schibsted-grotesk-latin-ext-600-normal-C5pQPdUJ.woff2","/play/assets/schibsted-grotesk-latin-ext-600-normal-DQsnXf5q.woff","/play/assets/schibsted-grotesk-latin-ext-700-normal-DDW2aNyx.woff","/play/assets/schibsted-grotesk-latin-ext-700-normal-o210KhU4.woff2","/play/assets/schibsted-grotesk-latin-ext-800-normal-CZWJQj-F.woff2","/play/assets/schibsted-grotesk-latin-ext-800-normal-DS3YHxa9.woff","/play/assets/scrambler-C5ttbS3a.js","/play/assets/scrambler.worker-BdiG_Bnn.js","/play/assets/scrambles-ZaTfaPaa.js","/play/assets/sea-CiXG2hjt.webp","/play/assets/shareCard-DAyOlnpO.js","/play/assets/shell-CJWZtMIw.js","/play/assets/sky-DH0IOF_4.js","/play/assets/slices-DZrzc4lX.js","/play/assets/snapshot-TQ0KwNoP.js","/play/assets/soundKit-03-sSh2j.js","/play/assets/soundProfiles-P1M56CQL.js","/play/assets/stein-MdlV_WPL.js","/play/assets/stein-atlas-DIHe4h0B.webp","/play/assets/stopt-BmINEaBJ.js","/play/assets/store-Bj_loXii.js","/play/assets/studioRig-D3o7HlsV.js","/play/assets/t-uj0sglQ4.js","/play/assets/terrain.worker-CqBzxqHc.js","/play/assets/terrainCache-us76TUyH.js","/play/assets/text-BCK7wiZu.js","/play/assets/text-BST2aj7k.js","/play/assets/three-DU1byTKr.js","/play/assets/tokens-CVRN3UQW.js","/play/assets/version-CHotYVrF.js","/play/assets/viewControl-99dV3DP2.js","/play/assets/wipeFlow-Cmg89Vip.js","/play/assets/wiping-C43ZGAKh.js","/play/assets/worldHint-_vQIgNxi.js","/play/assets/worldModel-C6knXwy5.js","/play/assets/worldNav-lhsFNk4K.js","/play/icons/apple-touch-icon.png","/play/icons/favicon-32.png","/play/icons/favicon-64.png","/play/icons/icon-1024.png","/play/icons/icon-192.png","/play/icons/icon-512.png","/play/icons/maskable-192.png","/play/icons/maskable-512.png","/play/icons/monochrome-432.png","/play/index.html","/play/leaderboard-rules.html","/play/lisenser.txt","/play/manifest.webmanifest","/play/privacy.html","/play/screenshots/bred.jpg","/play/screenshots/telefon.jpg","/play/splash/splash-1125x2436.png","/play/splash/splash-1170x2532.png","/play/splash/splash-1179x2556.png","/play/splash/splash-1206x2622.png","/play/splash/splash-1284x2778.png","/play/splash/splash-1290x2796.png","/play/splash/splash-1320x2868.png","/play/splash/splash-750x1334.png","/play/splash/splash-828x1792.png"]);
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
