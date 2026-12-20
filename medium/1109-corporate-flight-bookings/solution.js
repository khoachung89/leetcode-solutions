/**
 * @param {number[][]} bookings
 * @param {number} n
 * @return {number[]}
 */
var corpFlightBookings = function (bookings, n) {
  // diff[i] = seats on flight i+1 minus seats on flight i (0-based, one spare slot)
  const diff = new Array(n + 1).fill(0);
  for (const [first, last, seats] of bookings) {
    diff[first - 1] += seats;
    diff[last] -= seats; // flight last+1 no longer gets these seats
  }
  const answer = new Array(n);
  let running = 0;
  for (let i = 0; i < n; i++) {
    running += diff[i];
    answer[i] = running;
  }
  return answer;
};

module.exports = { corpFlightBookings };
