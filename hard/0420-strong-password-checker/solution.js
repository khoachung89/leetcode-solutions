/**
 * @param {string} password
 * @return {number}
 */
var strongPasswordChecker = function (password) {
  const n = password.length;
  let missing = 3;
  if (/[a-z]/.test(password)) missing--;
  if (/[A-Z]/.test(password)) missing--;
  if (/[0-9]/.test(password)) missing--;

  // replace: replacements needed to break every run of 3+ equal chars
  // mod0 / mod1: runs whose length % 3 is 0 / 1 (cheapest to shorten by deleting)
  let replace = 0;
  let mod0 = 0;
  let mod1 = 0;
  let i = 0;
  while (i < n) {
    let j = i;
    while (j < n && password[j] === password[i]) j++;
    const run = j - i;
    if (run >= 3) {
      replace += Math.floor(run / 3);
      if (run % 3 === 0) mod0++;
      else if (run % 3 === 1) mod1++;
    }
    i = j;
  }

  if (n < 6) return Math.max(missing, 6 - n);
  if (n <= 20) return Math.max(missing, replace);

  const del = n - 20;
  replace -= Math.min(del, mod0); // one deletion saves one replacement
  replace -= Math.floor(Math.min(Math.max(del - mod0, 0), mod1 * 2) / 2); // two deletions save one
  replace -= Math.floor(Math.max(del - mod0 - mod1 * 2, 0) / 3); // then three save one
  return del + Math.max(missing, replace);
};

module.exports = { strongPasswordChecker };
