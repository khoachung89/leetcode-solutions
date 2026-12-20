/**
 * @param {string} password
 * @return {boolean}
 */
var strongPasswordCheckerII = function (password) {
  if (password.length < 8) return false;
  const specials = "!@#$%^&*()-+";
  let lower = false;
  let upper = false;
  let digit = false;
  let special = false;
  for (let i = 0; i < password.length; i++) {
    const ch = password[i];
    if (i > 0 && password[i - 1] === ch) return false;
    if (ch >= "a" && ch <= "z") lower = true;
    else if (ch >= "A" && ch <= "Z") upper = true;
    else if (ch >= "0" && ch <= "9") digit = true;
    else if (specials.includes(ch)) special = true;
  }
  return lower && upper && digit && special;
};

module.exports = { strongPasswordCheckerII };
