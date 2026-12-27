// The app itself kept on the phone, so that it opens without a connection (ADR 0085). Its data is not
// here but in offline.ts. `FILES` and `VERSION` are written by the build (vite.config.ts), relative to
// this file: the page may be in a folder of its address.
const FILES = ["./","./app.webmanifest","./assets/Adding-CwHfIJ94.js","./assets/App-C5zazjxN.css","./assets/App-DpeAG-zn.js","./assets/BottomSheet-HKL--KgY.js","./assets/ChooseAi-DEoGIPjr.css","./assets/ChooseAi-a27_nqyf.js","./assets/Confirm-CTUCV3CY.js","./assets/Credit-Bs_A97WI.css","./assets/Credit-BuF2ygRY.js","./assets/DayDetail-DvoaRTXW.js","./assets/DayDetail-tEyY8AyG.css","./assets/Diary-B1LtkmBm.css","./assets/Diary-BbKMkXfx.js","./assets/Editor-DIT8u-19.css","./assets/Editor-DSK0L0df.js","./assets/Facts-4iF6Mdq-.css","./assets/Facts-CXXyOnOL.js","./assets/Form-Ih_GQ1NB.js","./assets/FormError-BL7Zatdw.js","./assets/FuelSticker-DRvAqUyp.js","./assets/Gear-Deg9LccU.js","./assets/GithubPlace-D9opSWL3.js","./assets/Guide-3KtihEC_.js","./assets/Health-BwTp2Ksr.css","./assets/Health-Ch__lgNe.js","./assets/InstrumentSerif-Italic-latin-DKMiL14s.woff2","./assets/KeyAnalysis-lNkYsOZB.js","./assets/Lab-D8-3aGXZ.js","./assets/Lab-D_bfj5LT.css","./assets/ModuleBar-CMTVI-zd.js","./assets/ModuleBar-DNGdPjnl.css","./assets/PageHelp-DTYcAb7d.js","./assets/PlanRoute-D6jXAkKN.js","./assets/PlanSession-VEoJe2Um.js","./assets/Planning-C1Mxl0i8.css","./assets/Planning-iXtrXEkC.js","./assets/Races-BDEOwQb_.js","./assets/Races-Jr51y4pm.css","./assets/Roll--7E4yELF.js","./assets/Routes-BTOZVsKD.css","./assets/Routes-C8LPjlKQ.js","./assets/SchibstedGrotesk-latin-var-Bb8VGrTG.woff2","./assets/Search-BIIPB5bs.js","./assets/Search-xdUKN9EO.css","./assets/SessionPicker-CkNhMF12.js","./assets/SessionPicker-EeYPGP_z.css","./assets/SessionRelief-KJtG4qnf.js","./assets/Settings-V3JxD8C8.css","./assets/Settings-hJRgQiYx.js","./assets/SidePanel-CdIkrs1Z.css","./assets/SidePanel-DX_2KMFD.js","./assets/StoryPlayer-BZHgZ_q_.css","./assets/StoryPlayer-cJzDIBBi.js","./assets/Strategy-BqZkd-zM.css","./assets/Strategy-CotojXwE.js","./assets/StrategyTerrain-21nEr9Zk.js","./assets/StrategyTerrain-vI7_jld9.css","./assets/Trace-D382QFBy.js","./assets/Trace-DjqJ9OLz.css","./assets/TraceAsk-eszKtK-x.js","./assets/TraceFilms-DgRAgfOn.css","./assets/TraceFilms-jiNnCoBJ.js","./assets/Unsent-CkJyotuq.js","./assets/Update-BDLnqGjU.js","./assets/Walk-BgmS7yMX.css","./assets/Walk-DWpXVX97.js","./assets/WalkCourse-DqglIKq7.css","./assets/WalkCourse-KEnLGnnE.js","./assets/WeekCharts-CMySwuEl.js","./assets/WeekCharts-D3pVIwN2.css","./assets/Wrapped-BYhIfwWB.js","./assets/adding-Cm2hImOz.js","./assets/adding-DR2pSKps.js","./assets/ai-gY38yOoJ.js","./assets/aidKinds-BnAZ9R1a.js","./assets/album-BmJz20Z5.js","./assets/alike-DkwT8o3k.js","./assets/api-B7FbKaAw.js","./assets/bar-CVju-70J.webp","./assets/bcn-BqSmweV9.js","./assets/bcn-eYXuauMV.png","./assets/bib-maps-DjAllKcA.js","./assets/bib-where-JYwr8jBj.js","./assets/bibWhere-BixI_9q4.js","./assets/body-Cu0p4xRY.js","./assets/broth-CsPyNs40.webp","./assets/can-D6CnBrKo.webp","./assets/category-1-NGHZA1DK.webp","./assets/category-2-ccEOpbfj.webp","./assets/category-3-2LAUl-8H.webp","./assets/cheese-DM-SKpkT.webp","./assets/choc-YgNnkFeL.webp","./assets/coffee-Bgg_592w.webp","./assets/collserola-ground-BKbvmMdt.js","./assets/collserola-hI5TQ_b6.svg","./assets/cookie-7Caa963W.webp","./assets/crevillent-CQnQ5t1w.svg","./assets/crevillent-ground-CzIdWu03.js","./assets/date-CUMK-92f.webp","./assets/diary-D-rS0di_.js","./assets/drone-DTeLSIJS.js","./assets/editing-B_HOZwWw.js","./assets/eh-C_d5Hu-Y.png","./assets/eh-Cn3vGWud.js","./assets/elx-BosO1Z44.js","./assets/elx-CVKvNbyG.png","./assets/film-P0pToLun.js","./assets/film-look-BmNVsMus.js","./assets/filmBeat.worker-5-bGhPpj.js","./assets/filmMake-DGySwXgl.js","./assets/filmSend.worker-DOcoaTsV.js","./assets/filmShow-DlEz6g5y.js","./assets/format-DbdU_h6H.js","./assets/formulas-DqID5h00.js","./assets/g-bowl-Bxeu-Ch8.webp","./assets/g-jar-DN1aBlg9.webp","./assets/galdaramino-CEBQ21hy.svg","./assets/galdaramino-ground-D0FU04IK.js","./assets/gel-C-Bwbso5.webp","./assets/general-1-G_j0Xo3w.webp","./assets/general-2-DRIw1e80.webp","./assets/general-3-BgIeJUVv.webp","./assets/ghosts-CppLqsJC.js","./assets/git-DXI7D6CQ.svg","./assets/guide-Dtj9VTL-.css","./assets/guide-YO5IPZZP.js","./assets/guide-YykGgOdZ.js","./assets/gummy-BG4YEBaH.webp","./assets/health-DI3Fjs9K.js","./assets/honey-B3FJT8um.webp","./assets/i18n-ofRccIUn.js","./assets/index-CwGU7moZ.js","./assets/index-D6j-_hCX.css","./assets/iso-DICiEhiR.webp","./assets/key-gFgJld_x.js","./assets/la-mola-CiJz_BNk.svg","./assets/la-mola-ground-qbuMAwuH.js","./assets/lab-Bd8USWXl.css","./assets/lab-CDt_fxt-.js","./assets/lab-gap-BB7TZlt5.js","./assets/lab-tests-DOyh-tSY.js","./assets/land-CGTA99TR.js","./assets/layout-YH-v-rGK.js","./assets/lp-BCigARg_.png","./assets/lp-Bcn8HMxJ.js","./assets/montserrat-DnugbW24.svg","./assets/montserrat-ground-DP70bt9X.js","./assets/muchachos-C5kiYFAG.svg","./assets/muchachos-ground-CnxBnCaT.js","./assets/muesli-DtYEk_i1.webp","./assets/news-BKTsdMIK.js","./assets/nut-B2EO1hGy.webp","./assets/offline-DlJtY0t0.js","./assets/orange-l07lZJOr.webp","./assets/other-Bc-xavFG.png","./assets/other-CLkuz-kV.js","./assets/phone-CSsO2MQ1.js","./assets/planning-CO45GLmP.js","./assets/planning-Dqh0BLmV.css","./assets/potato-CzJvQM1A.webp","./assets/prune-qYHE7uVy.webp","./assets/puig-campana-2ja5zC3G.svg","./assets/puig-campana-ground-Bfoot59x.js","./assets/quality-D2Hm8o9Y.js","./assets/race-bibs-B09cDk7y.js","./assets/race-editions-DnTNZoSZ.js","./assets/race-folder-r32bX5qd.js","./assets/race-groups-BXmrG-WP.js","./assets/races-BTr0Kh6Q.js","./assets/races-CJTJzIID.js","./assets/rasos-de-peguera-XgWNKN78.svg","./assets/rasos-de-peguera-ground-CF6hEDo3.js","./assets/regions-BKsBSlrF.js","./assets/relief-1CVaBTld.js","./assets/relief-BCZ-bS2_.js","./assets/reliefOpen-BA1-VeLq.js","./assets/reliefOpen-DmI3_-Xd.css","./assets/reliefSun-DVt_PlLV.js","./assets/reliefTones-BcIsTZuZ.js","./assets/routeLine-AIsy8nYD.js","./assets/routes-hk_Hm-5c.js","./assets/sandwich-DTuzkEyN.webp","./assets/serra-de-marina-CHZH2wpP.svg","./assets/serra-de-marina-ground-CYwDHOYY.js","./assets/sheets-B7nBvL-4.js","./assets/shell-BTdw3bL5.js","./assets/sidebar-CNgXFENB.js","./assets/sky-B0RBf3ZT.js","./assets/story-sheet-CqJri5Kl.js","./assets/strategy-C2bK9GaD.js","./assets/strategy-CREnQh2d.js","./assets/strategy-after-Bt7z2PZG.js","./assets/strategy-drink-Bvqcc8M5.js","./assets/strategy-factors-DA_A9KDB.js","./assets/strategy-foods-r-4XJJSV.js","./assets/strategy-kit-C56aDaCX.js","./assets/strategy-pace-DspFTmKI.js","./assets/strategy-practice-BMH2L18w.js","./assets/strategy-round-DWk70Dp7.js","./assets/strength-B8I31gi9.js","./assets/sugar-BVFv2PfE.webp","./assets/tablet-0KTtpApt.webp","./assets/taburiente-Sm7WV0nN.svg","./assets/taburiente-ground-QBAQ50pp.js","./assets/tests-9MbLGEiw.js","./assets/theme-IBDaj5U7.js","./assets/totals-Be8S7jjU.js","./assets/trace-BfY7m3TF.css","./assets/trace-Bm5kCiiS.js","./assets/trace-Cr7c4J2x.js","./assets/unsent-BvgjsnSx.css","./assets/update-BysZHtJ9.js","./assets/update-qS1yUqXk.js","./assets/urko-kalamua-B-W16A4D.svg","./assets/urko-kalamua-ground-iQmesUgT.js","./assets/walk-DGDN0uFG.js","./assets/wayNet.worker-DM_xWJrH.js","./assets/week-nGD6WQiR.css","./assets/wrapped-BfzeJsjy.js","./assets/wrapped-CblzNEUr.css","./assets/zones-ulyrjmu2.js","./favicon.svg","./icon-192.png","./icon-512.png","./version.json"];
const LATER = ["./assets/Relief-CwWkgn1T.js","./assets/ReliefStage-CFwX9EVM.js","./assets/ReliefStage-rFKIyNGj.css","./assets/ReliefTrod-Dr9ZyEmJ.js","./assets/maplibre-gl-BO8LyYkZ.mjs","./assets/maplibre-gl-worker-Cz3vIE41.mjs","./assets/relief.worker-cyRtIV3M.js","./assets/reliefMap-wXu1vPE4.js"]; // the 3D map's: kept from the first time it is opened, not before (ADR 0097)
const CACHE = `td-${"a8d42f0acc"}`;
const PICTURES = "td-pictures"; // the logos and flags the app has shown
const IS_PICTURE = /^\/api\/(where\/(logos|flags)|races\/logos)\//;

self.addEventListener("install", (e) => {
  // One by one, reusing what the version before already had: a build changes a few files.
  const keep = async () => {
    const cache = await caches.open(CACHE);
    const next = [...FILES];
    const one = async () => {
      for (let file; (file = next.shift()); ) {
        const had = file.startsWith("./assets/") && (await caches.match(file));
        const answer = had || (await fetch(file, { cache: "no-cache" }));
        if (!answer.ok) throw new Error(`${file}: ${answer.status}`);
        await cache.put(file, answer);
      }
    };
    await Promise.all(Array.from({ length: 6 }, one));
    // The 3D map's, all of them if he has opened it: a course kept for race day opens without a connection with this version too.
    const had = await Promise.all(LATER.map((file) => caches.match(file)));
    if (!had.some(Boolean)) return;
    for (const [i, file] of LATER.entries()) {
      const answer = had[i] || (await fetch(file, { cache: "no-cache" }));
      if (!answer.ok) throw new Error(`${file}: ${answer.status}`);
      await cache.put(file, answer);
    }
  };
  e.waitUntil(keep());
});

// The new version waits: the open page still needs its own files. It comes in when the app is closed, or when he
// presses «Posar-la» (update.ts), which opens the page again.
self.addEventListener("message", (e) => e.data === "take" && self.skipWaiting());
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((all) => Promise.all(all.filter((k) => k.startsWith("td-") && k !== CACHE && k !== PICTURES).map((k) => caches.delete(k)))));
});

/** The page: the one kept, which has all its files beside it, without waiting for the coverage. A new
 * version comes in by itself meanwhile (`install`) and is the one opened the next time: the network's
 * could be a new page whose files never arrive. */
async function page(request) {
  return (await caches.match("./", { cacheName: CACHE })) ?? fetch(request);
}

/** One of the app's files: the one kept or, of those that wait to be needed, brought now and kept. */
async function asset(request) {
  const kept = await caches.match(request);
  if (kept) return kept;
  const answer = await fetch(request);
  if (answer.ok && LATER.some((f) => request.url.endsWith(f.slice(1)))) await (await caches.open(CACHE)).put(request, answer.clone());
  return answer;
}

async function picture(request) {
  const kept = await caches.match(request);
  const fresh = fetch(request).then(async (answer) => {
    if (answer.ok) await (await caches.open(PICTURES)).put(request, answer.clone());
    return answer;
  });
  if (!kept) return fresh;
  fresh.catch(() => undefined);
  return kept;
}

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  if (e.request.mode === "navigate") e.respondWith(page(e.request));
  else if (IS_PICTURE.test(url.pathname)) e.respondWith(picture(e.request));
  else if (!url.pathname.startsWith("/api/")) e.respondWith(asset(e.request));
});
