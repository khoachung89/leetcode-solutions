/**
 * The rand7() API is already defined for you (the test harness defines it as a global, as LeetCode does):
 * var rand7 = function () {};
 * @return {number} a uniform random integer in 1..7
 */

/**
 * @return {number} a uniform random integer in 1..10
 */
var rand10 = function () {
  for (;;) {
    // Two rolls index a 7 x 7 table: 1..49, all equally likely.
    let a = (rand7() - 1) * 7 + rand7();
    if (a <= 40) return 1 + ((a - 1) % 10); // keep the 40 values that split evenly into 10 groups of 4
    // Rejected 41..49 is itself uniform over 9 values: reuse it with one more roll (1..63).
    a = (a - 41) * 7 + rand7();
    if (a <= 60) return 1 + ((a - 1) % 10);
    // Rejected 61..63 is uniform over 3 values: one more roll gives 1..21.
    a = (a - 61) * 7 + rand7();
    if (a <= 20) return 1 + ((a - 1) % 10);
    // Only 21 is left over: start again.
  }
};

module.exports = { rand10 };
