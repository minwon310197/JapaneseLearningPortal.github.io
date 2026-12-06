function getLearningFrameUrl() {
  const directory = "game/learning/844e53c358c21e7f";
  return new URL(`${directory}/index.html`, document.baseURI);
}
export {
  getLearningFrameUrl as g
};
