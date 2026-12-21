/**
 * @param {number} numberOfUsers
 * @param {string[][]} events
 * @return {number[]}
 */
var countMentions = function (numberOfUsers, events) {
  // Sort by time; at equal times status changes (OFFLINE) come before messages.
  const order = [...events].sort((a, b) => {
    const dt = Number(a[1]) - Number(b[1]);
    if (dt !== 0) return dt;
    return (a[0] === "MESSAGE" ? 1 : 0) - (b[0] === "MESSAGE" ? 1 : 0);
  });
  const mentions = new Array(numberOfUsers).fill(0);
  const onlineAt = new Array(numberOfUsers).fill(0); // time from which each user is online again
  let allCount = 0;
  for (const [kind, ts, data] of order) {
    const t = Number(ts);
    if (kind === "OFFLINE") {
      onlineAt[Number(data)] = t + 60;
    } else if (data === "ALL") {
      allCount++;
    } else if (data === "HERE") {
      for (let u = 0; u < numberOfUsers; u++) if (onlineAt[u] <= t) mentions[u]++;
    } else {
      for (const token of data.split(" ")) mentions[Number(token.slice(2))]++; // repeats count each time
    }
  }
  return mentions.map((m) => m + allCount);
};

module.exports = { countMentions };
