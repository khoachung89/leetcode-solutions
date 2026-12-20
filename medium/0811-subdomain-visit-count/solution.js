/**
 * @param {string[]} cpdomains
 * @return {string[]}
 */
var subdomainVisits = function (cpdomains) {
  const counts = new Map();
  for (const entry of cpdomains) {
    const [num, domain] = entry.split(" ");
    const visits = Number(num);
    const parts = domain.split(".");
    for (let i = 0; i < parts.length; i++) {
      const sub = parts.slice(i).join("."); // every suffix is a (sub)domain
      counts.set(sub, (counts.get(sub) || 0) + visits);
    }
  }
  return [...counts].map(([d, c]) => `${c} ${d}`);
};

module.exports = { subdomainVisits };
