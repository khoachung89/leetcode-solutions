function minProcessingTime(processorTime, tasks) {
  const procs = [...processorTime].sort((a, b) => a - b); // earliest-free first
  const jobs = [...tasks].sort((a, b) => b - a); // longest tasks first
  let ans = 0;
  // processor i gets jobs[4i..4i+3]; its finish time is set by jobs[4i]
  for (let i = 0; i < procs.length; i++) {
    ans = Math.max(ans, procs[i] + jobs[4 * i]);
  }
  return ans;
}

module.exports = { minProcessingTime };
