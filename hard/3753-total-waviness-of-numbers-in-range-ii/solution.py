class Solution:
    def totalWaviness(self, num1: int, num2: int) -> int:
        return self._upto(num2) - self._upto(num1 - 1)

    def _upto(self, limit: int) -> int:
        """Total waviness of all numbers in 0..limit."""
        if limit < 100:
            return 0
        digits = [int(c) for c in str(limit)]
        n = len(digits)
        memo = {}

        # Returns (how many numbers, their total waviness) for the free suffix starting at pos.
        # pp, p: the two previous digits of the number (10 = not started yet).
        def go(pos, pp, p, tight):
            if pos == n:
                return 1, 0
            key = (pos, pp, p)
            if not tight and key in memo:
                return memo[key]
            cnt = tot = 0
            top = digits[pos] if tight else 9
            for d in range(top + 1):
                ntight = tight and d == top
                if p == 10 and d == 0:
                    c, t = go(pos + 1, 10, 10, ntight)  # still a leading zero
                else:
                    c, t = go(pos + 1, p, d, ntight)
                    if pp != 10 and ((p > pp and p > d) or (p < pp and p < d)):
                        t += c  # the middle digit p is a peak or a valley in all c numbers
                cnt += c
                tot += t
            if not tight:
                memo[key] = (cnt, tot)
            return cnt, tot

        return go(0, 10, 10, True)[1]
