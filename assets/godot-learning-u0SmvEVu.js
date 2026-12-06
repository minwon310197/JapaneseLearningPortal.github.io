function getLearningFrameUrl() {
  const directory = "game/learning/54eda05ed383c426";
  return new URL(`${directory}/index.html`, document.baseURI);
}
export {
  getLearningFrameUrl as g
};
