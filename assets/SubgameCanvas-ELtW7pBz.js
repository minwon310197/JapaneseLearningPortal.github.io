const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./SubgameCanvasRenderer-BA0gUeNo.js","./vendor-react-DMamQVB4.js","./WorldSurfaceContext-4twqImdW.js","./feature-3d-DXpjyCOM.js","./vendor-three-DqkPfKji.js","./QualityContext-BoaE4fD8.js","./index-DT5CkBI2.js","./vendor-router-D8ruK48X.js","./vendor-runtime-BbOs9S9B.js","./vendor-icons-CyFpqmfk.js","./vendor-supabase-DTEAj5J1.js","./index-Dwkwwzg3.css","./VisibilityPauseBinder-evK5BXOG.js"])))=>i.map(i=>d[i]);
import { _ as __vitePreload } from "./vendor-runtime-BbOs9S9B.js";
import { j as jsxRuntimeExports, r as reactExports } from "./vendor-react-DMamQVB4.js";
import { u as useWorldSurface } from "./WorldSurfaceContext-4twqImdW.js";
const Renderer = reactExports.lazy(() => __vitePreload(() => import("./SubgameCanvasRenderer-BA0gUeNo.js"), true ? __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12]) : void 0, import.meta.url));
function SubgameCanvas(props) {
  const inWorld = useWorldSurface();
  if (inWorld) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(reactExports.Suspense, { fallback: null, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Renderer, { ...props }) });
}
export {
  SubgameCanvas as S
};
