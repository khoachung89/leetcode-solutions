/**
 * @param {string} caption
 * @return {string}
 */
var generateTag = function (caption) {
  const words = caption.split(" ").filter((w) => w.length > 0);
  const parts = words.map((w, i) => {
    w = w.replace(/[^A-Za-z]/g, "").toLowerCase();
    if (i > 0 && w.length > 0) w = w[0].toUpperCase() + w.slice(1);
    return w;
  });
  return ("#" + parts.join("")).slice(0, 100);
};

module.exports = { generateTag };
