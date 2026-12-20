/**
 * @param {string} time
 * @return {number}
 */
var countTime = function (time) {
  const matches = (pattern, value) => {
    const text = String(value).padStart(2, "0");
    return (pattern[0] === "?" || pattern[0] === text[0]) && (pattern[1] === "?" || pattern[1] === text[1]);
  };
  let hours = 0, minutes = 0;
  for (let h = 0; h < 24; h++) if (matches(time.slice(0, 2), h)) hours++;
  for (let m = 0; m < 60; m++) if (matches(time.slice(3), m)) minutes++;
  return hours * minutes;
};

module.exports = { countTime };
