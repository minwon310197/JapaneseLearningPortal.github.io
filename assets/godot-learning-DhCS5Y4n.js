function getLearningFrameUrl() {
  const directory = "game/learning/1fa62c3f1813cfb9";
  return new URL(`${directory}/index.html`, document.baseURI);
}
export {
  getLearningFrameUrl as g
};
