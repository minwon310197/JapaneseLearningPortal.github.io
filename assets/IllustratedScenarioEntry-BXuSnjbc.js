import { r as reactExports, j as jsxRuntimeExports } from "./vendor-react-DMamQVB4.js";
import { L as LessonIllustrationPreview } from "./LessonIllustration-BjDk8j3f.js";
import { G as GodotGameplayEntry } from "./GodotGameplayEntry-C_3gjqdp.js";
import { D as DIALOGUE_SCENARIOS } from "./godot-learning-CE2mICNN.js";
import { g as getListeningSituationIllustration } from "./skill-illustrations-CH261pfr.js";
import { g as getStoryIllustration } from "./story-lesson-illustrations-BQQQ-wea.js";
import { E as EXTENDED_ADVENTURES } from "./story-scenarios-DNrL9fkM.js";
import "./LessonJapaneseText-DQeLl-gL.js";
import "./presentation-bjmNxAvi.js";
import "./index-CU8ad_Xv.js";
import "./vendor-router-Cim16nvG.js";
import "./vendor-runtime-BbOs9S9B.js";
import "./vendor-icons-gY7r2GcS.js";
import "./vendor-supabase-WVQeR_KI.js";
import "./japanese-learning-support-4xr9pKQA.js";
import "./ajl-rewards-DVnxYnA4.js";
import "./adapter-N96DVbXl.js";
import "./keys-Cr1ZIU5d.js";
import "./scripts-n4-BIClvD9t.js";
function IllustratedScenarioEntry({ trainer, mode, title }) {
  const dialogue = mode === "dialogue";
  const scenarios = dialogue ? DIALOGUE_SCENARIOS : EXTENDED_ADVENTURES;
  const [id, setId] = reactExports.useState(scenarios[0].id);
  const illustration = dialogue ? getListeningSituationIllustration(id) : getStoryIllustration(id);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "n4-illustrated-scenario", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Chọn tình huống" }),
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: id, onChange: (event) => setId(event.target.value), children: scenarios.map((scenario) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: scenario.id, children: scenario.title || scenario.theme }, scenario.id)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      GodotGameplayEntry,
      {
        trainerId: trainer.id,
        domain: trainer.domain,
        mode,
        title,
        getConfigOptions: () => dialogue ? { scenarioId: id } : { sceneId: id }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(LessonIllustrationPreview, { illustration }, id)
  ] });
}
export {
  IllustratedScenarioEntry as default
};
