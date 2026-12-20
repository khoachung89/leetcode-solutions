/**
 * @param {string} title
 * @return {string}
 */
var capitalizeTitle = function (title) {
  return title
    .split(" ")
    .map((w) => {
      w = w.toLowerCase();
      return w.length <= 2 ? w : w[0].toUpperCase() + w.slice(1);
    })
    .join(" ");
};

module.exports = { capitalizeTitle };
