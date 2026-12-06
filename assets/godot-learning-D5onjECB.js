function getLearningFrameUrl() {
  const directory = "game/learning/7449221c7170a512";
  return new URL(`${directory}/index.html`, document.baseURI);
}
export {
  getLearningFrameUrl as g
};
