/**
 * @param {string} s
 * @return {string}
 */
var findLatestTime = function (s) {
  const pad = (v) => String(v).padStart(2, "0");
  for (let h = 11; h >= 0; h--) {
    for (let m = 59; m >= 0; m--) {
      const t = `${pad(h)}:${pad(m)}`;
      let ok = true;
      for (let i = 0; i < 5 && ok; i++) if (s[i] !== "?" && s[i] !== t[i]) ok = false;
      if (ok) return t;
    }
  }
  return "";
};

module.exports = { findLatestTime };
