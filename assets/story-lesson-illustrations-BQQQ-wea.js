import { _ as __vitePreload } from "./vendor-runtime-BbOs9S9B.js";
function scene(loadSrc, alt, ja, vi, hiragana) {
  return { loadSrc, alt, ja, vi, hiragana, width: 720, height: 480 };
}
const illustrations = /* @__PURE__ */ new Map([
  ["post-office", scene(
    () => __vitePreload(() => import("./story-post-office-B1pbuMp6.js"), true ? [] : void 0, import.meta.url),
    "Một khách đưa bưu kiện cho nhân viên bưu điện.",
    "郵便局で小包を送ります。",
    "Tôi gửi bưu kiện tại bưu điện.",
    "ゆうびんきょくでこづつみをおくります。"
  )],
  ["bank", scene(
    () => __vitePreload(() => import("./story-bank-CvUak9p7.js"), true ? [] : void 0, import.meta.url),
    "Một khách mở sổ ngân hàng khi trao đổi với giao dịch viên ở quầy tiền mặt.",
    "銀行でお金を引き出します。",
    "Tôi rút tiền ở ngân hàng.",
    "ぎんこうでおかねをひきだします。"
  )],
  ["convenience-store", scene(
    () => __vitePreload(() => import("./story-convenience-store-Bfljge7g.js"), true ? [] : void 0, import.meta.url),
    "Nhân viên cửa hàng chuẩn bị cho hộp cơm vào lò vi sóng.",
    "コンビニでお弁当を温めてもらいます。",
    "Tôi nhờ nhân viên cửa hàng tiện lợi hâm nóng hộp cơm.",
    "こんびにでおべんとうをあたためてもらいます。"
  )],
  ["park", scene(
    () => __vitePreload(() => import("./story-park-DxEnIz78.js"), true ? [] : void 0, import.meta.url),
    "Hai người đi dạo bên hồ trong công viên có hoa anh đào.",
    "公園を散歩しながら、桜を見ます。",
    "Tôi vừa đi dạo trong công viên vừa ngắm hoa anh đào.",
    "こうえんをさんぽしながら、さくらをみます。"
  )],
  ["library", scene(
    () => __vitePreload(() => import("./story-library-B4zVQN0S.js"), true ? [] : void 0, import.meta.url),
    "Một độc giả nhận sách tại quầy thư viện, cạnh một chiếc thẻ.",
    "図書館で本を二冊借ります。",
    "Tôi mượn hai cuốn sách ở thư viện.",
    "としょかんでほんをにさつかります。"
  )]
]);
function getStoryIllustration(id) {
  return illustrations.get(id);
}
export {
  getStoryIllustration as g
};
