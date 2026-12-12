/* Kube – service worker, versjon 8cd92117e399 */
const BASE = "/play/";
// Navnet inneholder stien, så flere apper på samme domene (for eksempel github.io) ikke rydder hverandres lager.
const PREFIX = 'kube:' + BASE + ':';
const CACHE = PREFIX + '8cd92117e399';
const FILES = ["/play/index.html","/play/manifest.webmanifest","/play/icons/icon-192.png","/play/icons/maskable-192.png","/play/icons/apple-touch-icon.png","/play/icons/favicon-32.png","/play/assets/AboutSheet-Bgv5dWtQ.js","/play/assets/actions-CPifNRI9.js","/play/assets/bandRoom-D_eQg0oD.js","/play/assets/bests-CSYOvwDM.js","/play/assets/board-BsZASZOC.js","/play/assets/cheat-D9yFaCLB.css","/play/assets/clouds-C5OtG5hg.webp","/play/assets/cockpit-29RA0TnQ.css","/play/assets/cockpit-CRCMgvWE.js","/play/assets/contract-D6TaBKT-.js","/play/assets/controls-DY8IjTa0.js","/play/assets/core-6Fox2abY.js","/play/assets/cube-iSAOp81T.js","/play/assets/debug-e29s2OK3.js","/play/assets/download-CmO0QBqH.js","/play/assets/duel-CuuhWITX.css","/play/assets/DuelLayers-DOyV5YMV.js","/play/assets/earth-CfeF9slu.js","/play/assets/earth-CvNxVQs_.webp","/play/assets/earthDownload-BEjTPmGi.js","/play/assets/earthLevels-CSK8qppi.js","/play/assets/earthTextures-BMn3trwT.js","/play/assets/environment-CQvEdt1d.js","/play/assets/facelets-CtRHj3-H.js","/play/assets/facelets2-Cx2n3M3g.js","/play/assets/FailedBody-D2A76Hr5.js","/play/assets/features-D4dUVg3H.js","/play/assets/FeedbackSheet-D9719sYy.js","/play/assets/follow-BrBYgW4c.js","/play/assets/forest-D68Bxaqq.js","/play/assets/format-B__5HQGm.js","/play/assets/frame-BVWJ_ivi.js","/play/assets/frameTime-B0gFDTOs.js","/play/assets/gps-CdJJ24lq.css","/play/assets/GpsScreen-C9ibyfFH.js","/play/assets/GpsScreen-DtP78DDB.css","/play/assets/GuideCheck-k5GdN_t-.js","/play/assets/helpShowsEdit-C-ioKX60.js","/play/assets/identity-C-wlmO54.js","/play/assets/index-BWRaH68W.css","/play/assets/index-DfDfTF8t.js","/play/assets/jetbrains-mono-latin-500-normal-BWZEU5yA.woff2","/play/assets/jetbrains-mono-latin-ext-500-normal-Cut-4mMH.woff2","/play/assets/JoinScreen-DHmpxD5V.js","/play/assets/keyHints-06D0FPgV.js","/play/assets/keys-BMdKzqYR.js","/play/assets/klipp-DZ0_18mP.js","/play/assets/KTX2Loader-ByiqbxeH.js","/play/assets/lang-DyXZ4AgC.js","/play/assets/lantern-BK0VVV2X.js","/play/assets/lazyDebug-DMlplIwd.js","/play/assets/leave-BDuMywS6.js","/play/assets/legacyLooks-CoWBEvx-.js","/play/assets/listen-eRfkYB5a.js","/play/assets/listName-C-e7NU7z.js","/play/assets/lookColors-DPp3Z3Du.js","/play/assets/looks-nBzBcM18.js","/play/assets/marks-DhD57rME.js","/play/assets/measure-DQkCV5ok.js","/play/assets/messages.nb-BMDNYnGy.js","/play/assets/migrations-CqLXANnM.js","/play/assets/MovePad-q7KtqyIy.css","/play/assets/MovePad-ZzwZgaNO.js","/play/assets/MoveSigns-BSx5_hy0.js","/play/assets/moveText-BJI-1Pr_.js","/play/assets/MyReplay-BljUtL0x.js","/play/assets/name-DwzOVzEQ.js","/play/assets/notation-CaTfMHiJ.js","/play/assets/ocean-fKNgDhZU.js","/play/assets/orientation-B-U0aCyU.js","/play/assets/paint-B7tMO1S2.js","/play/assets/pending-Ds-lGg30.js","/play/assets/place-BwP5FIXz.js","/play/assets/placeCache-Bils8dln.js","/play/assets/plan-C3jIFBD1.js","/play/assets/PlayHelpRow-CbvCVluH.js","/play/assets/playPlan-CapbV7Bf.js","/play/assets/precompile-DPZwKZPA.js","/play/assets/prefs-DjBNJ4rd.js","/play/assets/preload-helper-6DGb1DyC.js","/play/assets/ranked-DAlcpVJa.css","/play/assets/ranked-DFDJ33O7.js","/play/assets/rankedFlow-jP55zzSt.js","/play/assets/RankedScreen-DCfPeUyk.js","/play/assets/rankedSession-BIcSE4Zq.js","/play/assets/rankedTwo-BTn3xbiJ.js","/play/assets/react-CFYXFdqO.js","/play/assets/realStart-BnrhRwbM.js","/play/assets/Recipe-Clj72zoT.js","/play/assets/recognize-CmBWoua2.js","/play/assets/replay-DHUTu0PX.js","/play/assets/replayDb-C6U2CxT7.js","/play/assets/replayLog-CDf174ty.js","/play/assets/replays-YWM4h1fw.js","/play/assets/rolldown-runtime-XKyaHtl9.js","/play/assets/roundFlow-BwwWPXD3.js","/play/assets/roundMachine-CX5-Of0c.js","/play/assets/rounds-Bk2NBpDt.js","/play/assets/RoundScreen-MJYmJz-x.css","/play/assets/RoundScreen-ruP6NdHk.js","/play/assets/roundView-BGuxU23k.js","/play/assets/rules-DJUn4HCk.js","/play/assets/rules2-DSAsyxHE.js","/play/assets/Say-BkohEU0H.js","/play/assets/scan-CCvwulkd.js","/play/assets/ScanExperience-5HboMSTk.js","/play/assets/ScanScreen-BDGJyVml.js","/play/assets/ScanScreen-Db4HH_G0.css","/play/assets/scene-DPxAUkfV.js","/play/assets/schibsted-grotesk-latin-500-normal-rf9C4Thp.woff2","/play/assets/schibsted-grotesk-latin-600-normal-Czv9Obfv.woff2","/play/assets/schibsted-grotesk-latin-700-normal-BkH0uJ1o.woff2","/play/assets/schibsted-grotesk-latin-800-normal-CIaq-TR1.woff2","/play/assets/schibsted-grotesk-latin-ext-500-normal-Ch1izu81.woff2","/play/assets/schibsted-grotesk-latin-ext-600-normal-C5pQPdUJ.woff2","/play/assets/schibsted-grotesk-latin-ext-700-normal-o210KhU4.woff2","/play/assets/schibsted-grotesk-latin-ext-800-normal-CZWJQj-F.woff2","/play/assets/scrambler-C5ttbS3a.js","/play/assets/scrambler.worker-BdiG_Bnn.js","/play/assets/scrambles-ZaTfaPaa.js","/play/assets/ScrambleSheet-CG0r84By.js","/play/assets/ScramblesSheet-BsuHiLKg.js","/play/assets/ScrambleSteps-6jyJVimS.css","/play/assets/ScrambleSteps-CJlPJoTd.js","/play/assets/ScrambleView-C-B8k9JY.js","/play/assets/sea-CiXG2hjt.webp","/play/assets/SettingsSheet-Cbe8QRqe.js","/play/assets/shareCard-DTJt5Esv.js","/play/assets/ShareSheet-DZI_t7EL.js","/play/assets/ShareSheet-D_a5F9BZ.css","/play/assets/Sheets-Bf4c9pee.js","/play/assets/shell-CJWZtMIw.js","/play/assets/sky-DH0IOF_4.js","/play/assets/SkyRecords-BhT5u_Q4.js","/play/assets/SkyRecords-C1yZebGl.css","/play/assets/slices-DZrzc4lX.js","/play/assets/SmartCubeMount-CY8Vu4bH.js","/play/assets/SmartCubeMount-DNSu9C-J.css","/play/assets/SmartOffer-agFxB_j_.js","/play/assets/SmartOffer-Bg5MZJkP.css","/play/assets/snapshot-TQ0KwNoP.js","/play/assets/SolveSheet-vBuUFdKS.js","/play/assets/soundClipsPlayer-DYrN23SQ.js","/play/assets/stein-atlas-DIHe4h0B.webp","/play/assets/stein-MdlV_WPL.js","/play/assets/stopt-BmINEaBJ.js","/play/assets/store-wFnr4yuO.js","/play/assets/studioRig-D3o7HlsV.js","/play/assets/t-D39N9HAQ.js","/play/assets/terrain.worker-CqBzxqHc.js","/play/assets/terrainCache-us76TUyH.js","/play/assets/text-BCK7wiZu.js","/play/assets/text-DnolVzLf.js","/play/assets/three-DU1byTKr.js","/play/assets/tokens-CVRN3UQW.js","/play/assets/version-BwL6dPES.js","/play/assets/viewControl-99dV3DP2.js","/play/assets/WatchLayer-D-2zwwoR.css","/play/assets/WatchLayer-D8p5Pwkx.js","/play/assets/wipeFlow-DiKfsOc5.js","/play/assets/wiping-C43ZGAKh.js","/play/assets/World-J-Tpo6Ri.js","/play/assets/World-zOsguwo0.css","/play/assets/worldHint-_vQIgNxi.js","/play/assets/WorldLeagues-C0wej4nd.css","/play/assets/WorldLeagues-D64k--Vy.js","/play/assets/WorldLink-Cu-fxCS-.js","/play/assets/worldModel-CIaX5Ev8.js","/play/assets/worldNav-p4Eyd46i.js","/play/assets/WorldWatch-BPr1ItBK.js","/play/icons/monochrome-432.png","/play/leaderboard-rules.html","/play/privacy.html"];
// Sidene i bygget som ikke er appen (for eksempel personvern.html eller lisenser.txt), som stier i adressen.
const PAGES = ["/play/leaderboard-rules.html","/play/lisenser.txt","/play/privacy.html"];
const ENTRY = "/play/assets/index-DfDfTF8t.js";
// Alle filene i bygget (uten steder/, som har sitt eget lager), som stier i adressen. Bare disse svarer service workeren på fra lageret, og bare disse lagres.
const KNOWN = new Set(["/play/assets/AboutSheet-Bgv5dWtQ.js","/play/assets/DuelLayers-DOyV5YMV.js","/play/assets/FailedBody-D2A76Hr5.js","/play/assets/FeedbackSheet-D9719sYy.js","/play/assets/GpsScreen-C9ibyfFH.js","/play/assets/GpsScreen-DtP78DDB.css","/play/assets/GuideCheck-k5GdN_t-.js","/play/assets/JoinScreen-DHmpxD5V.js","/play/assets/KTX2Loader-ByiqbxeH.js","/play/assets/MovePad-ZzwZgaNO.js","/play/assets/MovePad-q7KtqyIy.css","/play/assets/MoveSigns-BSx5_hy0.js","/play/assets/MyReplay-BljUtL0x.js","/play/assets/PlayHelpRow-CbvCVluH.js","/play/assets/RankedScreen-DCfPeUyk.js","/play/assets/Recipe-Clj72zoT.js","/play/assets/RoundScreen-MJYmJz-x.css","/play/assets/RoundScreen-ruP6NdHk.js","/play/assets/Say-BkohEU0H.js","/play/assets/ScanExperience-5HboMSTk.js","/play/assets/ScanScreen-BDGJyVml.js","/play/assets/ScanScreen-Db4HH_G0.css","/play/assets/ScrambleSheet-CG0r84By.js","/play/assets/ScrambleSteps-6jyJVimS.css","/play/assets/ScrambleSteps-CJlPJoTd.js","/play/assets/ScrambleView-C-B8k9JY.js","/play/assets/ScramblesSheet-BsuHiLKg.js","/play/assets/SettingsSheet-Cbe8QRqe.js","/play/assets/ShareSheet-DZI_t7EL.js","/play/assets/ShareSheet-D_a5F9BZ.css","/play/assets/Sheets-Bf4c9pee.js","/play/assets/SkyRecords-BhT5u_Q4.js","/play/assets/SkyRecords-C1yZebGl.css","/play/assets/SmartCubeMount-CY8Vu4bH.js","/play/assets/SmartCubeMount-DNSu9C-J.css","/play/assets/SmartOffer-Bg5MZJkP.css","/play/assets/SmartOffer-agFxB_j_.js","/play/assets/SolveSheet-vBuUFdKS.js","/play/assets/WatchLayer-D-2zwwoR.css","/play/assets/WatchLayer-D8p5Pwkx.js","/play/assets/World-J-Tpo6Ri.js","/play/assets/World-zOsguwo0.css","/play/assets/WorldLeagues-C0wej4nd.css","/play/assets/WorldLeagues-D64k--Vy.js","/play/assets/WorldLink-Cu-fxCS-.js","/play/assets/WorldWatch-BPr1ItBK.js","/play/assets/actions-CPifNRI9.js","/play/assets/bandRoom-D_eQg0oD.js","/play/assets/bests-CSYOvwDM.js","/play/assets/board-BsZASZOC.js","/play/assets/cheat-D9yFaCLB.css","/play/assets/clouds-C5OtG5hg.webp","/play/assets/cockpit-29RA0TnQ.css","/play/assets/cockpit-CRCMgvWE.js","/play/assets/contract-D6TaBKT-.js","/play/assets/controls-DY8IjTa0.js","/play/assets/core-6Fox2abY.js","/play/assets/cube-iSAOp81T.js","/play/assets/debug-e29s2OK3.js","/play/assets/download-CmO0QBqH.js","/play/assets/duel-CuuhWITX.css","/play/assets/earth-CfeF9slu.js","/play/assets/earth-CvNxVQs_.webp","/play/assets/earthDownload-BEjTPmGi.js","/play/assets/earthLevels-CSK8qppi.js","/play/assets/earthTextures-BMn3trwT.js","/play/assets/environment-CQvEdt1d.js","/play/assets/facelets-CtRHj3-H.js","/play/assets/facelets2-Cx2n3M3g.js","/play/assets/features-D4dUVg3H.js","/play/assets/follow-BrBYgW4c.js","/play/assets/forest-D68Bxaqq.js","/play/assets/format-B__5HQGm.js","/play/assets/frame-BVWJ_ivi.js","/play/assets/frameTime-B0gFDTOs.js","/play/assets/gps-CdJJ24lq.css","/play/assets/helpShowsEdit-C-ioKX60.js","/play/assets/identity-C-wlmO54.js","/play/assets/index-BWRaH68W.css","/play/assets/index-DfDfTF8t.js","/play/assets/jetbrains-mono-cyrillic-500-normal-DJqRU3vO.woff","/play/assets/jetbrains-mono-cyrillic-500-normal-DmUKJPL_.woff2","/play/assets/jetbrains-mono-greek-500-normal-D7SFKleX.woff","/play/assets/jetbrains-mono-greek-500-normal-JpySY46c.woff2","/play/assets/jetbrains-mono-latin-500-normal-BWZEU5yA.woff2","/play/assets/jetbrains-mono-latin-500-normal-CJOVTJB7.woff","/play/assets/jetbrains-mono-latin-ext-500-normal-Cut-4mMH.woff2","/play/assets/jetbrains-mono-latin-ext-500-normal-ckzbgY84.woff","/play/assets/jetbrains-mono-vietnamese-500-normal-DNRqzVM1.woff","/play/assets/keyHints-06D0FPgV.js","/play/assets/keys-BMdKzqYR.js","/play/assets/klipp-DZ0_18mP.js","/play/assets/kubelyd-CEjb4k5i.wav","/play/assets/lang-DyXZ4AgC.js","/play/assets/lantern-BK0VVV2X.js","/play/assets/lazyDebug-DMlplIwd.js","/play/assets/leave-BDuMywS6.js","/play/assets/legacyLooks-CoWBEvx-.js","/play/assets/listName-C-e7NU7z.js","/play/assets/listen-eRfkYB5a.js","/play/assets/lookColors-DPp3Z3Du.js","/play/assets/looks-nBzBcM18.js","/play/assets/marks-DhD57rME.js","/play/assets/measure-DQkCV5ok.js","/play/assets/messages.nb-BMDNYnGy.js","/play/assets/migrations-CqLXANnM.js","/play/assets/moveText-BJI-1Pr_.js","/play/assets/name-DwzOVzEQ.js","/play/assets/notation-CaTfMHiJ.js","/play/assets/ocean-fKNgDhZU.js","/play/assets/orientation-B-U0aCyU.js","/play/assets/paint-B7tMO1S2.js","/play/assets/pending-Ds-lGg30.js","/play/assets/place-BwP5FIXz.js","/play/assets/placeCache-Bils8dln.js","/play/assets/plan-C3jIFBD1.js","/play/assets/playPlan-CapbV7Bf.js","/play/assets/precompile-DPZwKZPA.js","/play/assets/prefs-DjBNJ4rd.js","/play/assets/preload-helper-6DGb1DyC.js","/play/assets/ranked-DAlcpVJa.css","/play/assets/ranked-DFDJ33O7.js","/play/assets/rankedFlow-jP55zzSt.js","/play/assets/rankedSession-BIcSE4Zq.js","/play/assets/rankedTwo-BTn3xbiJ.js","/play/assets/react-CFYXFdqO.js","/play/assets/realStart-BnrhRwbM.js","/play/assets/recognize-CmBWoua2.js","/play/assets/replay-DHUTu0PX.js","/play/assets/replayDb-C6U2CxT7.js","/play/assets/replayLog-CDf174ty.js","/play/assets/replays-YWM4h1fw.js","/play/assets/rolldown-runtime-XKyaHtl9.js","/play/assets/roundFlow-BwwWPXD3.js","/play/assets/roundMachine-CX5-Of0c.js","/play/assets/roundView-BGuxU23k.js","/play/assets/rounds-Bk2NBpDt.js","/play/assets/rules-DJUn4HCk.js","/play/assets/rules2-DSAsyxHE.js","/play/assets/scan-CCvwulkd.js","/play/assets/scene-DPxAUkfV.js","/play/assets/schibsted-grotesk-latin-500-normal-Ba39e-CX.woff","/play/assets/schibsted-grotesk-latin-500-normal-rf9C4Thp.woff2","/play/assets/schibsted-grotesk-latin-600-normal-BieE9YjJ.woff","/play/assets/schibsted-grotesk-latin-600-normal-Czv9Obfv.woff2","/play/assets/schibsted-grotesk-latin-700-normal-BkH0uJ1o.woff2","/play/assets/schibsted-grotesk-latin-700-normal-Dz-okVa0.woff","/play/assets/schibsted-grotesk-latin-800-normal-CIaq-TR1.woff2","/play/assets/schibsted-grotesk-latin-800-normal-Dl5-MP1T.woff","/play/assets/schibsted-grotesk-latin-ext-500-normal-BjmYCtCC.woff","/play/assets/schibsted-grotesk-latin-ext-500-normal-Ch1izu81.woff2","/play/assets/schibsted-grotesk-latin-ext-600-normal-C5pQPdUJ.woff2","/play/assets/schibsted-grotesk-latin-ext-600-normal-DQsnXf5q.woff","/play/assets/schibsted-grotesk-latin-ext-700-normal-DDW2aNyx.woff","/play/assets/schibsted-grotesk-latin-ext-700-normal-o210KhU4.woff2","/play/assets/schibsted-grotesk-latin-ext-800-normal-CZWJQj-F.woff2","/play/assets/schibsted-grotesk-latin-ext-800-normal-DS3YHxa9.woff","/play/assets/scrambler-C5ttbS3a.js","/play/assets/scrambler.worker-BdiG_Bnn.js","/play/assets/scrambles-ZaTfaPaa.js","/play/assets/sea-CiXG2hjt.webp","/play/assets/shareCard-DTJt5Esv.js","/play/assets/shell-CJWZtMIw.js","/play/assets/sky-DH0IOF_4.js","/play/assets/slices-DZrzc4lX.js","/play/assets/snapshot-TQ0KwNoP.js","/play/assets/soundClipsPlayer-DYrN23SQ.js","/play/assets/stein-MdlV_WPL.js","/play/assets/stein-atlas-DIHe4h0B.webp","/play/assets/stopt-BmINEaBJ.js","/play/assets/store-wFnr4yuO.js","/play/assets/studioRig-D3o7HlsV.js","/play/assets/t-D39N9HAQ.js","/play/assets/terrain.worker-CqBzxqHc.js","/play/assets/terrainCache-us76TUyH.js","/play/assets/text-BCK7wiZu.js","/play/assets/text-DnolVzLf.js","/play/assets/three-DU1byTKr.js","/play/assets/tokens-CVRN3UQW.js","/play/assets/version-BwL6dPES.js","/play/assets/viewControl-99dV3DP2.js","/play/assets/wipeFlow-DiKfsOc5.js","/play/assets/wiping-C43ZGAKh.js","/play/assets/worldHint-_vQIgNxi.js","/play/assets/worldModel-CIaX5Ev8.js","/play/assets/worldNav-p4Eyd46i.js","/play/icons/apple-touch-icon.png","/play/icons/favicon-32.png","/play/icons/favicon-64.png","/play/icons/icon-1024.png","/play/icons/icon-192.png","/play/icons/icon-512.png","/play/icons/maskable-192.png","/play/icons/maskable-512.png","/play/icons/monochrome-432.png","/play/index.html","/play/leaderboard-rules.html","/play/lisenser.txt","/play/manifest.webmanifest","/play/privacy.html","/play/screenshots/bred.jpg","/play/screenshots/telefon.jpg","/play/splash/splash-1125x2436.png","/play/splash/splash-1170x2532.png","/play/splash/splash-1179x2556.png","/play/splash/splash-1206x2622.png","/play/splash/splash-1284x2778.png","/play/splash/splash-1290x2796.png","/play/splash/splash-1320x2868.png","/play/splash/splash-750x1334.png","/play/splash/splash-828x1792.png"]);
// Filer ved behov som tas med fra forrige lager når navnet er det samme (vri-lyden, R5). De hentes aldri ved installasjonen.
const KEEP = ["/play/assets/kubelyd-CEjb4k5i.wav"];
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
      // Det som er hentet ved behov før (vri-lyden), blir med når navnet er det samme. Det som ikke finnes, hentes ikke.
      for (const url of KEEP) {
        const kept = await previous(url);
        if (kept) await cache.put(url, kept);
      }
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
  // Forsiden vil vise appen i rammen og spør den nye versjonen som venter, om den kan ta over nå (landing/index.html, nyesteIRammen; Wing 06.12).
  // Den tar over bare når ingen side under BASE er åpen: da lastes ingen annen fane på nytt, og ingen gammel side mister filene sine. Ellers venter forsiden.
  if (event.data === 'ramme' && event.ports && event.ports[0]) {
    const port = event.ports[0];
    // Er denne versjonen den som venter? self.serviceWorker finnes i nyere nettlesere; ellers sendes meldingen bare til reg.waiting (forsiden), så en ventende finnes.
    const venter = self.serviceWorker ? self.serviceWorker.state === 'installed' : !!self.registration.waiting;
    event.waitUntil(
      self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
        const apper = list.filter((c) => { try { return new URL(c.url).pathname.startsWith(BASE); } catch (e) { return false; } }).length;
        if (!venter) return void port.postMessage('ikke-ventende');
        if (apper > 0) return void port.postMessage('opptatt');
        self.skipWaiting();
        port.postMessage('tar-over');
      }),
    );
  }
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
