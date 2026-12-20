/**
 * @param {string[]} emails
 * @return {number}
 */
var numUniqueEmails = function (emails) {
  const seen = new Set();
  for (const email of emails) {
    const at = email.indexOf("@");
    let local = email.slice(0, at);
    const plus = local.indexOf("+");
    if (plus >= 0) local = local.slice(0, plus);
    local = local.split(".").join(""); // rules apply to the local part only
    seen.add(local + email.slice(at));
  }
  return seen.size;
};

module.exports = { numUniqueEmails };
