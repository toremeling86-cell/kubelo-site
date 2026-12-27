/* Kube – service worker, versjon 0ff24f203c05 */
const BASE = "/play/";
// Navnet inneholder stien, så flere apper på samme domene (for eksempel github.io) ikke rydder hverandres lager.
const PREFIX = 'kube:' + BASE + ':';
const CACHE = PREFIX + '0ff24f203c05';
const FILES = ["/play/index.html","/play/manifest.webmanifest","/play/icons/icon-192.png","/play/icons/maskable-192.png","/play/icons/apple-touch-icon.png","/play/icons/favicon-32.png","/play/assets/AboutSheet-D-PbYcV5.js","/play/assets/actions-B4EoKHqt.js","/play/assets/backup-DYm38UBB.js","/play/assets/bandRoom-BH6uIiXX.js","/play/assets/bests-BgQ_GCxJ.js","/play/assets/board-BOqhJNs0.js","/play/assets/challenge-ykjBBj43.js","/play/assets/cheat-CCJtiRxL.css","/play/assets/ChunkBoundary-CFXp1xga.js","/play/assets/clouds-QR6qh6j-.webp","/play/assets/cockpit-CrmIAjWZ.js","/play/assets/cockpit-Do7uNrrw.css","/play/assets/contract-CPyBdS3W.js","/play/assets/controls-fs9l9ile.js","/play/assets/core-6Fox2abY.js","/play/assets/cube-iSAOp81T.js","/play/assets/CubesScreen-6u5ab7nb.css","/play/assets/CubesScreen-B12J8v0n.js","/play/assets/debug-e29s2OK3.js","/play/assets/dom-2FXj3HYi.js","/play/assets/download-CtERMznk.js","/play/assets/duel-BNcLNMiq.css","/play/assets/duel-CY_OHoYl.js","/play/assets/DuelLayers-DgkB-BW8.js","/play/assets/earth-BMwdhhu3.js","/play/assets/earth-CvNxVQs_.webp","/play/assets/earthDownload-Nu_zq663.js","/play/assets/earthLevels-CSK8qppi.js","/play/assets/earthTextures-DyUOoDAN.js","/play/assets/environment-0AKSZJ6Q.js","/play/assets/facelets-CYJmnL7U.js","/play/assets/facelets2-B5-L2laf.js","/play/assets/FailedBody-B19kAN3W.js","/play/assets/failMailto-B9hPnIIc.js","/play/assets/features-D4dUVg3H.js","/play/assets/FeedbackSheet-Dh5eppvp.js","/play/assets/forest-d9PqNKD-.js","/play/assets/frameTime-Bpcsjf71.js","/play/assets/gps-CcFEHWeB.css","/play/assets/gps-DabP-MGC.js","/play/assets/GpsScreen-BjSzSoDI.js","/play/assets/GpsScreen-Bu9OyuAm.css","/play/assets/GuideCheck-BRwe21fT.js","/play/assets/helpShowsEdit-B32iPLdI.js","/play/assets/homePose-Dwt0Pxug.js","/play/assets/identity-B8QrPm73.js","/play/assets/idle-Urq_uY1z.js","/play/assets/index-CosgxwXj.js","/play/assets/index-ImAxk6r1.css","/play/assets/jetbrains-mono-latin-500-normal-BWZEU5yA.woff2","/play/assets/jetbrains-mono-latin-ext-500-normal-Cut-4mMH.woff2","/play/assets/JoinScreen-C6nhgk-o.js","/play/assets/keyHints-06D0FPgV.js","/play/assets/keys-C0WUKiCO.js","/play/assets/klipp-DZ0_18mP.js","/play/assets/KTX2Loader-BCjs1eJo.js","/play/assets/lantern-Cdmvb2ai.js","/play/assets/layerGhost-D_YE1sUY.js","/play/assets/lazyDebug-M_14-adM.js","/play/assets/learn-RYCiwlZX.js","/play/assets/leave-B-GgEpTU.js","/play/assets/legacyLooks-C4l0uBsz.js","/play/assets/listen-eRfkYB5a.js","/play/assets/listName-DkeEyGQ9.js","/play/assets/lookColors-DPp3Z3Du.js","/play/assets/looks-BaSQCGtF.js","/play/assets/marks-DhD57rME.js","/play/assets/measure-F1-SVTjJ.js","/play/assets/messages-BHbWmNkA.js","/play/assets/messages.nb-BNZidl_s.js","/play/assets/migrations-Qg347x8W.js","/play/assets/modeTransition-BJMOx1JU.js","/play/assets/moveDir-C0Ei3OQ2.js","/play/assets/MovePad-BAuA56Ya.css","/play/assets/MovePad-BhlUqPZJ.js","/play/assets/MoveSigns-BSx5_hy0.js","/play/assets/moveText-CaCRAv4G.js","/play/assets/MyReplay-yXOSPBVL.js","/play/assets/name-DEF0HrWG.js","/play/assets/nav-DYoiM6D3.js","/play/assets/notation-CaTfMHiJ.js","/play/assets/ocean-FPx_3zs1.js","/play/assets/orientation-BiAhh8qT.js","/play/assets/paint-5xNgcCuX.js","/play/assets/pending-7i5usIhj.js","/play/assets/phoneBackup-DCo0tud2.js","/play/assets/place-DY_pa9fe.js","/play/assets/placeCache-Bils8dln.js","/play/assets/plan-BwMHLLgr.js","/play/assets/PlayHelpRow-Bay_3Dfs.js","/play/assets/playPlan-CC8T2K48.js","/play/assets/precompile-4D_-pxn_.js","/play/assets/prefs-CNxIwf7x.js","/play/assets/preload-helper-6DGb1DyC.js","/play/assets/ranked-aK6PD3iH.css","/play/assets/ranked-DNGg-RAZ.js","/play/assets/rankedFlow-CIgrARyj.js","/play/assets/RankedScreen-vwsx6ryR.js","/play/assets/rankedSession-CSZWbO6l.js","/play/assets/rankedTwo-wMZCwyTp.js","/play/assets/react-CFYXFdqO.js","/play/assets/realStart-Bz80hl--.js","/play/assets/Recipe-CvBo9uqa.js","/play/assets/recognize-CJb3SJy1.js","/play/assets/reload-DylrODQH.js","/play/assets/replay-qsa6ucFi.js","/play/assets/replayDb-C6U2CxT7.js","/play/assets/replayLog-Kyws5OLp.js","/play/assets/replays-DXGNEFfw.js","/play/assets/reveal-CYIZJEs4.js","/play/assets/revealState-CUNmx4nV.js","/play/assets/rewards-B6Oj_bs_.js","/play/assets/rewardsData-A6vNDURy.js","/play/assets/rolldown-runtime-XKyaHtl9.js","/play/assets/roundFlow-BfULOROx.js","/play/assets/roundMachine-CeE25XPt.js","/play/assets/rounds-Bk2NBpDt.js","/play/assets/RoundScreen-5ktvwWJD.js","/play/assets/RoundScreen-C_u3wkk_.css","/play/assets/roundView-B_rJUZL_.js","/play/assets/rules-DJUn4HCk.js","/play/assets/rules2-ORYavFMz.js","/play/assets/saved-Bs529oWY.js","/play/assets/Say-DpYPH_Gw.js","/play/assets/ScanExperience-BxI7rJI4.js","/play/assets/scanHost-9vhr5cs2.js","/play/assets/ScanScreen-Bzt00xsF.js","/play/assets/ScanScreen-B_keHskG.css","/play/assets/scene-KdWRHZLd.js","/play/assets/schibsted-grotesk-latin-500-normal-rf9C4Thp.woff2","/play/assets/schibsted-grotesk-latin-600-normal-Czv9Obfv.woff2","/play/assets/schibsted-grotesk-latin-700-normal-BkH0uJ1o.woff2","/play/assets/schibsted-grotesk-latin-800-normal-CIaq-TR1.woff2","/play/assets/schibsted-grotesk-latin-ext-500-normal-Ch1izu81.woff2","/play/assets/schibsted-grotesk-latin-ext-600-normal-C5pQPdUJ.woff2","/play/assets/schibsted-grotesk-latin-ext-700-normal-o210KhU4.woff2","/play/assets/schibsted-grotesk-latin-ext-800-normal-CZWJQj-F.woff2","/play/assets/scrambler-CNUd_oT3.js","/play/assets/scrambler.worker-BNjCPu-8.js","/play/assets/ScrambleSheet-D_-nqKVJ.js","/play/assets/ScramblesSheet-BHZ5Pohy.js","/play/assets/ScrambleSteps-DII6oGcH.js","/play/assets/ScrambleSteps-DLe-v5hq.css","/play/assets/ScrambleView-DoHA2v8f.js","/play/assets/sea-KcSBlHem.webp","/play/assets/SettingsSheet-DjdILV62.js","/play/assets/shareCard-DQdxm7Y4.js","/play/assets/ShareSheet-CSxxf5wK.js","/play/assets/ShareSheet-D_a5F9BZ.css","/play/assets/SheetHost-BkdPk5ga.js","/play/assets/Sheets-Bxa3GaJb.js","/play/assets/shell-B7K56IN6.js","/play/assets/size2-BU9602Rg.js","/play/assets/sky-B7OsdqRY.js","/play/assets/SkyRecords-B0Q8ffYu.css","/play/assets/SkyRecords-BYCcFxqa.js","/play/assets/slices-BmaEEM2j.js","/play/assets/SmartCubeMount-BIVnHKCf.js","/play/assets/SmartCubeMount-Bq2Mw8VQ.css","/play/assets/smartLinked-B92guKoB.js","/play/assets/SmartOffer-DCesaLVk.js","/play/assets/SmartOffer-_wKVaoWi.css","/play/assets/smartReady-RntSXVxu.js","/play/assets/snapshot-x1H6GhW9.js","/play/assets/solves-BdrLfcGR.js","/play/assets/SolveSheet-Brx4UUVU.js","/play/assets/soundClipsPlayer-DYrN23SQ.js","/play/assets/stein-atlas-DIHe4h0B.webp","/play/assets/stein-EiihSyT8.js","/play/assets/stopt-ilJVEjw_.js","/play/assets/store-CRDP8KlU.js","/play/assets/store-DoP-5_BL.js","/play/assets/store-Fws1wyMi.js","/play/assets/studioRig-DSd5em_8.js","/play/assets/t-CtQlUIEL.js","/play/assets/terrain.worker-CqBzxqHc.js","/play/assets/terrainCache-h8bL-JIo.js","/play/assets/text-B4L2Ol38.js","/play/assets/text-BCOWBfRr.js","/play/assets/text-CUMmMu_g.js","/play/assets/three-D-43MJy7.js","/play/assets/Toasts-D1eQzDwi.css","/play/assets/Toasts-D2405Wd0.js","/play/assets/tokens-CgVohT2h.js","/play/assets/viewControl-CVLfEoxh.js","/play/assets/WatchLayer-Dca0_Gxg.css","/play/assets/WatchLayer-ZZz9WGrX.js","/play/assets/wipeFlow-a9CUexiu.js","/play/assets/wiping-C43ZGAKh.js","/play/assets/World-BYwMBNNy.js","/play/assets/World-qWuyQixY.css","/play/assets/WorldLeagues-Cakuxjie.css","/play/assets/WorldLeagues-DhHI4KUW.js","/play/assets/WorldLink-V5Bt4Y3O.js","/play/assets/worldModel-DdmVlTtG.js","/play/assets/worldNav-Df8Fq8rr.js","/play/assets/WorldWatch-B8oDzaK3.js","/play/icons/monochrome-432.png","/play/leaderboard-rules.html","/play/privacy.html"];
// Sidene i bygget som ikke er appen (for eksempel personvern.html eller lisenser.txt), som stier i adressen.
const PAGES = ["/play/leaderboard-rules.html","/play/lisenser.txt","/play/privacy.html","/play/terms.html"];
const ENTRY = "/play/assets/index-CosgxwXj.js";
// Alle filene i bygget (uten steder/, som har sitt eget lager), som stier i adressen. Bare disse svarer service workeren på fra lageret, og bare disse lagres.
const KNOWN = new Set(["/play/assets/AboutSheet-D-PbYcV5.js","/play/assets/ChunkBoundary-CFXp1xga.js","/play/assets/CubesScreen-6u5ab7nb.css","/play/assets/CubesScreen-B12J8v0n.js","/play/assets/DuelLayers-DgkB-BW8.js","/play/assets/FailedBody-B19kAN3W.js","/play/assets/FeedbackSheet-Dh5eppvp.js","/play/assets/GpsScreen-BjSzSoDI.js","/play/assets/GpsScreen-Bu9OyuAm.css","/play/assets/GuideCheck-BRwe21fT.js","/play/assets/JoinScreen-C6nhgk-o.js","/play/assets/KTX2Loader-BCjs1eJo.js","/play/assets/MovePad-BAuA56Ya.css","/play/assets/MovePad-BhlUqPZJ.js","/play/assets/MoveSigns-BSx5_hy0.js","/play/assets/MyReplay-yXOSPBVL.js","/play/assets/PlayHelpRow-Bay_3Dfs.js","/play/assets/RankedScreen-vwsx6ryR.js","/play/assets/Recipe-CvBo9uqa.js","/play/assets/RoundScreen-5ktvwWJD.js","/play/assets/RoundScreen-C_u3wkk_.css","/play/assets/Say-DpYPH_Gw.js","/play/assets/ScanExperience-BxI7rJI4.js","/play/assets/ScanScreen-B_keHskG.css","/play/assets/ScanScreen-Bzt00xsF.js","/play/assets/ScrambleSheet-D_-nqKVJ.js","/play/assets/ScrambleSteps-DII6oGcH.js","/play/assets/ScrambleSteps-DLe-v5hq.css","/play/assets/ScrambleView-DoHA2v8f.js","/play/assets/ScramblesSheet-BHZ5Pohy.js","/play/assets/SettingsSheet-DjdILV62.js","/play/assets/ShareSheet-CSxxf5wK.js","/play/assets/ShareSheet-D_a5F9BZ.css","/play/assets/SheetHost-BkdPk5ga.js","/play/assets/Sheets-Bxa3GaJb.js","/play/assets/SkyRecords-B0Q8ffYu.css","/play/assets/SkyRecords-BYCcFxqa.js","/play/assets/SmartCubeMount-BIVnHKCf.js","/play/assets/SmartCubeMount-Bq2Mw8VQ.css","/play/assets/SmartOffer-DCesaLVk.js","/play/assets/SmartOffer-_wKVaoWi.css","/play/assets/SolveSheet-Brx4UUVU.js","/play/assets/Toasts-D1eQzDwi.css","/play/assets/Toasts-D2405Wd0.js","/play/assets/WatchLayer-Dca0_Gxg.css","/play/assets/WatchLayer-ZZz9WGrX.js","/play/assets/World-BYwMBNNy.js","/play/assets/World-qWuyQixY.css","/play/assets/WorldLeagues-Cakuxjie.css","/play/assets/WorldLeagues-DhHI4KUW.js","/play/assets/WorldLink-V5Bt4Y3O.js","/play/assets/WorldWatch-B8oDzaK3.js","/play/assets/actions-B4EoKHqt.js","/play/assets/backup-DYm38UBB.js","/play/assets/bandRoom-BH6uIiXX.js","/play/assets/bests-BgQ_GCxJ.js","/play/assets/board-BOqhJNs0.js","/play/assets/challenge-ykjBBj43.js","/play/assets/cheat-CCJtiRxL.css","/play/assets/clouds-QR6qh6j-.webp","/play/assets/cockpit-CrmIAjWZ.js","/play/assets/cockpit-Do7uNrrw.css","/play/assets/contract-CPyBdS3W.js","/play/assets/controls-fs9l9ile.js","/play/assets/core-6Fox2abY.js","/play/assets/cube-iSAOp81T.js","/play/assets/debug-e29s2OK3.js","/play/assets/dom-2FXj3HYi.js","/play/assets/download-CtERMznk.js","/play/assets/duel-BNcLNMiq.css","/play/assets/duel-CY_OHoYl.js","/play/assets/earth-BMwdhhu3.js","/play/assets/earth-CvNxVQs_.webp","/play/assets/earthDownload-Nu_zq663.js","/play/assets/earthLevels-CSK8qppi.js","/play/assets/earthTextures-DyUOoDAN.js","/play/assets/environment-0AKSZJ6Q.js","/play/assets/facelets-CYJmnL7U.js","/play/assets/facelets2-B5-L2laf.js","/play/assets/failMailto-B9hPnIIc.js","/play/assets/features-D4dUVg3H.js","/play/assets/forest-d9PqNKD-.js","/play/assets/frameTime-Bpcsjf71.js","/play/assets/gps-CcFEHWeB.css","/play/assets/gps-DabP-MGC.js","/play/assets/helpShowsEdit-B32iPLdI.js","/play/assets/homePose-Dwt0Pxug.js","/play/assets/identity-B8QrPm73.js","/play/assets/idle-Urq_uY1z.js","/play/assets/index-CosgxwXj.js","/play/assets/index-ImAxk6r1.css","/play/assets/jetbrains-mono-cyrillic-500-normal-DJqRU3vO.woff","/play/assets/jetbrains-mono-cyrillic-500-normal-DmUKJPL_.woff2","/play/assets/jetbrains-mono-greek-500-normal-D7SFKleX.woff","/play/assets/jetbrains-mono-greek-500-normal-JpySY46c.woff2","/play/assets/jetbrains-mono-latin-500-normal-BWZEU5yA.woff2","/play/assets/jetbrains-mono-latin-500-normal-CJOVTJB7.woff","/play/assets/jetbrains-mono-latin-ext-500-normal-Cut-4mMH.woff2","/play/assets/jetbrains-mono-latin-ext-500-normal-ckzbgY84.woff","/play/assets/jetbrains-mono-vietnamese-500-normal-DNRqzVM1.woff","/play/assets/keyHints-06D0FPgV.js","/play/assets/keys-C0WUKiCO.js","/play/assets/klipp-DZ0_18mP.js","/play/assets/kubelyd-CEjb4k5i.wav","/play/assets/lantern-Cdmvb2ai.js","/play/assets/layerGhost-D_YE1sUY.js","/play/assets/lazyDebug-M_14-adM.js","/play/assets/learn-RYCiwlZX.js","/play/assets/leave-B-GgEpTU.js","/play/assets/legacyLooks-C4l0uBsz.js","/play/assets/listName-DkeEyGQ9.js","/play/assets/listen-eRfkYB5a.js","/play/assets/lookColors-DPp3Z3Du.js","/play/assets/looks-BaSQCGtF.js","/play/assets/marks-DhD57rME.js","/play/assets/measure-F1-SVTjJ.js","/play/assets/messages-BHbWmNkA.js","/play/assets/messages.nb-BNZidl_s.js","/play/assets/migrations-Qg347x8W.js","/play/assets/modeTransition-BJMOx1JU.js","/play/assets/moveDir-C0Ei3OQ2.js","/play/assets/moveText-CaCRAv4G.js","/play/assets/name-DEF0HrWG.js","/play/assets/nav-DYoiM6D3.js","/play/assets/notation-CaTfMHiJ.js","/play/assets/ocean-FPx_3zs1.js","/play/assets/orientation-BiAhh8qT.js","/play/assets/paint-5xNgcCuX.js","/play/assets/pending-7i5usIhj.js","/play/assets/phoneBackup-DCo0tud2.js","/play/assets/place-DY_pa9fe.js","/play/assets/placeCache-Bils8dln.js","/play/assets/plan-BwMHLLgr.js","/play/assets/playPlan-CC8T2K48.js","/play/assets/precompile-4D_-pxn_.js","/play/assets/prefs-CNxIwf7x.js","/play/assets/preload-helper-6DGb1DyC.js","/play/assets/ranked-DNGg-RAZ.js","/play/assets/ranked-aK6PD3iH.css","/play/assets/rankedFlow-CIgrARyj.js","/play/assets/rankedSession-CSZWbO6l.js","/play/assets/rankedTwo-wMZCwyTp.js","/play/assets/react-CFYXFdqO.js","/play/assets/realStart-Bz80hl--.js","/play/assets/recognize-CJb3SJy1.js","/play/assets/reload-DylrODQH.js","/play/assets/replay-qsa6ucFi.js","/play/assets/replayDb-C6U2CxT7.js","/play/assets/replayLog-Kyws5OLp.js","/play/assets/replays-DXGNEFfw.js","/play/assets/reveal-CYIZJEs4.js","/play/assets/revealState-CUNmx4nV.js","/play/assets/rewards-B6Oj_bs_.js","/play/assets/rewardsData-A6vNDURy.js","/play/assets/rolldown-runtime-XKyaHtl9.js","/play/assets/roundFlow-BfULOROx.js","/play/assets/roundMachine-CeE25XPt.js","/play/assets/roundView-B_rJUZL_.js","/play/assets/rounds-Bk2NBpDt.js","/play/assets/rules-DJUn4HCk.js","/play/assets/rules2-ORYavFMz.js","/play/assets/saved-Bs529oWY.js","/play/assets/scanHost-9vhr5cs2.js","/play/assets/scene-KdWRHZLd.js","/play/assets/schibsted-grotesk-latin-500-normal-Ba39e-CX.woff","/play/assets/schibsted-grotesk-latin-500-normal-rf9C4Thp.woff2","/play/assets/schibsted-grotesk-latin-600-normal-BieE9YjJ.woff","/play/assets/schibsted-grotesk-latin-600-normal-Czv9Obfv.woff2","/play/assets/schibsted-grotesk-latin-700-normal-BkH0uJ1o.woff2","/play/assets/schibsted-grotesk-latin-700-normal-Dz-okVa0.woff","/play/assets/schibsted-grotesk-latin-800-normal-CIaq-TR1.woff2","/play/assets/schibsted-grotesk-latin-800-normal-Dl5-MP1T.woff","/play/assets/schibsted-grotesk-latin-ext-500-normal-BjmYCtCC.woff","/play/assets/schibsted-grotesk-latin-ext-500-normal-Ch1izu81.woff2","/play/assets/schibsted-grotesk-latin-ext-600-normal-C5pQPdUJ.woff2","/play/assets/schibsted-grotesk-latin-ext-600-normal-DQsnXf5q.woff","/play/assets/schibsted-grotesk-latin-ext-700-normal-DDW2aNyx.woff","/play/assets/schibsted-grotesk-latin-ext-700-normal-o210KhU4.woff2","/play/assets/schibsted-grotesk-latin-ext-800-normal-CZWJQj-F.woff2","/play/assets/schibsted-grotesk-latin-ext-800-normal-DS3YHxa9.woff","/play/assets/scrambler-CNUd_oT3.js","/play/assets/scrambler.worker-BNjCPu-8.js","/play/assets/sea-KcSBlHem.webp","/play/assets/shareCard-DQdxm7Y4.js","/play/assets/shell-B7K56IN6.js","/play/assets/size2-BU9602Rg.js","/play/assets/sky-B7OsdqRY.js","/play/assets/slices-BmaEEM2j.js","/play/assets/smartLinked-B92guKoB.js","/play/assets/smartReady-RntSXVxu.js","/play/assets/snapshot-x1H6GhW9.js","/play/assets/solves-BdrLfcGR.js","/play/assets/soundClipsPlayer-DYrN23SQ.js","/play/assets/stein-EiihSyT8.js","/play/assets/stein-atlas-DIHe4h0B.webp","/play/assets/stopt-ilJVEjw_.js","/play/assets/store-CRDP8KlU.js","/play/assets/store-DoP-5_BL.js","/play/assets/store-Fws1wyMi.js","/play/assets/studioRig-DSd5em_8.js","/play/assets/t-CtQlUIEL.js","/play/assets/terrain.worker-CqBzxqHc.js","/play/assets/terrainCache-h8bL-JIo.js","/play/assets/text-B4L2Ol38.js","/play/assets/text-BCOWBfRr.js","/play/assets/text-CUMmMu_g.js","/play/assets/three-D-43MJy7.js","/play/assets/tokens-CgVohT2h.js","/play/assets/viewControl-CVLfEoxh.js","/play/assets/wipeFlow-a9CUexiu.js","/play/assets/wiping-C43ZGAKh.js","/play/assets/worldModel-DdmVlTtG.js","/play/assets/worldNav-Df8Fq8rr.js","/play/icons/apple-touch-icon.png","/play/icons/favicon-32.png","/play/icons/favicon-64.png","/play/icons/icon-1024.png","/play/icons/icon-192.png","/play/icons/icon-512.png","/play/icons/maskable-192.png","/play/icons/maskable-512.png","/play/icons/monochrome-432.png","/play/index.html","/play/leaderboard-rules.html","/play/lisenser.txt","/play/manifest.webmanifest","/play/privacy.html","/play/screenshots/bred.jpg","/play/screenshots/telefon.jpg","/play/splash/splash-1125x2436.png","/play/splash/splash-1170x2532.png","/play/splash/splash-1179x2556.png","/play/splash/splash-1206x2622.png","/play/splash/splash-1284x2778.png","/play/splash/splash-1290x2796.png","/play/splash/splash-1320x2868.png","/play/splash/splash-750x1334.png","/play/splash/splash-828x1792.png","/play/terms.html"]);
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
