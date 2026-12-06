const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./SubgameCanvasRenderer-DGSIbeRM.js","./vendor-react-DMamQVB4.js","./WorldSurfaceContext-4twqImdW.js","./feature-3d-DXpjyCOM.js","./vendor-three-DqkPfKji.js","./QualityContext-B1H9im7T.js","./index-Dg9XX-0x.js","./vendor-router-23C4EpkG.js","./vendor-runtime-BbOs9S9B.js","./vendor-icons-C9qbQYEl.js","./vendor-supabase-DTEAj5J1.js","./index-BSNoRIjc.css","./VisibilityPauseBinder-evK5BXOG.js"])))=>i.map(i=>d[i]);
import { _ as __vitePreload } from "./vendor-runtime-BbOs9S9B.js";
import { j as jsxRuntimeExports, r as reactExports } from "./vendor-react-DMamQVB4.js";
import { u as useWorldSurface } from "./WorldSurfaceContext-4twqImdW.js";
const Renderer = reactExports.lazy(() => __vitePreload(() => import("./SubgameCanvasRenderer-DGSIbeRM.js"), true ? __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12]) : void 0, import.meta.url));
function SubgameCanvas(props) {
  const inWorld = useWorldSurface();
  if (inWorld) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(reactExports.Suspense, { fallback: null, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Renderer, { ...props }) });
}
export {
  SubgameCanvas as S
};
