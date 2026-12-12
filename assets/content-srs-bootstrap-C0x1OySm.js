const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./godot-learning-DsGi2WWr.js","./japanese-learning-support-B9mdRpg-.js","./index-CuFKGxhw.js","./vendor-react-DMamQVB4.js","./vendor-router-Cim16nvG.js","./vendor-runtime-BbOs9S9B.js","./vendor-icons-C9qbQYEl.js","./vendor-supabase-WVQeR_KI.js","./index-DUNJZWes.css","./keys-PeIzGTeo.js","./godot-learning-DDOP-X_i.css","./loader-C32e4AHP.js"])))=>i.map(i=>d[i]);
import { _ as __vitePreload } from "./vendor-runtime-BbOs9S9B.js";
import { af as content, ae as srs } from "./index-CuFKGxhw.js";
import "./vendor-react-DMamQVB4.js";
import "./vendor-router-Cim16nvG.js";
import "./vendor-icons-C9qbQYEl.js";
import "./vendor-supabase-WVQeR_KI.js";
var define_process_env_default = {};
let _wired = false;
let _v2Promise = null;
async function ensureCanonicalContentReady() {
  if (content.isReady()) return true;
  if (!_v2Promise) _v2Promise = _tryInitV2();
  if (!await _v2Promise || !content.isReady()) {
    _v2Promise = null;
    throw new Error("Không tải được nội dung học. Hãy thử lại.");
  }
  return true;
}
async function _tryInitV2() {
  try {
    const [
      { default: vocabV2 },
      { default: kanjiV2 },
      { default: grammarV2 }
    ] = await Promise.all([
      __vitePreload(() => import("./vocab.v2-BjQgcgFf.js"), true ? [] : void 0, import.meta.url),
      __vitePreload(() => import("./kanji.v2-DQQF_JkG.js"), true ? [] : void 0, import.meta.url),
      __vitePreload(() => import("./grammar.v2-CW6NpIjQ.js"), true ? [] : void 0, import.meta.url)
    ]);
    content.initFromV2({ vocabV2, kanjiV2, grammarV2 });
    srs.bindContent(content);
    if (typeof window !== "undefined" && "requestIdleCallback" in window) {
      window.requestIdleCallback(() => _loadReferences(), { timeout: 2e3 });
    } else {
      setTimeout(() => _loadReferences(), 1500);
    }
    return true;
  } catch (e) {
    console.warn("[content-bootstrap] v2 load failed, falling back to v1", e);
    return false;
  }
}
let referenceTablesPromise = null;
function ensureReferenceTablesReady() {
  if (!referenceTablesPromise) {
    referenceTablesPromise = ensureCanonicalContentReady().then(loadReferenceTables).catch((error) => {
      referenceTablesPromise = null;
      throw error;
    });
  }
  return referenceTablesPromise;
}
async function loadReferenceTables() {
  const [
    verbs,
    adjectives,
    counters,
    particles,
    keigo,
    confusables,
    radicals,
    verbForms,
    connectors
  ] = await Promise.all([
    __vitePreload(() => import("./verbs-CUJHn3ld.js"), true ? [] : void 0, import.meta.url).then((m) => m.default),
    __vitePreload(() => import("./adjectives-sWhkbitY.js"), true ? [] : void 0, import.meta.url).then((m) => m.default),
    __vitePreload(() => import("./counters-CGgn4F8t.js"), true ? [] : void 0, import.meta.url).then((m) => m.default),
    __vitePreload(() => import("./particles-Did7F3OA.js"), true ? [] : void 0, import.meta.url).then((m) => m.default),
    __vitePreload(() => import("./keigo-pairs-CxDPojIr.js"), true ? [] : void 0, import.meta.url).then((m) => m.default),
    __vitePreload(() => import("./confusables-qNCQ2LIJ.js"), true ? [] : void 0, import.meta.url).then((m) => m.default),
    __vitePreload(() => import("./radicals-DsjRvj36.js"), true ? [] : void 0, import.meta.url).then((m) => m.default),
    __vitePreload(() => import("./verb-forms-BNpLAxFx.js"), true ? [] : void 0, import.meta.url).then((m) => m.default),
    __vitePreload(() => import("./connectors-CiBMIeXP.js"), true ? [] : void 0, import.meta.url).then((m) => m.default)
  ]);
  const verbMap = Object.fromEntries((verbs || []).map((v) => [v.key, v]));
  const adjMap = Object.fromEntries((adjectives || []).map((v) => [v.key, v]));
  content._installReferences({
    conjugationVerbs: verbMap,
    conjugationAdjectives: adjMap,
    counters: (counters == null ? void 0 : counters.entries) || counters,
    particles: (particles == null ? void 0 : particles.entries) || particles,
    keigoPairs: (keigo == null ? void 0 : keigo.entries) || keigo,
    confusables: (confusables == null ? void 0 : confusables.entries) || confusables,
    radicals: (radicals == null ? void 0 : radicals.entries) || radicals,
    verbForms: (verbForms == null ? void 0 : verbForms.entries) || verbForms,
    connectors: (connectors == null ? void 0 : connectors.entries) || connectors
  });
}
async function _loadReferences() {
  try {
    const [, readingPack, listeningPack, pronunciation, mocksIdx] = await Promise.all([
      ensureReferenceTablesReady(),
      __vitePreload(() => import("./godot-learning-DsGi2WWr.js").then((n) => n.h), true ? __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10]) : void 0, import.meta.url).then((m) => m.default),
      __vitePreload(() => import("./scripts-n4-BIClvD9t.js"), true ? [] : void 0, import.meta.url).then((m) => m.default),
      __vitePreload(() => import("./index-Bna36o6P.js"), true ? [] : void 0, import.meta.url).then((m) => m.default),
      __vitePreload(() => import("./index-B6wbftj7.js"), true ? [] : void 0, import.meta.url).then((m) => m.default)
    ]);
    Promise.all([
      __vitePreload(() => import("./overrides-gTFbM9Ya.js"), true ? [] : void 0, import.meta.url).then((m) => m.default).catch(() => null),
      __vitePreload(() => import("./pitch-D1DfTRhE.js"), true ? [] : void 0, import.meta.url).then((m) => m.default).catch(() => null),
      __vitePreload(() => import("./manifest-BlDYQxg-.js"), true ? [] : void 0, import.meta.url).then((m) => m.default).catch(() => null),
      __vitePreload(() => import("./game-content-Cthv_ceR.js"), true ? [] : void 0, import.meta.url).then((m) => m.default).catch(() => null)
    ]).then(async ([overrides, pitch, audioManifest, questions]) => {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i;
      if (overrides == null ? void 0 : overrides.entries) (_b = (_a = content)._installPronunciationOverrides) == null ? void 0 : _b.call(_a, overrides.entries);
      if (pitch == null ? void 0 : pitch.entries) (_d = (_c = content)._installPitch) == null ? void 0 : _d.call(_c, pitch.entries);
      if (audioManifest) (_f = (_e = content)._installAudioManifest) == null ? void 0 : _f.call(_e, audioManifest);
      const merged = [];
      if (questions) {
        const list = Array.isArray(questions) ? questions : Object.values(questions).flatMap((v) => Array.isArray(v) ? v : []);
        merged.push(...list);
      }
      try {
        const expMod = await __vitePreload(() => import("./loader-C32e4AHP.js"), true ? __vite__mapDeps([11,2,3,4,5,6,7,8]) : void 0, import.meta.url);
        const bundle = (_g = expMod.getExplanationEntries) == null ? void 0 : _g.call(expMod);
        if (bundle) {
          for (const [id, entry] of Object.entries(bundle)) {
            merged.push({ id, ...entry });
          }
        }
      } catch (e) {
        console.warn("[content-bootstrap] explanation pool load failed", e);
      }
      if (merged.length) (_i = (_h = content)._installQuestions) == null ? void 0 : _i.call(_h, merged);
    }).catch((e) => console.warn("[content-bootstrap] Keiko Deluxe data optional load failed", e));
    const mocks = /* @__PURE__ */ new Map();
    for (const row of (mocksIdx == null ? void 0 : mocksIdx.mocks) || []) {
      mocks.set(row.id, { lazy: true, meta: row });
    }
    content._installReferences({
      reading: (readingPack == null ? void 0 : readingPack.passages) || [],
      listening: (listeningPack == null ? void 0 : listeningPack.scripts) || [],
      pronunciation,
      mocks
    });
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("n4-content-ready"));
    }
  } catch (e) {
    console.warn("[content-bootstrap] reference pack load failed (ok for Phase-1 apps)", e);
  }
}
function bootstrapContentAndSrs() {
  if (_wired) return;
  _wired = true;
  if (typeof window !== "undefined") {
    window.__N4_CONTENT__ = content;
    window.__N4_SRS__ = srs;
  }
  const runInit = () => {
    ensureCanonicalContentReady().then((ok) => {
      if (!ok && typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("n4-content-error", { detail: { code: "canonical-content-load-failed" } }));
      }
    }).catch(() => {
      if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent("n4-content-error", { detail: { code: "canonical-content-load-failed" } }));
    });
  };
  const isTest = typeof process !== "undefined" && ((define_process_env_default == null ? void 0 : define_process_env_default.VITEST) || false);
  if (isTest) {
    runInit();
  } else {
    if (typeof window !== "undefined" && "requestIdleCallback" in window) {
      window.requestIdleCallback(() => runInit(), { timeout: 1e3 });
    } else {
      setTimeout(runInit, 200);
    }
  }
}
bootstrapContentAndSrs();
export {
  bootstrapContentAndSrs,
  content,
  ensureCanonicalContentReady,
  ensureReferenceTablesReady,
  srs
};
